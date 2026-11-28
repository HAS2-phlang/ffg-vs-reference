# Lovable prompt: Nov 28, new "Promotional media" tab (paste in the Foundry Venture Studio project)

The hackathon lives inside the **Foundry Venture Studio** Lovable project at **/hackathon** (`src/lib/hackathon/index.html`), with its files under `public/assets/hackathon/` and its CSS loaded only on the hackathon pages. This prompt adds one new page, **/hackathon/media**, and one nav tab. On /hackathon it changes only the nav and footer link.

Source: `media.html` in this folder, commit fdc5c5c (replaces the v1 to v9 promotional media prompts in `venture-hackathon/lovable-port/`). All links below are pinned to that commit so Lovable can't read a cached copy.
Preview: https://raw.githack.com/HAS2-phlang/ffg-vs-reference/fdc5c5c5b330cb3e8ccae61bb331537cfc42be4b/social-good-hackathon/media.html
(The brief pages show broken images on this preview. That is expected: their paths point to the live site.)

---

```
Add ONE new hackathon page at /hackathon/media called "Promotional media", and add one "Promotional media" tab that links to it. Change nothing else: not the Venture Studio homepage or any other Venture Studio page, not the Venture Studio nav or footer, not the content of /hackathon, not the hackathon apply page, the application form or its submit URL.

1. THE PAGE
Create src/lib/hackathon/media.html and serve it at /hackathon/media the same way src/lib/hackathon/index.html is served at /hackathon (same top bar, nav and footer handling, hackathon CSS loaded only on hackathon pages, no Venture Studio header). Copy the approved source below exactly. Read it in full first (markup, every <style> block and every <script> block):
https://raw.githubusercontent.com/HAS2-phlang/ffg-vs-reference/fdc5c5c5b330cb3e8ccae61bb331537cfc42be4b/social-good-hackathon/media.html

It links site.css, site.js, motion.css, motion.js, sections/hero_c08.css and sections/closer.css. These are the same hackathon files /hackathon already uses, so reuse them; do not add second copies.
Both inline <script> blocks must run on /hackathon/media. The first one builds the idea video grid and the brief links; if it does not run, the idea grid is empty.

2. FILES TO ADD (copy each file from the repo into public/assets/hackathon/, keeping the folder and file name)
Base URL: https://raw.githubusercontent.com/HAS2-phlang/ffg-vs-reference/fdc5c5c5b330cb3e8ccae61bb331537cfc42be4b/social-good-hackathon/
- media/ : hype.mp4, hype-poster.jpg, hype-title.jpg, and for each of 01-websites, 02-fractional, 03-bookkeeping, 05-planned-giving, 06-sponsorships, 07-donor-data, 08-grants, 09-thank-you, 10-crm a .mp4 and a .jpg  -> public/assets/hackathon/media/
- briefs/ : hype.html, hype.pdf, and for each of the same nine ideas a .html and a .pdf  -> public/assets/hackathon/briefs/ (finished read-only pages; copy them byte for byte, do not rebuild or edit them)
- assets/stickers/ : bulbs.png, heart.png, ideas-lock.png  -> public/assets/hackathon/stickers/
- assets/hugh-shoulders.jpg  -> public/assets/hackathon/hugh-shoulders.jpg
- assets/venue/ : area-power-plant-mall.jpg, area-rockwell-drive.jpg, area-rockwell-towers.jpg, cg-session-room.jpg, cg-team-table.jpg, cg-window-seat.jpg, food-both-plates.jpg, food-rice-meal.jpg, locator-makati.jpg, locator-metro-manila.jpg, locator-rockwell.jpg  -> public/assets/hackathon/venue/
Every other image the page uses (logos, cg-logo.svg, cg-the-grounds.jpg, ffg-award.jpg, ffg-cohort.jpg and so on) already exists in public/assets/hackathon/. If one is missing, copy it from the base URL + assets/<same path>.
If you cannot copy the .mp4 files, do not substitute anything and do not skip the videos. Instead point each video src and poster at the same file on this CDN and tell me you did:
https://cdn.jsdelivr.net/gh/HAS2-phlang/ffg-vs-reference@fdc5c5c5b330cb3e8ccae61bb331537cfc42be4b/social-good-hackathon/media/<file name>

3. PATHS IN THE SOURCE -> PATHS ON THE SITE
Change these everywhere in media.html: in the markup, in the CSS, and inside the template strings of the inline <script> blocks (for example `media/${f}.mp4`, `media/${f}.jpg`, `briefs/${f}.html`, `briefs/${f}.pdf`).
- assets/...            -> /assets/hackathon/...
- media/...             -> /assets/hackathon/media/...
- briefs/...            -> /assets/hackathon/briefs/...   (the "Read it instead" and "PDF" links open in a new tab)
- index.html, index.html#about, #prizes, #ideas, #who, #day, #faq -> /hackathon, /hackathon#about and so on
- media.html            -> /hackathon/media
- apply.html, apply.html?as=individual, apply.html?as=team -> the existing hackathon apply page, keeping ?as=individual and ?as=team
- url('assets/venue/food-rice-meal.jpg') and url('assets/venue/food-both-plates.jpg') on the "Lunch provided" and "Dinner provided" cards -> /assets/hackathon/venue/...

4. THE NAV TAB
- In the hackathon nav (desktop and the mobile menu), on BOTH /hackathon and /hackathon/media, add "Promotional media" after "FAQ" and before "Apply", linking to /hackathon/media, with the small "NEW" pill. On /hackathon/media it is the active tab, and the other tabs go back to /hackathon#about, /hackathon#prizes and so on.
- The pill's CSS is in the <style> block of media.html. Move these two rules into the shared hackathon site.css so the pill looks the same on both pages:
  .nav-links a.is-new{position:relative}
  .new-tag{display:inline-block;margin-left:6px;padding:1px 7px;border-radius:999px;background:var(--flame,#E8906B);color:#10262F;font:700 10.5px/1.6 Inter,sans-serif;letter-spacing:.06em;text-transform:uppercase;vertical-align:2px}
- In the hackathon footer links, add "Promotional media" (no pill) linking to /hackathon/media on both pages, as in the source.
- Do not add it to the Venture Studio nav.

5. KEEP AS IS
Copy word for word. Keep plain CSS and the source's class names (no Tailwind). Keep every photo credit and the music credit line under the closer (the licences require them). Videos: no autoplay, playsinline, preload metadata for the hype video and none for the idea videos.

6. CHECK
- /hackathon/media at 390px and on desktop: all ten videos play; all nine idea cards show; every "Read it instead" and "PDF" link opens; all photos show, including the food photos in the Lunch and Dinner cards and the Power Plant Mall parking highlight; the Google Map loads.
- /assets/hackathon/briefs/hype.html opens the brief page itself, not the Venture Studio app.
- /hackathon looks exactly as before apart from the new tab and footer link, and the Venture Studio homepage is unchanged.

When done, list anything you could not match exactly.
```

---

Before you publish: this is public copy. Publish only with Rafi's yes, then click Publish and check https://venturestudio.foundryforgood.com/hackathon/media live.
