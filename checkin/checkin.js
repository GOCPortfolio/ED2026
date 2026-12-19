/* Staff check-in page. Uses the RSVP endpoint from CONFIG in ../script.js and the passcode your team types in. */
(function () {
  'use strict';
  var CONFIG = window.WEDDING_CONFIG, ENDPOINT = CONFIG.rsvp.endpoint, KEY_STORE = 'de26_checkin_key';
  var $ = function (s) { return document.querySelector(s); };
  var key = '', stream = null, scanning = false, busy = false, lastCode = '', lastAt = 0;
  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} },
    del: function (k) { try { localStorage.removeItem(k); } catch (e) {} }
  };
  $('#title').textContent = 'Guest check-in: ' + CONFIG.couple.short;

  function api(params) {
    if (!ENDPOINT) return Promise.reject(new Error('The RSVP endpoint is not set in script.js yet.'));
    var q = Object.keys(params).map(function (k) { return encodeURIComponent(k) + '=' + encodeURIComponent(params[k]); }).join('&');
    return fetch(ENDPOINT + (ENDPOINT.indexOf('?') > -1 ? '&' : '?') + q + '&key=' + encodeURIComponent(key)).then(function (r) { return r.json(); });
  }
  function stats() {
    api({ action: 'stats' }).then(function (d) {
      if (!d.ok) return;
      $('#stPasses').textContent = d.passes; $('#stExpected').textContent = d.expectedGuests; $('#stIn').textContent = d.checkedInGuests;
    }).catch(function () {});
  }
  function unlock(k) {
    key = k; $('#setupMsg').textContent = 'Checking...';
    api({ action: 'stats' }).then(function (d) {
      if (!d.ok) { $('#setupMsg').textContent = 'Wrong passcode.'; store.del(KEY_STORE); return; }
      store.set(KEY_STORE, k); $('#setup').hidden = true; $('#work').hidden = false; $('#setupMsg').textContent = ''; stats();
    }).catch(function (e) { $('#setupMsg').textContent = 'Could not reach the RSVP sheet: ' + e.message; });
  }
  $('#saveKey').addEventListener('click', function () { var v = $('#key').value.trim(); if (v) unlock(v); });
  $('#key').addEventListener('keydown', function (e) { if (e.key === 'Enter') $('#saveKey').click(); });
  $('#lockBtn').addEventListener('click', function () { stopCam(); store.del(KEY_STORE); key = ''; $('#work').hidden = true; $('#setup').hidden = false; $('#key').value = ''; $('#result').replaceChildren(); });
  var saved = store.get(KEY_STORE); if (saved) unlock(saved);

  /* ----- result display ----- */
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function show(kind, d, extra) {
    var box = el('div', 'res ' + kind); var out = $('#result'); out.replaceChildren(box);
    if (navigator.vibrate) navigator.vibrate(kind === 'ok' ? 80 : [120, 60, 120]);
    if (kind === 'bad') { box.append(el('p', 'tag', extra.title)); box.append(el('p', null, extra.text)); }
    else {
      box.append(el('p', 'tag', extra.title)); box.append(el('p', 'big', d.name));
      if (d.attending === 'Yes') box.append(el('p', 'admit', 'ADMIT ' + d.guests + (d.guests === 1 ? ' GUEST' : ' GUESTS')));
      if (d.events) box.append(el('p', null, d.events));
      box.append(el('p', null, 'Pass ' + d.ticketId));
      if (extra.text) box.append(el('p', null, extra.text));
      if (extra.confirm) { var b = el('button', null, 'Confirm check-in'); b.addEventListener('click', function () { b.disabled = true; confirmIn(d.ticketId); }); box.append(b); }
    }
    var next = el('button', null, 'Scan next'); next.addEventListener('click', function () { out.replaceChildren(); busy = false; lastCode = ''; if (stream) scanning = true, loop(); }); box.append(next);
    next.style.marginTop = '8px';
  }
  function confirmIn(code) {
    api({ action: 'checkin', code: code }).then(function (d) {
      if (d.alreadyCheckedIn) show('warn', d, { title: 'ALREADY CHECKED IN', text: 'Checked in at ' + d.checkedInAt });
      else show('ok', d, { title: 'CHECKED IN', text: 'Welcome!' });
      stats();
    }).catch(function (e) { show('bad', null, { title: 'ERROR', text: e.message }); });
  }
  function lookup(raw) {
    var t = String(raw || '').trim().toUpperCase();
    var compact = t.replace(/[^A-Z0-9]/g, ''), prefix = CONFIG.rsvp.ticketPrefix.replace(/[^A-Z0-9]/g, '');
    if (compact.indexOf(prefix) !== 0 || compact.length !== prefix.length + 8) { busy = true; scanning = false; show('bad', null, { title: 'NOT A WEDDING PASS', text: 'This QR code is not one of our passes.' }); return; }
    busy = true; scanning = false;
    var code = prefix + '-' + compact.slice(prefix.length);
    api({ action: 'verify', code: code }).then(function (d) {
      if (!d.ok) { show('bad', null, { title: 'ERROR', text: d.error === 'unauthorized' ? 'Wrong passcode. Tap Lock and unlock again.' : 'Lookup failed.' }); return; }
      if (!d.found) { show('bad', null, { title: 'NOT FOUND', text: 'No RSVP matches ' + code + '. Do not admit without checking with the family.' }); return; }
      if (d.attending !== 'Yes') { show('bad', d, { title: 'DECLINED RSVP', text: d.name + ' replied that they cannot attend.' }); return; }
      if (d.checkedIn) { show('warn', d, { title: 'ALREADY CHECKED IN', text: 'Checked in at ' + d.checkedInAt }); return; }
      show('ok', d, { title: 'VALID PASS', confirm: true });
    }).catch(function (e) { show('bad', null, { title: 'ERROR', text: e.message }); });
  }
  $('#lookup').addEventListener('click', function () { lookup($('#manual').value); });
  $('#manual').addEventListener('keydown', function (e) { if (e.key === 'Enter') lookup($('#manual').value); });

  /* ----- camera scanning (jsQR works in every browser; no BarcodeDetector needed) ----- */
  var video = $('#video'), cv = document.createElement('canvas'), cx = cv.getContext('2d', { willReadFrequently: true });
  function stopCam() { scanning = false; if (stream) { stream.getTracks().forEach(function (t) { t.stop(); }); stream = null; } $('#camBox').hidden = true; $('#camBtn').textContent = 'Start camera'; }
  $('#camBtn').addEventListener('click', function () {
    if (stream) { stopCam(); return; }
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) { $('#camMsg').textContent = 'Camera not available here. This page must be opened over https. You can type the code instead.'; $('#camMsg').className = 'msg bad'; return; }
    navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: 'environment' }, width: { ideal: 1280 } }, audio: false }).then(function (s) {
      stream = s; video.srcObject = s; $('#camBox').hidden = false; $('#camBtn').textContent = 'Stop camera'; $('#camMsg').textContent = 'Point the camera at the guest\'s QR code.'; $('#camMsg').className = 'msg';
      return video.play();
    }).then(function () { scanning = true; busy = false; loop(); }).catch(function (e) { $('#camMsg').textContent = 'Could not open the camera: ' + e.message; $('#camMsg').className = 'msg bad'; });
  });
  function loop() {
    if (!scanning || !stream) return;
    if (video.readyState >= 2 && video.videoWidth) {
      var w = Math.min(640, video.videoWidth), hh = Math.round(video.videoHeight * w / video.videoWidth);
      cv.width = w; cv.height = hh; cx.drawImage(video, 0, 0, w, hh);
      var img = cx.getImageData(0, 0, w, hh), c = window.jsQR && window.jsQR(img.data, w, hh, { inversionAttempts: 'dontInvert' });
      if (c && c.data && !busy) { var t = Date.now(); if (c.data !== lastCode || t - lastAt > 4000) { lastCode = c.data; lastAt = t; lookup(c.data); return; } }
    }
    setTimeout(function () { requestAnimationFrame(loop); }, 120);
  }
})();
