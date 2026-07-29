/* =========================================================================
   SCENES.JS
   -------------------------------------------------------------------------
   This is the ONLY file you need to edit to add your own resort.

   1. RESORT_NAME / LOGO       -> your branding
   2. SCENES                   -> one entry per 360 photo (room/area)
   3. hotSpots inside a scene  -> the clickable arrows that jump to another
                                  room, just like Google Street View.

   HOW TO ADD A NEW ROOM
   -------------------------------------------------------------------------
   1. Drop your equirectangular 360 photo (2:1 ratio, e.g. 4000x2000) into
      the /images folder, e.g. images/pool.jpg
   2. Make a small square crop of it (any image editor) and save it into
      /images/thumbs, e.g. images/thumbs/pool.jpg  (used for the bottom
      room-picker strip)
   3. Copy one of the blocks below, give it a new id (e.g. "pool"), point
      "panorama" and "thumb" at your new files, and write a "title".
   4. Add a hotSpot in whichever room should link TO the new room, and
      (optional but recommended) add one back FROM the new room.

   HOTSPOT COORDINATES
   -------------------------------------------------------------------------
   yaw   = compass direction, -180 to 180 (0 = straight ahead when the pano
           loads, positive = right, negative = left)
   pitch = up/down tilt, -90 (straight down) to 90 (straight up), 0 = level

   Easiest way to find the right numbers: open the tour in your browser,
   use the on-screen "Set hotspot" helper described in README.md, or just
   guess (e.g. 0) and nudge the number up/down after refreshing the page.
   ========================================================================= */

const RESORT_NAME = "Your Resort Name";
const LOGO_IMAGE  = "images/logo.png";   // put your real logo file here
const LOGO_LINK   = "https://google.com"; // where the logo click goes (optional)

const SCENES = {

  bedroom: {
    title: "Master Bedroom",
    panorama: "images/bedroom.jpg",
    thumb: "images/thumbs/bedroom.jpg",
    // where the view faces when this scene first loads
    pitch: 0,
    yaw: 0,
    hfov: 110,
    hotSpots: [
      {
        pitch: -2,
        yaw: 120,
        type: "scene",
        text: "Go to Hall",
        sceneId: "hall",
        targetYaw: 0,
        targetPitch: 0
      },
      {
        pitch: -2,
        yaw: -140,
        type: "scene",
        text: "Go to Living Room",
        sceneId: "living-room",
        targetYaw: 20,
        targetPitch: 0
      }
    ]
  },

  hall: {
    title: "Hall",
    panorama: "images/hall.jpg",
    thumb: "images/thumbs/hall.jpg",
    pitch: 0,
    yaw: 0,
    hfov: 110,
    hotSpots: [
      {
        pitch: -2,
        yaw: -60,
        type: "scene",
        text: "Go to Bedroom",
        sceneId: "bedroom",
        targetYaw: 0,
        targetPitch: 0
      },
      {
        pitch: -2,
        yaw: 100,
        type: "scene",
        text: "Go to Living Room",
        sceneId: "living-room",
        targetYaw: -30,
        targetPitch: 0
      }
    ]
  },

  "living-room": {
    title: "Living Room",
    panorama: "images/living-room.jpg",
    thumb: "images/thumbs/living-room.jpg",
    pitch: 0,
    yaw: 0,
    hfov: 110,
    hotSpots: [
      {
        pitch: -2,
        yaw: 160,
        type: "scene",
        text: "Go to Hall",
        sceneId: "hall",
        targetYaw: 0,
        targetPitch: 0
      },
      {
        pitch: -2,
        yaw: -100,
        type: "scene",
        text: "Go to Bedroom",
        sceneId: "bedroom",
        targetYaw: -120,
        targetPitch: 0
      }
    ]
  }

};

// The scene that loads first when the page opens
const FIRST_SCENE = "bedroom";
