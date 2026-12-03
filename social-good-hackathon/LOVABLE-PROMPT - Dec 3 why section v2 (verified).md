# Lovable prompt: Dec 3, "Why we're running this hackathon" in #about, v2 (verified)

Use THIS prompt. It replaces "LOVABLE-PROMPT - Dec 3 why we're running this hackathon.md" and the "flywheel on top" follow-up.

What v2 fixes, after checking the earlier hackathon prompts and the live site (Dec 3):
- File rules copied from the Dec 1 info-session prompt, which worked live: every file downloaded byte for byte as binary, with its exact path and size, and a size report at the end. (Proof: info-session-poster.jpg is live at 165,624 bytes, and media/01-websites.mp4 at 2,961,399 bytes, both copied from GitHub this way.)
- No CDN fallback. The Dec 1 prompt dropped it: if a file fails, Lovable stops and says which one. If the video ever fails, upload it in Lovable's chat (like the 90 MB info-session video, which lives at /__l5e/assets-v1/...) and ask Lovable to use that file.
- The reference page is "read only, do not publish it as a file".
- Script placement checked on the live /hackathon: it is one HTML document whose own inline scripts run at the end of <body>. The block's script needs only the host and template above it, so it works right after the template or at the end of <body>.

Source: `why-section.html`, commit 72cb2b3 (v22: v21 plus the flywheel mark in front of the cards).
Preview: https://raw.githack.com/HAS2-phlang/ffg-vs-reference/72cb2b3c623053bdfc3871172bd54701aba4439d/social-good-hackathon/why-section.html

---

Paste into Lovable (Foundry Venture Studio project):

```
Add ONE new block to the hackathon page /hackathon (src/lib/hackathon/index.html), inside its #about section. Change nothing else. Do not touch the Venture Studio homepage "/", the other Venture Studio pages, the hackathon nav, mobile menu, footer or any other section, /hackathon/media, /hackathon/info-session, the apply page, the apply form or its submit URL.

Keep plain CSS and the block's own class names (no Tailwind, no React components). Do not redesign, rewrite or add anything.

FILES (do this first). Every file the block needs is on GitHub, pinned to one commit. Download each file below byte for byte, as a binary file and not as text, and save it at the exact path shown. Do not inline, re-encode, compress, resize, convert, rename or rebuild any of them. Each line gives the source URL, the destination path in this project, and the size in bytes.
- https://raw.githubusercontent.com/HAS2-phlang/ffg-vs-reference/72cb2b3c623053bdfc3871172bd54701aba4439d/social-good-hackathon/assets/why/people/adam-weinger.jpg
  -> `public/assets/hackathon/why/people/adam-weinger.jpg` (39,785 bytes)
- https://raw.githubusercontent.com/HAS2-phlang/ffg-vs-reference/72cb2b3c623053bdfc3871172bd54701aba4439d/social-good-hackathon/assets/why/people/rafi-norberg.jpg
  -> `public/assets/hackathon/why/people/rafi-norberg.jpg` (43,618 bytes)
- https://raw.githubusercontent.com/HAS2-phlang/ffg-vs-reference/72cb2b3c623053bdfc3871172bd54701aba4439d/social-good-hackathon/assets/why/people/kanwei-li.jpg
  -> `public/assets/hackathon/why/people/kanwei-li.jpg` (40,610 bytes)
- https://raw.githubusercontent.com/HAS2-phlang/ffg-vs-reference/72cb2b3c623053bdfc3871172bd54701aba4439d/social-good-hackathon/assets/why/people/lomesh-shah.jpg
  -> `public/assets/hackathon/why/people/lomesh-shah.jpg` (34,702 bytes)
- https://raw.githubusercontent.com/HAS2-phlang/ffg-vs-reference/72cb2b3c623053bdfc3871172bd54701aba4439d/social-good-hackathon/assets/why/people/jessica-king.jpg
  -> `public/assets/hackathon/why/people/jessica-king.jpg` (47,836 bytes)
- https://raw.githubusercontent.com/HAS2-phlang/ffg-vs-reference/72cb2b3c623053bdfc3871172bd54701aba4439d/social-good-hackathon/assets/why/people/tim-badolato.jpg
  -> `public/assets/hackathon/why/people/tim-badolato.jpg` (48,038 bytes)
- https://raw.githubusercontent.com/HAS2-phlang/ffg-vs-reference/72cb2b3c623053bdfc3871172bd54701aba4439d/social-good-hackathon/assets/why/people/alexander-bushe.jpg
  -> `public/assets/hackathon/why/people/alexander-bushe.jpg` (40,684 bytes)
- https://raw.githubusercontent.com/HAS2-phlang/ffg-vs-reference/72cb2b3c623053bdfc3871172bd54701aba4439d/social-good-hackathon/assets/why/people/salvatore-salpietro.jpg
  -> `public/assets/hackathon/why/people/salvatore-salpietro.jpg` (34,130 bytes)
- https://raw.githubusercontent.com/HAS2-phlang/ffg-vs-reference/72cb2b3c623053bdfc3871172bd54701aba4439d/social-good-hackathon/assets/why/people/travis-rush.jpg
  -> `public/assets/hackathon/why/people/travis-rush.jpg` (34,148 bytes)
- https://raw.githubusercontent.com/HAS2-phlang/ffg-vs-reference/72cb2b3c623053bdfc3871172bd54701aba4439d/social-good-hackathon/assets/why/people/steve-johns.jpg
  -> `public/assets/hackathon/why/people/steve-johns.jpg` (37,685 bytes)
- https://raw.githubusercontent.com/HAS2-phlang/ffg-vs-reference/72cb2b3c623053bdfc3871172bd54701aba4439d/social-good-hackathon/assets/why/people/jacob-fabbri.jpg
  -> `public/assets/hackathon/why/people/jacob-fabbri.jpg` (36,607 bytes)
- https://raw.githubusercontent.com/HAS2-phlang/ffg-vs-reference/72cb2b3c623053bdfc3871172bd54701aba4439d/social-good-hackathon/assets/why/logos/logo-dtd-trim.png
  -> `public/assets/hackathon/why/logos/logo-dtd-trim.png` (29,704 bytes)
- https://raw.githubusercontent.com/HAS2-phlang/ffg-vs-reference/72cb2b3c623053bdfc3871172bd54701aba4439d/social-good-hackathon/assets/why/logos/logo-dtd.png
  -> `public/assets/hackathon/why/logos/logo-dtd.png` (12,944 bytes)
- https://raw.githubusercontent.com/HAS2-phlang/ffg-vs-reference/72cb2b3c623053bdfc3871172bd54701aba4439d/social-good-hackathon/assets/why/logos/logo-nexus.png
  -> `public/assets/hackathon/why/logos/logo-nexus.png` (38,783 bytes)
- https://raw.githubusercontent.com/HAS2-phlang/ffg-vs-reference/72cb2b3c623053bdfc3871172bd54701aba4439d/social-good-hackathon/assets/why/logos/logo-nxunite.png
  -> `public/assets/hackathon/why/logos/logo-nxunite.png` (8,779 bytes)
- https://raw.githubusercontent.com/HAS2-phlang/ffg-vs-reference/72cb2b3c623053bdfc3871172bd54701aba4439d/social-good-hackathon/assets/why/logos/logo-tradewing.png
  -> `public/assets/hackathon/why/logos/logo-tradewing.png` (9,882 bytes)
- https://raw.githubusercontent.com/HAS2-phlang/ffg-vs-reference/72cb2b3c623053bdfc3871172bd54701aba4439d/social-good-hackathon/assets/why/logos/logo-getting-attention.png
  -> `public/assets/hackathon/why/logos/logo-getting-attention.png` (8,363 bytes)
- https://raw.githubusercontent.com/HAS2-phlang/ffg-vs-reference/72cb2b3c623053bdfc3871172bd54701aba4439d/social-good-hackathon/assets/why/logos/logo-ecardwidget.png
  -> `public/assets/hackathon/why/logos/logo-ecardwidget.png` (13,412 bytes)
- https://raw.githubusercontent.com/HAS2-phlang/ffg-vs-reference/72cb2b3c623053bdfc3871172bd54701aba4439d/social-good-hackathon/assets/why/logos/logo-fuller-focus.png
  -> `public/assets/hackathon/why/logos/logo-fuller-focus.png` (8,343 bytes)
- https://raw.githubusercontent.com/HAS2-phlang/ffg-vs-reference/72cb2b3c623053bdfc3871172bd54701aba4439d/social-good-hackathon/assets/why/logos/logo-adv-dataro.png
  -> `public/assets/hackathon/why/logos/logo-adv-dataro.png` (4,473 bytes)
- https://raw.githubusercontent.com/HAS2-phlang/ffg-vs-reference/72cb2b3c623053bdfc3871172bd54701aba4439d/social-good-hackathon/assets/why/logos/logo-adv-kellen.png
  -> `public/assets/hackathon/why/logos/logo-adv-kellen.png` (6,455 bytes)
- https://raw.githubusercontent.com/HAS2-phlang/ffg-vs-reference/72cb2b3c623053bdfc3871172bd54701aba4439d/social-good-hackathon/assets/why/logos/logo-adv-boardable.svg
  -> `public/assets/hackathon/why/logos/logo-adv-boardable.svg` (10,584 bytes)
- https://raw.githubusercontent.com/HAS2-phlang/ffg-vs-reference/72cb2b3c623053bdfc3871172bd54701aba4439d/social-good-hackathon/assets/why/logos/logo-adv-finquery.png
  -> `public/assets/hackathon/why/logos/logo-adv-finquery.png` (2,988 bytes)
- https://raw.githubusercontent.com/HAS2-phlang/ffg-vs-reference/72cb2b3c623053bdfc3871172bd54701aba4439d/social-good-hackathon/assets/why/stock/marketing.jpg
  -> `public/assets/hackathon/why/stock/marketing.jpg` (48,917 bytes)
- https://raw.githubusercontent.com/HAS2-phlang/ffg-vs-reference/72cb2b3c623053bdfc3871172bd54701aba4439d/social-good-hackathon/assets/why/stock/strategy.jpg
  -> `public/assets/hackathon/why/stock/strategy.jpg` (22,711 bytes)
- https://raw.githubusercontent.com/HAS2-phlang/ffg-vs-reference/72cb2b3c623053bdfc3871172bd54701aba4439d/social-good-hackathon/assets/why/stock/finance.jpg
  -> `public/assets/hackathon/why/stock/finance.jpg` (30,079 bytes)
- https://raw.githubusercontent.com/HAS2-phlang/ffg-vs-reference/72cb2b3c623053bdfc3871172bd54701aba4439d/social-good-hackathon/assets/why/stock/network.jpg
  -> `public/assets/hackathon/why/stock/network.jpg` (41,373 bytes)
- https://raw.githubusercontent.com/HAS2-phlang/ffg-vs-reference/72cb2b3c623053bdfc3871172bd54701aba4439d/social-good-hackathon/assets/why/stock/advisors-ffg.jpg
  -> `public/assets/hackathon/why/stock/advisors-ffg.jpg` (53,792 bytes)
- https://raw.githubusercontent.com/HAS2-phlang/ffg-vs-reference/72cb2b3c623053bdfc3871172bd54701aba4439d/social-good-hackathon/assets/why/video/ffg-people-reel-v7.mp4
  -> `public/assets/hackathon/why/video/ffg-people-reel-v7.mp4` (3,325,861 bytes)
- https://raw.githubusercontent.com/HAS2-phlang/ffg-vs-reference/72cb2b3c623053bdfc3871172bd54701aba4439d/social-good-hackathon/assets/why/video/ffg-people-reel-v7-poster.jpg
  -> `public/assets/hackathon/why/video/ffg-people-reel-v7-poster.jpg` (45,030 bytes)
- If you cannot download or save a file at its full size, do not substitute anything, do not point the page at GitHub or any other host, and do not skip it silently: stop and tell me which file failed and why.
- When the files are saved, list every saved file with its path and its size in bytes, so I can compare them with the sizes above. Each must match exactly.

THE BLOCK
- Reference only, do not publish it as a file: the approved block is in https://raw.githubusercontent.com/HAS2-phlang/ffg-vs-reference/72cb2b3c623053bdfc3871172bd54701aba4439d/social-good-hackathon/why-section.html . Read it in full.
- Copy everything from the comment <!-- FFG Social Good Hackathon: "Why we're running this hackathon" ... --> down to and including the </script> that follows the <template>. That is three parts, in this order: <div id="ffg-why-host">, <template id="ffg-why-tpl"> (its <style> and markup), and the <script>. Copy them exactly. Do not copy the reference page's <html>, <head>, font link, <body> or outer <div>; /hackathon already loads Archivo, Inter, Anton and Kaushan Script.
- Where: in src/lib/hackathon/index.html, inside <section id="about">, right AFTER the pill <p class="r3-day"> ("On the day, you build with your team, then you present what you made to the judges") and right BEFORE <p class="eyebrow">What we're looking for</p>.
- The script must run on /hackathon. It needs only the host div and the template above it, so keep it right after the template (or, if you keep scripts together, at the end of <body> with the page's other scripts). It attaches a shadow root to #ffg-why-host and puts the template inside, so the block's CSS (class names like .wrap, .eyebrow, .stage, .people) cannot change the rest of /hackathon and the page's CSS cannot change the block. Keep it that way: do not move the block's CSS into site.css and do not rename its classes. If the script does not run, the block stays empty.
- Paths: the reference uses local paths. Change assets/why/... to /assets/hackathon/why/... everywhere in the block: the <video> src and poster in the markup, and the script's string constants (the line const P = 'assets/why/people/', L = 'assets/why/logos/'; and the line const SP = 'assets/why/stock/';).

KEEP EXACTLY
- All words exactly as in the reference, including "project/business", the "+" signs and the missing full stop at the end of the third paragraph. They are the client's own words.
- The 11 portraits link to each person's LinkedIn and open in a new tab. Keep every URL exactly.
- The video: autoplay, muted, loop, playsinline. It starts silent. The round speaker button on the video unmutes it (the music plays) and mutes it again; its aria-label switches between "Play music" and "Mute music".
- The music credit line under the video, exactly: Music: "Voxel Revolution" Kevin MacLeod (incompetech.com), licensed under CC BY 4.0. The licence requires it.
- The flywheel animation (the white 3D FFG mark always in front of the orbiting cards), the five photo cards, the seven portfolio logos, the "Next portfolio company leads" panel with the Philippine flag, the "5 TO 12" sticker and the 12 "?" seats, the gentle motion and the prefers-reduced-motion rules.

CHECK
- /hackathon at 390px, 1024px and 1280px: the block sits between the "On the day" pill and "What we're looking for"; the white FFG mark turns in front of the photo cards, then the seven company logos pop out; the video plays silently and the speaker button plays the music; all 11 portraits and their logos show and open LinkedIn; the seats panel shows the flag, "5 TO 12" and 12 seats, with nothing running off the edge.
- No console errors, and every image and the video in the block load from /assets/hackathon/why/.
- The rest of /hackathon looks exactly as before, the nav links (#about, #prizes, #ideas, #who, #day, #faq) land on their sections, and /, /hackathon/media and /hackathon/info-session are unchanged.

When done, list anything you could not match exactly.
```

---

Before publishing: this is public copy. Publish only with Rafi's yes, then click Publish and check https://venturestudio.foundryforgood.com/hackathon#about live. Note for Rafi: on Oct 23 he cut bios, team grids and the venture-studio pitch from this page; this block brings back the people and the "next portfolio company leads" message on purpose, because leads were misreading why FFG runs the event.
