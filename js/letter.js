/* ---------- Letter page: envelope, word-by-word writing, flip cards ---------- */

document.addEventListener("DOMContentLoaded", () => {

  const envStage = document.getElementById("envStage");
  const envelope = document.getElementById("envelope");
  const envHint  = document.getElementById("envHint");
  const letter   = document.getElementById("letter");
  const body     = document.getElementById("letterBody");
  const skipRow  = document.getElementById("skipRow");
  const skipBtn  = document.getElementById("skipBtn");

  document.getElementById("salut").textContent = DATA.letter.salutation;
  document.getElementById("sign").innerHTML =
    `${DATA.letter.signoff}<br>${DATA.from} 🤍`;

  /* pre-build a <p> per paragraph, empty for now */
  const paras = DATA.letter.paragraphs.map(text => {
    const p = document.createElement("p");
    p.dataset.full = text;
    body.appendChild(p);
    return p;
  });

  let writing = false;
  let done = false;

  /* Write every paragraph out word by word, in sequence. */
  function write() {
    writing = true;
    let pi = 0;

    function nextParagraph() {
      if (pi >= paras.length) { finish(); return; }

      const p = paras[pi];
      const words = p.dataset.full.split(" ");
      let wi = 0;
      p.classList.add("typing");

      const timer = setInterval(() => {
        if (done) { clearInterval(timer); return; }

        p.textContent = words.slice(0, ++wi).join(" ");

        if (wi >= words.length) {
          clearInterval(timer);
          p.classList.remove("typing");
          pi++;
          setTimeout(nextParagraph, 420);
        }
      }, 62);
    }

    nextParagraph();
  }

  /* Dump the whole letter instantly. */
  function finish() {
    done = true;
    paras.forEach(p => {
      p.textContent = p.dataset.full;
      p.classList.remove("typing");
    });
    skipRow.classList.add("hidden");
    document.getElementById("sign").style.opacity = "1";
  }

  skipBtn.addEventListener("click", finish);

  envelope.addEventListener("click", () => {
    if (writing) return;

    envelope.classList.add("open");
    const r = envelope.getBoundingClientRect();
    burstAt(r.left + r.width / 2, r.top + r.height / 2, ["💌", "💜", "🎀", "✨"]);

    setTimeout(() => {
      envStage.classList.add("gone");
      envHint.textContent = "Take your time.";
    }, 900);

    setTimeout(() => {
      envStage.classList.add("hidden");
      letter.classList.remove("hidden");
      skipRow.classList.remove("hidden");
      letter.scrollIntoView({ behavior: "smooth", block: "center" });
      write();
    }, 1500);
  });


  /* ----- reasons flip cards ----- */
  const grid = document.getElementById("reasons");

  DATA.reasons.forEach((reason, i) => {
    const card = document.createElement("button");
    card.className = "flip reveal";
    card.type = "button";
    card.setAttribute("aria-label", reason.title + " — tap to read");

    card.innerHTML = `
      <div class="flip-in">
        <div class="flip-face flip-front">
          <div class="num">${String(i + 1).padStart(2, "0")}</div>
          <div class="ttl">${reason.title}</div>
          <div class="hint">tap me</div>
        </div>
        <div class="flip-face flip-back">${reason.text}</div>
      </div>`;

    card.addEventListener("click", e => {
      card.classList.toggle("flipped");
      if (card.classList.contains("flipped")) {
        burstAt(e.clientX, e.clientY, ["💜", "✨", "🩷"]);
      }
    });

    grid.appendChild(card);
  });

  /* ----- placed stickers ----- */
  // a bunny peeking over the corner of the letter
  placeAccent(letter, ART.bunny, "br", 92, 8);
  placeAccent(letter, ART.flowerWhite, "tl", 58, -14);

  const bands = document.querySelectorAll(".band");
  decorateSection(bands[0], ART.flowerPink, "top:10%;right:-3%;opacity:.22", 180, 18);
  decorateSection(bands[1], ART.bow,        "top:6%;left:-2%;opacity:.2",    140, -14);
  decorateSection(bands[1], ART.cat,        "bottom:3%;right:-2%;opacity:.22", 150, 10);

  refreshReveal();
  buildPageNav(document.getElementById("pagenav"), PAGES[1], PAGES[3]);
});
