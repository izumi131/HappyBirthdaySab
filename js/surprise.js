/* ---------- Surprise page: make a wish, then the reveal ---------- */

document.addEventListener("DOMContentLoaded", () => {

  const before = document.getElementById("beforeWish");
  const after  = document.getElementById("afterWish");
  const cake   = document.getElementById("cake");

  document.getElementById("ageLine").textContent  = `${DATA.age} years of you`;
  document.getElementById("bigWish").textContent  = DATA.surprise.wish;
  document.getElementById("wishNote").textContent = DATA.surprise.note;
  document.getElementById("wishClose").textContent = DATA.surprise.close;
  document.getElementById("finalSign").innerHTML  = `— ${DATA.from} 🤍`;

  /* video, or a friendly note if it isn't there yet */
  const frame = document.getElementById("videoFrame");
  if (DATA.surprise.video) {
    const v = document.createElement("video");
    v.src = DATA.surprise.video;
    v.controls = true;
    v.playsInline = true;
    v.preload = "metadata";
    v.addEventListener("error", () => {
      frame.innerHTML =
        `<div class="video-missing">🎬<br>Your video goes here.<br>
         <small>Drop it in <b>assets/video/</b> and set the filename in <b>js/data.js</b>.</small></div>`;
    }, { once: true });
    // pause the background song while she watches
    v.addEventListener("play", () => Music.pause());
    frame.appendChild(v);
  } else {
    frame.classList.add("hidden");
  }

  let wished = false;

  function makeWish() {
    if (wished) return;
    wished = true;

    const r = cake.getBoundingClientRect();
    burstAt(r.left + r.width / 2, r.top + r.height / 2,
            ["🎂", "🕯️", "✨", "💜", "🎀", "👑"]);
    confetti(240);
    Music.play();

    setTimeout(() => {
      before.style.transition = "opacity .6s ease, transform .6s ease";
      before.style.opacity = "0";
      before.style.transform = "translateY(-26px) scale(.92)";
      before.style.pointerEvents = "none";
    }, 600);

    setTimeout(() => {
      before.classList.add("hidden");
      after.classList.add("shown");
    }, 1250);

    // a second wave, because it's her birthday
    setTimeout(() => confetti(120), 2200);
  }

  cake.addEventListener("click", makeWish);
  cake.addEventListener("keydown", e => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); makeWish(); }
  });

  document.getElementById("moreBtn").addEventListener("click", e => {
    confetti(200);
    burstAt(e.clientX, e.clientY, ["🎉", "💜", "🎀", "✨", "🐰"]);
  });

  /* ----- placed stickers ----- */
  const stage = document.querySelector(".reveal-stage");
  decorateSection(stage, ART.flowerWhite, "top:8%;left:-4%;opacity:.28",     200, -16);
  decorateSection(stage, ART.flowerPink,  "bottom:10%;right:-4%;opacity:.24", 190, 20);
  decorateSection(stage, ART.bunny,       "bottom:4%;left:-2%;opacity:.24",  150, 8);

  buildPageNav(document.getElementById("pagenav"), PAGES[3], PAGES[0]);
});
