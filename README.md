# Ene-Emi & Daboikiabo: wedding invitation website

Saturday 26th December 2026, Port Harcourt. Plain HTML, CSS and JavaScript. No build step.

## 1. What is in this folder
| File | What it is |
|---|---|
| `index.html` | The page (structure and link-preview tags) |
| `styles.css` | Colours (top of file) and all styling |
| `script.js` | **CONFIG at the top holds every name, date, venue, story line, number and setting.** Edit only that part. |
| `google-apps-script.gs` | Backend for your Google Sheet (RSVPs, QR passes, check-in) |
| `checkin/` | Private staff page that scans guests' QR passes at the door |
| `assets/` | Photos (`p1`..`p8` + `-sm` thumbnails), florals, `music.mp3`, `og-image-2.jpg`, icons, `qrcode.min.js` (MIT licence) |

## 2. Editing text
Open `script.js`, change values inside `CONFIG`, save, upload again. Photos: replace the file in `assets/` keeping the same name (WebP, thumbnails are `-sm`).

## 3. Still to fill / decide
- **Gifts**: fill `gifts.bank`, `gifts.accountName`, `gifts.accountNumber` in CONFIG. The Gifts section appears only once the account number is filled.
- **Parking / Accommodation** answers in `faq` are placeholders pointing guests to your coordinator. Replace with real details.
- **Hashtag** `#DE2026`, the **toast** lines, the story closing line and event lengths (3h / 5h, used for calendar entries) are my suggestions. Change freely.
- Confirm the two **map addresses** by pasting each address exactly as Google Maps shows it into `mapQuery` (or paste a share link in `mapsUrl`).
- Optional photographer credit: `footer.photoCredit` (watermarks were cropped out of the photos).

## 4. RSVP + QR pass: Google Sheet setup
1. Create a Google Sheet. Menu **Extensions > Apps Script**.
2. Delete the sample code and paste all of `google-apps-script.gs`.
3. Change `CHECKIN_KEY` near the top to a secret passcode only your door team knows.
4. **Deploy > New deployment > Web app**. Execute as: *Me*. Who has access: *Anyone*. Copy the Web app URL.
5. Paste that URL into `rsvp.endpoint` in `script.js` (already done for the address you sent).
6. Submit a real test RSVP on the live site: a row appears in the **RSVPs** sheet with a Ticket ID.
7. After **any** change to the script: Deploy > Manage deployments > edit > **New version** > Deploy.

How the pass works: a guest who accepts gets a unique code like `DE26-ABCD-EFGH` and a QR of it, shown on screen, saveable as an image, and remembered on their phone ("View my QR pass"). The same code is saved in the sheet. Declined RSVPs get no QR. Repeat phone numbers are flagged in the Note column.

## 5. Check-in on the day
- Open `https://gocportfolio.github.io/ED2026/checkin/` on a phone (it needs https). Enter the `CHECKIN_KEY` once.
- Tap **Start camera**, scan a guest's QR. It shows green VALID with "ADMIT n GUESTS", then tap **Confirm check-in**. A second scan of the same pass shows an orange "already checked in" warning. Unknown codes show red.
- No camera? Type the code, or search the code in the Google Sheet (columns *Checked in* and *Checked in at* fill automatically).
- Do not share the check-in link or passcode with guests.

## 6. Link preview (WhatsApp, Facebook)
Already set to `https://gocportfolio.github.io/ED2026/`. The 4 places that carry the address are in `index.html` (`canonical`, `og:url`, `og:image`, `twitter:image`) plus `site.url` in `script.js`. If you move to a custom domain, update those. To refresh an old preview, rename `og-image-2.jpg` (e.g. `og-image-3.jpg`, update the two image lines) or share the link with `?v=2`, then use the Facebook Sharing Debugger and click **Scrape Again**.

## 7. Music
`assets/music.mp3` is the file you supplied, re-compressed (mono, 48 kbps, about 1.5 MB). Make sure you hold the right to use the song. To swap: `ffmpeg -i song.mp3 -b:a 48k -ac 1 assets/music.mp3`.

## 8. Hosting on GitHub Pages
Upload everything in this folder to the repository root (`main` branch), then Settings > Pages > Deploy from branch > `main` / root. For Netlify, drag the folder onto the Netlify dashboard. For a custom domain add an `A`/`CNAME` record as your host instructs, then update the 4 addresses above.

## 9. Personal guest links
`https://gocportfolio.github.io/ED2026/?guest=Mr%20and%20Mrs%20Obi` greets the guest by name on the envelope and card and pre-fills their RSVP name (spaces as `%20`, `&` as `%26`). `?nointro` skips the envelope (for testing).
