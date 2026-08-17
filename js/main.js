/* ============================================================
   Shared engine — runs on every page.
   Background, navigation, music, floating decor, reveals.
   You shouldn't need to edit this file. Edit data.js instead.
   ============================================================ */

const PAGES = [
  { file: "index.html",    label: "Home"      },
  { file: "timeline.html", label: "Our Story" },
  { file: "letter.html",   label: "Letter"    },
  { file: "quiz.html",     label: "Quiz"      },
  { file: "surprise.html", label: "Surprise"  },
];

const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- background layers ---------- */
function buildBackground() {
  const sky = document.createElement("div");
  sky.className = "sky";

  const aurora = document.createElement("div");
  aurora.className = "aurora";
  aurora.innerHTML = "<span></span><span></span><span></span>";

  const stars = document.createElement("div");
  stars.className = "stars";
  const count = window.innerWidth < 700 ? 55 : 110;
  for (let i = 0; i < count; i++) {
    const s = document.createElement("i");
    s.className = "star";
    const size = Math.random() * 2.4 + 0.8;
    s.style.width = s.style.height = size + "px";
    s.style.left = Math.random() * 100 + "%";
    s.style.top = Math.random() * 100 + "%";
    s.style.setProperty("--dur", (1.8 + Math.random() * 3.4) + "s");
    s.style.animationDelay = (Math.random() * 4) + "s";
    stars.appendChild(s);
  }

  document.body.prepend(sky, aurora, stars);
}

/* ---------- top navigation ---------- */
function buildNav() {
  const here = location.pathname.split("/").pop() || "index.html";

  const bar = document.createElement("nav");
  bar.className = "topbar";

  const home = document.createElement("a");
  home.className = "home";
  home.href = "index.html";
  home.textContent = DATA.her;

  const links = document.createElement("div");
  links.className = "navlinks";
  PAGES.forEach(p => {
    const a = document.createElement("a");
    a.href = p.file;
    a.textContent = p.label;
    if (p.file === here) {
      a.classList.add("active");
      a.setAttribute("aria-current", "page");
    }
    links.appendChild(a);
  });

  bar.append(home, links);
  document.body.prepend(bar);
}

/* ---------- music that survives page changes ----------
   Position + on/off state are kept in sessionStorage so the song
   continues where it left off as she moves between pages.        */
const Music = {
  el: null,
  btn: null,

  init() {
    if (!DATA.music) return;

    this.el = document.createElement("audio");
    this.el.src = DATA.music;
    this.el.loop = true;
    this.el.preload = "auto";
    this.el.volume = 0.55;
    document.body.appendChild(this.el);

    this.btn = document.createElement("button");
    this.btn.className = "music-btn";
    this.btn.type = "button";
    this.btn.setAttribute("aria-label", "Toggle music");
    this.btn.textContent = "♪";
    this.btn.addEventListener("click", () => this.toggle());
    document.body.appendChild(this.btn);

    // resume where the previous page stopped
    const at = parseFloat(sessionStorage.getItem("music-at") || "0");
    if (at > 0) {
      this.el.addEventListener("loadedmetadata", () => {
        if (at < this.el.duration) this.el.currentTime = at;
      }, { once: true });
    }

    // No song uploaded yet (or a wrong filename) — don't show a dead button.
    this.el.addEventListener("error", () => {
      clearInterval(this.ticker);
      this.btn.remove();
      this.el.remove();
      this.el = null;
    }, { once: true });

    if (sessionStorage.getItem("music-on") === "1") this.play();

    // keep the position fresh for the next page
    this.ticker = setInterval(() => {
      if (this.el && !this.el.paused) sessionStorage.setItem("music-at", this.el.currentTime);
    }, 1000);
    window.addEventListener("pagehide", () => {
      if (this.el) sessionStorage.setItem("music-at", this.el.currentTime);
    });
  },

  play() {
    if (!this.el) return;
    this.el.play().then(() => {
      sessionStorage.setItem("music-on", "1");
      this.btn.classList.add("playing");
      this.btn.textContent = "♪";
    }).catch(() => {
      // Autoplay was blocked — start on her first tap instead.
      if (this.armed) return;
      this.armed = true;
      document.addEventListener("pointerdown", () => {
        this.armed = false;
        this.play();
      }, { once: true });
    });
  },

  pause() {
    if (!this.el) return;
    this.el.pause();
    sessionStorage.setItem("music-on", "0");
    this.btn.classList.remove("playing");
    this.btn.textContent = "🔇";
  },

  toggle() { this.el.paused ? this.play() : this.pause(); },
};

/* ---------- floating decorations ---------- */
/* Small, quiet drift in the background — petals and sparkles only.
   The sticker images are placed deliberately instead (see placeAccent). */
function spawnFloaty() {
  if (calm || document.hidden) return;
  const el = document.createElement("span");
  el.className = "floaty";
  el.textContent = DATA.floaties[Math.floor(Math.random() * DATA.floaties.length)];
  el.style.left = Math.random() * 96 + "vw";
  el.style.fontSize = (11 + Math.random() * 13) + "px";
  el.style.setProperty("--dur", (9 + Math.random() * 8) + "s");
  el.style.setProperty("--spin", (Math.random() * 340 - 170) + "deg");
  el.style.opacity = 0.3 + Math.random() * 0.3;
  document.body.appendChild(el);
  el.addEventListener("animationend", () => el.remove());
}

/* ---------- placed sticker accents ---------- */

/* Pin a sticker to one corner of an element (which must be positioned). */
function placeAccent(host, src, corner, size, rot) {
  const img = document.createElement("img");
  img.src = src;
  img.alt = "";
  img.className = "accent sway " + corner;
  img.style.width = size + "px";
  img.style.setProperty("--rot", rot + "deg");
  img.style.transform = `rotate(${rot}deg)`;
  host.appendChild(img);
  return img;
}

/* Drop a bigger sticker somewhere in a section, behind the content. */
function decorateSection(section, src, css, size, rot) {
  const img = document.createElement("img");
  img.src = src;
  img.alt = "";
  img.className = "section-accent";
  img.style.cssText = css;
  img.style.width = size + "px";
  img.style.transform = `rotate(${rot}deg)`;
  section.appendChild(img);
}

/* The sticker art used for accents. data.js can override any of these. */
const ART = Object.assign({
  flowerWhite: "assets/stickers/flower-white.svg",
  flowerPink:  "assets/stickers/flower-pink.svg",
  bow:         "assets/stickers/bow.svg",
}, (typeof DATA !== "undefined" && DATA.art) || {});

/* ---------- cursor sparkle trail ---------- */
function initTrail() {
  if (calm || window.matchMedia("(hover: none)").matches) return;
  const marks = ["✨", "·", "💫", "✧"];
  let last = 0;
  document.addEventListener("pointermove", e => {
    const now = Date.now();
    if (now - last < 55) return;
    last = now;
    const s = document.createElement("span");
    s.className = "trail";
    s.textContent = marks[Math.floor(Math.random() * marks.length)];
    s.style.left = e.clientX + "px";
    s.style.top = e.clientY + "px";
    document.body.appendChild(s);
    setTimeout(() => s.remove(), 900);
  });
}

/* ---------- little burst on click ---------- */
function burstAt(x, y, chars) {
  const set = chars || ["💜", "🎀", "✨", "🩷", "🐰"];
  for (let i = 0; i < 9; i++) {
    const p = document.createElement("span");
    p.className = "burst";
    p.textContent = set[Math.floor(Math.random() * set.length)];
    p.style.left = x + "px";
    p.style.top = y + "px";
    const angle = (Math.PI * 2 * i) / 9 + Math.random() * 0.5;
    const dist = 55 + Math.random() * 75;
    p.style.setProperty("--bx", Math.cos(angle) * dist + "px");
    p.style.setProperty("--by", Math.sin(angle) * dist + "px");
    p.style.setProperty("--br", (Math.random() * 460 - 230) + "deg");
    document.body.appendChild(p);
    setTimeout(() => p.remove(), 900);
  }
}

function initClickBurst() {
  if (calm) return;
  document.addEventListener("click", e => {
    // skip clicks on things that already do something visual
    if (e.target.closest("a, button, .polaroid, .gal-item, .flip")) return;
    burstAt(e.clientX, e.clientY);
  });
}

/* ---------- confetti ---------- */
function confetti(amount) {
  const n = amount || 130;
  const colors = ["#f3d68b", "#ff9ecd", "#c9a4f0", "#fff2c9", "#ffc9e4", "#a05ce0"];
  for (let i = 0; i < n; i++) {
    setTimeout(() => {
      const c = document.createElement("i");
      c.className = "confetti";
      const w = 6 + Math.random() * 8;
      c.style.width = w + "px";
      c.style.height = (w * (0.4 + Math.random())) + "px";
      c.style.background = colors[Math.floor(Math.random() * colors.length)];
      c.style.left = Math.random() * 100 + "vw";
      c.style.setProperty("--dur", (2.8 + Math.random() * 3) + "s");
      c.style.setProperty("--spin", (Math.random() * 1100 - 550) + "deg");
      document.body.appendChild(c);
      c.addEventListener("animationend", () => c.remove());
    }, Math.random() * 700);
  }
}

/* ---------- scroll reveal ---------- */
function initReveal() {
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (en.isIntersecting) {
        en.target.classList.add("in");
        io.unobserve(en.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });

  document.querySelectorAll(".reveal").forEach(el => io.observe(el));

  // Safety net: .reveal hides content with opacity:0, so if the observer never
  // runs the page would look blank. Show everything after a few seconds no matter what.
  clearTimeout(initReveal.net);
  initReveal.net = setTimeout(() => {
    document.querySelectorAll(".reveal:not(.in)").forEach(el => el.classList.add("in"));
  }, 4000);
}

/* Call this after you inject new .reveal elements into the page. */
function refreshReveal() { initReveal(); }

/* ---------- shared page footer nav ---------- */
function buildPageNav(container, prev, next) {
  if (!container) return;
  if (prev) {
    const a = document.createElement("a");
    a.className = "btn ghost";
    a.href = prev.file;
    a.textContent = "← " + prev.label;
    container.appendChild(a);
  }
  if (next) {
    const a = document.createElement("a");
    a.className = "btn";
    a.href = next.file;
    a.textContent = next.label + " →";
    container.appendChild(a);
  }
}

/* ---------- boot ---------- */
/* If data.js has a typo, DATA never gets defined and every page would render
   as a blank screen. Say so plainly instead. */
function dataBroken() {
  document.body.innerHTML =
    `<div style="max-width:640px;margin:22vh auto;padding:2rem;font-family:system-ui,sans-serif;
                 color:#fdf4fb;background:#3a1560;border:1px solid #ff9ecd;border-radius:18px;line-height:1.8">
       <h2 style="margin:0 0 .6rem;color:#f3d68b">js/data.js has a typo</h2>
       <p style="color:#e3cff2">The site can't read your content file, so nothing can load.</p>
       <p style="color:#e3cff2">Open <b>js/data.js</b> and look for a <b>missing comma</b>, a
       <b>missing quote mark</b>, or an <b>apostrophe inside single quotes</b> — that's almost always it.
       Press <b>F12</b> and open the Console tab to see the exact line number.</p>
     </div>`;
}

document.addEventListener("DOMContentLoaded", () => {
  if (typeof DATA === "undefined") { dataBroken(); return; }

  buildBackground();
  buildNav();
  Music.init();
  initTrail();
  initClickBurst();
  initReveal();

  if (!calm) {
    setInterval(spawnFloaty, 1400);
    for (let i = 0; i < 5; i++) setTimeout(spawnFloaty, i * 400);
  }
});
