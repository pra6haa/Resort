/* =========================================================================
   APP.JS  —  you should not need to edit this file.
   All customization happens in js/scenes.js
   ========================================================================= */

(function () {

  // ---- Build the Pannellum tour config from SCENES -----------------------
  function buildTourConfig() {
    const scenes = {};
    Object.keys(SCENES).forEach(function (id) {
      const s = SCENES[id];
      scenes[id] = {
        title: s.title,
        type: "equirectangular",
        panorama: s.panorama,
        pitch: s.pitch || 0,
        yaw: s.yaw || 0,
        hfov: s.hfov || 110,
        hotSpots: (s.hotSpots || []).map(function (h) {
          return {
            pitch: h.pitch,
            yaw: h.yaw,
            type: h.type,
            text: h.text,
            sceneId: h.sceneId,
            targetYaw: h.targetYaw,
            targetPitch: h.targetPitch,
            cssClass: "hotspot-nav",
            createTooltipFunc: createNavHotspot,
            createTooltipArgs: h.text
          };
        })
      };
    });

    return {
      default: {
        firstScene: FIRST_SCENE,
        sceneFadeDuration: 900,
        autoLoad: true,
        showControls: false,
        compass: false,
        hfov: 110,
        minHfov: 50,
        maxHfov: 130
      },
      scenes: scenes
    };
  }

  // ---- Custom hotspot marker (arrow in a pulsing gold ring) --------------
  function createNavHotspot(hotSpotDiv, args) {
    hotSpotDiv.classList.add("hotspot-nav");
    hotSpotDiv.innerHTML =
      '<div class="ring"></div>' +
      '<div class="dot">' +
        '<svg viewBox="0 0 24 24" fill="none" stroke="#f4efe7" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">' +
          '<path d="M12 19V6"/><path d="M6 11l6-6 6 6"/>' +
        '</svg>' +
      '</div>';
    hotSpotDiv.title = args;
  }

  // ---- Init ---------------------------------------------------------------
  document.addEventListener("DOMContentLoaded", function () {

    // Branding
    document.getElementById("logo-img").src = LOGO_IMAGE;
    const logoLink = document.getElementById("logo-link");
    if (LOGO_LINK) { logoLink.href = LOGO_LINK; } else { logoLink.removeAttribute("href"); }

    const viewer = pannellum.viewer("panorama", buildTourConfig());

    const titleEl = document.getElementById("scene-title");
    const dockEl = document.getElementById("room-dock");
    const compassArrow = document.getElementById("compass-arrow");
    const loadingScreen = document.getElementById("loading-screen");

    function setActiveScene(sceneId) {
      titleEl.textContent = SCENES[sceneId].title;
      Array.prototype.forEach.call(dockEl.children, function (tile) {
        tile.classList.toggle("active", tile.dataset.scene === sceneId);
      });
    }

    // Build bottom room-picker dock
    Object.keys(SCENES).forEach(function (id) {
      const s = SCENES[id];
      const tile = document.createElement("div");
      tile.className = "room-tile";
      tile.dataset.scene = id;
      tile.innerHTML = '<img src="' + s.thumb + '" alt="' + s.title + '"><span>' + s.title + '</span>';
      tile.addEventListener("click", function () {
        if (id !== viewer.getScene()) {
          viewer.loadScene(id);
        }
      });
      dockEl.appendChild(tile);
    });

    viewer.on("load", function () {
      loadingScreen.classList.add("hidden");
      setActiveScene(viewer.getScene());
    });

    viewer.on("scenechange", function (sceneId) {
      setActiveScene(sceneId);
    });

    // Compass needle follows yaw
    viewer.on("render", function () {
      const yaw = viewer.getYaw ? viewer.getYaw() : 0;
      if (compassArrow) {
        compassArrow.style.transform = "rotate(" + (-yaw) + "deg)";
      }
    });

    // Fullscreen control
    document.getElementById("btn-fullscreen").addEventListener("click", function () {
      viewer.toggleFullscreen();
    });

    // Autorotate control
    let rotating = false;
    document.getElementById("btn-rotate").addEventListener("click", function (e) {
      rotating = !rotating;
      if (rotating) {
        viewer.startAutoRotate(3);
        e.currentTarget.classList.add("active");
      } else {
        viewer.stopAutoRotate();
        e.currentTarget.classList.remove("active");
      }
    });
  });

})();
