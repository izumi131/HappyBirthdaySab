/* ============================================================
   >>> THIS IS THE ONLY FILE YOU NEED TO EDIT <<<

   Everything on the site — her name, the date, every photo,
   every memory, every reason, every quiz question — lives here.
   Change the text between the quote marks and save. That's it.
   ============================================================ */

const DATA = {

  /* ---------- 1. THE BASICS ---------- */
  her:      "Maria Sabine",   // shown big on the landing page
  from:     "Thant",        // <-- CHANGE THIS to how you want to sign off
  age:      18,               // the birthday she's turning

  // Countdown target. Format: YEAR, MONTH-1, DAY, HOUR, MIN
  // NOTE: month is zero-based, so 7 = August.
  birthday: new Date(2026, 7, 18, 0, 0, 0),


  /* ---------- 2. LANDING PAGE ---------- */
  landing: {
    eyebrow:  "August 18th",
    tagline:  "Eighteen years of you, and I get to celebrate one of them.",
    // shown once the countdown hits zero
    bigDay:   "It's your day",
  },


  /* ---------- 3. MEMORY TIMELINE ----------
     Add or remove blocks freely — the page builds itself.
     photo: put your image in assets/photos/ and write the filename.
            Leave it as "" if you don't have a photo for that memory yet.
  */
  timeline: [
    {
      date:  "September 2025",
      title: "That one random night",
      text:  "The night we met. Neither of us had any idea what this was going to turn into. I'm so glad it did.",
      photo: "assets/photos/p01.jpg",
      cap:   "the beginning",
    },
    {
      date:  "October 2025",
      title: "Barely texting → never hanging up",
      text:  "We went from short replies to calling for two, three hours a day. Somehow we never ran out of things to say.",
      photo: "assets/photos/p36.jpg",
      cap:   "hours on call",
    },
    {
      date:  "December 2025",
      title: "Officially yours",
      text:  "The day I got to stop calling you 'the girl I like' and start calling you mine.",
      photo: "assets/photos/p07.jpg",
      cap:   "us",
    },
    {
      date:  "June 2026",
      title: "Six months",
      text:  "Half a year of you. I made you a little website that day too. I guess this is our thing now.",
      photo: "assets/photos/p29.jpg",
      cap:   "6 months",
    },
    {
      date:  "August 16, 2026",
      title: "Your debut",
      text:  "Eighteen, in a room full of people who love you. I watched from a screen and I have never been prouder of anyone.",
      photo: "assets/photos/p47.jpg",
      cap:   "your night",
    },
    {
      date:  "August 18, 2026",
      title: "Today",
      text:  "And now this. Happy birthday, baby.",
      photo: "assets/photos/p46.jpg",
      cap:   "happy birthday",
    },
  ],


  /* ---------- 4. GALLERY (the collage) ----------
     Two ways to list a photo:
        "assets/photos/p02.jpg"                        <- plain, no caption
        { src: "assets/photos/p02.jpg", cap: "hi" }    <- with handwriting on it

     Only give a caption to a few of them. The collage picks the sizes,
     tilts and flower stickers automatically.
  */
  gallery: [
    { src: "assets/photos/p02.jpg", cap: "my favourite" },
    "assets/photos/p03.jpg",
    "assets/photos/p04.jpg",
    "assets/photos/p05.jpg",
    "assets/photos/p06.jpg",
    "assets/photos/p08.jpg",
    "assets/photos/p09.jpg",
    "assets/photos/p10.jpg",
    "assets/photos/p11.jpg",
    "assets/photos/p12.jpg",
    "assets/photos/p13.jpg",
    { src: "assets/photos/p14.jpg", cap: "this smile" },
    "assets/photos/p15.jpg",
    "assets/photos/p16.jpg",
    "assets/photos/p17.jpg",
    "assets/photos/p18.jpg",
    "assets/photos/p19.jpg",
    "assets/photos/p20.jpg",
    "assets/photos/p21.jpg",
    "assets/photos/p22.jpg",
    "assets/photos/p23.jpg",
    "assets/photos/p24.jpg",
    { src: "assets/photos/p25.jpg", cap: "hi baby" },
    "assets/photos/p26.jpg",
    "assets/photos/p27.jpg",
    "assets/photos/p28.jpg",
    "assets/photos/p30.jpg",
    "assets/photos/p31.jpg",
    "assets/photos/p32.jpg",
    "assets/photos/p33.jpg",
    "assets/photos/p34.jpg",
    "assets/photos/p35.jpg",
    "assets/photos/p37.jpg",
    { src: "assets/photos/p38.jpg", cap: "look at you" },
    "assets/photos/p39.jpg",
    "assets/photos/p40.jpg",
    "assets/photos/p41.jpg",
    "assets/photos/p42.jpg",
    "assets/photos/p43.jpg",
    "assets/photos/p44.jpg",
    "assets/photos/p45.jpg",
    "assets/photos/p48.jpg",
    "assets/photos/p49.jpg",
    "assets/photos/p50.jpg",
    { src: "assets/photos/p51.jpg", cap: "my girl" },
    "assets/photos/p52.jpg",
    "assets/photos/p53.jpg",
    "assets/photos/p54.jpg",
    "assets/photos/p55.jpg",
    "assets/photos/p56.jpg",
    "assets/photos/p57.jpg",
    "assets/photos/p58.jpg",
    "assets/photos/p59.jpg",
    "assets/photos/p60.jpg",
    "assets/photos/p61.jpg",
    { src: "assets/photos/p62.jpg", cap: "mine" },
  ],


  /* ---------- 5. THE LETTER ----------
     Each string is one paragraph. Add as many as you want.
  */
  letter: {
    salutation: "Sabine baby,",
    paragraphs: [
      "Happy birthday baby. Eighteen. I still can't believe how fast this all went — from that one random night we met, to me making you this, a whole year later.",
      "You went through a lot this year. The sleepless nights, the projects, the grades, everyone wanting things from you all at once. And you still showed up for your friends. You still checked on me. You still said sorry first even when you didn't have to.",
      "I don't think you see how kind you are to everyone except yourself. I hope this year you get some of that back.",
      "Thank you for loving my weird side without ever making me feel weird about it. For getting me when I can't even explain myself. For the selfies I never had to ask for and the updates I never had to wonder about.",
      "I'm sorry I'm not there again. I know a screen isn't the same as actually getting to hug you today. But the distance isn't forever, and I mean that.",
      "Happy 18th baby. I love you so much.",
    ],
    signoff: "love,",
  },


  /* ---------- 6. REASONS I LOVE YOU ----------
     These become the flip cards. Front shows the title, back shows the text.
  */
  reasons: [
    { title: "Your smile",         text: "The one that gets me every single time, no matter what kind of day I'm having. Makes me fall for you all over again." },
    { title: "Your tampo",         text: "Even the sulking is cute. I genuinely can't stay serious about it because you're just that adorable." },
    { title: "How sweet you are",  text: "Genuinely the sweetest person I've ever met. Not performatively — just naturally, all the time." },
    { title: "You understand me",  text: "Even when I don't make sense, you get it. You make me feel heard and seen without me having to work for it." },
    { title: "Your respect",       text: "You always treat me with respect, even when we disagree. That means more than you probably realise." },
    { title: "You say sorry",      text: "Even when you're the one who's upset, you come back and fix it. That's so rare and I never take it for granted." },
    { title: "Selfies & updates",  text: "I never have to ask. You just keep me in your day. It's the smallest thing and it's my favourite thing." },
    { title: "My weird requests",  text: "You never blink. You never think I'm weird. You just say okay. That's everything." },
    { title: "How hard you try",   text: "You don't give up. On school, on people, on us. You keep chasing what you want even when you're exhausted." },
    { title: "You carry it well",  text: "Nobody ever sees how much you're holding, or how gracefully you hold it. I see it. I look up to you for it." },
    { title: "Your voice",         text: "Three hour calls and I still don't want to hang up first. That should tell you something." },
    { title: "You chose me",       text: "Out of everyone, you picked the guy who does weird things. Best decision either of us ever made." },
  ],


  /* ---------- 7. THE QUIZ ----------
     answer = the index of the correct option (0 = first, 1 = second, ...)
  */
  quiz: [
    {
      q: "When did we first meet?",
      options: ["September 2025", "December 2025", "January 2026", "June 2025"],
      answer: 0,
      onRight: "Correct! That random night :3",
      onWrong: "Nope — September 2025, baby!",
    },
    {
      q: "How long were our calls at our worst (best)?",
      options: ["30 minutes", "1 hour", "2-3 hours", "10 minutes"],
      answer: 2,
      onRight: "Yesss, and we still never hung up first.",
      onWrong: "2-3 hours! Every single day!",
    },
    {
      q: "What did I make you for our 6th month?",
      options: ["A playlist", "A website", "A letter", "A video"],
      answer: 1,
      onRight: "Correct — and here's another one hehe",
      onWrong: "A website! Like this one :3",
    },
    {
      q: "Which city am I always sending love from?",
      options: ["Manila", "Batangas", "Singapore", "Cebu"],
      answer: 2,
      onRight: "Singapore to Batangas, always.",
      onWrong: "Singapore! From your screen to yours.",
    },
    {
      q: "What do I always say I love that you do without being asked?",
      options: ["Cook", "Send selfies & updates", "Sing", "Wake up early"],
      answer: 1,
      onRight: "Exactly. My favourite thing.",
      onWrong: "Your selfies and updates! Never have to ask.",
    },
    {
      q: "Finish it: 'You love me through my weird side without...'",
      options: ["...telling anyone", "...laughing at me", "...making me feel weird about it", "...complaining"],
      answer: 2,
      onRight: "You remembered. 🤍",
      onWrong: "'...making me feel weird about it.' Still true.",
    },
  ],

  // Shown at the end of the quiz depending on score (out of the total).
  quizVerdicts: [
    { min: 1.0, text: "Perfect. Obviously.",           note: "You know us better than anyone. Not that I doubted you for a second." },
    { min: 0.7, text: "Almost perfect!",               note: "So close. I'll let it slide because it's your birthday." },
    { min: 0.4, text: "Hmm, half marks...",            note: "We clearly need another three hour call to review the material." },
    { min: 0.0, text: "Baby. BABY.",                   note: "It's okay. I'll just have to keep reminding you every day." },
  ],


  /* ---------- 8. THE FINAL SURPRISE ---------- */
  surprise: {
    wish:  "Happy Birthday",
    // Put your video in assets/video/ and write the filename here.
    // Leave it as "" to hide the video player entirely.
    video: "assets/video/message.mp4",
    note:  "I couldn't be there to say this in person, so I said it the only way I could. Play it when you have a quiet minute to yourself.",
    close: "I love you, baby. Here's to eighteen, and to every birthday after this one that I actually get to spend next to you.",
  },


  /* ---------- 9. MUSIC ----------
     Put your song in assets/audio/ and write the filename.
     Leave as "" if you don't want music.
  */
  music: "assets/audio/song.mp3",


  /* ---------- 10. FLOATING DECORATIONS ----------
     These float up the screen on every page. Add/remove any emoji you like.
     If you upload sticker images instead, see README for how to swap these.
  */
  /* Tiny things that drift quietly up the screen. Keep these small and
     simple — the real stickers are placed on purpose instead (see below). */
  floaties: ["✦", "✧", "⋆", "🌸", "🤍", "🩷"],


  /* ---------- 11. PLACED STICKERS ----------
     These get pinned onto photo corners and section edges, collage style,
     instead of floating around. Swap any path for your own art —
     transparent PNG or SVG only, or it'll show up as an ugly rectangle.
  */
  art: {
    flowerWhite: "assets/stickers/flower-white.svg",
    flowerPink:  "assets/stickers/flower-pink.svg",
    bow:         "assets/stickers/bow.svg",
    bunny:       "assets/stickers/AngryBunny.png",
    cat:         "assets/stickers/CatWink.png",
    lily:        "assets/stickers/PinkLily.png",
    musicBox:    "assets/stickers/MusicBox.png",
  },
};
