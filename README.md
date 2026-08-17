# Happy Birthday, Sabine 👑

A five-page birthday site. Everything you'd want to change lives in **`js/data.js`** — you shouldn't need to touch any HTML.

---

## Where things go

```
HappyBirthdaySab/
├── index.html          landing — gift box + countdown
├── timeline.html       our story + photo gallery
├── letter.html         the letter + reasons flip cards
├── quiz.html           "how well do you know us"
├── surprise.html       cake wish + video reveal
├── js/data.js          >>> EDIT THIS ONE <<<
├── js/main.js          shared background/nav/music/decor
├── css/style.css       all styling
└── assets/
    ├── photos/         your pictures
    ├── audio/          background song
    ├── video/          the message video
    └── stickers/       any sticker PNGs
```

---

## Adding your photos

1. Drop image files into **`assets/photos/`**.
2. Open **`js/data.js`** and point the filenames at them.

The **timeline** uses one photo per memory:

```js
{
  date:  "September 2025",
  title: "That one random night",
  text:  "The night we met.",
  photo: "assets/photos/1.jpg",   // <- your filename
  cap:   "the beginning",
},
```

The **gallery** is just a list:

```js
gallery: [
  { src: "assets/photos/g1.jpg", cap: "my favourite" },
  { src: "assets/photos/g2.jpg", cap: "that smile" },
],
```

Any photo that's missing shows a cute bunny placeholder instead of a broken image, so the site never looks broken while you're still filling it in.

**Resize your photos before uploading.** Phone pictures are often 3–5MB each; at ~20 photos that's a slow page on mobile data. Aim for **under 500KB each** (1600px on the long edge is plenty). Any online image compressor works.

---

## Adding the song

Put an `.mp3` in `assets/audio/` and set:

```js
music: "assets/audio/song.mp3",
```

Set it to `""` if you don't want music at all.

Keep it **under ~8MB**. The music button sits in the bottom-right corner, and the song keeps playing (and keeps its place) as she moves between pages. Browsers block audio until she taps something, so it starts the moment she opens the gift box.

---

## Adding the video

Put an `.mp4` in `assets/video/` and set:

```js
video: "assets/video/message.mp4",
```

Set it to `""` to hide the player entirely.

> **⚠️ GitHub will reject any single file over 100MB.** GitHub Pages also can't serve Git LFS files, so LFS is not a workaround. Re-export the video smaller, or host it on YouTube (unlisted) and link to it instead.

---

## Changing the words

All in `js/data.js`:

| What | Where |
| --- | --- |
| Her name, your name, her age | top of the file |
| Countdown date | `birthday:` — **months start at 0**, so `7` = August |
| Landing tagline | `landing:` |
| Memories | `timeline:` |
| Gallery captions | `gallery:` |
| The letter | `letter.paragraphs` — one string per paragraph |
| Flip cards | `reasons:` |
| Quiz | `quiz:` — `answer` is the index, `0` = first option |
| Final page | `surprise:` |
| Floating emojis | `floaties:` |

**If the site loads to a purple screen saying "data.js has a typo"** — you've almost certainly dropped a comma, dropped a quote mark, or typed an apostrophe inside single quotes (write `"don't"` with double quotes). Press F12 → Console to see the line number.

---

## Previewing it locally

From the folder **above** this one:

```bash
python -m http.server 8123 --directory HappyBirthdaySab
```

Then open `http://localhost:8123`.

Opening `index.html` by double-clicking mostly works, but a local server behaves the same way GitHub Pages will.

---

## Putting it on GitHub Pages

Create an empty repo on GitHub first (no README), then from inside this folder:

```bash
git init -b main
git add .
git commit -m "Happy birthday, Sabine"
git remote add origin https://github.com/izumi131/HappyBirthdaySab.git
git push -u origin main
```

Then on GitHub: **Settings → Pages → Source: `Deploy from a branch` → Branch: `main` / `root` → Save.**

It goes live at `https://izumi131.github.io/HappyBirthdaySab/` after a minute or two.

To update it later:

```bash
git add .
git commit -m "added photos"
git push
```
