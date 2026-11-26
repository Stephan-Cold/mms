# Moment Maker Studios — static website

Plain HTML, CSS and vanilla JS. No build step.

## Run locally
Open `index.html` in a browser, or from this folder run `python3 -m http.server 8000` and visit http://localhost:8000.

## Deploy to Netlify
1. Go to app.netlify.com → **Add new site → Deploy manually**.
2. Drag the whole `moment-maker-studios` folder onto the drop area (or connect a Git repo; leave build command empty, publish directory `.`).
3. Add your custom domain under **Domain management**.

## Images you must supply (drop into `assets/images/`)
Until a file exists, its slot shows a dark placeholder labelled with the expected filename.

| File | Where it's used | Suggested size |
|---|---|---|
| garden-wedding-couple-long-bridal-train-newcastle-kzn.webp | Hero (couple on right, space for text on left) | 2400×1000 |
| outdoor-wedding-bride-groom-garden-portrait-newcastle-kzn.webp | Wedding Photography card (tall) | 1200×1000 |
| maternity-photoshoot-white-flowing-fabric-newcastle-kzn.webp | Maternity card | 1000×600 |
| kids-birthday-pink-black-balloon-photoshoot-newcastle-kzn.webp | Birthday & Kids card | 1000×600 |
| matric-farewell-pink-gown-red-roses-newcastle-kzn.webp | Matric Farewells card | 800×600 |
| traditional-celebration-red-orange-attire-newcastle-kzn.webp | Traditional Ceremonies card | 1000×600 |
| family-studio-portrait-black-white-outfits-newcastle-kzn.webp, outdoor-bridal-portrait-white-flower-bouquet-newcastle-kzn.webp, adult-studio-portrait-burgundy-outfit-stool-newcastle-kzn.webp, traditional-ceremony-colourful-attire-portrait-newcastle-kzn.webp, first-birthday-pink-peach-balloon-arch-newcastle-kzn.webp, couple-studio-portrait-brown-outfits-standing-newcastle-kzn.webp | Recent Moments mosaic (family/portrait/couple shown B&W via CSS) | ~1000 px wide |
| wedding-bridal-party-indoor-group-portrait-newcastle-kzn.webp | Why Choose Us | 1400×760 |
| traditional-celebration-red-patterned-outfits-group-newcastle-kzn.webp | Closing banner (wide, subject on right) | 2400×500 |
| avatar-1.jpg … avatar-4.jpg | Testimonial avatars (only with client permission) | 120×120 |

Export as optimised JPG/WebP (under ~300 KB each for below-the-fold images). If you use WebP, change the extensions in `index.html`.

## Gallery page (gallery.html)
Files: `gallery.html`, `gallery.css`, `gallery.js`. Shared settings (WhatsApp number, social URLs) live in `config.js`, used by both pages.
- Filter chips by occasion; deep links work, e.g. `gallery.html#weddings`.
- Lightbox with previous/next, arrow keys, Esc, swipe, and a photo counter.
- To add or swap photos, copy a `<button class="g-item ...">` tile in `gallery.html` (instructions are in the comment above the grid) and update the count.
- Gallery photographs are provided as descriptive WebP files in assets/images. See gallery.html for the current image references.

## WhatsApp, contact and blog
- **WhatsApp:** every "Book your shoot" button, every Contact link and the floating green button open WhatsApp. Change the number or the pre-filled message once, in `config.js` (`whatsapp.number`, `whatsapp.message`). Any link or button with a `data-whatsapp` attribute follows that setting.
- **Contact page:** removed. There is no `contact.html` or enquiry form; the studio details and map are in the "Visit our studio" section on the home page.
- **Social links:** Instagram, TikTok and Facebook are set in `config.js` and open in a new tab.
- **Blog:** `blog.html` plus four article pages. `inner.css` and `site.js` serve the blog pages.

## Things still needed from you
- **Testimonials:** the four cards are marked placeholders. Replace with real, approved reviews.
- **Social links:** `social` in `config.js`.
- **Map:** the map is a stylised placeholder, not real geography. To go live, open Google Maps → search the address → Share → Embed a map, and replace the `.map-placeholder` div in `index.html` with the provided `<iframe loading="lazy" ...>`.
- **Phone/email/address** were copied from the mockup; confirm they're correct. Footer shows © 2024 as in the mockup — update the year.
- "Years of experience" and "treat every client like family" are mockup copy; confirm you can stand behind them.

## Fonts
Playfair Display, Cormorant Garamond, Inter and Mrs Saint Delafield load from Google Fonts. The headline typeface in the mockup is a high-contrast serif; Playfair Display is the closest free match I could identify without the source file.
