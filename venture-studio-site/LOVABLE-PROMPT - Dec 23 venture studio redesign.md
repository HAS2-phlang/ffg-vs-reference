# Lovable prompt: Venture Studio redesign (Dec 23, 2026)

Paste the block below into the **Venture Studio** Lovable project (the one that already holds /hackathon). Check the preview, then click Publish. To undo, restore the previous version in Lovable's history.

```
Replace the pages of the Venture Studio site with the finished redesign from our GitHub. Every page is already built as a complete HTML document. Your job is to copy the files exactly and serve them at the same addresses, the same way /hackathon is already served in this project (a whole HTML document from src/lib, returned by a server route). Do not redesign, rewrite, restyle, "improve" or convert anything to React or Tailwind.

DO NOT TOUCH: /hackathon and everything under it (info session, media, apply page, the application form and its submit URL), and the content and form of /lets-chat.

STEP 1. GET THE FILES
Everything is in one public folder, pinned to one commit:
https://raw.githubusercontent.com/HAS2-phlang/ffg-vs-reference/cd06868fef6fa29b291422c70b929c6a891af91e/venture-studio-site/

Easiest way: download this zip in your sandbox and unzip it.
https://raw.githubusercontent.com/HAS2-phlang/ffg-vs-reference/cd06868fef6fa29b291422c70b929c6a891af91e/venture-studio-site/venture-studio-site.zip
(10,904,848 bytes, sha256 681f90ac78541cebd5d5721bb9357edd95922cb13d4d7108e1d88596a75d5323)
Then copy:
- the zip's public/vs-site/ folder  ->  this project's public/vs-site/
- the zip's pages/*.html  ->  src/lib/venture-studio/

If you cannot unzip, read this list (size in bytes, then path, 216 files, 15,147,682 bytes in total) and download every file on it from the same folder, to the same places:
https://raw.githubusercontent.com/HAS2-phlang/ffg-vs-reference/cd06868fef6fa29b291422c70b929c6a891af91e/venture-studio-site/FILES.txt

File rules: copy every file byte for byte, as binary. Never open a file and retype it, never shorten, format, inline, compress, resize, convert or rename it. Some pages are over 400 KB, so copy them with a download or a file command, not by writing them out. After copying, compare every file's size with FILES.txt. If any file is missing or a different size, download it again. If it still fails, stop and tell me which one.

STEP 2. SERVE THE 15 PAGES
- pages/index.html (640,561 bytes)  ->  src/lib/venture-studio/index.html  ->  served at /
- pages/about.html (736,167 bytes)  ->  src/lib/venture-studio/about.html  ->  served at /about
- pages/careers.html (399,273 bytes)  ->  src/lib/venture-studio/careers.html  ->  served at /careers
- pages/faq.html (360,690 bytes)  ->  src/lib/venture-studio/faq.html  ->  served at /faq
- pages/founders.html (206,956 bytes)  ->  src/lib/venture-studio/founders.html  ->  served at /founders
- pages/library.html (178,441 bytes)  ->  src/lib/venture-studio/library.html  ->  served at /library
- pages/model.html (64,336 bytes)  ->  src/lib/venture-studio/model.html  ->  served at /model
- pages/model-businessowner.html (189,837 bytes)  ->  src/lib/venture-studio/model-businessowner.html  ->  served at /model/businessowner
- pages/model-foundermatching.html (445,102 bytes)  ->  src/lib/venture-studio/model-foundermatching.html  ->  served at /model/foundermatching
- pages/platform.html (85,446 bytes)  ->  src/lib/venture-studio/platform.html  ->  served at /platform
- pages/playbook.html (493,743 bytes)  ->  src/lib/venture-studio/playbook.html  ->  served at /playbook
- pages/portfolio.html (356,374 bytes)  ->  src/lib/venture-studio/portfolio.html  ->  served at /portfolio
- pages/studiobenefits.html (573,087 bytes)  ->  src/lib/venture-studio/studiobenefits.html  ->  served at /studiobenefits
- pages/team.html (119,512 bytes)  ->  src/lib/venture-studio/team.html  ->  served at /team
- pages/vision.html (140,983 bytes)  ->  src/lib/venture-studio/vision.html  ->  served at /vision

For each address:
- Import the HTML file as a raw string (?raw) and return it from a server GET handler with status 200 and Content-Type "text/html; charset=utf-8", exactly like /hackathon.
- Return the document as it is. No React root layout around it, no shared header or footer added, no site stylesheet or app bundle injected. Each file already has its own head, header, menu, footer, styles and script.
- Remove the old React route file for that address so the two do not clash. Leave every other route alone.
- Keep the addresses exactly as listed. No redirects.
- Serve everything in /vs-site/ as plain static files with the right types: .css text/css, .js text/javascript, .svg image/svg+xml, .webp image/webp, .woff2 font/woff2, .mp4 video/mp4. No image optimizer, no conversion, no renaming.
- Do not add a Content-Security-Policy or any header that blocks inline styles, inline scripts or Google Fonts (fonts.googleapis.com, fonts.gstatic.com). The pages need all three.

STEP 3. LINKS FROM /lets-chat
/lets-chat stays as it is, but its header, menu and footer link to the 15 pages. Those are now full documents, so make those links load the page normally (a plain <a href="...">, or reloadDocument on the router Link). Same words, same look. Clicking "About FFG" from /lets-chat must open the new About page, not a blank one.

STEP 4. CHECK BEFORE YOU SAY IT IS DONE
1. Open all 15 addresses. Each returns 200, its HTML ends with </html>, and no request to /vs-site/... returns 404.
2. /vs-site/img/ffg-hero-building.mp4 is 1,298,154 bytes and plays behind the headline on /.
3. /vs-site/assets/gc.css is served as text/css and /vs-site/assets/site.js as JavaScript.
4. SAME DOCUMENT: fetch each of the 15 addresses and compare the response with the file in src/lib/venture-studio/. It must be the same text from start to end, with nothing added, removed or reformatted. If anything was added (a wrapper, a stylesheet, a script, a header or footer), remove it.
5. SAME LOOK: with the window 1366px wide and then 390px wide (800px tall both times), open each address, scroll slowly to the bottom so every image loads, then read document.documentElement.scrollHeight. It must be within 3% of these numbers (1366px / 390px). A bigger difference means a style, font or image is not loading, so fix how the file is served. Never edit the page files to reach a number.
   /: 8,966 / 12,451
   /about: 8,686 / 11,758
   /careers: 11,375 / 13,289
   /faq: 7,241 / 9,426
   /founders: 7,880 / 12,197
   /library: 7,421 / 10,315
   /model: 3,848 / 4,694
   /model/businessowner: 5,750 / 7,806
   /model/foundermatching: 10,010 / 13,650
   /platform: 6,919 / 10,478
   /playbook: 10,298 / 12,556
   /portfolio: 7,831 / 12,239
   /studiobenefits: 9,778 / 12,890
   /team: 4,306 / 7,421
   /vision: 6,066 / 7,890
6. At 390px, 1024px and 1366px wide: no sideways scrolling, the phone menu opens and closes, and the "Our Model" dropdown works.
7. On /model/businessowner, the "Two paths forward" section shows two large illustrated panels, one peach and one navy.
8. On /about, clicking a partner's or advisor's photo or "Background" dims the page and opens a profile card (photo, bio, logos, LinkedIn). It closes with the X, the Escape key or a click outside.
9. /hackathon, /hackathon/info-session, /hackathon/apply and /lets-chat look and work exactly as before.

Do not publish. When you finish, tell me: how many of the 216 files match FILES.txt, the 15 addresses with their status, and anything you could not match exactly.
```

## If Lovable says it cannot download or unzip the files

Download the zip yourself, drop it into the Lovable chat, and send this:

```
Here is the zip. Unzip it, copy public/vs-site/ to public/vs-site/ and pages/*.html to src/lib/venture-studio/ byte for byte, then continue with steps 2, 3 and 4.
```

Zip: https://raw.githubusercontent.com/HAS2-phlang/ffg-vs-reference/cd06868fef6fa29b291422c70b929c6a891af91e/venture-studio-site/venture-studio-site.zip
