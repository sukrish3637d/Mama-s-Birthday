// ============================================
// BIRTHDAY SURPRISE — VIDDYA'S SPECIAL EDITION
// ============================================
// Personalize this file with your own messages, names, and memories.

const CONFIG = {

    // ========================================
    // PERSONALIZATION & SETTINGS
    // ========================================

    recipient: "Viddya",
    boyfiee: "Krish",
    sender: "Krish",

    // Path to the background music file
    musicPath: "music/birthday-special.mp3",

    // Optional PIN gate
    enablePinGate: false,
    accessPin: "VIDDYA",


    // ========================================
    // 0. ROMANTIC INTRO SCENE (COVER SCREEN)
    // ========================================

    intro: {

        tag: "Made with love across the miles 💌",

        title: "Happy Birthday",

        highlightName: "Viddya!",

        buttonText: "Click here babe 💕",

        createdByHtml: 'This website was created by <span class="highlight-text">Viddya</span>\'s <span class="highlight-role">boyfiee</span>, <span class="highlight-name">Krish</span>. 🧸💖',

        postdataHtml: '<span class="postdata-tag">Postdata:</span> I know <span class="highlight-distance">distance</span> is hard, but I hope this makes you feel a little closer to me. 💌✈️'

    },


    // ========================================
    // 0.5. LDR LIVE COUNTER CLOCK SCENE
    // ========================================

    timeCounter: {

        salutation: "Dear Tutu,",

        proposalDate: "2026-07-22T03:42:00",

        paragraphs: [
            'Wish I could count the kisses I\'ve given you, just to make sure they are <span class="clock-highlight">endless</span>.',
            'I want to wish you the happiest birthday, you are my favorite person in the whole universe. 💕',
            'Wish I could be there right now to <span class="clock-highlight">celebrate</span> with you,',
            'Instead, I coded this <span class="clock-highlight-box">clock</span> that counts the days, hours, minutes, and seconds that have passed since <strong>22nd July at 3:42 AM</strong>—the magical night I proposed to you. 💍✨'
        ],

        stopButtonText: "Stop ⏸️",

        stopHint: "Babe, click the button 'stop' and see what happens ✨",

        reveal: {

            heading: "tutu uper dekho time ruk gaya.....us din bhi aise hi ruka tha... 🤍",

            lines: [
                "22nd July at 3:42 AM when I asked you to be mine.",
                "That night was the best moment of my life, Tutu. Distance can keep us apart today, but my heart is always right beside you, holding your hand.",
                "Happy Birthday, my future everything. ❤️"
            ],

            continueText: "Step into Your Birthday Celebration 🎂 →"

        }

    },


    // ========================================
    // 1. WELCOME SCENE
    // ========================================

    welcome: {

        emoji: "🌸",

        tag: "A Special Gift For You",

        heading: "The Most Special Person in My Life ❤️",

        photo: "images/tutu-main.jpg?v=2",

        photoAlt: "My beautiful Cutie Pie on her birthday",

        title: "A Little Surprise for the Most Special Person in My Life ❤️",

        subtitle: "Happy Birthday, Cutie Pie ✨",

        continueText: "Open My Surprise 🌸"

    },


    // ========================================
    // 2. EMOTIONAL WELCOME MESSAGE SCENE
    // ========================================

    welcomeMessage: {

        emoji: "💌",

        title: "To My Dearest Viddya 🤍",

        subtitle: "The girl who owns my entire universe ✨",

        text: [
            "To the world, today is just another date, but to me, it is the most sacred day of the year—because today, the girl who became my entire world was born. 🌍❤️",
            "I wish more than anything that I could pull you into the tightest hug right now, look into those pretty eyes behind your glasses, and tell you face-to-face just how crazy in love with you I am. Miles can keep us in different cities today, but not a single inch of distance can ever touch what we have in our hearts. 🫂✈️",
            "Thank you for being my sweetest late-night smile, my safest home, and the brightest part of every single day. Loving you has been the easiest and most beautiful thing I've ever done in my life. 🌷",
            "I built this entire surprise world just for you, coded with every single beat of my heart. Now take my hand... let's continue your celebration, my birthday girl. 💍✨"
        ],

        continueText: "Step Deeper Into My Heart 💖"

    },


    // ========================================
    // 3. CUTE QUESTION SCENE
    // ========================================

    question: {

        emoji: "🥹❤️",

        title: "Are you ready to see",

        subtitle: "what I made for you, Tutu? 🌸",

        yesText: "❤️ Yes, absolutely!",

        noText: "💜 Not yet",

        teaserMessages: [
            "Aise kaise 'Not yet', Tutu! 😂",
            "No dabana strictly forbidden hai madam ji! 😜",
            "Pakad ke dikhao mujhe agar dum hai! 🏃‍♂️💨",
            "Seedhe Yes daba do na meri jaan! 🥹❤️",
            "Itne nakhre kyu, meri cute si Tutu? 😂💕",
            "No ka option toh maine code hi nahi kiya! 🙈💍",
            "Boyfiee ki mehnat hai, Yes toh dabana hi padega! 🥺💖"
        ]

    },


    // ========================================
    // 4. HEARTBEAT SYNC / NIGHT-SKY SCENE
    // ========================================

    heartbeat: {

        moon: "🌙",

        badge: "Across The Miles ✈️❤️",

        title: "One Rhythm Across The Miles",

        salutation: "People say distance separates two people... but they don't know that every breath I take has your name on it. 🤍",

        instruction: "Hold your thumb here, Tutu... feel my heart.",

        krishLabel: "Krish's Heart 🫀",

        tutuLabel: "Tutu's Heart 🤍",

        baseBpm: 74,

        peakBpm: 114,

        flirtyNote: "Dekho... my heart always beats faster the moment you touch me 🥺❤️",

        syncedTitle: "Synchronized 🤍",

        syncedLines: [
            "Miles can keep our hands apart tonight, my cutie pie...",
            "but you and I live under the exact same rhythm.",
            "This heart beats only because you are in it. 💍🤍"
        ],

        continueText: "Step Into Your Celebration, My Birthday Girl 🎂✨"

    },

    lights: {

        moon: "🌙",

        buttonText: "Turn On the Lights",

        buttonEmoji: "💡",

        revealText: "Let's illuminate your special night ✨"

    },


    // ========================================
    // 5. CELEBRATION & DECORATION SPACE
    // ========================================

    celebration: {

        afterLightsText: "Our hearts are synced... ❤️ Now let's fill your special night with pure magic, Tutu! 🌸",

        decorateText: "🎀 Decorate With Me"

    },

    decorations: {

        completeMessage: "It looks as magical and beautiful as you, Tutu! 🌸✨",

        nextMessage: "I tied my favorite promises & thoughts of you to these balloons... 🎈💌",

        balloonButtonText: "🎈 Pop My Love Balloons"

    },

    balloons: {

        count: 26,

        title: "🎉 HAPPY BIRTHDAY, LOVE! 🎉",

        subtitle: "My whole heart belongs to you, today and every birthday to come. ❤️✨",

        cakeButtonText: "🎂 Let's Cut Your Cake",

        promptTitle: "My Unsaid Wishes & Promises For You 🎈💌",

        promptSubtitle: "Pop each balloon to read what's inside my heart, Tutu 🤍",

        goldenLabel: "Open Last 💛",

        loveNotes: [
            {
                emoji: "🤍",
                tag: "The Beginning",
                text: "22nd July, 3:42 AM — the exact minute my life got its favorite forever. 🤍"
            },
            {
                emoji: "🤓",
                tag: "Your Smile",
                text: "My favorite view in the entire world is your cute smile behind those glasses. 🤓❤️"
            },
            {
                emoji: "🫂",
                tag: "My First Promise",
                text: "First thing I'm doing when this distance ends: pulling you into a hug and never letting go. 🫂✈️"
            },
            {
                emoji: "🌙",
                tag: "Late Nights",
                text: "Every 3 AM call, every sleepy 'hmm', every laugh with you is my safest place. 🌙✨"
            },
            {
                emoji: "💕",
                tag: "Always Yours",
                text: "No matter how busy or tired I am, you will always be my first priority, Cutie Pie. 💕"
            },
            {
                emoji: "💍",
                tag: "Our Future",
                text: "One day we won't celebrate through screens—I'll be right next to you, holding your hand. 💍🎂"
            }
        ]

    },


    // ========================================
    // 6. CAKE SCENE
    // ========================================

    cake: {

        title: "Make a wish and cut the cake, Darling! 🎂",

        buttonText: "🔪 Cut Cake",

        afterCutMessage: "May all your heartfelt wishes, prayers, and dreams come true! 🎂❤️",

        nextMessage: "Wait... there is one more special surprise waiting for you 🎁",

        giftButtonText: "🎁 One More Surprise"

    },


    // ========================================
    // 6.5. SPECIAL VIDEO SCENE
    // ========================================

    video: {

        tag: "Made Just For You 🎥❤️",

        title: "A Little Video For My Birthday Girl 💕",

        subtitle: "Watch this with all my heart, Tutu ✨",

        src: "videos/tutu-surprise.mp4",

        continueText: "Open Your Special Gift 🎁"

    },


    // ========================================
    // 7. GIFT SCENE
    // ========================================

    gift: {

        intro: "A special package wrapped with infinite love, just for you... 💝",

        buttonText: "🎁 Open It",

        finalMessage: "Before anything else, Cutu... there is a letter written straight from my heart that I want you to read. 💌",

        continueText: "Read My Letter 💌"

    },


    // ========================================
    // 8. HEARTFELT LETTER SCENE (TYPEWRITER)
    // ========================================

    letterContinueText: "Step Into Our Sweetest Memories 🌸 →",

    letter: [

        {
            type: "heading",
            text: "To My Forever Girl, Meri Pyari Viddya 🤍🌸"
        },

        {
            type: "paragraph",
            text: "Happy Birthday to the girl who didn't just walk into my life... she gently became the entire meaning of it. 🎂❤️"
        },

        {
            type: "paragraph",
            text: "Kabhi kabhi sochta hu us raat ke baare mein — 22nd July at 3:42 AM. While the whole world was fast asleep, my heart was racing with the bravest question I ever asked you. And the second you became mine, time genuinely stood still for me. That single night changed my whole life forever, Tutu. 🌙✨"
        },

        {
            type: "paragraph",
            text: "Today is your birthday, and honestly, the only thing hurting my heart is that I am not standing right in front of you. Main bas yahi chahta tha ki is waqt tumhare paas hota — pulling you into the tightest hug, tucking your hair behind your ear, looking into those pretty eyes behind your glasses, and whispering 'Happy Birthday, meri jaan' face-to-face. 🫂✈️"
        },

        {
            type: "paragraph",
            text: "Par jaanti ho? Even when cities and kilometers stretch between us, not a single day feels like I'm truly far from you. Because in every morning thought, every quiet pause in my day, and every late-night call where neither of us wants to hang up first — you are right here with me, beating inside my chest. 💓"
        },

        {
            type: "paragraph",
            text: "I adore everything about you, Viddya. Your soft laugh that instantly melts away my worst days, your cute little nakhre, the way you care so deeply, and the warmth you carry in your heart. Loving you never felt like effort — it feels like finally coming home. 🌷🤍"
        },

        {
            type: "paragraph",
            text: "On your special day, my only dua for you is endless peace, unshakable happiness, and every single dream of yours coming true — one by one, with me cheering the loudest right beside you. Whenever life ever feels heavy, remember you never have to walk alone anymore. My hand is always wrapped around yours. 🤝💖"
        },

        {
            type: "paragraph",
            text: "Hold on just a little longer with me through this distance, cutie pie. Very soon, there won't be screens between us — only real mornings, real hugs, real birthday cakes together, and a lifetime of growing old hand in hand. 💍✨"
        },

        {
            type: "final",
            text: "Happy Birthday, my heart, my peace, and my future everything — I love you beyond words, Tutu! 🎂❤️✨"
        },

        {
            type: "signature",
            text: "Sending you a thousand forehead kisses and all of my heart tonight. 🤍💋\n\nYours today, tomorrow, and forever,\nYour Boyfiee, Krish ❤️"
        }

    ],


    // ========================================
    // PHOTO MEMORIES GALLERY
    // ========================================

    gallery: {

        tag: "🌸 Our Sweetest Moments",

        title: "Every Smile of Yours, Cutu ❤️",

        subtitle: "Every call, every silly face, and every moment with you is my favorite memory.",

        photos: [
            {
                src: "images/tutu-memory-1.jpg",
                alt: "Tutu smiling close-up in glasses",
                caption: "That goofy close-up smile that makes my whole day brighter 😂❤️"
            },
            {
                src: "images/tutu-memory-2.jpg",
                alt: "Tutu making a cute pouty face",
                caption: "Cutest little pouts and silly faces — only for me 😜💕"
            },
            {
                src: "images/tutu-memory-3.jpg",
                alt: "Funny video call filter with Krish and Tutu",
                caption: "Our hilarious video call filters & nonstop laughs together 🤣✨"
            },
            {
                src: "images/tutu-memory-4.jpg",
                alt: "Tutu making a cute grumpy face in glasses",
                caption: "Even your cute little grumpy face is my favorite view 🥹❤️"
            },
            {
                src: "images/tutu-memory-5.jpg",
                alt: "Tutu laughing warmly on video call with Krish",
                caption: "The purest smile in the universe — lighting up my screen and my heart 💖"
            },
            {
                src: "images/tutu-memory-6.jpg",
                alt: "Tutu resting her cheek on her hand during a video call",
                caption: "Hours on video call, yet I still never want to hang up 🫂📞"
            },
            {
                src: "images/tutu-memory-7.jpg",
                alt: "Tutu cozy in a hoodie smiling with both hands on her cheeks",
                caption: "My favorite cozy cutie pie — miles apart, still right in my heart 🤍✨"
            },
            {
                src: "images/tutu-memory-8.jpg",
                alt: "Candid photo of Tutu focused in a mustard yellow top",
                caption: "So focused and adorable — I fall for every little moment of yours 🌸💛"
            },
            {
                src: "images/tutu-memory-9.jpg",
                alt: "Tutu squishing her cheeks in a cozy hoodie on video call",
                caption: "Squishiest cheeks on video call — how can someone be this cute? 🥺💕"
            },
            {
                src: "images/tutu-memory-10.jpg",
                alt: "Tutu making a half-heart and flying kiss in glasses",
                caption: "Half-heart on your cheek and a kiss for me — stealing my heart every time 😘❤️"
            },
            {
                src: "images/tutu-memory-11.jpg",
                alt: "Tutu with puppy filter on video call with Krish",
                caption: "Cutest puppy filter & our funniest late-night video calls 🐶✨"
            },
            {
                src: "images/tutu-memory-12.jpg",
                alt: "Tutu with a tiny bindi and glasses giving a sweet pout",
                caption: "That tiny bindi and those glasses — literally breathtaking 🤍✨"
            },
            {
                src: "images/tutu-memory-13.jpg",
                alt: "Tutu in a daisy top blowing a kiss",
                caption: "Sending virtual kisses across the miles until I get them for real 💋✈️"
            },
            {
                src: "images/tutu-memory-14.jpg",
                alt: "Soft candid close-up of Tutu in glasses",
                caption: "My favorite face to wake up to and fall asleep looking at 🌙💖"
            },
            {
                src: "images/tutu-final.jpg",
                alt: "Tutu smiling in glasses",
                caption: "Looking at you through my screen, wishing I could hug you right now 🧸❤️"
            },
            {
                src: "images/tutu-main.jpg?v=2",
                alt: "Tutu smiling in a red top",
                caption: "My gorgeous birthday girl — forever my favorite person 🎂💖"
            }
        ],

        continueText: "Continue to Final Surprise ✨"

    },


    // ========================================
    // 9. FINAL BIRTHDAY PHOTO SCENE
    // ========================================

    final: {

        photo: "images/tutu-final.jpg",

        photoAlt: "My beautiful Tutu on her birthday",

        heading: "Happy Birthday, Tutu ❤️",

        messages: [
            "Thank you for coming into my life and making every moment so magical.",
            "I love you more than words could ever explain."
        ],

        signature: "With all my love,\nKrish ❤️",

        replayText: "↻ Replay the Surprise"

    },


    // ========================================
    // THEME PALETTE
    // ========================================

    theme: {

        primary: "#ff8fab",

        secondary: "#cdb4db",

        accent: "#ffd166",

        background: "#fff8f0"

    }

};