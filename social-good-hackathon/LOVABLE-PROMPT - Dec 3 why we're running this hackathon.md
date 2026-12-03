# Lovable prompt: Dec 3, "Why we're running this hackathon" in #about (paste in the Foundry Venture Studio project)

The hackathon lives inside the **Foundry Venture Studio** Lovable project at **/hackathon** (`src/lib/hackathon/index.html`), with its files under `public/assets/hackathon/`. This prompt adds one block inside the #about section of /hackathon. Nothing else changes.

Source: `why-section.html` in this folder, commit 72cb2b3 (built from `venture-hackathon/website/Why section - Dec 3 v22.html`: v21 plus the flywheel mark on top). Every link below is pinned to that commit so Lovable can't read a cached copy.
Preview: https://raw.githack.com/HAS2-phlang/ffg-vs-reference/72cb2b3c623053bdfc3871172bd54701aba4439d/social-good-hackathon/why-section.html

---

```
Add ONE new block to /hackathon, inside the #about section. Change nothing else: not the Venture Studio homepage or any other Venture Studio page, not the hackathon nav, footer, other sections, the apply page, the application form or its submit URL.

1. WHERE IT GOES
In src/lib/hackathon/index.html, inside <section id="about">, insert the block right AFTER the pill <p class="r3-day"> ("On the day, you build with your team, then you present what you made to the judges") and right BEFORE <p class="eyebrow">What we're looking for</p>.

2. THE BLOCK
Read this file in full first:
https://raw.githubusercontent.com/HAS2-phlang/ffg-vs-reference/72cb2b3c623053bdfc3871172bd54701aba4439d/social-good-hackathon/why-section.html
Copy everything from the comment <!-- FFG Social Good Hackathon: "Why we're running this hackathon" ... --> down to and including the closing </script> after the <template>. That is three parts: <div id="ffg-why-host">, <template id="ffg-why-tpl"> (its <style> and markup) and the <script>. Copy them exactly.
The script puts the template inside a shadow root on #ffg-why-host, so the block's CSS (class names like .wrap, .stage, .people, .eyebrow) cannot affect the rest of /hackathon and the page's CSS cannot affect the block. Keep it that way: do not move the block's CSS into site.css, do not convert it to Tailwind or React components, do not rename classes.
The script must run on /hackathon after the block is in the page. If it does not run, the block stays empty.

3. FILES TO ADD (copy each file into public/assets/hackathon/why/, keeping the sub-folder and file name)
Base URL: https://raw.githubusercontent.com/HAS2-phlang/ffg-vs-reference/72cb2b3c623053bdfc3871172bd54701aba4439d/social-good-hackathon/assets/why/
- people/ : adam-weinger.jpg, rafi-norberg.jpg, kanwei-li.jpg, lomesh-shah.jpg, jessica-king.jpg, tim-badolato.jpg, alexander-bushe.jpg, salvatore-salpietro.jpg, travis-rush.jpg, steve-johns.jpg, jacob-fabbri.jpg
- logos/ : logo-dtd-trim.png, logo-dtd.png, logo-nexus.png, logo-nxunite.png, logo-tradewing.png, logo-getting-attention.png, logo-ecardwidget.png, logo-fuller-focus.png, logo-adv-dataro.png, logo-adv-kellen.png, logo-adv-boardable.svg, logo-adv-finquery.png
- stock/ : marketing.jpg, strategy.jpg, finance.jpg, network.jpg, advisors-ffg.jpg
- video/ : ffg-people-reel-v7.mp4 (3,325,861 bytes), ffg-people-reel-v7-poster.jpg
That is 30 files. If you cannot copy the .mp4, do not substitute anything and do not drop the video. Point the video src at this CDN copy instead and tell me you did:
https://cdn.jsdelivr.net/gh/HAS2-phlang/ffg-vs-reference@72cb2b3c623053bdfc3871172bd54701aba4439d/social-good-hackathon/assets/why/video/ffg-people-reel-v7.mp4

4. PATHS IN THE SOURCE -> PATHS ON THE SITE
Change assets/why/... to /assets/hackathon/why/... everywhere in the block: in the markup (the <video> src and poster), in the CSS, and in the script's string constants (the line const P = 'assets/why/people/', L = 'assets/why/logos/'; and the line const SP = 'assets/why/stock/';).

5. KEEP AS IS
- Copy all words exactly, including "project/business", the "+" signs and the missing full stop at the end of the third paragraph. They are the client's words and must not be edited.
- The 11 portraits are links to each person's LinkedIn; they open in a new tab. Keep every URL exactly.
- The video: autoplay, muted, loop, playsinline. It starts silent. The round speaker button on the video unmutes it (music plays) and mutes it again. Keep the button's aria-label switching between "Play music" and "Mute music".
- Keep the music credit line under the video exactly: Music: "Voxel Revolution" Kevin MacLeod (incompetech.com), licensed under CC BY 4.0. The licence requires it.
- Fonts: the block uses Archivo, Inter, Anton and Kaushan Script, which /hackathon already loads. Do not add font links unless one is missing.
- Keep the flywheel animation, the photo cards, the 12 "?" seats and their gentle motion, and the prefers-reduced-motion rules.

6. CHECK
- /hackathon on desktop (1280px), at 1024px and at 390px: the block sits between the "On the day" pill and "What we're looking for"; the white 3D FFG mark turns, the five photo cards circle it, then the seven portfolio logos pop out; the video plays silently and the speaker button plays the music; all 11 portraits show with their logos and open LinkedIn; the "Next portfolio company leads" panel shows the Philippine flag, the "5 TO 12" sticker and 12 seats, with nothing running off the edge.
- No console errors. Every image in the block loads.
- The rest of /hackathon looks exactly as before, the nav links (#about, #prizes, #ideas, #who, #day, #faq) still land on their sections, and the Venture Studio homepage is unchanged.

When done, list anything you could not match exactly.
```

---

Before you publish: this is public copy. Publish only with Rafi's yes, then click Publish and check https://venturestudio.foundryforgood.com/hackathon#about live. Note for Rafi: on Oct 23 he cut bios, team grids and the venture-studio pitch from this page; this block brings back the people and the "next portfolio company leads" message on purpose, because leads were misreading why FFG runs the event.
