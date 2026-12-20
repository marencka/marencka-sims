const video = document.querySelector(".scene");

// The poster covers the scene, so hold the video download until the HUD's own
// assets have landed (or 2s pass, so a slow third-party script can't stall it).
const pageLoaded = new Promise((res) => {
  if (document.readyState === "complete") res();
  else addEventListener("load", res, { once: true });
});
const settled = Promise.race([pageLoaded, new Promise((res) => setTimeout(res, 2000))]);

if (video) settled.then(start);

function start() {
  const small = window.matchMedia("(max-width: 820px)").matches;
  const base = small ? "media/scene-mobile" : "media/scene";

  [["webm", "video/webm"], ["mp4", "video/mp4"]].forEach(([ext, type]) => {
    const source = document.createElement("source");
    source.src = `${base}.${ext}?v=2`;
    source.type = type;
    video.append(source);
  });

  video.load();

  video.play().catch(() => {});

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    video.pause();
  }
}
