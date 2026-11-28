# Venue and area photos: sources and licences

Used by the "Getting there" section of `lovable-port/media.html` (added Nov 27, 2026).
All files were downloaded on Nov 27, 2026. Photos were resized only; the page crops them on screen with CSS.

## Common Ground (the venue's own photos)

Source page: https://www.commonground.work/philippines/8-rockwell/ (Common Ground's own page for 8 Rockwell).
These are Common Ground's marketing photos of the venue we are booking. They are not free-licence images: used to show their space, credited on the page as "Photos: Common Ground".

| File | What it shows | Source URL |
|---|---|---|
| `cg-the-grounds.jpg` | The Grounds, the community area | https://commonground.work/wp-content/uploads/2026/09/rw_es-web-7.jpg (already in the project, copied from `hype-video/site-lift/venue/`) |
| `cg-window-seat.jpg` | Window seat with a city view | https://commonground.work/wp-content/uploads/2026/09/rw-web-4-1-1312x875.webp |
| `cg-team-table.jpg` | Board room, four people at a table | https://commonground.work/wp-content/uploads/2026/09/rw-web-5-1-1312x874.webp |
| `cg-session-room.jpg` | Meeting room, presenter at a whiteboard | https://commonground.work/wp-content/uploads/2026/09/rw_mr-web-8.jpg |
| `cg-logo.svg` | Common Ground logo | Common Ground's site (already in the project, copied from `hype-video/site-lift/venue/`) |

Note: the older URLs listed in `Venue photos - Common Ground 8 Rockwell.html` (`/wp-content/uploads/2022/04/Grounds-1.png`, `Grounds-2.jpeg`, `Grounds-3.png`, `Loungery.png`) returned 404 on Nov 27, 2026. Common Ground rebuilt its site in September 2026, so the photos above come from the current 8 Rockwell page instead.

## The Rockwell area (free-licence photos from Wikimedia Commons)

| File | Title on Commons | Author | Licence | Source page |
|---|---|---|---|---|
| `area-power-plant-mall.jpg` | Rockwell Power Plant Mall F (Dec 6, 2024).jpg | RFNirmala | CC0 1.0 (public domain dedication): https://creativecommons.org/publicdomain/zero/1.0/ | https://commons.wikimedia.org/wiki/File:Rockwell_Power_Plant_Mall_F_(Dec_6,_2024).jpg |
| `area-rockwell-drive.jpg` | Rockwell Drive Makati.jpg | P1898 | CC BY 4.0: https://creativecommons.org/licenses/by/4.0/ | https://commons.wikimedia.org/wiki/File:Rockwell_Drive_Makati.jpg |
| `area-rockwell-center.jpg` | Rockwell Center Makati.jpg | Elmer Domingo | CC BY-SA 4.0: https://creativecommons.org/licenses/by-sa/4.0/ | https://commons.wikimedia.org/wiki/File:Rockwell_Center_Makati.jpg |

Changes made: each photo was resized to 1400 px wide and saved as a JPEG. The page shows a cropped view.

Credit shown under each photo on the page (keep it when the page is rebuilt; CC BY and CC BY-SA require it):

- Photo: RFNirmala, CC0, via Wikimedia Commons. Cropped.
- Photo: P1898, CC BY 4.0, via Wikimedia Commons. Cropped.
- Photo: Elmer Domingo, CC BY-SA 4.0, via Wikimedia Commons. Cropped.

Each author name links to the photo's Commons page and each licence name links to the licence.

## The map

The live map is Google's keyless embed, loaded from Google at view time (nothing is stored here):
`https://www.google.com/maps?q=Common+Ground+8+Rockwell+Makati&z=16&output=embed`
The "Open in Google Maps" button goes to `https://www.google.com/maps/search/?api=1&query=Common+Ground+8+Rockwell+Makati`.

Nov 27 swap (Hugh didn't like the Pasig River photo): area-rockwell-towers.jpg = "Hidalgo Towers, Rockwell, Makati" by alfonsoereve (Panoramio), CC BY 3.0, https://commons.wikimedia.org/wiki/File:Hidalgo_Towers,_Rockwell,_Makati_-_panoramio.jpg, cropped to 4:3. area-rockwell-center.jpg is no longer used.

## The map's "Zooming in" photo sequence (added Nov 27, 2026, v7)

Hugh asked for real, aesthetic photos in the map's zoom-in sequence, not just words. The sequence shows four photos in order: Metro Manila, Makati, Rockwell, then Common Ground. Candidates were compared on contact sheets and picked for looks (blue hour or night skylines, clean compositions, no river, no grey sky, no watermark). Licences were checked through the Commons API (`action=query&prop=imageinfo&iiprop=url|extmetadata`) on Nov 27, 2026.

| Step | File | Title on Commons | Author | Licence | Source page |
|---|---|---|---|---|---|
| 1. Metro Manila | `locator-metro-manila.jpg` | Nighttime Metro Manila skyline seen from atop of Metrobank Center in Taguig City.jpg | YZJay | CC0 1.0 (public domain dedication): https://creativecommons.org/publicdomain/zero/1.0/ | https://commons.wikimedia.org/wiki/File:Nighttime_Metro_Manila_skyline_seen_from_atop_of_Metrobank_Center_in_Taguig_City.jpg |
| 2. Makati | `locator-makati.jpg` | Different Faces of Makati - Night (Benson Kua) - Flickr.jpg | Benson Kua | CC BY-SA 2.0: https://creativecommons.org/licenses/by-sa/2.0/ | https://commons.wikimedia.org/wiki/File:Different_Faces_of_Makati_-_Night_(Benson_Kua)_-_Flickr.jpg |
| 3. Rockwell | `locator-rockwell.jpg` | Rockwellcenter.jpg | Hollyckuhno | CC BY-SA 4.0: https://creativecommons.org/licenses/by-sa/4.0/ | https://commons.wikimedia.org/wiki/File:Rockwellcenter.jpg |
| 4. Common Ground | `cg-the-grounds.jpg` (reused, see the first table) | The Grounds, the community area | Common Ground | Not a free licence: the venue's own photo | https://www.commonground.work/philippines/8-rockwell/ |

Changes made: `locator-metro-manila.jpg` had the empty sky at the top cropped off (to 1920 x 1260 from the 1920 x 1440 Commons copy); `locator-makati.jpg` had 20 px cropped off the bottom; `locator-rockwell.jpg` was not cropped. All three were resized to 1400 px wide and saved as JPEG, quality 85. The page crops them further on screen with CSS and zooms in on them slowly. The two CC BY-SA photos stay under their own licences (share alike).

Credit shown in small print under the map card (keep it when the page is rebuilt; CC BY-SA requires it):

- Locator photos: YZJay, CC0; Benson Kua, CC BY-SA 2.0; Hollyckuhno, CC BY-SA 4.0; via Wikimedia Commons, cropped. Venue photo: Common Ground.

Each author name links to the photo's Commons page and each licence name links to the licence.

- Food photos (`food-rice-meal.jpg`, `food-both-plates.jpg`): cropped from the CoEx by Zone Out menu at Common Ground (COEX FOOD MENU1.jpg, the menu we ordered from). The venue's own menu photo; no credit line shown.
