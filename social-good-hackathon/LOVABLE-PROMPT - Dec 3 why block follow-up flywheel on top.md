# Lovable follow-up: Dec 3, flywheel mark on top (only if you already pasted the Dec 3 "Why we're running this hackathon" prompt)

If you have NOT pasted the first prompt yet, skip this file and paste "LOVABLE-PROMPT - Dec 3 why we're running this hackathon.md" (now pinned to commit 72cb2b3, which already includes this fix).

Source of the change: commit 72cb2b3, one line in why-section.html.

---

```
On /hackathon, in the "Why we're running this hackathon" block inside #about, change ONE CSS value and nothing else.
The block's CSS is inside the <template id="ffg-why-tpl"> <style>. Find this rule:
.fw-3d{position:absolute;perspective:900px;z-index:15;filter:drop-shadow(0 10px 18px rgba(0,0,0,.35))}
and change z-index:15 to z-index:25, so it reads:
.fw-3d{position:absolute;perspective:900px;z-index:25;filter:drop-shadow(0 10px 18px rgba(0,0,0,.35))}
This keeps the white 3D FFG mark above the orbiting photo cards and logo tiles (they use z-index 10 to 20); "The FFG Advantage" tab (z-index 30) stays above everything.
Check on desktop and at 390px: as the cards circle, they always pass behind the white mark, and their label bars stay readable. Change nothing else.
```
