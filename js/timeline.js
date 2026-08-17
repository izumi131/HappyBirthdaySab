/* ---------- Timeline + gallery + lightbox ---------- */

document.addEventListener("DOMContentLoaded", () => {

  /* every image that opens in the lightbox, in display order */
  const shots = [];

  /* Missing photo? Show a cute placeholder instead of a broken icon. */
  function onImgError(img, label) {
    img.remove();
    const ph = document.createElement("div");
    ph.style.cssText =
      "aspect-ratio:4/3;display:grid;place-content:center;gap:.4rem;border-radius:2px;" +
      "background:linear-gradient(150deg,#f3e6fb,#ffe4f1);color:#a274c4;" +
      "font-size:.72rem;text-align:center;padding:1rem;line-height:1.6";
    ph.innerHTML = `<div style="font-size:2rem">🐰</div><div>${label}</div>`;
    return ph;
  }

  /* ----- timeline ----- */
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
        pol.prepend(onImgError(img, "photo goes here"));
      }, { once: true });

      const index = shots.length;
      shots.push({ src: item.photo, cap: item.cap || item.title });
      pol.addEventListener("click", () => openLightbox(index));

      pol.append(img, cap);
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

  /* ----- gallery ----- */
  const gal = document.getElementById("gallery");

  DATA.gallery.forEach(shot => {
    const cell = document.createElement("div");
    cell.className = "gal-item reveal";

    const img = document.createElement("img");
    img.src = shot.src;
    img.alt = shot.cap;
    img.loading = "lazy";
    img.addEventListener("error", () => {
      cell.prepend(onImgError(img, "drop a photo here"));
    }, { once: true });

    const label = document.createElement("div");
    label.className = "glabel";
    label.textContent = shot.cap;

    const index = shots.length;
    shots.push(shot);
    cell.addEventListener("click", () => openLightbox(index));

    cell.append(img, label);
    gal.appendChild(cell);
  });

  refreshReveal();
  buildPageNav(document.getElementById("pagenav"), PAGES[0], PAGES[2]);


  /* ----- lightbox ----- */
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
