/* ---------- Quiz page ---------- */

document.addEventListener("DOMContentLoaded", () => {

  const qView   = document.getElementById("qView");
  const rView   = document.getElementById("rView");
  const bar     = document.getElementById("qBar");
  const count   = document.getElementById("qCount");
  const text    = document.getElementById("qText");
  const opts    = document.getElementById("qOpts");
  const feed    = document.getElementById("qFeed");

  const total = DATA.quiz.length;
  let at = 0;
  let score = 0;

  function render() {
    const item = DATA.quiz[at];

    count.textContent = `Question ${at + 1} of ${total}`;
    text.textContent  = item.q;
    bar.style.width   = ((at / total) * 100) + "%";

    feed.textContent = "";
    feed.classList.remove("on");

    opts.innerHTML = "";
    item.options.forEach((label, i) => {
      const b = document.createElement("button");
      b.className = "q-opt";
      b.type = "button";
      b.textContent = label;
      b.addEventListener("click", e => choose(i, b, e));
      opts.appendChild(b);
    });
  }

  function choose(picked, btn, event) {
    const item = DATA.quiz[at];
    const right = picked === item.answer;

    // lock every option so she can't double-answer
    [...opts.children].forEach((b, i) => {
      b.disabled = true;
      if (i === item.answer) b.classList.add("right");
    });
    if (!right) btn.classList.add("wrong");

    if (right) {
      score++;
      burstAt(event.clientX, event.clientY, ["💜", "✨", "🎀", "🌸"]);
    }

    feed.textContent = right ? item.onRight : item.onWrong;
    feed.classList.add("on");

    setTimeout(() => {
      at++;
      if (at < total) render();
      else showResult();
    }, 1500);
  }

  function showResult() {
    bar.style.width = "100%";
    qView.classList.add("hidden");
    rView.classList.remove("hidden");

    const ratio = score / total;
    const verdict = DATA.quizVerdicts.find(v => ratio >= v.min) ||
                    DATA.quizVerdicts[DATA.quizVerdicts.length - 1];

    document.getElementById("rScore").textContent   = `${score}/${total}`;
    document.getElementById("rVerdict").textContent = verdict.text;
    document.getElementById("rNote").textContent    = verdict.note;

    if (ratio >= 0.7) confetti(160);
  }

  document.getElementById("againBtn").addEventListener("click", () => {
    at = 0;
    score = 0;
    rView.classList.add("hidden");
    qView.classList.remove("hidden");
    render();
  });

  /* ----- placed stickers ----- */
  placeAccent(document.getElementById("quiz"), ART.flowerPink,  "tr", 62, 16);
  placeAccent(document.getElementById("quiz"), ART.flowerWhite, "bl", 54, -12);
  const band = document.querySelector("section.band");
  decorateSection(band, ART.lily, "bottom:5%;left:-3%;opacity:.2",  180, -12);
  decorateSection(band, ART.bow,  "top:8%;right:-2%;opacity:.22",   140, 14);

  render();
  buildPageNav(document.getElementById("pagenav"), PAGES[2], PAGES[4]);
});
