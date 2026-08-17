/* ---------- Landing page: gift box + countdown ---------- */

document.addEventListener("DOMContentLoaded", () => {

  document.getElementById("heroName").textContent = DATA.her.split(" ").pop();
  document.getElementById("eyebrow").textContent  = DATA.landing.eyebrow;
  document.getElementById("tagline").textContent  = DATA.landing.tagline;

  /* ----- the gift box ----- */
  const gift  = document.getElementById("gift");
  const pre   = document.getElementById("preOpen");
  const after = document.getElementById("afterOpen");

  let opened = false;

  function openGift() {
    if (opened) return;
    opened = true;

    gift.classList.add("open");
    const r = gift.getBoundingClientRect();
    burstAt(r.left + r.width / 2, r.top + r.height / 2, ["👑", "💜", "🎀", "✨", "🩰", "🌸"]);
    confetti(150);
    Music.play();

    setTimeout(() => {
      pre.style.transition = "opacity .6s ease, transform .6s ease";
      pre.style.opacity = "0";
      pre.style.transform = "translateY(-24px) scale(.9)";
      pre.style.pointerEvents = "none";
    }, 700);

    setTimeout(() => {
      pre.classList.add("hidden");
      after.classList.add("shown");
      sessionStorage.setItem("gift-opened", "1");
    }, 1300);
  }

  gift.addEventListener("click", openGift);
  gift.addEventListener("keydown", e => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openGift(); }
  });

  // If she already opened it and came back to this page, skip the animation.
  if (sessionStorage.getItem("gift-opened") === "1") {
    opened = true;
    pre.classList.add("hidden");
    after.classList.add("shown");
  }


  /* ----- countdown ----- */
  const box = document.getElementById("countdown");
  const target = DATA.birthday.getTime();
  let celebrated = false;

  const UNITS = [
    { key: "d", label: "Days"    },
    { key: "h", label: "Hours"   },
    { key: "m", label: "Minutes" },
    { key: "s", label: "Seconds" },
  ];

  // build the cells once, then only update the numbers
  box.innerHTML = UNITS.map(u =>
    `<div class="cd-cell"><div class="cd-num" data-u="${u.key}">00</div><div class="cd-lab">${u.label}</div></div>`
  ).join("");

  const nums = {};
  UNITS.forEach(u => { nums[u.key] = box.querySelector(`[data-u="${u.key}"]`); });

  function pad(n) { return String(n).padStart(2, "0"); }

  function tick() {
    const left = target - Date.now();

    if (left <= 0) {
      box.innerHTML = `<div class="cd-done script">${DATA.landing.bigDay} 🎂</div>`;
      if (!celebrated) { celebrated = true; confetti(200); }
      clearInterval(timer);
      return;
    }

    const s = Math.floor(left / 1000);
    nums.d.textContent = pad(Math.floor(s / 86400));
    nums.h.textContent = pad(Math.floor(s / 3600) % 24);
    nums.m.textContent = pad(Math.floor(s / 60) % 60);
    nums.s.textContent = pad(s % 60);
  }

  tick();
  const timer = setInterval(tick, 1000);


  /* ----- placed stickers ----- */
  const stage = document.querySelector(".stage");
  decorateSection(stage, ART.flowerWhite, "top:12%;left:-4%;opacity:.3",   200, -18);
  decorateSection(stage, ART.flowerPink,  "bottom:14%;right:-4%;opacity:.26", 180, 20);

  const doorBand = document.querySelector("section.band");
  if (doorBand) {
    decorateSection(doorBand, ART.musicBox, "bottom:2%;left:-3%;opacity:.22", 170, -10);
    decorateSection(doorBand, ART.bow,      "top:4%;right:-2%;opacity:.22",   150, 14);
  }
});
