# Resort 360° Virtual Tour

A Google Street View–style virtual tour: click an arrow (or a thumbnail at the
bottom) and it glides into the next room. Your logo sits top-left, like
Panocool-style tours.

Working demo included with placeholder rooms (Bedroom → Hall → Living Room)
so you can open `index.html` right now and see it working before you plug in
your own photos.

## 1. Requirements for your photos

- Each room/area needs **one equirectangular 360° photo** (the panoramic
  "flat" kind that wraps into a sphere — most 360 cameras like Insta360,
  Ricoh Theta, GoPro Max, etc. export this automatically).
- Aspect ratio must be **2:1** (e.g. 4000×2000, 6000×3000).
- JPG, reasonably compressed (aim for under ~3–5MB per photo so the tour
  loads fast on mobile data).

## 2. Add your files (easiest way — recommended)

Your camera almost certainly exports photos as `NAME.JPG` (capital letters) —
that's completely normal and not something you need to fix by hand. This
project includes a small browser tool, **`prepare-photo.html`**, that does
everything for you — no Python, no command line, no installs, pure
HTML/CSS/JS running entirely in your browser:

1. Open `prepare-photo.html` (just double-click it, works with no server)
2. Type the room name (e.g. `bedroom`)
3. Drag your raw camera photo in
4. It resizes it to a web-friendly size and shows two download buttons —
   one for the main photo, one for its thumbnail
5. Save the first download into `images/`, the second into `images/thumbs/`
6. Copy the code block it shows you into `js/scenes.js`

Nothing is uploaded anywhere — the resizing happens locally on your machine
using the Canvas API.

## 2b. Add your files manually (if you'd rather not use the tool)

```
resort-360-tour/
├── index.html
├── css/style.css
├── js/app.js
├── js/scenes.js      <-- you only edit this one
└── images/
    ├── logo.png              <-- your resort logo (PNG, transparent bg looks best)
    ├── bedroom.jpg            <-- your 360 photos
    ├── hall.jpg
    ├── living-room.jpg
    └── thumbs/
        ├── bedroom.jpg        <-- small square crop of each photo, for the bottom strip
        ├── hall.jpg
        └── living-room.jpg
```

1. Replace `images/logo.png` with your real logo.
2. Replace `images/bedroom.jpg`, `hall.jpg`, `living-room.jpg` with your own
   360 photos (keep the same file names, or update the paths in
   `js/scenes.js`).
3. Make a small square crop (any size, e.g. 400×400) of each 360 photo and
   save it into `images/thumbs/` — this is what shows in the room-picker
   strip at the bottom. Any image editor / Preview / Photoshop / an online
   cropper works fine.

## 3. Add more rooms

Open `js/scenes.js`. Every room is one block like this:

```js
pool: {
  title: "Swimming Pool",
  panorama: "images/pool.jpg",
  thumb: "images/thumbs/pool.jpg",
  pitch: 0, yaw: 0, hfov: 110,
  hotSpots: [
    { pitch: -2, yaw: 90, type: "scene", text: "Go to Garden",
      sceneId: "garden", targetYaw: 0, targetPitch: 0 }
  ]
}
```

Copy that block, rename `pool` to your room's id, and fill in your file
paths. Add a `hotSpots` entry wherever you want a clickable arrow to another
room. Full explanation of `yaw`/`pitch` is in the comments at the top of
`scenes.js`.

**Tip for placing hotspot arrows accurately:** open the tour in your browser,
open the browser console (F12), and type:

```js
document.querySelector('#panorama').addEventListener('click', () => {
  // logs the current view direction so you know what yaw/pitch to use
});
```

Or simpler — just guess `yaw: 0`, refresh, look at where the arrow lands,
and nudge the number left/right (negative = left, positive = right) until it
sits over the doorway/path you want.

## 4. Branding

At the top of `js/scenes.js`:

```js
const RESORT_NAME = "Your Resort Name";   // currently unused in header text but handy to keep
const LOGO_IMAGE  = "images/logo.png";
const LOGO_LINK   = "https://your-resort-website.com"; // clicking the logo goes here
```

## 5. Put it online

Any normal web host works (cPanel, Netlify, Vercel, S3, your own server).
Because browsers block loading local files for security, **you must serve it
over http(s)**, not just double-click `index.html` from your file system —
use any of these to test locally:

```bash
# Python 3
python3 -m http.server 8000
# then open http://localhost:8000
```

Then upload the whole `resort-360-tour` folder to your web host and point a
link/subdomain at it, e.g. `https://yourresort.com/360/`.

## What's included

- **Pannellum** (free, open-source, MIT licensed) — the actual 360° renderer,
  loaded from a CDN, no build step needed.
- Click-to-navigate arrows between scenes (like Street View).
- A bottom thumbnail strip to jump straight to any room.
- Logo top-left, current room name top-right.
- Fullscreen and auto-rotate buttons.
- Mobile-friendly (touch drag to look around, pinch to zoom).

## Credits / license

Pannellum is MIT licensed — free for commercial use, no attribution
required (though it's appreciated): https://pannellum.org
