# Indukrishna & Nithin — Wedding Invitation

Static site (HTML + CSS + JavaScript + GSAP). No build step.

**Thursday, 21 January 2027** · Reception 10:30 AM · Muhurtham 11:45 AM – 12:10 PM
Al Saj Convention Centre, Nemom, Karakkamandapam, Thiruvananthapuram

## Preview on your computer

    cd indukrishna-nithin
    python3 -m http.server 8000
    # open http://localhost:8000

## Deploy to Vercel

Import the folder as a new project (Framework preset: Other, no build command), or run `npx vercel --prod` inside it.

The share-preview tags assume `https://indukrishna-nithin.vercel.app/`. If your address differs, replace it everywhere:

    grep -rl "indukrishna-nithin.vercel.app" . | xargs sed -i 's#indukrishna-nithin.vercel.app#YOUR-DOMAIN#g'

(On macOS use `sed -i ''`.)

## Editing details

`js/config.js` holds names, times, venue, map link, families, phone, compliments, photos and RSVP.
`index.html` carries the same text as a fallback and holds the headings, messages and share tags, so change it there too.

## Adding photos

Put each file in place, then set its path under `media` in `js/config.js`. Empty entries stay hidden.

| File | Shown as | Shape |
|---|---|---|
| assets/couple/groom.webp | Gallery: The Groom | 4:5 |
| assets/couple/bride.webp | Gallery: The Bride | 4:5 |
| assets/couple/couple-01.webp | Gallery | 4:5 |
| assets/couple/couple-02.webp | Gallery | 3:2 |
| assets/couple/couple-03.webp | Gallery | 4:5 |
| assets/couple/our-moments.webp | Our Moments (already added) | 9:16 |
| assets/venue/venue.webp | Venue card | 16:9 |

The couple illustration is `assets/art/couple-illustration.webp` (1000×1025, transparent). Overwrite it to change it.

## Colour Code

Hidden. Edit the swatches in `index.html`, then set `sections.colourCode: true` in `js/config.js`.

## Connecting RSVP to Google Sheets

1. Create a new **Google Sheet** (e.g. "Wedding RSVPs").
2. In the sheet: **Extensions → Apps Script**.
3. Delete any sample code, paste the entire contents of `google-apps-script/rsvp.gs`, click **Save**.
4. Click **Deploy → New deployment** → gear icon → **Web app**:
   - *Execute as:* **Me**
   - *Who has access:* **Anyone**
   - Click **Deploy** and approve the permission prompts.
5. Copy the **Web app URL** (looks like `https://script.google.com/macros/s/…/exec`).
6. Paste it into `js/config.js`:
   ```js
   rsvp: {
     endpoint: 'https://script.google.com/macros/s/XXXXXXXX/exec',
     maxGuests: 10
   },
   ```
7. Re-upload the site and send a test RSVP. A new **RSVP** tab appears in the sheet with columns:
   Timestamp · Guest Name · Attendance · Number of Guests · Wishes.

The page shows "Thank you … your RSVP has been received" **only** after the script confirms the row was saved. Any failure shows an error and asks the guest to try again.

If you later edit the script, use **Deploy → Manage deployments → Edit → New version** (the URL stays the same).

---

## Music and video

- `assets/audio/wedding-song.mp3`: replace the file to change the track. It starts on Tap to Begin. Publish only audio you may use.
- `assets/video/opening-video.mp4`: 9:16, H.264, no sound. If you replace it, also replace `opening-poster.jpg` with its first frame.
