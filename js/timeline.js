/* ---------- Our Story timeline + photo collage + lightbox ---------- */

document.addEventListener("DOMContentLoaded", () => {

  /* every image that opens in the lightbox, in display order */
  const shots = [];

  /* Missing photo? Show a cute placeholder instead of a broken icon. */
  function placeholder(label, fill) {
    const ph = document.createElement("div");
    ph.style.cssText =
      "width:100%;height:100%;display:grid;place-content:center;gap:.35rem;border-radius:2px;" +
      "background:linear-gradient(150deg,#f3e6fb,#ffe4f1);color:#a274c4;" +
      "font-size:.68rem;text-align:center;padding:.8rem;line-height:1.5;" +
      (fill ? "" : "aspect-ratio:4/3;");
    ph.innerHTML = `<div style="font-size:1.8rem">🐰</div><div>${label}</div>`;
    return ph;
  }

  /* ============ TIMELINE ============ */
  const tl = document.getElementById("timeline");

  DATA.timeline.forEach((item, i) => {
    const wrap = document.createElement("div");
    wrap.className = "tl-item reveal";

    const card = document.createElement("div");
    card.className = "tl-card";

    if (item.photo) {
      const pol = document.createElement("div");
      pol.className = "polaroid";
      pol.style.setProperty("--tilt", (i % 2 ? 2.2 : -2.2) + "deg");

      const img = document.createElement("img");
      img.src = item.photo;
      img.alt = item.title;
      img.loading = "lazy";

      const cap = document.createElement("div");
      cap.className = "cap";
      cap.textContent = item.cap || "";

      img.addEventListener("error", () => {
        img.remove();
        pol.prepend(placeholder("photo goes here", false));
      }, { once: true });

      const index = shots.length;
      shots.push({ src: item.photo, cap: item.cap || item.title });
      pol.addEventListener("click", () => openLightbox(index));

      pol.append(img, cap);

      // a flower tucked into alternating corners, like a taped-on sticker
      placeAccent(pol, i % 2 ? ART.flowerPink : ART.flowerWhite,
                  i % 2 ? "tr" : "tl", 54, i % 2 ? 14 : -12);

      card.appendChild(pol);
    }

    card.insertAdjacentHTML("beforeend", `
      <div class="tl-date">${item.date}</div>
      <div class="tl-title">${item.title}</div>
      <p class="tl-text">${item.text}</p>
    `);

    wrap.appendChild(card);
    tl.appendChild(wrap);
  });


  /* ============ COLLAGE ============ */
  const grid = document.getElementById("collage");

  const TILTS = [-2.4, 1.8, -1.2, 2.6, -1.9, 1.1, -2.8, 2.1];

  DATA.gallery.forEach((entry, i) => {
    // entries may be a plain filename or { src, cap }
    const src = typeof entry === "string" ? entry : entry.src;
    const cap = typeof entry === "string" ? ""    : (entry.cap || "");

    const snap = document.createElement("div");
    snap.className = "snap reveal";
    snap.tabIndex = 0;
    snap.setAttribute("role", "button");
    snap.setAttribute("aria-label", cap ? `Photo: ${cap}` : `Photo ${i + 1}`);
    snap.style.setProperty("--tilt", TILTS[i % TILTS.length] + "deg");

    // nudge some frames off-centre so the columns don't look rigid
    if (i % 7 === 2)      snap.classList.add("inset-l");
    else if (i % 7 === 5) snap.classList.add("inset-r");

    // a few mounted like polaroids, with the caption printed underneath
    if (cap && i % 2 === 0) snap.classList.add("mount");

    if (i % 6 === 1) snap.classList.add("taped");

    const img = document.createElement("img");
    img.src = src;
    img.alt = cap || "";
    img.loading = "lazy";
    img.addEventListener("error", () => {
      img.remove();
      snap.prepend(placeholder("photo here", true));
    }, { once: true });

    snap.appendChild(img);

    if (cap) {
      const note = document.createElement("div");
      note.className = "note";
      note.textContent = cap;
      snap.appendChild(note);
    }

    // scatter a small set of stickers over roughly every fifth frame —
    // just the two flowers and the music box, nothing else
    if (i % 5 === 0) {
      const corners = ["tl", "tr", "bl", "br"];
      const set = [ART.flowerWhite, ART.flowerPink, ART.musicBox];
      const pick = set[(i / 5) % set.length | 0];
      placeAccent(snap,
                  pick,
                  corners[(i / 5) % 4 | 0],
                  pick === ART.musicBox ? 52 : 38 + (i % 3) * 9,
                  (i % 2 ? 1 : -1) * (8 + (i % 4) * 5));
    }

    const index = shots.length;
    shots.push({ src, cap });
    snap.addEventListener("click", () => openLightbox(index));
    snap.addEventListener("keydown", e => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openLightbox(index); }
    });

    grid.appendChild(snap);
  });

  // big soft stickers decorating the section itself
  const band = document.getElementById("collageBand");
  decorateSection(band, ART.flowerWhite, "top:5%;left:-3%;opacity:.26",     190, -16);
  decorateSection(band, ART.flowerPink,  "bottom:4%;right:-4%;opacity:.22", 220, 22);
  decorateSection(band, ART.musicBox,    "top:42%;right:-2%;opacity:.16",   160, -10);

  refreshReveal();
  buildPageNav(document.getElementById("pagenav"), PAGES[0], PAGES[2]);


  /* ============ LIGHTBOX ============ */
  const lb    = document.getElementById("lightbox");
  const lbImg = document.getElementById("lbImg");
  const lbCap = document.getElementById("lbCap");
  let at = 0;

  function show(i) {
    at = (i + shots.length) % shots.length;
    lbImg.src = shots[at].src;
    lbImg.alt = shots[at].cap;
    lbCap.textContent = shots[at].cap;
  }

  function openLightbox(i) {
    if (!shots.length) return;
    show(i);
    lb.classList.add("on");
    document.body.style.overflow = "hidden";
  }

  function close() {
    lb.classList.remove("on");
    document.body.style.overflow = "";
  }

  document.getElementById("lbClose").addEventListener("click", close);
  document.getElementById("lbPrev").addEventListener("click", () => show(at - 1));
  document.getElementById("lbNext").addEventListener("click", () => show(at + 1));

  // clicking the dark backdrop closes it, clicking the photo doesn't
  lb.addEventListener("click", e => { if (e.target === lb) close(); });

  document.addEventListener("keydown", e => {
    if (!lb.classList.contains("on")) return;
    if (e.key === "Escape")     close();
    if (e.key === "ArrowLeft")  show(at - 1);
    if (e.key === "ArrowRight") show(at + 1);
  });
});
