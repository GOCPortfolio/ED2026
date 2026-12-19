/* =====================================================================
   1. CONFIG  -  the ONLY part of this file you ever need to edit
   ===================================================================== */
const CONFIG = {
  site: {
    // Your final web address (with the https:// and a trailing slash). Leave as is until you know it.
    url: 'https://gocportfolio.github.io/ED2026/'
  },

  couple: {
    bride: { given: 'Ene-Emi',    surname: 'Owukori Jack', hero: 'Ene-Emi',    parents: '' },
    groom: { given: 'Daboikiabo', surname: 'Joshua Jack',  hero: 'Daboikiabo', parents: '' },
    short: 'Ene-Emi & Daboikiabo',
    sealA: 'E', sealB: 'D',
    hashtag: '#ED2026',
    tagline: 'Together With Their Families'
  },

  card: {
    together: 'Together with their families',
    intro: "You're invited to witness the joining of",
    and: 'And',
    blurb: 'As they celebrate their love and begin a beautiful journey together in holy matrimony and traditional marriage.',
    honour: 'The honour of your presence is requested',
    strictly: 'Strictly by invitation',
    coloursTitle: 'Colours of the Day'
  },

  date: {
    long: 'Saturday, 26th December 2026',
    short: '26th December 2026',
    city: 'Port Harcourt, Rivers State',
    tz: 'Africa/Lagos',
    tzLabel: 'WAT'
  },

  // The celebrations. startISO must include the +01:00 offset (Nigeria time).
  events: [
    {
      id: 'church', name: 'White Wedding', icon: 'rings',
      dateLabel: '26th December 2026', timeLabel: '10:00 AM',
      startISO: '2026-12-26T10:00:00+01:00', durationMin: 180,
      venue: "Our Saviour's Christ Army Church",
      address: 'Okuru Ama, Port Harcourt',
      // Paste the address exactly as Google Maps shows it so the pin lands correctly:
      mapQuery: "Our Saviour's Christ Army Church, Okuru Ama, Port Harcourt, Rivers State",
      mapsUrl: ''   // optional: paste a full Google Maps share link here to override
    },
    {
      id: 'traditional', name: 'Traditional Marriage', icon: 'crown',
      dateLabel: '26th December 2026', timeLabel: '1:00 PM',
      startISO: '2026-12-26T13:00:00+01:00', durationMin: 300,
      venue: 'Lesukaa Event Center',
      address: 'Offli Road, Port Harcourt, Rivers State',
      mapQuery: 'Lesukaa Event Center, Offli Road, Port Harcourt, Rivers State',
      mapsUrl: 'https://maps.app.goo.gl/uwnvbFae9wKZzLKy8'
    }
  ],

  colours: [
    { name: 'Burgundy',        hex: '#7A1626' },
    { name: 'Gold',            hex: '#C9A24B', metal: true },
    { name: 'Chocolate Brown', hex: '#4A2A1A' },
    { name: 'Ivory',           hex: '#FBF3DF' }
  ],

  contact: {
    whatsapp: '2349022496995',                       // international format, no +
    phones: ['09022496995', '07045857047'],          // first one is used for "Call to RSVP"
    coordinator: 'Our wedding coordinator'
  },

  hero: {
    intervalMs: 5800,
    slides: [
      { src: 'assets/p1.webp', pos: '50% 28%', w: 864, h: 1010, alt: 'Ene-Emi and Daboikiabo smiling together in white shirts and chocolate brown trousers' },
      { src: 'assets/p6.webp', pos: '50% 30%', w: 720, h: 1035, alt: 'Ene-Emi and Daboikiabo gazing at each other in traditional attire with coral beads and purple feathers' },
      { src: 'assets/p2.webp', pos: '50% 28%', w: 864, h: 1005, alt: 'Daboikiabo in a bold print shirt and hat with Ene-Emi in a white dress' },
      { src: 'assets/p8.webp', pos: '50% 22%', w: 864, h: 1030, alt: 'Ene-Emi and Daboikiabo standing together in purple and gold traditional attire' }
    ]
  },

  story: {
    intro: 'It all began with a simple hello.',
    moments: [
      { label: 'Where it began', title: 'A message in June', when: 'June 2025', photo: 'p2',
        text: 'In June 2025, a conversation started on Facebook Messenger. One message led to another, and soon talking to each other became the best part of every day.' },
      { label: 'Face to face', title: 'Finally meeting', when: 'September 2025', photo: 'p3',
        text: 'After months of chatting, we met in person in September 2025. Everything we had felt through the screen was even more real face to face.' },
      { label: 'A clear intention', title: 'Marriage, from day one', when: 'From the very first day', photo: 'p5',
        text: 'From the day we met, the intention was made plain: not boyfriend and girlfriend, but marriage. We never wanted anything less.' }
    ],
    closing: 'Today, that intention becomes a covenant, and we would love for you to witness it.'
  },

  // thumbnails are assets/<id>-sm.webp, full size assets/<id>.webp ; w/h are the thumbnail size
  gallery: [
    { id: 'p1', w: 520, h: 608, alt: 'Ene-Emi and Daboikiabo smiling together in white shirts and chocolate brown trousers' },
    { id: 'p6', w: 520, h: 748, alt: 'Ene-Emi and Daboikiabo gazing at each other in traditional attire with coral beads and purple feathers' },
    { id: 'p3', w: 520, h: 728, alt: 'Ene-Emi in a white dress and Daboikiabo in a print shirt and hat, holding hands on a sofa' },
    { id: 'p5', w: 520, h: 691, alt: 'Ene-Emi and Daboikiabo walking hand in hand in purple and coral traditional attire' },
    { id: 'p2', w: 520, h: 605, alt: 'Daboikiabo in a bold print shirt and hat with Ene-Emi in a white dress' },
    { id: 'p7', w: 520, h: 744, alt: 'Daboikiabo in white with a cane and Ene-Emi in a red plaid wrapper, smiling at each other' },
    { id: 'p4', w: 520, h: 688, alt: 'Ene-Emi standing behind a seated Daboikiabo, both in white and chocolate brown' },
    { id: 'p8', w: 520, h: 620, alt: 'Ene-Emi and Daboikiabo standing together in purple and gold traditional attire' }
  ],

  toast: {
    title: 'A Toast',
    lines: [
      'Here is to love that began with a hello',
      'and grew into a promise.',
      'Here is to two hearts joined by faith,',
      'and two families joined in joy.',
      'May your home be filled with laughter, peace and grace.',
      'To Ene-Emi and Daboikiabo: may God keep you, today and always.'
    ]
  },

  rsvp: {
    // Paste your Google Apps Script Web App URL here (see README, step by step). Empty = online RSVP is off.
    endpoint: 'https://script.google.com/macros/s/AKfycbz2Nq_LIiAfHVvAcFEFO_z71z--1SiVEWiC2fhxcy98swqMCsElAxgv4Mz5vBAIQqIJ/exec',
    maxGuests: 6,
    ticketPrefix: 'DE26',
    lead: 'Kindly let us know if you will be joining us. If you accept, you will receive a personal QR pass to show at the entrance.'
  },

  // The Gifts section only appears when accountNumber is filled in.
  gifts: {
    message: 'Your presence is the greatest gift of all. Should you wish to bless us further, you may do so below.',
    bank: '',
    accountName: '',
    accountNumber: ''
  },

  faq: [
    { q: 'What is the dress code?', kind: 'dress',
      a: ['Please join us in the colours of the day: Burgundy, Gold, Chocolate Brown and Ivory.'] },
    { q: 'How does my QR entry pass work?',
      a: ['This is a strictly by invitation celebration. When you RSVP and accept, a personal QR pass appears on your screen. Save it as an image or take a screenshot, and show it at the entrance, where it will be scanned to welcome you.',
          'Lost your pass? Open this page on the same phone and tap "View my QR pass" in the RSVP section, or contact us.'] },
    { q: 'Where can I park?', kind: 'contact',
      a: ['For parking guidance at either venue, please reach out to our wedding coordinator.'] },
    { q: 'Where can I stay?', kind: 'contact',
      a: ['Travelling in? For help finding accommodation near the venues in Port Harcourt, please reach out to our wedding coordinator.'] },
    { q: 'Who can I contact on the day?', kind: 'contact',
      a: ['Our wedding coordinator will be glad to help.'] },
    { q: 'Who created this beautiful wedding website?', kind: 'goc',
      a: ['This website was proudly designed by G.O.C | Brand Strategist × AI, where we create beautiful, personalized digital wedding experiences.',
          "Planning your wedding? Let's create yours too!"] }
  ],

  goc: {
    whatsapp: '2348027134537',
    message: "Hello G.O.C, I saw the wedding website for Ene-Emi & Daboikiabo and I'd love one for my own wedding."
  },

  vendors: [
    { role: 'Website Design', name: 'G.O.C | Brand Strategist × AI', url: 'https://wa.me/2348027134537' }
  ],

  footer: {
    thanks: 'Thank you for being part of our story. Your love, your prayers and your presence mean the world to us.',
    photo: 'p4',
    photoAlt: 'Ene-Emi standing behind a seated Daboikiabo, both in white and chocolate brown',
    photoCredit: ''     // e.g. 'Photography: SHOTXPRESS' (leave empty for no credit line)
  },

  share: { text: 'You are invited to the wedding of Ene-Emi & Daboikiabo, Saturday 26th December 2026, Port Harcourt.' },

  music: { src: 'assets/music.mp3', volume: 0.55 }
};
window.WEDDING_CONFIG = CONFIG;

/* =====================================================================
   2. APP CODE  -  no need to edit below this line
   ===================================================================== */
(function () {
  'use strict';
  if (document.documentElement.hasAttribute('data-checkin')) return;   // the staff check-in page only needs CONFIG

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const get = (o, p) => p.split('.').reduce((a, k) => (a == null ? a : a[k]), o);
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const enc = encodeURIComponent;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* ignore */ } },
    del(k) { try { localStorage.removeItem(k); } catch (e) { /* ignore */ } }
  };
  function h(tag, attrs, ...kids) {
    const el = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (v == null || v === false) continue;
      if (k === 'class') el.className = v;
      else if (k === 'text') el.textContent = v;
      else if (k.slice(0, 2) === 'on') el.addEventListener(k.slice(2), v);
      else el.setAttribute(k, v === true ? '' : v);
    }
    kids.flat().forEach(c => { if (c != null && c !== false) el.append(c.nodeType ? c : document.createTextNode(c)); });
    return el;
  }
  const svgIcon = (inner, cls) => { const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('class', cls || 'ic'); s.setAttribute('aria-hidden', 'true'); s.setAttribute('fill', 'none'); s.setAttribute('stroke', 'currentColor'); s.setAttribute('stroke-width', '1.7'); s.setAttribute('stroke-linecap', 'round'); s.setAttribute('stroke-linejoin', 'round'); s.innerHTML = inner; return s; };
  const ICON = {
    cal: '<rect x="3.5" y="5" width="17" height="15" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7v5l3 2"/>',
    pin: '<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>',
    rings: '<circle cx="9" cy="14" r="5"/><circle cx="15" cy="14" r="5"/><path d="M7 5.5l2-2h2l2 2-3 3z"/>',
    crown: '<path d="M4 18h16M5 18l-1-9 5 4 3-6 3 6 5-4-1 9"/>',
    nav: '<path d="M4 11l16-7-7 16-2-7z"/>',
    map: '<path d="M9 4L3 6v14l6-2 6 2 6-2V4l-6 2z"/><path d="M9 4v14M15 6v14"/>'
  };
  const intlPhone = n => { const d = String(n).replace(/[^\d+]/g, ''); return d[0] === '+' ? d : (d[0] === '0' ? '+234' + d.slice(1) : '+' + d); };
  const telHref = n => 'tel:' + intlPhone(n);
  const siteUrl = () => /REPLACE-WITH/.test(CONFIG.site.url) ? (location.origin + location.pathname.replace(/[^/]*$/, '')) : CONFIG.site.url;

  /* ---------- fill data-cfg text ---------- */
  $$('[data-cfg]').forEach(el => { const v = get(CONFIG, el.dataset.cfg); if (v != null) el.textContent = v; });

  /* ---------- URL options: ?guest=Name  ?nointro ---------- */
  const params = new URLSearchParams(location.search);
  const guest = (params.get('guest') || '').replace(/[<>]/g, '').replace(/\s+/g, ' ').trim().slice(0, 60);
  const noIntro = params.has('nointro');
  if (guest) {
    const eg = $('#envGuest'); eg.textContent = 'Dear ' + guest; eg.hidden = false;
    const cg = $('#cardGuest'); cg.textContent = 'Dear ' + guest + ','; cg.hidden = false;
  }
  ['bride', 'groom'].forEach(k => { const p = CONFIG.couple[k].parents; const el = $('#' + k + 'Parents'); if (p && el) { el.textContent = p; el.hidden = false; } });

  /* ---------- render: card events, swatches, RSVP numbers ---------- */
  const cardEvents = $('#cardEvents');
  CONFIG.events.forEach(ev => {
    cardEvents.append(h('div', { class: 'ce' },
      svgIcon(ICON[ev.icon] || ICON.rings, 'ce-ic'),
      h('h3', { class: 'ce-title caps', text: ev.name }),
      h('p', { class: 'ce-row' }, svgIcon(ICON.cal), ev.dateLabel),
      h('p', { class: 'ce-row' }, svgIcon(ICON.clock), ev.timeLabel),
      h('p', { class: 'ce-row ce-venue' }, svgIcon(ICON.pin), ev.venue + ', ' + ev.address + '.')
    ));
  });
  const mkSwatches = (ul, withName) => CONFIG.colours.forEach(c => {
    const sw = h('span', { class: 'sw' + (c.metal ? ' metal' : ''), 'aria-hidden': 'true' }); sw.style.setProperty('--c', c.hex);
    ul.append(h('li', {}, sw, h('span', { class: 'sw-name', text: c.name })));
  });
  mkSwatches($('#swatches'));
  $('#cardRsvp').textContent = CONFIG.contact.phones.join(' / ');

  /* ---------- render: venues ---------- */
  const mapsOpen = ev => ev.mapsUrl || ('https://www.google.com/maps/search/?api=1&query=' + enc(ev.mapQuery));
  const mapsDir = ev => 'https://www.google.com/maps/dir/?api=1&destination=' + enc(ev.mapQuery);
  const venues = $('#venuesList');
  CONFIG.events.forEach(ev => {
    venues.append(h('article', { class: 'venue paper reveal' },
      svgIcon(ICON[ev.icon] || ICON.rings, 've-ic'),
      h('p', { class: 'eyebrow dark', text: ev.name }),
      h('h3', { class: 've-name', text: ev.venue }),
      h('p', { class: 've-time', text: ev.dateLabel + ' \u00B7 ' + ev.timeLabel }),
      h('p', { class: 've-addr', text: ev.address }),
      h('div', { class: 'btn-col' },
        h('a', { class: 'btn btn-primary', href: mapsOpen(ev), target: '_blank', rel: 'noopener', 'data-map': 'open' }, svgIcon(ICON.map, 'btn-ic'), 'Open in Google Maps'),
        h('a', { class: 'btn btn-ghost-dark', href: mapsDir(ev), target: '_blank', rel: 'noopener', 'data-map': 'dir' }, svgIcon(ICON.nav, 'btn-ic'), 'Get directions'))
    ));
  });

  /* ---------- render: story ---------- */
  const tl = $('#timeline');
  CONFIG.story.moments.forEach((m, i) => {
    const g = CONFIG.gallery.find(x => x.id === m.photo) || CONFIG.gallery[0];
    tl.append(h('li', { class: 'moment reveal' },
      h('figure', { class: 'frame' }, h('img', { src: 'assets/' + g.id + '-sm.webp', width: g.w, height: g.h, alt: g.alt, loading: 'lazy', decoding: 'async' })),
      h('p', { class: 'm-label', text: m.label }),
      h('h3', { class: 'm-title', text: m.title }),
      h('p', { class: 'm-when', text: m.when }),
      h('p', { class: 'm-text', text: m.text })));
  });

  /* ---------- render: gallery + lightbox ---------- */
  const masonry = $('#masonry');
  CONFIG.gallery.forEach((g, i) => {
    masonry.append(h('button', { type: 'button', class: 'g-item reveal', 'data-i': i, 'aria-label': 'View photo ' + (i + 1) + ' of ' + CONFIG.gallery.length + ': ' + g.alt },
      h('img', { src: 'assets/' + g.id + '-sm.webp', width: g.w, height: g.h, alt: g.alt, loading: 'lazy', decoding: 'async' })));
  });
  const lb = $('#lightbox'), lbImg = $('#lbImg'), lbCount = $('#lbCount'), lbCap = $('#lbCap');
  let lbIndex = 0, lbOpener = null;
  function lbShow(i) {
    const n = CONFIG.gallery.length; lbIndex = (i + n) % n; const g = CONFIG.gallery[lbIndex];
    lbImg.src = 'assets/' + g.id + '.webp'; lbImg.alt = g.alt; lbCount.textContent = (lbIndex + 1) + ' / ' + n; lbCap.textContent = g.alt;
  }
  function lbOpen(i, opener) { lbOpener = opener; lbShow(i); lb.hidden = false; document.documentElement.classList.add('locked'); $('#lbClose').focus(); }
  function lbClose() { lb.hidden = true; document.documentElement.classList.remove('locked'); if (lbOpener) lbOpener.focus(); }
  masonry.addEventListener('click', e => { const b = e.target.closest('.g-item'); if (b) lbOpen(+b.dataset.i, b); });
  $('#lbClose').addEventListener('click', lbClose);
  $('#lbPrev').addEventListener('click', () => lbShow(lbIndex - 1));
  $('#lbNext').addEventListener('click', () => lbShow(lbIndex + 1));
  lb.addEventListener('click', e => { if (e.target === lb) lbClose(); });
  document.addEventListener('keydown', e => {
    if (lb.hidden) return;
    if (e.key === 'Escape') lbClose();
    else if (e.key === 'ArrowLeft') lbShow(lbIndex - 1);
    else if (e.key === 'ArrowRight') lbShow(lbIndex + 1);
    else if (e.key === 'Tab') {            // focus trap
      const f = $$('button', lb), first = f[0], last = f[f.length - 1];
      if (!lb.contains(document.activeElement)) { e.preventDefault(); first.focus(); return; }
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  let swipeX = null;
  lb.addEventListener('pointerdown', e => { swipeX = e.clientX; });
  lb.addEventListener('pointerup', e => {
    if (swipeX == null) return; const dx = e.clientX - swipeX; swipeX = null;
    if (Math.abs(dx) > 50) lbShow(lbIndex + (dx < 0 ? 1 : -1));
  });
  lb.addEventListener('pointercancel', () => { swipeX = null; });

  /* ---------- render: toast, FAQ, vendors, gifts, footer ---------- */
  const toastLines = $('#toastLines');
  CONFIG.toast.lines.forEach((l, i, a) => toastLines.append(h('p', { class: 'reveal' + (i === a.length - 1 ? ' last' : ''), text: l })));

  const waLink = (num, msg) => 'https://wa.me/' + num + (msg ? '?text=' + enc(msg) : '');
  const faqList = $('#faqList');
  CONFIG.faq.forEach((f, i) => {
    const body = h('div', { class: 'panel-inner' }, f.a.map(t => h('p', { text: t })));
    if (f.kind === 'dress') { const ul = h('ul', { class: 'swatches mini' }); mkSwatches(ul); body.append(ul); }
    if (f.kind === 'contact') {
      const p0 = CONFIG.contact.phones;
      body.append(h('p', { class: 'faq-contact' }, h('strong', { text: CONFIG.contact.coordinator + ': ' }),
        p0.map((n, k) => [k ? ' / ' : '', h('a', { href: telHref(n), text: n })]),
        ' \u00B7 ', h('a', { href: waLink(CONFIG.contact.whatsapp), target: '_blank', rel: 'noopener', text: 'WhatsApp' })));
    }
    if (f.kind === 'goc') body.append(h('p', {}, h('a', { class: 'btn btn-wa', href: waLink(CONFIG.goc.whatsapp, CONFIG.goc.message), target: '_blank', rel: 'noopener', text: 'Chat with us on WhatsApp' })));
    const btn = h('button', { type: 'button', class: 'faq-q', id: 'fq' + i, 'aria-expanded': 'false', 'aria-controls': 'fp' + i }, h('span', { text: f.q }), h('span', { class: 'plus', 'aria-hidden': 'true' }));
    const panel = h('div', { class: 'faq-a', id: 'fp' + i, role: 'region', 'aria-labelledby': 'fq' + i }, body);
    panel.style.height = '0px';
    faqList.append(h('div', { class: 'faq-item reveal' }, h('h3', {}, btn), panel));
  });
  faqList.addEventListener('click', e => {
    const btn = e.target.closest('.faq-q'); if (!btn) return;
    const open = btn.getAttribute('aria-expanded') === 'true';
    $$('.faq-q', faqList).forEach(b => {
      const p = document.getElementById(b.getAttribute('aria-controls')); const should = (b === btn) && !open;
      b.setAttribute('aria-expanded', should); p.style.height = should ? p.firstElementChild.offsetHeight + 'px' : '0px';
    });
  });
  window.addEventListener('resize', () => $$('.faq-q[aria-expanded="true"]').forEach(b => { const p = document.getElementById(b.getAttribute('aria-controls')); p.style.height = p.firstElementChild.offsetHeight + 'px'; }));

  const vend = $('#vendorList');
  CONFIG.vendors.forEach(v => vend.append(h('li', {}, h('span', { class: 'v-role caps', text: v.role }),
    v.url ? h('a', { class: 'v-name', href: v.url, target: '_blank', rel: 'noopener', text: v.name }) : h('span', { class: 'v-name', text: v.name }))));

  if (CONFIG.gifts.accountNumber) { $('#gifts').hidden = false; }
  $('#copyAcct').addEventListener('click', async () => {
    const t = CONFIG.gifts.accountNumber; let ok = false;
    try { await navigator.clipboard.writeText(t); ok = true; } catch (e) {
      const ta = h('textarea', { 'aria-hidden': 'true', style: 'position:fixed;opacity:0' }); ta.value = t; document.body.append(ta); ta.select();
      try { ok = document.execCommand('copy'); } catch (e2) { ok = false; } ta.remove();
    }
    toast(ok ? 'Account number copied' : 'Could not copy. Please copy it manually.');
  });

  const fp = $('#footPhoto'); const fg = CONFIG.gallery.find(x => x.id === CONFIG.footer.photo) || CONFIG.gallery[0];
  fp.src = 'assets/' + fg.id + '-sm.webp'; fp.alt = CONFIG.footer.photoAlt; fp.width = fg.w; fp.height = fg.h;
  if (CONFIG.footer.photoCredit) { const pc = $('#photoCredit'); pc.textContent = CONFIG.footer.photoCredit; pc.hidden = false; }
  $('#shareWa').href = 'https://wa.me/?text=' + enc(CONFIG.share.text + ' ' + siteUrl());

  let toastTimer;
  function toast(msg) { const t = $('#toastMsg'); t.textContent = msg; t.classList.add('show'); clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('show'), 2600); }

  /* ---------- countdown + calendar ---------- */
  const T0 = new Date(CONFIG.events[0].startISO).getTime();
  const lastEv = CONFIG.events[CONFIG.events.length - 1];
  const TEND = new Date(lastEv.startISO).getTime() + lastEv.durationMin * 60000;
  const cd = $('#cd'), cdMsg = $('#cdMsg'), nums = {}; $$('.cd-num').forEach(n => nums[n.dataset.unit] = n);
  $('#cdTz').textContent = 'Counting down to ' + CONFIG.events[0].timeLabel + ' ' + CONFIG.date.tzLabel + ' on ' + CONFIG.date.short;
  let cdFirst = true;
  function setNum(el, v) {
    if (el.textContent === v) return; el.textContent = v;
    if (!cdFirst && !reduced) { el.classList.remove('flip'); void el.offsetWidth; el.classList.add('flip'); }
  }
  function tick() {
    const now = Date.now();
    if (now < T0) {
      cd.hidden = false; cdMsg.hidden = true; $('#cdTz').hidden = false;
      let s = Math.floor((T0 - now) / 1000); const d = Math.floor(s / 86400); s -= d * 86400; const hh = Math.floor(s / 3600); s -= hh * 3600; const m = Math.floor(s / 60); s -= m * 60;
      const p = n => String(n).padStart(2, '0'); setNum(nums.d, p(d)); setNum(nums.h, p(hh)); setNum(nums.m, p(m)); setNum(nums.s, p(s));
      cd.setAttribute('aria-label', d + ' days, ' + hh + ' hours, ' + m + ' minutes and ' + s + ' seconds to go');
    } else {
      cd.hidden = true; $('#cdTz').hidden = true; cdMsg.hidden = false;
      cdMsg.textContent = now < TEND ? 'Today is the day! The celebration has begun.' : 'We are married!';
    }
    cdFirst = false;
  }
  tick(); setInterval(tick, 1000);

  const gcalDate = d => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  const evWindow = ev => { const s = new Date(ev.startISO); return [s, new Date(s.getTime() + ev.durationMin * 60000)]; };
  const evTitle = ev => ev.name + ' of ' + CONFIG.couple.short;
  const evDesc = ev => evTitle(ev) + '. ' + CONFIG.card.strictly + '. RSVP: ' + CONFIG.contact.phones.join(' / ');
  const evLoc = ev => ev.venue + ', ' + ev.address;
  const gcalLink = ev => { const [s, e] = evWindow(ev); return 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' + enc(evTitle(ev)) + '&dates=' + gcalDate(s) + '/' + gcalDate(e) + '&details=' + enc(evDesc(ev)) + '&location=' + enc(evLoc(ev)) + '&ctz=' + enc(CONFIG.date.tz); };
  const icsEsc = s => String(s).replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n');
  function icsFold(line) { const out = []; while (line.length > 74) { out.push(line.slice(0, 74)); line = ' ' + line.slice(74); } out.push(line); return out.join('\r\n'); }
  function buildICS() {
    const L = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//' + icsEsc(CONFIG.couple.short) + ' Wedding//EN', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH'];
    CONFIG.events.forEach(ev => {
      const [s, e] = evWindow(ev);
      L.push('BEGIN:VEVENT', 'UID:' + ev.id + '-' + gcalDate(s) + '@wedding-invitation', 'DTSTAMP:' + gcalDate(new Date()), 'DTSTART:' + gcalDate(s), 'DTEND:' + gcalDate(e),
        'SUMMARY:' + icsEsc(evTitle(ev)), 'LOCATION:' + icsEsc(evLoc(ev)), 'DESCRIPTION:' + icsEsc(evDesc(ev)),
        'BEGIN:VALARM', 'TRIGGER:-P1D', 'ACTION:DISPLAY', 'DESCRIPTION:Tomorrow: ' + icsEsc(evTitle(ev)), 'END:VALARM', 'END:VEVENT');
    });
    L.push('END:VCALENDAR'); return L.map(icsFold).join('\r\n') + '\r\n';
  }
  const calBtns = $('#calBtns');
  CONFIG.events.forEach(ev => calBtns.append(h('a', { class: 'btn btn-primary', href: gcalLink(ev), target: '_blank', rel: 'noopener', 'data-cal': 'google' }, svgIcon(ICON.cal, 'btn-ic'), 'Google Calendar: ' + ev.name)));
  calBtns.append(h('button', { type: 'button', class: 'btn btn-ghost-dark', 'data-cal': 'ics', onclick: () => {
    const blob = new Blob([buildICS()], { type: 'text/calendar;charset=utf-8' }); const url = URL.createObjectURL(blob);
    const a = h('a', { href: url, download: CONFIG.couple.short.replace(/[^A-Za-z0-9]+/g, '-') + '-Wedding.ics' }); document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 4000);
  } }, svgIcon(ICON.cal, 'btn-ic'), 'Apple / Outlook calendar (.ics)'));

  /* ---------- music ---------- */
  const muteBtn = $('#muteBtn');
  const audio = new Audio(); audio.loop = true; audio.preload = 'none'; audio.volume = 0;
  let muted = store.get('de26_muted') === '1', playing = false, fadeTimer = null;
  function setMuteUI() {
    const on = playing && !muted; muteBtn.classList.toggle('is-off', !on);
    muteBtn.setAttribute('aria-label', on ? 'Mute music' : 'Turn music on');
  }
  function fadeTo(target, ms, done) {
    clearInterval(fadeTimer); const start = audio.volume, t0 = performance.now();
    fadeTimer = setInterval(() => {
      const k = Math.min(1, (performance.now() - t0) / ms); audio.volume = Math.max(0, Math.min(1, start + (target - start) * k));
      if (k >= 1) { clearInterval(fadeTimer); if (done) done(); }
    }, 50);
  }
  function startMusic() {
    if (muted) { setMuteUI(); return; }
    if (!audio.src) audio.src = CONFIG.music.src;
    audio.play().then(() => { playing = true; setMuteUI(); fadeTo(CONFIG.music.volume, 2200); }).catch(() => { playing = false; setMuteUI(); });
  }
  muteBtn.addEventListener('click', () => {
    if (playing && !muted) { muted = true; store.set('de26_muted', '1'); fadeTo(0, 400, () => audio.pause()); playing = false; setMuteUI(); }
    else { muted = false; store.set('de26_muted', '0'); startMusic(); }
  });
  setMuteUI();

  /* ---------- seal artwork (built once, used in the intro) ---------- */
  function sealSVG() {
    const N = 36, pts = []; for (let i = 0; i < 360; i += 2) { const a = i * Math.PI / 180, r = 46.5 + 2.2 * Math.cos(N * a); pts.push((50 + r * Math.cos(a)).toFixed(2) + ',' + (50 + r * Math.sin(a)).toFixed(2)); }
    let leaves = ''; for (let i = 0; i < 24; i++) { const a = i * 15; leaves += '<ellipse cx="50" cy="19.5" rx="2.5" ry="5.2" transform="rotate(' + a + ' 50 50) rotate(' + (i % 2 ? 24 : -24) + ' 50 19.5)" fill="#8a6620" fill-opacity=".85"/>'; }
    return '<svg viewBox="0 0 100 100" aria-hidden="true" focusable="false"><defs><radialGradient id="sg" cx="35%" cy="28%" r="85%"><stop offset="0" stop-color="#f8e3a0"/><stop offset=".5" stop-color="#d6ab4b"/><stop offset="1" stop-color="#94701f"/></radialGradient></defs>'
      + '<polygon points="' + pts.join(' ') + '" fill="url(#sg)" stroke="#8a6620" stroke-width=".8"/><circle cx="50" cy="50" r="39" fill="none" stroke="#7b5a17" stroke-width="1" opacity=".8"/><circle cx="50" cy="50" r="37" fill="none" stroke="#fbe9b0" stroke-width=".6" opacity=".7"/>'
      + leaves + '<circle cx="50" cy="50" r="22.5" fill="url(#sg)" stroke="#8a6620" stroke-width=".8"/>'
      + '<text x="50" y="54.5" text-anchor="middle" font-family="Cinzel,Georgia,serif" font-weight="700" font-size="15" fill="#4a2a0c">' + CONFIG.couple.sealA + ' &amp; ' + CONFIG.couple.sealB + '</text></svg>';
  }
  $$('.seal-half').forEach(s => { s.innerHTML = sealSVG(); });

  /* ---------- intro (envelope) ---------- */
  const intro = $('#intro'), page = $('#page'), root = document.documentElement;
  const sealBtn = $('#sealBtn'), envelope = $('#envelope'), flap = $('#envFlap'), flapWrap = $('#flapWrap'), envCard = $('#envCard'), stage = $('#envStage');
  let introDone = false, opening = false;

  function lockPage() { root.classList.add('locked'); page.inert = true; page.setAttribute('aria-hidden', 'true'); }
  function unlockPage() { root.classList.remove('locked'); page.inert = false; page.removeAttribute('aria-hidden'); }
  function finishIntro() {
    if (introDone) return; introDone = true; intro.remove(); unlockPage(); root.classList.add('ready');
    const main = $('#main'); main.focus({ preventScroll: true });
    $$('img[data-src]').forEach(i => { i.src = i.dataset.src; });
    startHero();
  }
  async function fadeOutIntro(ms) { const a = intro.animate([{ opacity: 1 }, { opacity: 0 }], { duration: ms, fill: 'forwards', easing: 'ease' }); await a.finished; }
  function sparkle() {
    const box = $('#sparks'); for (let i = 0; i < 16; i++) {
      const s = h('i', { class: 'spark' }); box.append(s); const a = (i / 16) * Math.PI * 2 + Math.random() * .4, d = 50 + Math.random() * 60;
      s.animate([{ transform: 'translate(-50%,-50%) scale(.2)', opacity: 1 }, { transform: 'translate(calc(-50% + ' + (Math.cos(a) * d) + 'px),calc(-50% + ' + (Math.sin(a) * d) + 'px)) scale(1)', opacity: 1, offset: .5 }, { transform: 'translate(calc(-50% + ' + (Math.cos(a) * d * 1.3) + 'px),calc(-50% + ' + (Math.sin(a) * d * 1.3 + 14) + 'px)) scale(.1)', opacity: 0 }], { duration: 750, easing: 'ease-out', fill: 'forwards' });
    }
  }
  async function openEnvelope(viaSkip) {
    if (opening || introDone) return; opening = true; startMusic();
    $('#tapHint').style.cssText = 'animation:none;opacity:0'; sealBtn.disabled = true; $('#skipBtn').hidden = true;
    if (reduced || viaSkip) { await fadeOutIntro(reduced ? 450 : 320); return finishIntro(); }
    const A = (el, kf, o) => el.animate(kf, Object.assign({ fill: 'forwards' }, o));
    const halves = $$('.seal-half', sealBtn);
    await A(sealBtn, [{ transform: 'scale(1)' }, { transform: 'scale(.9)' }], { duration: 150, easing: 'ease-out' }).finished;
    sparkle();
    A(halves[0], [{ transform: 'none', opacity: 1 }, { transform: 'translate(-26%,10%) rotate(-16deg)', opacity: 0 }], { duration: 650, easing: 'ease-in' });
    A(halves[1], [{ transform: 'none', opacity: 1 }, { transform: 'translate(26%,12%) rotate(16deg)', opacity: 0 }], { duration: 650, easing: 'ease-in' });
    await sleep(160);
    A(flap, [{ transform: 'rotateX(0deg)' }, { transform: 'rotateX(180deg)' }], { duration: 850, easing: 'cubic-bezier(.45,0,.2,1)' });
    setTimeout(() => { flapWrap.style.zIndex = '1'; }, 420);
    await sleep(760);
    const rise = envelope.offsetHeight * 0.64;
    A(envCard, [{ transform: 'translateY(0)' }, { transform: 'translateY(' + (-rise) + 'px)' }], { duration: 760, easing: 'cubic-bezier(.3,.7,.2,1)' });
    await sleep(820);
    // fly the photo card to fill the screen (aspect-ratio aware)
    const r = envCard.getBoundingClientRect(), w = envCard.offsetWidth, hgt = envCard.offsetHeight;
    const s = Math.min(innerWidth * 0.94 / w, innerHeight * 0.8 / hgt);
    envCard.getAnimations().forEach(a => a.cancel());
    intro.append(envCard);
    Object.assign(envCard.style, { position: 'fixed', left: r.left + 'px', top: r.top + 'px', margin: '0', width: w + 'px', zIndex: '6' });
    const dx = innerWidth / 2 - (r.left + w / 2), dy = innerHeight / 2 - (r.top + hgt / 2);
    A(envCard, [{ transform: 'none' }, { transform: 'translate(' + dx + 'px,' + dy + 'px) scale(' + s + ')' }], { duration: 1000, easing: 'cubic-bezier(.62,0,.25,1)' });
    await sleep(160);
    A(stage, [{ transform: 'translateY(0)', opacity: 1 }, { transform: 'translateY(105vh)', opacity: 0 }], { duration: 900, easing: 'cubic-bezier(.5,0,.9,.4)' });
    await sleep(860);
    await fadeOutIntro(700);
    finishIntro();
  }
  sealBtn.addEventListener('click', () => openEnvelope(false));
  $('#skipBtn').addEventListener('click', () => openEnvelope(true));

  /* ---------- hero slider ---------- */
  const heroWrap = $('#heroSlides'), heroDots = $('#heroDots');
  let heroIdx = 0, heroSlides = [], heroTimer = null, heroHover = false;
  (function buildHero() {
    const first = $('.slide', heroWrap); first.firstElementChild.style.objectPosition = CONFIG.hero.slides[0].pos; heroSlides.push(first);
    CONFIG.hero.slides.slice(1).forEach(s => {
      const img = h('img', { width: s.w, height: s.h, alt: s.alt, decoding: 'async', 'data-src': s.src }); img.style.objectPosition = s.pos;
      const d = h('div', { class: 'slide' }, img); heroWrap.append(d); heroSlides.push(d);
    });
    CONFIG.hero.slides.forEach((_, i) => heroDots.append(h('span', { class: i === 0 ? 'on' : '' })));
  })();
  function heroGo(i) {
    heroSlides[heroIdx].classList.remove('is-active'); heroDots.children[heroIdx].classList.remove('on');
    heroIdx = i % heroSlides.length; heroSlides[heroIdx].classList.add('is-active'); heroDots.children[heroIdx].classList.add('on');
  }
  function startHero() {
    heroSlides.slice(1).forEach(d => { const im = d.firstElementChild; if (im.dataset.src) { im.src = im.dataset.src; im.removeAttribute('data-src'); } });
    heroWrap.addEventListener('pointerenter', () => { heroHover = true; }); heroWrap.addEventListener('pointerleave', () => { heroHover = false; });
    clearInterval(heroTimer);
    heroTimer = setInterval(async () => {
      if (document.hidden || heroHover || introDone === false) return;
      const next = heroSlides[(heroIdx + 1) % heroSlides.length].firstElementChild;
      try { await next.decode(); } catch (e) { /* still show it */ }
      heroGo(heroIdx + 1);
    }, CONFIG.hero.intervalMs * (reduced ? 1.4 : 1));
  }

  /* ---------- scroll reveal ---------- */
  const reveals = $$('.reveal');
  if (!('IntersectionObserver' in window) || reduced) reveals.forEach(e => e.classList.add('in'));
  else {
    const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }), { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    reveals.forEach(e => io.observe(e));
  }

  /* =====================================================================
     RSVP + personal QR pass
     ===================================================================== */
  const form = $('#rsvpForm'), result = $('#rsvpResult'), welcome = $('#welcomeBack');
  const fName = $('#rName'), fPhone = $('#rPhone'), fGuests = $('#rGuests'), fMsg = $('#rMsg');
  const PASS_KEY = 'de26_pass';
  $('#rsvpLead').textContent = CONFIG.rsvp.lead;
  if (guest) fName.value = guest;
  for (let i = 1; i <= CONFIG.rsvp.maxGuests; i++) fGuests.append(h('option', { value: i, text: i === 1 ? '1 (just me)' : String(i) }));
  const evPick = $('#eventsPickList');
  CONFIG.events.forEach(ev => evPick.append(h('label', { class: 'chk' }, h('input', { type: 'checkbox', name: 'events', value: ev.id, checked: true }), h('span', { text: ev.name + ' (' + ev.timeLabel + ')' }))));
  const attVal = () => { const c = $('input[name="attending"]:checked', form); return c ? c.value : ''; };
  function syncForm() {
    const a = attVal(); $('#eventsPick').hidden = a !== 'yes'; $('#guestsField').hidden = a === 'no';
    $('#waRsvp').href = waLink(CONFIG.contact.whatsapp, waMessage());
  }
  function waMessage() {
    const n = fName.value.trim() || 'a guest', a = attVal(), g = fGuests.value;
    let m = 'Hello! I am ' + n + '. ';
    m += a === 'yes' ? 'I will be attending the wedding of ' : a === 'no' ? 'Sadly I will not be able to attend the wedding of ' : 'I would like to RSVP for the wedding of ';
    m += CONFIG.couple.short + ' on ' + CONFIG.date.short + '.';
    if (a === 'yes') m += ' Number of guests: ' + g + '.';
    return m;
  }
  form.addEventListener('input', syncForm); form.addEventListener('change', syncForm); syncForm();
  $('#callRsvp').href = telHref(CONFIG.contact.phones[0]); $('#callRsvp').textContent = 'Call to RSVP: ' + CONFIG.contact.phones[0];
  if (CONFIG.contact.phones[1]) $('#callOther').append('Or call ', h('a', { href: telHref(CONFIG.contact.phones[1]), text: CONFIG.contact.phones[1] }));

  const setErr = (input, id, msg) => { const p = document.getElementById(id); p.textContent = msg || ''; if (input) { if (msg) input.setAttribute('aria-invalid', 'true'); else input.removeAttribute('aria-invalid'); } return !msg; };
  function validate() {
    const bad = [];
    if (!setErr(fName, 'eName', fName.value.trim().length < 2 ? 'Please enter your full name.' : '')) bad.push(fName);
    const ph = fPhone.value.replace(/[\s\-().]/g, '');
    if (!setErr(fPhone, 'ePhone', /^\+?\d{7,15}$/.test(ph) ? '' : 'Please enter a valid phone number, for example 08012345678.')) bad.push(fPhone);
    if (!setErr(null, 'eAtt', attVal() ? '' : 'Please choose one option.')) bad.push($('input[name="attending"]', form));
    const evs = $$('input[name="events"]:checked', form);
    if (!setErr(null, 'eEvents', (attVal() === 'yes' && !evs.length) ? 'Please choose at least one celebration.' : '')) bad.push($('input[name="events"]', form));
    return bad;
  }

  const ALPHA = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';      // no I, L, O, 0, 1 (easy to read aloud)
  function newTicketId() {
    const a = new Uint8Array(8); (window.crypto || window.msCrypto).getRandomValues(a);
    return CONFIG.rsvp.ticketPrefix + '-' + Array.from(a, v => ALPHA[v % ALPHA.length]).join('');
  }
  const prettyCode = id => { const [p, c] = id.split('-'); return p + '-' + c.slice(0, 4) + '-' + c.slice(4); };

  function loadScript(src) {
    return new Promise((res, rej) => { if (window.qrcode) return res(); const s = h('script', { src }); s.onload = res; s.onerror = () => rej(new Error('load failed')); document.head.append(s); });
  }
  function qrCanvas(text, targetPx) {
    const qr = window.qrcode(0, 'M'); qr.addData(text); qr.make();
    const n = qr.getModuleCount(), quiet = 4, cell = Math.max(2, Math.floor(targetPx / (n + quiet * 2))), size = cell * (n + quiet * 2);
    const c = document.createElement('canvas'); c.width = c.height = size; const x = c.getContext('2d');
    x.fillStyle = '#fff'; x.fillRect(0, 0, size, size); x.fillStyle = '#2a140c';
    for (let r = 0; r < n; r++) for (let q = 0; q < n; q++) if (qr.isDark(r, q)) x.fillRect((q + quiet) * cell, (r + quiet) * cell, cell, cell);
    return c;
  }
  async function passImage(pass) {
    try { await Promise.all(['700 30px Cinzel', '70px "Great Vibes"', '500 30px "Cormorant Garamond"'].map(f => document.fonts.load(f))); } catch (e) { /* fallbacks */ }
    const W = 720, H = 1170, c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d');
    x.fillStyle = '#fbf3df'; x.fillRect(0, 0, W, H);
    x.strokeStyle = '#c9a24b'; x.lineWidth = 3; x.strokeRect(24, 24, W - 48, H - 48); x.lineWidth = 1; x.strokeRect(36, 36, W - 72, H - 72);
    x.fillStyle = '#7a1626'; x.fillRect(24, 24, W - 48, 10);
    x.textAlign = 'center'; x.textBaseline = 'alphabetic';
    const cap = (t, y, size, col, ls) => { x.font = '600 ' + size + 'px Cinzel, Georgia, serif'; x.fillStyle = col; try { x.letterSpacing = (ls || 0) + 'px'; } catch (e) { /* ignore */ } x.fillText(t, W / 2, y); try { x.letterSpacing = '0px'; } catch (e) { /* ignore */ } };
    cap('YOU ARE INVITED', 104, 22, '#7a1626', 6);
    x.font = '74px "Great Vibes", "Snell Roundhand", cursive'; x.fillStyle = '#8a6a22'; x.fillText(CONFIG.couple.bride.hero, W / 2, 196); x.fillText('&  ' + CONFIG.couple.groom.hero, W / 2, 270);
    x.font = '500 30px "Cormorant Garamond", Georgia, serif'; x.fillStyle = '#4a2a1a'; x.fillText(CONFIG.date.long, W / 2, 330);
    const q = qrCanvas(pass.ticketId, 400); x.imageSmoothingEnabled = false; x.drawImage(q, (W - q.width) / 2, 352, q.width, q.height);
    const yb = 352 + q.height + 50;
    cap(prettyCode(pass.ticketId), yb, 34, '#7a1626', 3);
    x.font = '600 34px "Cormorant Garamond", Georgia, serif'; x.fillStyle = '#2a140c'; x.fillText(pass.name, W / 2, yb + 58);
    x.font = '500 28px "Cormorant Garamond", Georgia, serif'; x.fillStyle = '#4a2a1a'; x.fillText('Admits ' + pass.guests + (pass.guests === 1 ? ' guest' : ' guests'), W / 2, yb + 98);
    let y = yb + 148; pass.events.forEach(n => { const ev = CONFIG.events.find(e => e.name === n); x.font = '500 26px "Cormorant Garamond", Georgia, serif'; x.fillText(n + (ev ? '  \u00B7  ' + ev.timeLabel : ''), W / 2, y); y += 36; });
    cap('PLEASE PRESENT THIS PASS AT THE ENTRANCE', H - 96, 15, '#7a1626', 2.5);
    x.font = 'italic 500 24px "Cormorant Garamond", Georgia, serif'; x.fillStyle = '#8a6a22'; x.fillText(CONFIG.card.strictly, W / 2, H - 62);
    return c;
  }
  async function renderPass(host, pass) {
    host.append(h('p', { class: 'pass-kicker caps', text: 'Your personal entry pass' }));
    try {
      await loadScript('assets/qrcode.min.js');
      const cv = qrCanvas(pass.ticketId, 300); cv.className = 'qr'; cv.setAttribute('role', 'img'); cv.setAttribute('aria-label', 'QR code for pass ' + prettyCode(pass.ticketId));
      host.append(h('div', { class: 'qr-wrap' }, cv));
    } catch (e) { host.append(h('p', { class: 'err', text: 'The QR image could not be loaded. Your pass code is below: please screenshot this page.' })); }
    host.append(h('p', { class: 'pass-code', text: prettyCode(pass.ticketId) }),
      h('p', { class: 'pass-name', text: pass.name + ' \u00B7 admits ' + pass.guests }),
      h('p', { class: 'pass-ev', text: pass.events.join(' \u00B7 ') }));
    const row = h('div', { class: 'btn-row' });
    row.append(h('button', { type: 'button', class: 'btn btn-primary', id: 'passSave', onclick: async () => {
      const c = await passImage(pass); c.toBlob(b => { const u = URL.createObjectURL(b); const a = h('a', { href: u, download: 'QR-Pass-' + pass.ticketId + '.png' }); document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 4000); }, 'image/png');
    } }, 'Save pass as image'));
    if (navigator.share) row.append(h('button', { type: 'button', class: 'btn btn-ghost-dark', id: 'passShare', onclick: async () => {
      try {
        const c = await passImage(pass), blob = await new Promise(r => c.toBlob(r, 'image/png')), file = new File([blob], 'QR-Pass-' + pass.ticketId + '.png', { type: 'image/png' });
        if (navigator.canShare && navigator.canShare({ files: [file] })) await navigator.share({ files: [file], title: 'My wedding QR pass' });
        else await navigator.share({ title: 'My wedding QR pass', text: 'My pass code: ' + prettyCode(pass.ticketId) });
      } catch (e) { /* cancelled */ }
    } }, 'Share'));
    host.append(row, h('p', { class: 'small', text: 'Take a screenshot or save the image. Show this QR code at the entrance.' }));
  }
  function tickSVG() { const s = document.createElement('div'); s.className = 'check'; s.innerHTML = '<svg viewBox="0 0 52 52" aria-hidden="true"><circle class="c" cx="26" cy="26" r="24" fill="none"/><path class="t" fill="none" d="M14 27l8 8 16-17"/></svg>'; return s; }
  async function showResult(pass) {
    form.hidden = true; welcome.hidden = true; result.hidden = false; result.replaceChildren();
    const first = pass.name.split(' ')[0];
    result.append(tickSVG());
    if (pass.attending === 'Yes') {
      result.append(h('h3', { class: 'res-title', text: 'Thank you, ' + first + '!' }), h('p', { text: 'Your RSVP has been received. We cannot wait to celebrate with you.' }));
      await renderPass(result, pass);
    } else {
      result.append(h('h3', { class: 'res-title', text: 'We will miss you, ' + first }), h('p', { text: 'Thank you for letting us know. You will be in our hearts on the day.' }));
    }
    result.append(h('button', { type: 'button', class: 'btn btn-ghost-dark', onclick: () => { result.hidden = true; form.hidden = false; form.reset(); fName.value = guest || ''; syncForm(); } }, 'Send another RSVP'));
    result.focus({ preventScroll: true }); result.scrollIntoView({ block: 'center', behavior: reduced ? 'auto' : 'smooth' });
  }
  form.addEventListener('submit', async e => {
    e.preventDefault(); const note = $('#rsvpFormNote'); note.textContent = ''; note.classList.remove('bad');
    const bad = validate(); if (bad.length) { bad[0].focus(); return; }
    if (form.elements.website.value) { form.hidden = true; result.hidden = false; result.replaceChildren(tickSVG(), h('h3', { class: 'res-title', text: 'Thank you!' })); return; }   // honeypot: bots see a fake success
    if (!CONFIG.rsvp.endpoint) { note.classList.add('bad'); note.textContent = 'Online RSVP is not switched on yet. Please use the WhatsApp or Call buttons just below to let us know. Thank you!'; return; }
    const attending = attVal() === 'yes';
    const pass = {
      ticketId: newTicketId(), name: fName.value.trim().replace(/\s+/g, ' '), phone: fPhone.value.trim(), attending: attending ? 'Yes' : 'No',
      guests: attending ? Math.min(CONFIG.rsvp.maxGuests, Math.max(1, parseInt(fGuests.value, 10) || 1)) : 0,
      events: attending ? $$('input[name="events"]:checked', form).map(i => CONFIG.events.find(v => v.id === i.value).name) : [],
      message: fMsg.value.trim(), submittedAt: new Date().toISOString()
    };
    const btn = $('#rsvpSubmit'); btn.disabled = true; btn.textContent = 'Sending...';
    try {
      await fetch(CONFIG.rsvp.endpoint, { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(Object.assign({}, pass, { events: pass.events.join(', '), website: '' })), keepalive: true });
    } catch (err) {
      btn.disabled = false; btn.textContent = 'Send my RSVP'; note.classList.add('bad'); note.textContent = 'We could not send your RSVP. Please check your connection and try again, or use the WhatsApp button below.'; return;
    }
    btn.disabled = false; btn.textContent = 'Send my RSVP';
    store.set(PASS_KEY, JSON.stringify(pass)); showResult(pass);
  });
  /* ---------- start ---------- */
  if (noIntro) finishIntro();
  else { lockPage(); setTimeout(() => sealBtn.focus({ preventScroll: true }), 50); }

  try { const saved = JSON.parse(store.get(PASS_KEY) || 'null'); if (saved && saved.ticketId) { welcome.hidden = false; $('#viewPassBtn').addEventListener('click', () => showResult(saved)); $('#rsvpAgainBtn').addEventListener('click', () => { welcome.hidden = true; }); } } catch (e) { /* ignore */ }
})();
