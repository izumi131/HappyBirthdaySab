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
      photo: "assets/photos/p49.jpg",
      cap:   "the beginning",
    },
    {
      date:  "October 2025",
      title: "Barely texting → never hanging up",
      text:  "We went from short replies to calling for two, three hours a day. Somehow we never ran out of things to say.",
      photo: "assets/photos/p55.jpg",
      cap:   "hours on call",
    },
    {
      date:  "December 2025",
      title: "Officially yours",
      text:  "The day I got to stop calling you 'the girl I love' and start calling you mine.",
      photo: "assets/photos/valentine.jpg",
      cap:   "us",
    },
    {
      date:  "June 2026",
      title: "Six months",
      text:  "Half a year of you. I made you a little website that day too. I guess this is our thing now.",
      photo: "assets/photos/p15.jpg",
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
      photo: "assets/photos/p30.jpg",
      cap:   "happy birthday",
    },
  ],


  /* ---------- 4. GALLERY (the collage) ----------
     Each entry can take either form —
        "assets/photos/p03.jpg"                        <- plain, no caption
        { src: "assets/photos/p03.jpg", cap: "hi" }    <- with handwriting on it

     Only give a caption to a few of them. The collage picks the sizes,
     tilts and flower stickers automatically.
  */
  gallery: [
    { src: "assets/photos/p01.jpg", cap: "my favourite" },
    "assets/photos/p02.jpg",
    "assets/photos/p03.jpg",
    "assets/photos/p04.jpg",
    "assets/photos/p05.jpg",
    "assets/photos/p06.jpg",
    "assets/photos/p07.jpg",
    "assets/photos/p08.jpg",
    "assets/photos/p09.jpg",
    "assets/photos/p10.jpg",
    "assets/photos/p11.jpg",
    { src: "assets/photos/p12.jpg", cap: "this smile" },
    "assets/photos/p13.jpg",
    "assets/photos/p14.jpg",
    "assets/photos/p16.jpg",
    "assets/photos/p17.jpg",
    "assets/photos/p18.jpg",
    "assets/photos/p19.jpg",
    "assets/photos/p20.jpg",
    "assets/photos/p21.jpg",
    "assets/photos/p22.jpg",
    "assets/photos/p23.jpg",
    { src: "assets/photos/p24.jpg", cap: "hi baby" },
    "assets/photos/p25.jpg",
    "assets/photos/p26.jpg",
    "assets/photos/p27.jpg",
    "assets/photos/p28.jpg",
    "assets/photos/p29.jpg",
    "assets/photos/p31.jpg",
    "assets/photos/p32.jpg",
    "assets/photos/p33.jpg",
    "assets/photos/p35.jpg",
    "assets/photos/p36.jpg",
    { src: "assets/photos/p37.jpg", cap: "look at you" },
    "assets/photos/p38.jpg",
    "assets/photos/p39.jpg",
    "assets/photos/p40.jpg",
    "assets/photos/p41.jpg",
    "assets/photos/p42.jpg",
    "assets/photos/p43.jpg",
    "assets/photos/p44.jpg",
    "assets/photos/p45.jpg",
    "assets/photos/p46.jpg",
    "assets/photos/p48.jpg",
    { src: "assets/photos/p50.jpg", cap: "my girl" },
    "assets/photos/p51.jpg",
    "assets/photos/p52.jpg",
    "assets/photos/p53.jpg",
    "assets/photos/p54.jpg",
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
      "We have spent a lot of times together, we went through good days and bad days. Days you cried, days you laugh, days we spent all day just doing nothing, I cherish every single moment with you. Not only that, those times you yapping about your days, you complaining about your groupmates and whatever there is, and we gossiping about whatever tea there is. I love them.",
      "I love when you act cute around me, be weird and you being yourself. I never imagined i would love a person this much.",
      "Everytime i look at you, i fall for you over and over again. You are the most prettiest, the most beautiful, the most gorgeous girl. Oh words alone can't express how much i love you baby, and i care so much about you.",
      "Not to mention all those times where you feel so down and low, (as I am typing this right now) I feel so bad seeing you like that baby. I wish I can just go and fix that thing and see you smile and make you worry-less. But i already know we will go through those things all the time. And i am not tired of it and i will never get tired of it. I love going though hard times with you cuz i am with you. But then again i feel bad that i can't do anything about it. I hope this smol surprise i made last second can make you feel abit better. No matter what happens, i will always be there for you and will always support you babe, i promise. I wish i can make all your problems disappear but i can't.",
      "Just to let you know i am not ignoring you babe im writing this letter and making this for you cuz this is the fastest thing i can give you right now for your birthday.",
      "And i love how you and your friends are so close. I felt emotional yesterday also, when your friends were saying each wishes, giving you gifts, you reading their letters, and you are my little emotional little baby, i feel so happy that you have such nice friends especially Kelly. Not only your friends but also me, i wanna be your twinflame also you know...",
      "xD. Lemme continue, not only your friends but you also have me to rely on, talk to, do everything. I am not only your boyfriend/partner but also your bestfriend.",
      "Thank you for loving me through my weird side without ever making me feel weird about it. For understanding me when I can't even explain myself. For the selfies I never had to ask for and the updates I never had to wonder about.",
      "I'm sorry I'm not there again. I know a screen is a poor substitute for actually being able to hug you. But the distance is temporary, and I mean that.. that part is coming.",
      "I will never stop loving you, i will never get tired of you, your problems are my problems, i will always reassure you baby, whenever you need me just tell me, call me, let me know. You are my highest priority. I care about you more than anything.",
      "Happy 18th birthday, baby. I love you so much.",
    ],
    signoff: "love,",
  },




  /* ---------- 7. THE QUIZ ----------
     answer = the index of the correct option (0 = first, 1 = second, ...)

     These are the hard version — the wrong options are deliberately
     close to the right one. Check every answer below is actually right
     before you send this to her.
  */
  quiz: [
    {
      q: "Exact name of the place your debut was held?",
      options: ["7 Cardels Event Center", "7 Cardelle Events Place", "5 Cardels Event Hall", "Cardels Garden Pavilion"],
      answer: 0,
      onRight: "Correct. I memorised it from the invitation.",
      onWrong: "7 Cardels Event Center. I had it memorised, baby.",
    },
    {
      q: "What time did your debut actually start?",
      options: ["3:00 PM", "4:00 PM", "5:00 PM", "6:00 PM"],
      answer: 1,
      onRight: "4PM. I was watching the clock all day.",
      onWrong: "4:00 PM! I was counting down to it.",
    },
    {
      q: "What day of the week was your debut on?",
      options: ["Friday", "Saturday", "Sunday", "Monday"],
      answer: 2,
      onRight: "Sunday. Two days before your actual birthday.",
      onWrong: "Sunday, baby! August 16th.",
    },
    {
      q: "Which of your friends did I name in my letter?",
      options: ["Kelly", "Kelsey", "Kesha", "Kylie"],
      answer: 0,
      onRight: "Kelly! I'm glad you have her.",
      onWrong: "Kelly! Go read the letter again hehe",
    },
    {
      q: "Besides boyfriend and bestfriend, what did I say I wanna be?",
      options: ["your soulmate", "your person", "your twinflame", "your safe place"],
      answer: 2,
      onRight: "Twinflame. You know me too well.",
      onWrong: "Your TWINFLAME. I said it in the letter :3",
    },
    {
      q: "How many months in did I make you your first website?",
      options: ["3 months", "6 months", "9 months", "1 year"],
      answer: 1,
      onRight: "6 months. And now this one.",
      onWrong: "6 months! Our 6th month anniversary.",
    },
    {
      q: "Which street is your debut venue on?",
      options: ["P. Burgos St", "Rizal Avenue", "Gov. Antonio Carpio Rd", "Diego Silang St"],
      answer: 2,
      onRight: "Okay that one was mean. Well done.",
      onWrong: "Gov. Antonio Carpio Rd. Okay that one was unfair.",
    },
    {
      q: "Finish it exactly: 'You love me through my weird side without...'",
      options: ["...judging me", "...laughing at me", "...telling anyone", "...making me feel weird about it"],
      answer: 3,
      onRight: "Word for word. 🤍",
      onWrong: "'...making me feel weird about it.' Still the truest thing.",
    },
    {
      q: "Which word do I always use for your sulking?",
      options: ["tampo", "inis", "sungit", "lambing"],
      answer: 0,
      onRight: "Tampo. And it's still cute.",
      onWrong: "Tampo! Your tampo is my favourite thing.",
    },
    {
      q: "How long did our longest daily calls go?",
      options: ["1-2 hours", "2-3 hours", "4-5 hours", "all night"],
      answer: 1,
      onRight: "2-3 hours, every single day.",
      onWrong: "2-3 hours! And we still never hung up first.",
    },
  ],

  // Shown at the end of the quiz depending on score (out of the total).
  quizVerdicts: [
    { min: 1.0,  text: "Every single one.",     note: "Ten out of ten. Okay you actually scare me a little. I love you." },
    { min: 0.85, text: "So close!",             note: "One slip. I'm counting that as a pass because it's your birthday." },
    { min: 0.6,  text: "Not bad, baby.",        note: "More than half. Some of those were genuinely unfair, I'll admit it." },
    { min: 0.3,  text: "Hmmmm.",                note: "We clearly need another three hour call to go over the material." },
    { min: 0.0,  text: "Baby. BABY.",           note: "It's okay. I'll just have to keep reminding you every single day." },
  ],


  /* ---------- 8. THE FINAL SURPRISE ---------- */
  surprise: {
    wish:  "Happy Birthday",
    // A photo on the final page. Set photo to "" to leave it out.
    photo:    "assets/photos/p34.jpg",
    photoCap: "heres to the pic where we are tgt :p",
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
