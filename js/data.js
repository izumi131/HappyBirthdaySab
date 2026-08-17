/* ============================================================
   >>> THIS IS THE ONLY FILE YOU NEED TO EDIT <<<

   Everything on the site — her name, the date, every photo,
   every memory, every reason, every quiz question — lives here.
   Change the text between the quote marks and save. That's it.
   ============================================================ */

const DATA = {

  /* ---------- 1. THE BASICS ---------- */
  her:      "Maria Sabine",   // shown big on the landing page
  from:     "William",        // <-- CHANGE THIS to how you want to sign off
  age:      19,               // the birthday she's turning

  // Countdown target. Format: YEAR, MONTH-1, DAY, HOUR, MIN
  // NOTE: month is zero-based, so 7 = August.
  birthday: new Date(2026, 7, 18, 0, 0, 0),


  /* ---------- 2. LANDING PAGE ---------- */
  landing: {
    eyebrow:  "August 18th",
    tagline:  "Nineteen years of you, and I get to celebrate one of them.",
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


  /* ---------- 4. GALLERY ----------
     Just a grid of photos. Drop files in assets/photos/ and list them.
  */
  gallery: [
    { src: "assets/photos/p02.jpg", cap: "my favourite" },
    { src: "assets/photos/p03.jpg", cap: "that smile" },
    { src: "assets/photos/p04.jpg", cap: "silly one" },
    { src: "assets/photos/p05.jpg", cap: "prettiest" },
    { src: "assets/photos/p06.jpg", cap: "this one" },
    { src: "assets/photos/p08.jpg", cap: "look at you" },
    { src: "assets/photos/p09.jpg", cap: "my girl" },
    { src: "assets/photos/p10.jpg", cap: "cutie" },
    { src: "assets/photos/p11.jpg", cap: "obsessed" },
    { src: "assets/photos/p12.jpg", cap: "stop it" },
    { src: "assets/photos/p13.jpg", cap: "the face" },
    { src: "assets/photos/p14.jpg", cap: "perfect" },
    { src: "assets/photos/p15.jpg", cap: "hi baby" },
    { src: "assets/photos/p16.jpg", cap: "my whole heart" },
    { src: "assets/photos/p17.jpg", cap: "unreal" },
    { src: "assets/photos/p18.jpg", cap: "my favourite" },
    { src: "assets/photos/p19.jpg", cap: "that smile" },
    { src: "assets/photos/p20.jpg", cap: "silly one" },
    { src: "assets/photos/p21.jpg", cap: "prettiest" },
    { src: "assets/photos/p22.jpg", cap: "this one" },
    { src: "assets/photos/p23.jpg", cap: "look at you" },
    { src: "assets/photos/p24.jpg", cap: "my girl" },
    { src: "assets/photos/p25.jpg", cap: "cutie" },
    { src: "assets/photos/p26.jpg", cap: "obsessed" },
    { src: "assets/photos/p27.jpg", cap: "stop it" },
    { src: "assets/photos/p28.jpg", cap: "the face" },
    { src: "assets/photos/p30.jpg", cap: "perfect" },
    { src: "assets/photos/p31.jpg", cap: "hi baby" },
    { src: "assets/photos/p32.jpg", cap: "my whole heart" },
    { src: "assets/photos/p33.jpg", cap: "unreal" },
    { src: "assets/photos/p34.jpg", cap: "my favourite" },
    { src: "assets/photos/p35.jpg", cap: "that smile" },
    { src: "assets/photos/p37.jpg", cap: "silly one" },
    { src: "assets/photos/p38.jpg", cap: "prettiest" },
    { src: "assets/photos/p39.jpg", cap: "this one" },
    { src: "assets/photos/p40.jpg", cap: "look at you" },
    { src: "assets/photos/p41.jpg", cap: "my girl" },
    { src: "assets/photos/p42.jpg", cap: "cutie" },
    { src: "assets/photos/p43.jpg", cap: "obsessed" },
    { src: "assets/photos/p44.jpg", cap: "stop it" },
    { src: "assets/photos/p45.jpg", cap: "the face" },
    { src: "assets/photos/p48.jpg", cap: "perfect" },
    { src: "assets/photos/p49.jpg", cap: "hi baby" },
    { src: "assets/photos/p50.jpg", cap: "my whole heart" },
    { src: "assets/photos/p51.jpg", cap: "unreal" },
    { src: "assets/photos/p52.jpg", cap: "my favourite" },
    { src: "assets/photos/p53.jpg", cap: "that smile" },
    { src: "assets/photos/p54.jpg", cap: "silly one" },
    { src: "assets/photos/p55.jpg", cap: "prettiest" },
    { src: "assets/photos/p56.jpg", cap: "this one" },
    { src: "assets/photos/p57.jpg", cap: "look at you" },
    { src: "assets/photos/p58.jpg", cap: "my girl" },
    { src: "assets/photos/p59.jpg", cap: "cutie" },
    { src: "assets/photos/p60.jpg", cap: "obsessed" },
    { src: "assets/photos/p61.jpg", cap: "stop it" },
    { src: "assets/photos/p62.jpg", cap: "the face" },
  ],


  /* ---------- 5. THE LETTER ----------
     Each string is one paragraph. Add as many as you want.
  */
  letter: {
    salutation: "Sabine baby,",
    paragraphs: [
      "Happy birthday, baby. Nineteen. I still can't really wrap my head around how fast this all went — from that one random night we met to me writing you this, a whole year later.",
      "I've watched you carry so much this year. The sleepless nights, the projects, the grades, everyone's expectations sitting on your shoulders at once. And you never once let it make you smaller. You still showed up for your friends. You still checked on me. You still apologised first even when you didn't have to.",
      "That's the thing about you that I don't think you see clearly enough. You are so unbelievably kind to everyone except yourself. I hope this year you get to be on the receiving end of even half of what you give out.",
      "Thank you for loving me through my weird side without ever making me feel weird about it. For understanding me when I can't even explain myself. For the selfies I never had to ask for and the updates I never had to wonder about.",
      "I'm sorry I'm not there again. I know a screen is a poor substitute for actually being able to hug you today. But the distance is temporary, and I mean that — that part is coming.",
      "Happy 19th, baby. I love you so much.",
    ],
    signoff: "Always yours,",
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
    close: "I love you, baby. Here's to nineteen, and to every birthday after this one that I actually get to spend next to you.",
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
  floaties: ["🐰", "💜", "🎀", "👑", "🩰", "🌸", "✨", "💗", "🦄", "🧁", "🫧", "🩷"],

  /* ---------- 11. STICKER IMAGES ----------
     Your own cut-out stickers, floating up alongside the emojis.
     They must be PNGs with a transparent background or they'll
     show up as ugly rectangles. Add as many as you like.
  */
  stickers: [
    "assets/stickers/AngryBunny.png",
    "assets/stickers/CatWink.png",
    "assets/stickers/PinkLily.png",
    "assets/stickers/MusicBox.png",
  ],

  // Roughly how often a floating thing is one of your stickers
  // instead of an emoji. 0 = never, 1 = always.
  stickerChance: 0.35,
};
