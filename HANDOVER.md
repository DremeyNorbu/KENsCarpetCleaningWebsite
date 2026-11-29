# Ken's Carpet Cleaning website: handover notes

This folder is the whole website. There is nothing to install and nothing to build: upload the folder to a web host and it works.

## What is in the folder

| File | What it is |
|---|---|
| `index.html` | The page: all the words, prices, phone number and email. |
| `styles.css` | How it looks: colours, sizes, layout. |
| `script.js` | The menu button on phones and the two price estimators. |
| `404.html` | The page people see if they follow a broken link. |
| `assets/` | Logo, photos, icons and fonts. |
| `favicon.ico`, `site.webmanifest`, `robots.txt` | Small files browsers and search engines look for. |
| `CREDITS.md` | Where the photos and fonts came from. |

## Putting it online

Any static web host works. Free options: Netlify, Cloudflare Pages, GitHub Pages, Vercel. With Netlify or Cloudflare Pages you can drag this folder onto their upload page.

1. Create the hosting account in the business's own name and email, so the business owns it.
2. Upload this folder.
3. Register a domain (a `.com.au` name needs an ABN) and connect it in the host's settings. The host switches on HTTPS for you.

## After the domain is connected (three small edits)

Replace `https://www.example.com.au` below with the real address.

1. In `index.html`, find the line `<meta property="og:image" content="assets/og-image.jpg">` and change it to the full address, for example `content="https://www.example.com.au/assets/og-image.jpg"`. This is the picture shown when the link is shared on Facebook, WhatsApp or Messages.
2. In `index.html`, add these two lines just under it:
   ```html
   <meta property="og:url" content="https://www.example.com.au/">
   <link rel="canonical" href="https://www.example.com.au/">
   ```
3. Create a file called `sitemap.xml` next to `index.html` with this inside, then remove the `#` from the `Sitemap:` line in `robots.txt` and put the real address there:
   ```xml
   <?xml version="1.0" encoding="UTF-8"?>
   <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
     <url><loc>https://www.example.com.au/</loc></url>
   </urlset>
   ```

Then set up a free Google Business Profile for the business and put the website address in it. That is what gets the business onto Google Maps.

## Changing things later

Open `index.html` in any text editor (Notepad works), make the change, save, and upload the file again.

### Change a price

Search for the old price, for example `$120`, and change every place it appears. Each price appears more than once:

- Carpet: in the two description lines near the top of the file (these are what Google and link previews show), the top banner sentence, the carpet band in "Our services", and the "Carpet cleaning" card in "Our prices".
- Other services: in the service tile ("From $130") and in the matching price card.

If you change the carpet or upholstery prices, also open `script.js` and change the matching numbers near the top (`one`, `two`, `extra`), otherwise the estimator will show the old prices.

### Change the phone number

It appears in two forms. Change both everywhere:

- As shown to people: `0452 617 746`
- Inside links: `+61452617746` (this is what makes Call and Text work)

### Change the email address

Search for `phuntshowangdi09@gmail.com` and replace every one.

### Change opening hours or add days

Search for `9am`. It appears in the top bar, the booking steps ("between 9am and 5pm"), the contact section and the footer.

### Swap a photo

Each photo exists in four files so that phones get a small, fast version. The simplest way to replace one is to ask whoever maintains the site. If you do it yourself, save your new photo over all four files with the same names and roughly the same shape:

| Photo | Files |
|---|---|
| Top banner | `hero-bedroom.jpg`, `hero-bedroom.webp`, `hero-bedroom-900.jpg`, `hero-bedroom-900.webp` |
| Welcome section | `living-room.jpg`, `living-room.webp`, `living-room-640.jpg`, `living-room-640.webp` |
| Booking section | `upholstery.jpg`, `upholstery.webp`, `upholstery-640.jpg`, `upholstery-640.webp` |

The current photos are free stock photos, not the business's own work. Real job photos will make the site more convincing.

## Things still to confirm with the business

- Which days it is open. The site says "Open 9am to 5pm" with no days.
- Whether the $295 mould price covers up to 10 m².
- Whether the per m² rates for tiles (above 35 m²) and wooden floors (above 25 m²) apply to the whole floor or only the area above the threshold.
- Prices for oven and window cleaning, if they would rather show them than "Quote".

## What has and has not been tested

Tested on a computer, at desktop, tablet and phone screen sizes, in Microsoft Edge: layout, the phone menu, both estimators, every in-page link, and that the Call, Text and Email links point at the right number and address. An automated Lighthouse audit scored 98 (phone) and 100 (desktop) for speed, and 100 for accessibility, best practices and search basics.

Not yet tested: a real iPhone and a real Android phone, Safari, Firefox, and tapping Call and Text on an actual phone. Please do that once before telling customers about the site.
