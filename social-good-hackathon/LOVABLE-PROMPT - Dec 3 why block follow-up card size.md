# Lovable follow-up: Dec 3, smaller photo cards in the flywheel (for the block already added with "why section v2 (verified)")

Source of the change: commit 65fd4e9, two edits in why-section.html (v23). Nothing else changed; no new files.

---

```
On /hackathon, in the "Why we're running this hackathon" block inside #about (the #ffg-why-host block), make exactly TWO edits and change nothing else.

1. In the block's <script>, find this line:
    rx = W*.36; ry = H*.38; tw = Math.max(92, Math.min(140, W*.21)); th = tw*.46; stage.style.setProperty('--cw', Math.round(Math.max(112, Math.min(150, W*.25)))+'px');
and change only the --cw part, so it reads:
    rx = W*.36; ry = H*.38; tw = Math.max(92, Math.min(140, W*.21)); th = tw*.46; stage.style.setProperty('--cw', Math.round(Math.max(84, Math.min(124, W*.2)))+'px');

2. In the block's <style> inside <template id="ffg-why-tpl">, add this rule as the LAST rule, right before the rule that starts :host{display:block}:
/* v23: photo-card labels scale with the card */
.fw-card span{font-size:clamp(9.5px,calc(var(--cw) * .09),11px);line-height:1.15}

Do not change the logo tiles, the white FFG mark, the video, the people board or the seats panel.

Check at 390px, 1024px and 1280px: the five photo cards are about a fifth of the navy stage's width, they never overlap each other, the white FFG mark stays in front with clear space around it, and the card labels stay readable. Reference (read only, do not publish it as a file): https://raw.githubusercontent.com/HAS2-phlang/ffg-vs-reference/65fd4e9423b8db3d1864cf6335704e4e710f3d4a/social-good-hackathon/why-section.html
```
