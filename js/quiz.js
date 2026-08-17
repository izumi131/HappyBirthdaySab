/* ---------- Quiz page ---------- */

document.addEventListener("DOMContentLoaded", () => {

  const qView = document.getElementById("qView");
  const rView = document.getElementById("rView");
  const bar   = document.getElementById("qBar");
  const count = document.getElementById("qCount");
  const text  = document.getElementById("qText");
  const opts  = document.getElementById("qOpts");
  const feed  = document.getElementById("qFeed");

  const total = DATA.quiz.length;
  let at = 0;
  let score = 0;

  /* ---- typed-answer matching ----
     Strip punctuation and case so "Stats.FM Pro" and "stats fm pro" are
     the same thing. She's right if her answer contains every word in any
     one of the keyword groups — she doesn't have to word it like you did. */
  function normalize(s) {
    return s.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
  }

  function isTypedCorrect(value, groups) {
    const v = normalize(value);
    if (!v) return false;
    return (groups || []).some(group =>
      group.every(word => v.includes(normalize(word)))
    );
  }

  /* ---- shared: lock in an answer, then move on ---- */
  function settle(correct, item, x, y) {
    if (correct) {
      score++;
      if (x !== undefined) burstAt(x, y, ["💜", "✨", "🎀", "🌸"]);
    }

    feed.textContent = correct ? item.onRight : item.onWrong;
    feed.classList.add("on");

    if (!correct && item.reveal) {
      const rv = document.createElement("div");
      rv.className = "q-reveal";
      rv.textContent = item.reveal;
      opts.appendChild(rv);
    }

    setTimeout(() => {
      at++;
      if (at < total) render();
      else showResult();
    }, correct ? 1600 : 2400);   // linger a bit longer when she got it wrong
  }

  /* ---- multiple choice ---- */
  function renderChoices(item) {
    item.options.forEach((label, i) => {
      const b = document.createElement("button");
      b.className = "q-opt";
      b.type = "button";
      b.textContent = label;
      b.addEventListener("click", e => {
        const right = i === item.answer;
        [...opts.querySelectorAll(".q-opt")].forEach((o, j) => {
          o.disabled = true;
          if (j === item.answer) o.classList.add("right");
        });
        if (!right) b.classList.add("wrong");
        settle(right, item, e.clientX, e.clientY);
      });
      opts.appendChild(b);
    });
  }

  /* ---- typed answer ---- */
  function renderTyped(item) {
    const row = document.createElement("div");
    row.className = "q-input-row";

    const input = document.createElement("input");
    input.className = "q-input";
    input.type = "text";
    input.autocomplete = "off";
    input.placeholder = item.placeholder || "type your answer...";
    input.setAttribute("aria-label", "Your answer");

    const go = document.createElement("button");
    go.className = "btn";
    go.type = "button";
    go.textContent = "Answer";

    let done = false;
    function submit() {
      if (done || !input.value.trim()) return;
      done = true;

      const right = isTypedCorrect(input.value, item.keywords);
      input.disabled = true;
      go.disabled = true;
      input.classList.add(right ? "right" : "wrong");

      const r = go.getBoundingClientRect();
      settle(right, item, r.left + r.width / 2, r.top + r.height / 2);
    }

    go.addEventListener("click", submit);
    input.addEventListener("keydown", e => {
      if (e.key === "Enter") { e.preventDefault(); submit(); }
    });

    row.append(input, go);
    opts.appendChild(row);
    input.focus();
  }

  function render() {
    const item = DATA.quiz[at];

    count.textContent = `Question ${at + 1} of ${total}`;
    text.textContent  = item.q;
    bar.style.width   = ((at / total) * 100) + "%";

    feed.textContent = "";
    feed.classList.remove("on");
    opts.innerHTML = "";

    if (item.type === "type") renderTyped(item);
    else                      renderChoices(item);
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
