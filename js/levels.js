/**
 * تصميم جميع المراحل الـ 10 للعبة الدجاجة والأفخاخ
 * كل مرحلة تتميز ببيئة، أفخاخ جديدة، وتحديات متدرجة في الصعوبة
 */

const GAME_LEVELS = [
    // المرحلة 1: بداية المغامرة في المزرعة
    {
        id: 1,
        title: "المرحلة 1: بداية المغامرة في المزرعة",
        subtitle: "تعلم التحرك وجمع البيض الذهبي",
        theme: "grass",
        playerStart: { x: 70, y: 480 },
        coop: { x: 760, y: 70, w: 60, h: 60 },
        walls: [
            // حدود وأسوار خشبية
            { x: 0, y: 0, w: 860, h: 20 },
            { x: 0, y: 540, w: 860, h: 20 },
            { x: 0, y: 0, w: 20, h: 560 },
            { x: 840, y: 0, w: 20, h: 560 },

            // حواجز داخلية لتشكيل مسار ممتع
            { x: 200, y: 120, w: 20, h: 320 },
            { x: 400, y: 20, w: 20, h: 320 },
            { x: 600, y: 160, w: 20, h: 380 }
        ],
        spikes: [
            // أشواك ثابتة سهلة للتجنب
            { x: 280, y: 240, w: 40, h: 40, isTimed: false },
            { x: 480, y: 340, w: 40, h: 40, isTimed: false },
            { x: 480, y: 160, w: 40, h: 40, isTimed: false }
        ],
        saws: [],
        bearTraps: [],
        crumbling: [],
        mud: [],
        dartShooters: [],
        foxes: [],
        collectibles: [
            { x: 120, y: 150, type: "EGG" },
            { x: 320, y: 460, type: "EGG" },
            { x: 520, y: 80, type: "EGG" },
            // حبات ذرة
            { x: 100, y: 320, type: "CORN" },
            { x: 320, y: 200, type: "CORN" },
            { x: 520, y: 240, type: "CORN" },
            { x: 700, y: 360, type: "CORN" },
            { x: 700, y: 200, type: "CORN" }
        ],
        requiredEggs: 3
    },

    // المرحلة 2: ممر الأشواك الموقوتة
    {
        id: 2,
        title: "المرحلة 2: حقل الأشواك الموقوتة",
        subtitle: "راقب توقيت الأشواك، احذر ثعلب الصيد المتتبع، وخذ درع الحماية!",
        theme: "grass",
        playerStart: { x: 70, y: 280 },
        coop: { x: 760, y: 250, w: 60, h: 60 },
        walls: [
            { x: 0, y: 0, w: 860, h: 20 },
            { x: 0, y: 540, w: 860, h: 20 },
            { x: 0, y: 0, w: 20, h: 560 },
            { x: 840, y: 0, w: 20, h: 560 },

            // مسارات متعرجة
            { x: 180, y: 20, w: 24, h: 220 },
            { x: 180, y: 320, w: 24, h: 220 },
            { x: 380, y: 100, w: 24, h: 360 },
            { x: 580, y: 20, w: 24, h: 220 },
            { x: 580, y: 320, w: 24, h: 220 }
        ],
        spikes: [
            // أشواك موقوتة
            { x: 260, y: 160, w: 40, h: 40, isTimed: true, offset: 0, cycleTime: 120 },
            { x: 260, y: 260, w: 40, h: 40, isTimed: true, offset: 60, cycleTime: 120 },
            { x: 260, y: 360, w: 40, h: 40, isTimed: true, offset: 0, cycleTime: 120 },

            { x: 460, y: 160, w: 40, h: 40, isTimed: true, offset: 30, cycleTime: 120 },
            { x: 460, y: 260, w: 40, h: 40, isTimed: true, offset: 90, cycleTime: 120 },
            { x: 460, y: 360, w: 40, h: 40, isTimed: true, offset: 30, cycleTime: 120 },

            { x: 670, y: 260, w: 40, h: 40, isTimed: false }
        ],
        saws: [],
        bearTraps: [],
        crumbling: [],
        mud: [],
        dartShooters: [],
        foxes: [
            // ثعلب متتبع يطارد الدجاجة ويقصيها عند الإمساك بها
            { startX: 720, startY: 460, endX: 720, endY: 460, speed: 1.8, isChaser: true }
        ],
        collectibles: [
            { x: 100, y: 100, type: "SHIELD" }, // درع حماية
            { x: 280, y: 70, type: "EGG" },
            { x: 480, y: 470, type: "EGG" },
            { x: 680, y: 100, type: "EGG" },
            { x: 280, y: 470, type: "CORN" },
            { x: 480, y: 70, type: "CORN" },
            { x: 680, y: 470, type: "CORN" }
        ],
        requiredEggs: 3
    },

    // المرحلة 3: طريق الثعلب الماكر
    {
        id: 3,
        title: "المرحلة 3: طريق الثعلب الماكر",
        subtitle: "احذر من الثعالب الدورية والثعلب المتتبع الماكر واجمع حذاء السرعة!",
        theme: "dirt",
        playerStart: { x: 70, y: 80 },
        coop: { x: 760, y: 460, w: 60, h: 60 },
        walls: [
            { x: 0, y: 0, w: 860, h: 20 },
            { x: 0, y: 540, w: 860, h: 20 },
            { x: 0, y: 0, w: 20, h: 560 },
            { x: 840, y: 0, w: 20, h: 560 },

            // حواجز ممرات الثعالب
            { x: 160, y: 160, w: 520, h: 24 },
            { x: 160, y: 340, w: 520, h: 24 }
        ],
        spikes: [
            { x: 740, y: 220, w: 40, h: 40, isTimed: false },
            { x: 100, y: 390, w: 40, h: 40, isTimed: false }
        ],
        saws: [],
        bearTraps: [],
        crumbling: [],
        mud: [],
        dartShooters: [],
        foxes: [
            // ثعلب دوري في الممر الأوسط
            { startX: 200, startY: 250, endX: 640, endY: 250, speed: 2.2 },
            // ثعلب متتبع يطارد الدجاجة مباشرة لإقصائها
            { startX: 700, startY: 100, endX: 700, endY: 100, speed: 2.0, isChaser: true }
        ],
        collectibles: [
            { x: 100, y: 250, type: "SPEED" }, // حذاء السرعة
            { x: 420, y: 80, type: "EGG" },
            { x: 420, y: 250, type: "EGG" },
            { x: 180, y: 470, type: "EGG" },
            { x: 260, y: 80, type: "CORN" },
            { x: 600, y: 80, type: "CORN" },
            { x: 720, y: 290, type: "CORN" }
        ],
        requiredEggs: 3
    },

    // المرحلة 4: طاحونة المناشير الدوارة
    {
        id: 4,
        title: "المرحلة 4: المناشير الفولاذية الدوارة",
        subtitle: "شفرات فولاذية سريعة الحركة!",
        theme: "stone",
        playerStart: { x: 70, y: 70 },
        coop: { x: 750, y: 70, w: 60, h: 60 },
        walls: [
            { x: 0, y: 0, w: 860, h: 20 },
            { x: 0, y: 540, w: 860, h: 20 },
            { x: 0, y: 0, w: 20, h: 560 },
            { x: 840, y: 0, w: 20, h: 560 },

            // أركان وممرات
            { x: 240, y: 120, w: 24, h: 320 },
            { x: 580, y: 120, w: 24, h: 320 }
        ],
        spikes: [
            { x: 400, y: 60, w: 40, h: 40, isTimed: true, offset: 0, cycleTime: 100 },
            { x: 400, y: 460, w: 40, h: 40, isTimed: true, offset: 50, cycleTime: 100 }
        ],
        saws: [
            // مناشير متحركة رأسياً وأفقياً
            { startX: 140, startY: 100, endX: 140, endY: 460, speed: 3.0, radius: 22 },
            { startX: 410, startY: 180, endX: 410, endY: 380, speed: 2.8, radius: 24 },
            { startX: 700, startY: 460, endX: 700, endY: 160, speed: 3.2, radius: 22 }
        ],
        bearTraps: [],
        crumbling: [],
        mud: [],
        dartShooters: [],
        foxes: [],
        collectibles: [
            { x: 140, y: 280, type: "EGG" },
            { x: 410, y: 280, type: "EGG" },
            { x: 700, y: 320, type: "EGG" },
            { x: 70, y: 470, type: "SHIELD" },
            { x: 500, y: 280, type: "CORN" },
            { x: 320, y: 280, type: "CORN" }
        ],
        requiredEggs: 3
    },

    // المرحلة 5: جسر الألواح المنهارة
    {
        id: 5,
        title: "المرحلة 5: جسر الألواح المنهارة",
        subtitle: "لا تتوقف عن الركض وإلا ستسقط في الهاوية!",
        theme: "stone",
        playerStart: { x: 70, y: 280 },
        coop: { x: 750, y: 260, w: 60, h: 60 },
        walls: [
            { x: 0, y: 0, w: 860, h: 20 },
            { x: 0, y: 540, w: 860, h: 20 },
            { x: 0, y: 0, w: 20, h: 560 },
            { x: 840, y: 0, w: 20, h: 560 },

            // هاوية علوية وسفلية
            { x: 180, y: 20, w: 480, h: 160 },
            { x: 180, y: 380, w: 480, h: 160 }
        ],
        spikes: [],
        saws: [
            { startX: 420, startY: 200, endX: 420, endY: 360, speed: 2.2, radius: 20 }
        ],
        bearTraps: [],
        crumbling: [
            // ممر جسر منهار يتطلب سرعة ودقة
            { x: 220, y: 230, w: 50, h: 50 },
            { x: 280, y: 280, w: 50, h: 50 },
            { x: 340, y: 230, w: 50, h: 50 },
            { x: 480, y: 280, w: 50, h: 50 },
            { x: 540, y: 230, w: 50, h: 50 },
            { x: 600, y: 280, w: 50, h: 50 }
        ],
        mud: [],
        dartShooters: [],
        foxes: [],
        collectibles: [
            { x: 250, y: 250, type: "EGG" },
            { x: 420, y: 280, type: "FREEZE" }, // بلورة تجميد الزمن!
            { x: 570, y: 250, type: "EGG" },
            { x: 70, y: 100, type: "EGG" },
            { x: 70, y: 460, type: "CORN" },
            { x: 720, y: 140, type: "CORN" },
            { x: 720, y: 420, type: "CORN" }
        ],
        requiredEggs: 3
    },

    // المرحلة 6: مستنقع الوحل ومصائد الدببة
    {
        id: 6,
        title: "المرحلة 6: الوحل ومصائد الفولاذ",
        subtitle: "الوحل يبطئك، فخاخ الدببة تطبق، والثعلب الجائع يطاردك!",
        theme: "mud",
        playerStart: { x: 70, y: 480 },
        coop: { x: 750, y: 70, w: 60, h: 60 },
        walls: [
            { x: 0, y: 0, w: 860, h: 20 },
            { x: 0, y: 540, w: 860, h: 20 },
            { x: 0, y: 0, w: 20, h: 560 },
            { x: 840, y: 0, w: 20, h: 560 },

            { x: 200, y: 140, w: 24, h: 400 },
            { x: 420, y: 20, w: 24, h: 380 },
            { x: 640, y: 140, w: 24, h: 400 }
        ],
        spikes: [],
        saws: [
            { startX: 530, startY: 100, endX: 530, endY: 460, speed: 2.6, radius: 20 }
        ],
        bearTraps: [
            // مصائد دببة في مسارات حرجة
            { x: 120, y: 240, radius: 20 },
            { x: 310, y: 160, radius: 20 },
            { x: 310, y: 380, radius: 20 },
            { x: 740, y: 320, radius: 20 }
        ],
        crumbling: [],
        mud: [
            // برك طين لزجة تبطئ الهروب
            { x: 240, y: 220, w: 140, h: 100 },
            { x: 680, y: 380, w: 120, h: 80 }
        ],
        dartShooters: [],
        foxes: [
            // ثعلب متتبع يصيد الدجاجة وسط الوحل
            { startX: 740, startY: 220, endX: 740, endY: 220, speed: 2.0, isChaser: true }
        ],
        collectibles: [
            { x: 120, y: 100, type: "EGG" },
            { x: 310, y: 270, type: "EGG" },
            { x: 740, y: 480, type: "EGG" },
            { x: 310, y: 60, type: "SPEED" },
            { x: 530, y: 60, type: "HEART" },
            { x: 120, y: 360, type: "CORN" },
            { x: 740, y: 200, type: "CORN" }
        ],
        requiredEggs: 3
    },

    // المرحلة 7: رماة السهام السريعة
    {
        id: 7,
        title: "المرحلة 7: رماة السهام السريعة",
        subtitle: "تفادَ السهام المقذوفة من الجدران!",
        theme: "stone",
        playerStart: { x: 70, y: 70 },
        coop: { x: 750, y: 460, w: 60, h: 60 },
        walls: [
            { x: 0, y: 0, w: 860, h: 20 },
            { x: 0, y: 540, w: 860, h: 20 },
            { x: 0, y: 0, w: 20, h: 560 },
            { x: 840, y: 0, w: 20, h: 560 },

            // قنوات وممرات إطلاق
            { x: 200, y: 80, w: 20, h: 420 },
            { x: 420, y: 40, w: 20, h: 420 },
            { x: 640, y: 80, w: 20, h: 420 }
        ],
        spikes: [
            { x: 310, y: 160, w: 40, h: 40, isTimed: true, offset: 0, cycleTime: 100 }
        ],
        saws: [],
        bearTraps: [],
        crumbling: [],
        mud: [],
        dartShooters: [
            // رماة سهام أفقية تطلق عبر الممرات
            { x: 20, y: 180, dirX: 1, dirY: 0, interval: 90, offset: 0 },
            { x: 20, y: 360, dirX: 1, dirY: 0, interval: 90, offset: 45 },
            { x: 420, y: 180, dirX: 1, dirY: 0, interval: 80, offset: 20 },
            { x: 420, y: 360, dirX: 1, dirY: 0, interval: 80, offset: 60 },
            { x: 800, y: 260, dirX: -1, dirY: 0, interval: 70, offset: 10 }
        ],
        foxes: [],
        collectibles: [
            { x: 110, y: 270, type: "EGG" },
            { x: 320, y: 380, type: "EGG" },
            { x: 530, y: 120, type: "EGG" },
            { x: 740, y: 120, type: "FREEZE" }, // تجميد يوقف السهام في الهواء!
            { x: 530, y: 460, type: "SHIELD" },
            { x: 110, y: 460, type: "CORN" },
            { x: 320, y: 80, type: "CORN" }
        ],
        requiredEggs: 3
    },

    // المرحلة 8: المتاهة المحصنة والمفتاح الذهبي
    {
        id: 8,
        title: "المرحلة 8: قلعة البوابة المغلقة",
        subtitle: "اعثر على المفتاح لفتح بوابة القن واهرب من الثعلب المتتبع!",
        theme: "dirt",
        playerStart: { x: 70, y: 480 },
        coop: { x: 750, y: 70, w: 60, h: 60 },
        walls: [
            { x: 0, y: 0, w: 860, h: 20 },
            { x: 0, y: 540, w: 860, h: 20 },
            { x: 0, y: 0, w: 20, h: 560 },
            { x: 840, y: 0, w: 20, h: 560 },

            // حواجز القلعة
            { x: 180, y: 160, w: 20, h: 380 },
            { x: 180, y: 20, w: 20, h: 80 },
            { x: 360, y: 20, w: 20, h: 360 },
            { x: 540, y: 160, w: 20, h: 380 },
            { x: 700, y: 160, w: 140, h: 20 },

            // بوابة خشبية مقفلة تحتاج مفتاحاً (Gate)
            { x: 700, y: 20, w: 20, h: 140, isGate: true, gateId: "gate1", isOpen: false }
        ],
        spikes: [
            { x: 260, y: 260, w: 40, h: 40, isTimed: true, offset: 0, cycleTime: 90 },
            { x: 440, y: 340, w: 40, h: 40, isTimed: true, offset: 45, cycleTime: 90 }
        ],
        saws: [
            { startX: 620, startY: 100, endX: 620, endY: 480, speed: 2.8, radius: 22 }
        ],
        bearTraps: [
            { x: 100, y: 220, radius: 18 },
            { x: 450, y: 120, radius: 18 }
        ],
        crumbling: [],
        mud: [],
        dartShooters: [],
        foxes: [
            { startX: 230, startY: 460, endX: 320, endY: 460, speed: 1.8 },
            // ثعلب متتبع يحرس ممرات القلعة
            { startX: 500, startY: 80, endX: 500, endY: 80, speed: 2.1, isChaser: true }
        ],
        collectibles: [
            { x: 90, y: 80, type: "KEY" }, // المفتاح الذهبي لفتح البوابة
            { x: 260, y: 80, type: "EGG" },
            { x: 450, y: 460, type: "EGG" },
            { x: 760, y: 260, type: "EGG" },
            { x: 760, y: 460, type: "SHIELD" },
            { x: 260, y: 360, type: "CORN" },
            { x: 450, y: 240, type: "CORN" }
        ],
        requiredEggs: 3
    },

    // المرحلة 9: فوضى المزرعة الكبرى
    {
        id: 9,
        title: "المرحلة 9: فوضى المزرعة الكبرى",
        subtitle: "مناشير، ثعلب متتبع صياد، وسهام في مواجهة حاسمة!",
        theme: "lava",
        playerStart: { x: 70, y: 280 },
        coop: { x: 750, y: 260, w: 60, h: 60 },
        walls: [
            { x: 0, y: 0, w: 860, h: 20 },
            { x: 0, y: 540, w: 860, h: 20 },
            { x: 0, y: 0, w: 20, h: 560 },
            { x: 840, y: 0, w: 20, h: 560 },

            { x: 220, y: 160, w: 20, h: 240 },
            { x: 600, y: 160, w: 20, h: 240 }
        ],
        spikes: [
            { x: 380, y: 60, w: 40, h: 40, isTimed: true, offset: 0, cycleTime: 80 },
            { x: 440, y: 460, w: 40, h: 40, isTimed: true, offset: 40, cycleTime: 80 }
        ],
        saws: [
            { startX: 140, startY: 80, endX: 140, endY: 480, speed: 3.4, radius: 22 },
            { startX: 690, startY: 480, endX: 690, endY: 80, speed: 3.4, radius: 22 }
        ],
        bearTraps: [
            { x: 320, y: 280, radius: 18 },
            { x: 500, y: 280, radius: 18 }
        ],
        crumbling: [
            { x: 380, y: 255, w: 50, h: 50 },
            { x: 440, y: 255, w: 50, h: 50 }
        ],
        mud: [
            { x: 350, y: 150, w: 160, h: 80 }
        ],
        dartShooters: [
            { x: 20, y: 80, dirX: 1, dirY: 0, interval: 80, offset: 0 },
            { x: 800, y: 480, dirX: -1, dirY: 0, interval: 80, offset: 40 }
        ],
        foxes: [
            { startX: 300, startY: 380, endX: 540, endY: 380, speed: 2.2 },
            // ثعلب متتبع سريع وقاتل
            { startX: 720, startY: 120, endX: 720, endY: 120, speed: 2.3, isChaser: true }
        ],
        collectibles: [
            { x: 70, y: 80, type: "EGG" },
            { x: 70, y: 480, type: "EGG" },
            { x: 410, y: 280, type: "EGG" },
            { x: 410, y: 480, type: "FREEZE" },
            { x: 410, y: 80, type: "SPEED" },
            { x: 750, y: 80, type: "HEART" },
            { x: 750, y: 480, type: "CORN" }
        ],
        requiredEggs: 3
    },

    // المرحلة 10: الهروب الأسطوري للدجاجة كوكو!
    {
        id: 10,
        title: "المرحلة 10: الهروب الأسطوري الكبير",
        subtitle: "التحدي الأعظم: راوغ الثعلب المتتبع الشرس واجمع البيضات الذهبية!",
        theme: "lava",
        playerStart: { x: 70, y: 480 },
        coop: { x: 750, y: 70, w: 60, h: 60 },
        walls: [
            { x: 0, y: 0, w: 860, h: 20 },
            { x: 0, y: 540, w: 860, h: 20 },
            { x: 0, y: 0, w: 20, h: 560 },
            { x: 840, y: 0, w: 20, h: 560 },

            // تصميم متاهة نهائية متقنة
            { x: 180, y: 100, w: 20, h: 440 },
            { x: 340, y: 20, w: 20, h: 420 },
            { x: 500, y: 120, w: 20, h: 420 },
            { x: 670, y: 20, w: 20, h: 400 },

            // بوابة ذهبية قبل القن
            { x: 670, y: 420, w: 170, h: 20 }
        ],
        spikes: [
            { x: 100, y: 240, w: 40, h: 40, isTimed: true, offset: 0, cycleTime: 70 },
            { x: 260, y: 180, w: 40, h: 40, isTimed: true, offset: 35, cycleTime: 70 },
            { x: 420, y: 340, w: 40, h: 40, isTimed: true, offset: 0, cycleTime: 70 },
            { x: 580, y: 200, w: 40, h: 40, isTimed: true, offset: 35, cycleTime: 70 }
        ],
        saws: [
            { startX: 260, startY: 460, endX: 260, endY: 80, speed: 3.5, radius: 24 },
            { startX: 420, startY: 80, endX: 420, endY: 460, speed: 3.5, radius: 24 },
            { startX: 580, startY: 460, endX: 580, endY: 80, speed: 3.8, radius: 24 }
        ],
        bearTraps: [
            { x: 100, y: 100, radius: 20 },
            { x: 760, y: 480, radius: 20 },
            { x: 760, y: 280, radius: 20 }
        ],
        crumbling: [
            { x: 240, y: 260, w: 50, h: 50 },
            { x: 560, y: 260, w: 50, h: 50 }
        ],
        mud: [
            { x: 700, y: 340, w: 120, h: 70 }
        ],
        dartShooters: [
            { x: 20, y: 360, dirX: 1, dirY: 0, interval: 70, offset: 0 },
            { x: 340, y: 240, dirX: -1, dirY: 0, interval: 70, offset: 35 },
            { x: 500, y: 480, dirX: 1, dirY: 0, interval: 65, offset: 20 }
        ],
        foxes: [
            // المفترس الأعظم: ثعلب أسطوري يتتبع الدجاجة في المتاهة
            { startX: 740, startY: 220, endX: 740, endY: 460, speed: 2.5, isChaser: true }
        ],
        hiddenPits: [
            { x: 420, y: 160, w: 50, h: 50 }
        ],
        spikedBalls: [
            { type: 'pendulum', pivotX: 420, pivotY: 100, length: 110, speed: 0.04, radius: 22 }
        ],
        ambushFoxes: [
            { x: 260, y: 260, speed: 2.3 }
        ],
        collectibles: [
            { x: 100, y: 60, type: "SHIELD" },
            { x: 260, y: 60, type: "EGG" },
            { x: 420, y: 500, type: "EGG" },
            { x: 580, y: 60, type: "EGG" },
            { x: 760, y: 500, type: "EGG" }, // 4 بيضات ذهبية للتحدي الأقصى
            { x: 260, y: 360, type: "FREEZE" },
            { x: 580, y: 360, type: "SPEED" },
            { x: 420, y: 220, type: "HEART" }
        ],
        requiredEggs: 4
    },

    // المرحلة 11: غابة الكمائن والحفر السحيقة
    {
        id: 11,
        title: "المرحلة 11: غابة الكمائن والحفر السحيقة",
        subtitle: "احذر الحفر المموهة بالأعشاب ولا تقترب من الشجيرات المشبوهة!",
        theme: "grass",
        playerStart: { x: 70, y: 480 },
        coop: { x: 760, y: 80, w: 60, h: 60 },
        walls: [
            { x: 0, y: 0, w: 860, h: 20 },
            { x: 0, y: 540, w: 860, h: 20 },
            { x: 0, y: 0, w: 20, h: 560 },
            { x: 840, y: 0, w: 20, h: 560 },

            // قواطع شجرية طبيعية
            { x: 180, y: 120, w: 24, h: 420 },
            { x: 360, y: 20, w: 24, h: 360 },
            { x: 540, y: 140, w: 24, h: 400 },
            { x: 700, y: 20, w: 24, h: 320 }
        ],
        spikes: [
            { x: 270, y: 240, w: 40, h: 40, isTimed: true, offset: 0, cycleTime: 80 },
            { x: 450, y: 340, w: 40, h: 40, isTimed: true, offset: 40, cycleTime: 80 }
        ],
        saws: [
            { startX: 450, startY: 80, endX: 450, endY: 300, speed: 2.8, radius: 22 }
        ],
        bearTraps: [
            { x: 100, y: 220, radius: 20 },
            { x: 620, y: 260, radius: 20 }
        ],
        crumbling: [],
        mud: [
            { x: 400, y: 420, w: 120, h: 80 }
        ],
        dartShooters: [],
        foxes: [],
        // حفر سحيقة مموهة تبدو كأرضية طبيعية
        hiddenPits: [
            { x: 260, y: 380, w: 55, h: 55 },
            { x: 440, y: 200, w: 55, h: 55 },
            { x: 620, y: 400, w: 55, h: 55 }
        ],
        spikedBalls: [],
        // ثعالب كمين متخفية في الشجيرات تفاجئك بالوثوب
        ambushFoxes: [
            { x: 300, y: 100, speed: 2.3 },
            { x: 620, y: 120, speed: 2.4 }
        ],
        collectibles: [
            { x: 100, y: 100, type: "SHIELD" }, // درع حماية أساسي للغابة
            { x: 270, y: 100, type: "EGG" },
            { x: 450, y: 480, type: "EGG" },
            { x: 620, y: 60, type: "EGG" },
            { x: 760, y: 460, type: "EGG" },
            { x: 450, y: 120, type: "SPEED" },
            { x: 270, y: 460, type: "CORN" },
            { x: 760, y: 240, type: "CORN" }
        ],
        requiredEggs: 4
    },

    // المرحلة 12: دهاليز الكرات الحديدية المشوكة
    {
        id: 12,
        title: "المرحلة 12: دهاليز الكرات الحديدية المشوكة",
        subtitle: "كرات حديدية عملاقة مشوكة تتأرجح بالسلاسل.. احسب توقيتك بدقة!",
        theme: "stone",
        playerStart: { x: 70, y: 280 },
        coop: { x: 760, y: 260, w: 60, h: 60 },
        walls: [
            { x: 0, y: 0, w: 860, h: 20 },
            { x: 0, y: 540, w: 860, h: 20 },
            { x: 0, y: 0, w: 20, h: 560 },
            { x: 840, y: 0, w: 20, h: 560 },

            // حواجز الدهاليز الحجرية
            { x: 200, y: 20, w: 20, h: 200 },
            { x: 200, y: 340, w: 20, h: 200 },
            { x: 380, y: 140, w: 20, h: 280 },
            { x: 560, y: 20, w: 20, h: 200 },
            { x: 560, y: 340, w: 20, h: 200 }
        ],
        spikes: [
            { x: 280, y: 140, w: 40, h: 40, isTimed: true, offset: 0, cycleTime: 90 },
            { x: 480, y: 380, w: 40, h: 40, isTimed: true, offset: 45, cycleTime: 90 }
        ],
        saws: [],
        bearTraps: [],
        crumbling: [
            { x: 270, y: 255, w: 50, h: 50 },
            { x: 470, y: 255, w: 50, h: 50 }
        ],
        mud: [],
        dartShooters: [],
        foxes: [
            { startX: 680, startY: 120, endX: 680, endY: 440, speed: 2.1 }
        ],
        hiddenPits: [
            { x: 280, y: 380, w: 50, h: 50 },
            { x: 480, y: 140, w: 50, h: 50 }
        ],
        // كرات حديدية مشوكة تتأرجح بالسلاسل كساعات الموت
        spikedBalls: [
            { type: 'pendulum', pivotX: 280, pivotY: 80, length: 130, speed: 0.042, radius: 24, angleRange: Math.PI * 0.44 },
            { type: 'orbit', pivotX: 470, pivotY: 280, length: 75, speed: 0.042, radius: 22 },
            { type: 'pendulum', pivotX: 660, pivotY: 480, length: 130, speed: -0.045, radius: 24, angleRange: Math.PI * 0.44 }
        ],
        ambushFoxes: [],
        collectibles: [
            { x: 100, y: 100, type: "EGG" },
            { x: 280, y: 480, type: "EGG" },
            { x: 480, y: 80, type: "EGG" },
            { x: 680, y: 480, type: "EGG" },
            { x: 470, y: 80, type: "FREEZE" }, // تجميد الزمن لإيقاف الكرات المشوكة
            { x: 680, y: 80, type: "HEART" },
            { x: 100, y: 460, type: "CORN" }
        ],
        requiredEggs: 4
    },

    // المرحلة 13: اجتياح الكرات المشوكة المتدحرجة
    {
        id: 13,
        title: "المرحلة 13: اجتياح الكرات المشوكة المتدحرجة",
        subtitle: "كرات حديدية مشوكة تتدحرج بسرعة في الممرات.. لا تتوقف عن الركض!",
        theme: "dirt",
        playerStart: { x: 70, y: 80 },
        coop: { x: 760, y: 460, w: 60, h: 60 },
        walls: [
            { x: 0, y: 0, w: 860, h: 20 },
            { x: 0, y: 540, w: 860, h: 20 },
            { x: 0, y: 0, w: 20, h: 560 },
            { x: 840, y: 0, w: 20, h: 560 },

            // ممرات أفقية لمسار الكرات المتدحرجة
            { x: 140, y: 140, w: 580, h: 20 },
            { x: 140, y: 280, w: 580, h: 20 },
            { x: 140, y: 420, w: 580, h: 20 }
        ],
        spikes: [
            { x: 740, y: 210, w: 40, h: 40, isTimed: false },
            { x: 80, y: 350, w: 40, h: 40, isTimed: false }
        ],
        saws: [],
        bearTraps: [
            { x: 420, y: 80, radius: 18 },
            { x: 420, y: 350, radius: 18 }
        ],
        crumbling: [],
        mud: [
            // برك طين في مسار الهروب
            { x: 300, y: 200, w: 120, h: 70 },
            { x: 500, y: 340, w: 120, h: 70 }
        ],
        dartShooters: [],
        foxes: [],
        hiddenPits: [
            { x: 200, y: 210, w: 55, h: 55 },
            { x: 640, y: 350, w: 55, h: 55 }
        ],
        // كرات حديدية مشوكة ثقيلة تتدحرج عبر الممرات
        spikedBalls: [
            { type: 'rolling', startX: 160, startY: 80, endX: 700, endY: 80, speed: 3.2, radius: 22 },
            { type: 'rolling', startX: 700, startY: 210, endX: 160, endY: 210, speed: 3.4, radius: 22 },
            { type: 'rolling', startX: 160, startY: 350, endX: 700, endY: 350, speed: 3.5, radius: 22 }
        ],
        ambushFoxes: [
            { x: 740, y: 80, speed: 2.3 }
        ],
        collectibles: [
            { x: 90, y: 210, type: "SPEED" }, // حذاء سرعة فائق
            { x: 260, y: 80, type: "EGG" },
            { x: 540, y: 80, type: "EGG" },
            { x: 420, y: 210, type: "EGG" },
            { x: 260, y: 480, type: "EGG" },
            { x: 740, y: 350, type: "SHIELD" },
            { x: 600, y: 480, type: "CORN" }
        ],
        requiredEggs: 4
    },

    // المرحلة 14: قلعة الرعب وقطيع الثعالب
    {
        id: 14,
        title: "المرحلة 14: قلعة الرعب وقطيع الثعالب",
        subtitle: "كمائن ثعالب وكرات مدارية مشوكة تحرس بوابة القلعة والمفتاح الذهبي!",
        theme: "stone",
        playerStart: { x: 70, y: 480 },
        coop: { x: 760, y: 70, w: 60, h: 60 },
        walls: [
            { x: 0, y: 0, w: 860, h: 20 },
            { x: 0, y: 540, w: 860, h: 20 },
            { x: 0, y: 0, w: 20, h: 560 },
            { x: 840, y: 0, w: 20, h: 560 },

            // دهاليز القلعة الحصينة
            { x: 180, y: 160, w: 20, h: 380 },
            { x: 180, y: 20, w: 20, h: 80 },
            { x: 360, y: 20, w: 20, h: 360 },
            { x: 540, y: 160, w: 20, h: 380 },
            { x: 680, y: 160, w: 160, h: 20 },

            // بوابة القلعة الحديدية المقفلة
            { x: 680, y: 20, w: 20, h: 140, isGate: true, gateId: "gate14", isOpen: false }
        ],
        spikes: [
            { x: 260, y: 300, w: 40, h: 40, isTimed: true, offset: 0, cycleTime: 75 },
            { x: 440, y: 300, w: 40, h: 40, isTimed: true, offset: 35, cycleTime: 75 }
        ],
        saws: [],
        bearTraps: [
            { x: 100, y: 260, radius: 20 },
            { x: 610, y: 460, radius: 20 }
        ],
        crumbling: [
            { x: 260, y: 180, w: 50, h: 50 },
            { x: 440, y: 420, w: 50, h: 50 }
        ],
        mud: [],
        dartShooters: [
            { x: 20, y: 200, dirX: 1, dirY: 0, interval: 70, offset: 0 },
            { x: 540, y: 320, dirX: -1, dirY: 0, interval: 70, offset: 35 }
        ],
        foxes: [],
        hiddenPits: [
            { x: 260, y: 440, w: 55, h: 55 },
            { x: 440, y: 180, w: 55, h: 55 }
        ],
        spikedBalls: [
            // كرات مشوكة تدور في مدارات حول قاعات القلعة
            { type: 'orbit', pivotX: 270, pivotY: 280, length: 75, speed: 0.045, radius: 22 },
            { type: 'orbit', pivotX: 450, pivotY: 280, length: 75, speed: -0.045, radius: 22 },
            { type: 'pendulum', pivotX: 740, pivotY: 340, length: 110, speed: 0.04, radius: 24, angleRange: Math.PI * 0.4 }
        ],
        ambushFoxes: [
            // قطيع ثعالب كمين يتربص بك في القلعة
            { x: 100, y: 160, speed: 2.4 },
            { x: 610, y: 240, speed: 2.4 }
        ],
        collectibles: [
            { x: 90, y: 80, type: "KEY" }, // المفتاح الذهبي لبوابة القلعة
            { x: 260, y: 80, type: "EGG" },
            { x: 440, y: 80, type: "EGG" },
            { x: 440, y: 480, type: "EGG" },
            { x: 760, y: 240, type: "EGG" },
            { x: 760, y: 460, type: "SHIELD" },
            { x: 260, y: 360, type: "CORN" }
        ],
        requiredEggs: 4
    },

    // المرحلة 15: الجحيم المستحيل - ملحمة كوكو الأسطورية الكبرى!
    {
        id: 15,
        title: "المرحلة 15: الجحيم المستحيل - ملحمة كوكو الأسطورية",
        subtitle: "التحدي النهائي الأقصى! حفر مموهة، كرات مشوكة مدارية، وقطيع ثعالب شرسة!",
        theme: "lava",
        playerStart: { x: 70, y: 480 },
        coop: { x: 760, y: 70, w: 60, h: 60 },
        walls: [
            { x: 0, y: 0, w: 860, h: 20 },
            { x: 0, y: 540, w: 860, h: 20 },
            { x: 0, y: 0, w: 20, h: 560 },
            { x: 840, y: 0, w: 20, h: 560 },

            // تصميم متاهة جهنمية فائقة الصعوبة
            { x: 160, y: 100, w: 20, h: 440 },
            { x: 320, y: 20, w: 20, h: 420 },
            { x: 480, y: 120, w: 20, h: 420 },
            { x: 640, y: 20, w: 20, h: 400 },
            { x: 640, y: 420, w: 140, h: 20 }
        ],
        spikes: [
            { x: 80, y: 240, w: 40, h: 40, isTimed: true, offset: 0, cycleTime: 60 },
            { x: 240, y: 180, w: 40, h: 40, isTimed: true, offset: 30, cycleTime: 60 },
            { x: 400, y: 360, w: 40, h: 40, isTimed: true, offset: 0, cycleTime: 60 },
            { x: 560, y: 200, w: 40, h: 40, isTimed: true, offset: 30, cycleTime: 60 }
        ],
        saws: [
            { startX: 240, startY: 460, endX: 240, endY: 80, speed: 3.8, radius: 24 },
            { startX: 560, startY: 460, endX: 560, endY: 80, speed: 4.0, radius: 24 }
        ],
        bearTraps: [
            { x: 90, y: 120, radius: 20 },
            { x: 740, y: 480, radius: 20 },
            { x: 740, y: 280, radius: 20 }
        ],
        crumbling: [
            { x: 220, y: 260, w: 50, h: 50 },
            { x: 540, y: 260, w: 50, h: 50 }
        ],
        mud: [
            { x: 360, y: 220, w: 100, h: 80 }
        ],
        dartShooters: [
            { x: 20, y: 360, dirX: 1, dirY: 0, interval: 60, offset: 0 },
            { x: 320, y: 260, dirX: -1, dirY: 0, interval: 60, offset: 30 },
            { x: 480, y: 480, dirX: 1, dirY: 0, interval: 55, offset: 15 }
        ],
        foxes: [
            // المفترس الأعظم: ثعلب متتبع فائق السرعة
            { startX: 400, startY: 80, endX: 400, endY: 80, speed: 2.5, isChaser: true }
        ],
        // حفر سحيقة مموهة
        hiddenPits: [
            { x: 230, y: 380, w: 50, h: 50 },
            { x: 390, y: 160, w: 50, h: 50 },
            { x: 550, y: 380, w: 50, h: 50 },
            { x: 710, y: 200, w: 50, h: 50 }
        ],
        // كرات حديدية مشوكة عملاقة تتأرجح وتدور
        spikedBalls: [
            { type: 'orbit', pivotX: 400, pivotY: 280, length: 85, speed: 0.052, radius: 25 },
            { type: 'pendulum', pivotX: 240, pivotY: 80, length: 120, speed: 0.045, radius: 22, angleRange: Math.PI * 0.45 },
            { type: 'pendulum', pivotX: 560, pivotY: 460, length: 120, speed: -0.045, radius: 22, angleRange: Math.PI * 0.45 }
        ],
        // ثعالب كمين متربصة
        ambushFoxes: [
            { x: 230, y: 460, speed: 2.5 },
            { x: 550, y: 100, speed: 2.5 }
        ],
        collectibles: [
            { x: 90, y: 60, type: "SHIELD" },
            { x: 240, y: 60, type: "EGG" },
            { x: 400, y: 480, type: "EGG" },
            { x: 560, y: 60, type: "EGG" },
            { x: 740, y: 480, type: "EGG" },
            { x: 400, y: 280, type: "EGG" }, // 5 بيضات ذهبية للتحدي الأسطوري الأقصى!
            { x: 240, y: 360, type: "FREEZE" },
            { x: 560, y: 360, type: "SPEED" },
            { x: 740, y: 160, type: "HEART" }
        ],
        requiredEggs: 5
    },

    // المرحلة 16: وادي الصخور المتناثرة والحفر المفاجئة
    {
        id: 16,
        title: "المرحلة 16: وادي الصخور والحفر المفاجئة",
        subtitle: "احذر الصخور الجبلية الضخمة والحفر التي تنفتح فجأة في طريقك!",
        theme: "rocky",
        playerStart: { x: 70, y: 480 },
        coop: { x: 760, y: 60, w: 60, h: 60 },
        walls: [
            { x: 0, y: 0, w: 860, h: 20 },
            { x: 0, y: 540, w: 860, h: 20 },
            { x: 0, y: 0, w: 20, h: 560 },
            { x: 840, y: 0, w: 20, h: 560 },
            { x: 160, y: 120, w: 70, h: 70, type: "rock" },
            { x: 160, y: 340, w: 80, h: 65, type: "rock" },
            { x: 380, y: 200, w: 85, h: 85, type: "rock" },
            { x: 580, y: 90, w: 70, h: 70, type: "rock" },
            { x: 580, y: 370, w: 75, h: 75, type: "rock" }
        ],
        spikes: [
            { x: 280, y: 100, w: 40, h: 40, isTimed: true, offset: 0, cycleTime: 110 },
            { x: 490, y: 420, w: 40, h: 40, isTimed: true, offset: 55, cycleTime: 110 }
        ],
        saws: [],
        bearTraps: [],
        crumbling: [],
        mud: [],
        dartShooters: [],
        foxes: [
            { startX: 300, startY: 460, endX: 520, endY: 460, speed: 2.3, isChaser: false }
        ],
        hiddenPits: [
            { x: 280, y: 240, w: 52, h: 52 }
        ],
        suddenPits: [
            { x: 110, y: 240, w: 54, h: 54, offset: 0, cycleTime: 180 },
            { x: 490, y: 240, w: 54, h: 54, offset: 90, cycleTime: 180 },
            { x: 680, y: 240, w: 54, h: 54, offset: 45, cycleTime: 180 }
        ],
        collectibles: [
            { x: 90, y: 80, type: "SHIELD" },
            { x: 270, y: 60, type: "EGG" },
            { x: 420, y: 480, type: "EGG" },
            { x: 740, y: 460, type: "EGG" },
            { x: 420, y: 80, type: "CORN" },
            { x: 680, y: 140, type: "CORN" }
        ],
        requiredEggs: 3
    },

    // المرحلة 17: غابة الحواجز الشائكة
    {
        id: 17,
        title: "المرحلة 17: متاهة الحواجز الشائكة",
        subtitle: "لا تلمس الجدران الشائكة الحادة وراقب الأرض المتشققة!",
        theme: "thorny",
        playerStart: { x: 65, y: 280 },
        coop: { x: 760, y: 250, w: 60, h: 60 },
        walls: [
            { x: 0, y: 0, w: 860, h: 20 },
            { x: 0, y: 540, w: 860, h: 20 },
            { x: 0, y: 0, w: 20, h: 560 },
            { x: 840, y: 0, w: 20, h: 560 },
            { x: 180, y: 20, w: 24, h: 200, type: "thorny" },
            { x: 180, y: 340, w: 24, h: 200, type: "thorny" },
            { x: 380, y: 130, w: 24, h: 300, type: "thorny" },
            { x: 580, y: 20, w: 24, h: 200, type: "thorny" },
            { x: 580, y: 340, w: 24, h: 200, type: "thorny" }
        ],
        spikes: [],
        saws: [
            { startX: 280, startY: 80, endX: 280, endY: 480, speed: 3.1, radius: 18 }
        ],
        bearTraps: [
            { x: 490, y: 150, radius: 18 },
            { x: 490, y: 410, radius: 18 }
        ],
        crumbling: [],
        mud: [],
        dartShooters: [],
        foxes: [],
        hiddenPits: [
            { x: 465, y: 255, w: 52, h: 52 }
        ],
        suddenPits: [
            { x: 255, y: 255, w: 54, h: 54, offset: 30, cycleTime: 170 },
            { x: 660, y: 255, w: 54, h: 54, offset: 100, cycleTime: 170 }
        ],
        collectibles: [
            { x: 100, y: 90, type: "SPEED" },
            { x: 280, y: 60, type: "EGG" },
            { x: 490, y: 60, type: "EGG" },
            { x: 680, y: 470, type: "EGG" },
            { x: 280, y: 480, type: "CORN" },
            { x: 680, y: 80, type: "CORN" }
        ],
        requiredEggs: 3
    },

    // المرحلة 18: أطلال الصحراء والكمين الرملي
    {
        id: 18,
        title: "المرحلة 18: أطلال الصحراء والكمين الرملي",
        subtitle: "صخور صحراوية، حفر مفاجئة، وثعالب الكمائن الماكرة!",
        theme: "desert",
        playerStart: { x: 70, y: 80 },
        coop: { x: 760, y: 460, w: 60, h: 60 },
        walls: [
            { x: 0, y: 0, w: 860, h: 20 },
            { x: 0, y: 540, w: 860, h: 20 },
            { x: 0, y: 0, w: 20, h: 560 },
            { x: 840, y: 0, w: 20, h: 560 },
            { x: 210, y: 120, w: 65, h: 65, type: "rock" },
            { x: 210, y: 360, w: 65, h: 65, type: "rock" },
            { x: 440, y: 80, w: 24, h: 240, type: "thorny" },
            { x: 440, y: 390, w: 65, h: 65, type: "rock" },
            { x: 640, y: 160, w: 70, h: 70, type: "rock" }
        ],
        spikes: [
            { x: 330, y: 260, w: 40, h: 40, isTimed: true, offset: 20, cycleTime: 100 }
        ],
        saws: [],
        bearTraps: [],
        crumbling: [],
        mud: [
            { x: 520, y: 260, w: 90, h: 70 }
        ],
        dartShooters: [
            { x: 25, y: 280, dirX: 1, dirY: 0, interval: 115, offset: 0 }
        ],
        foxes: [],
        hiddenPits: [
            { x: 110, y: 250, w: 52, h: 52 },
            { x: 645, y: 310, w: 52, h: 52 }
        ],
        suddenPits: [
            { x: 325, y: 120, w: 54, h: 54, offset: 0, cycleTime: 165 },
            { x: 535, y: 120, w: 54, h: 54, offset: 80, cycleTime: 165 }
        ],
        ambushFoxes: [
            { x: 330, y: 460, speed: 2.3 }
        ],
        collectibles: [
            { x: 90, y: 470, type: "SHIELD" },
            { x: 330, y: 70, type: "EGG" },
            { x: 560, y: 470, type: "EGG" },
            { x: 760, y: 80, type: "EGG" },
            { x: 560, y: 60, type: "CORN" }
        ],
        requiredEggs: 3
    },

    // المرحلة 19: كهف الجليد المنزلق
    {
        id: 19,
        title: "المرحلة 19: كهف الجليد والكرات المشوكة",
        subtitle: "مسارات جليدية ضيقة تحرسها كرات مشوكة وحفر مفاجئة!",
        theme: "ice",
        playerStart: { x: 70, y: 470 },
        coop: { x: 760, y: 65, w: 60, h: 60 },
        walls: [
            { x: 0, y: 0, w: 860, h: 20 },
            { x: 0, y: 540, w: 860, h: 20 },
            { x: 0, y: 0, w: 20, h: 560 },
            { x: 840, y: 0, w: 20, h: 560 },
            { x: 180, y: 180, w: 60, h: 60, type: "rock" },
            { x: 380, y: 20, w: 24, h: 210, type: "thorny" },
            { x: 380, y: 330, w: 24, h: 210, type: "thorny" },
            { x: 600, y: 230, w: 70, h: 70, type: "rock" }
        ],
        spikes: [],
        saws: [],
        bearTraps: [],
        crumbling: [
            { x: 375, y: 245, w: 45, h: 70 }
        ],
        mud: [],
        dartShooters: [],
        foxes: [
            { startX: 680, startY: 460, endX: 460, endY: 460, speed: 2.5, isChaser: false }
        ],
        hiddenPits: [
            { x: 240, y: 360, w: 50, h: 50 }
        ],
        suddenPits: [
            { x: 240, y: 90, w: 54, h: 54, offset: 20, cycleTime: 160 },
            { x: 500, y: 120, w: 54, h: 54, offset: 95, cycleTime: 160 },
            { x: 710, y: 250, w: 54, h: 54, offset: 50, cycleTime: 160 }
        ],
        spikedBalls: [
            { type: 'pendulum', pivotX: 260, pivotY: 200, length: 95, speed: 0.042, radius: 20, angleRange: Math.PI * 0.42 },
            { type: 'orbit', pivotX: 520, pivotY: 290, length: 75, speed: 0.045, radius: 20 }
        ],
        collectibles: [
            { x: 90, y: 90, type: "FREEZE" },
            { x: 260, y: 470, type: "EGG" },
            { x: 520, y: 70, type: "EGG" },
            { x: 750, y: 470, type: "EGG" },
            { x: 520, y: 470, type: "CORN" }
        ],
        requiredEggs: 3
    },

    // المرحلة 20: معقل البوابة الشائكة
    {
        id: 20,
        title: "المرحلة 20: معقل البوابة الشائكة",
        subtitle: "احصل على المفتاح الذهبي وسط الصخور والحفر المفاجئة لفتح القن!",
        theme: "rocky",
        playerStart: { x: 70, y: 280 },
        coop: { x: 760, y: 250, w: 60, h: 60 },
        walls: [
            { x: 0, y: 0, w: 860, h: 20 },
            { x: 0, y: 540, w: 860, h: 20 },
            { x: 0, y: 0, w: 20, h: 560 },
            { x: 840, y: 0, w: 20, h: 560 },
            { x: 200, y: 100, w: 65, h: 65, type: "rock" },
            { x: 200, y: 390, w: 65, h: 65, type: "rock" },
            { x: 420, y: 150, w: 24, h: 260, type: "thorny" },
            { x: 700, y: 20, w: 22, h: 200, type: "thorny" },
            { x: 700, y: 340, w: 22, h: 200, type: "thorny" },
            { x: 700, y: 220, w: 22, h: 120, isGate: true, isOpen: false }
        ],
        spikes: [
            { x: 550, y: 260, w: 40, h: 40, isTimed: true, offset: 0, cycleTime: 95 }
        ],
        saws: [
            { startX: 330, startY: 80, endX: 330, endY: 480, speed: 3.3, radius: 18 }
        ],
        bearTraps: [],
        crumbling: [],
        mud: [],
        dartShooters: [
            { x: 830, y: 110, dirX: -1, dirY: 0, interval: 110, offset: 20 }
        ],
        foxes: [
            { startX: 580, startY: 470, endX: 580, endY: 470, speed: 2.0, isChaser: true }
        ],
        hiddenPits: [
            { x: 495, y: 110, w: 50, h: 50 }
        ],
        suddenPits: [
            { x: 140, y: 255, w: 54, h: 54, offset: 0, cycleTime: 155 },
            { x: 495, y: 395, w: 54, h: 54, offset: 75, cycleTime: 155 }
        ],
        collectibles: [
            { x: 560, y: 70, type: "KEY" },
            { x: 100, y: 70, type: "SHIELD" },
            { x: 280, y: 270, type: "EGG" },
            { x: 500, y: 480, type: "EGG" },
            { x: 630, y: 160, type: "EGG" },
            { x: 100, y: 480, type: "HEART" }
        ],
        requiredEggs: 3
    },

    // المرحلة 21: ممر السهام والصخور
    {
        id: 21,
        title: "المرحلة 21: ممر السهام والصخور",
        subtitle: "اختبئ خلف الصخور لتفادي سهام الحراس وتجنب الحفر المفاجئة!",
        theme: "desert",
        playerStart: { x: 70, y: 470 },
        coop: { x: 760, y: 70, w: 60, h: 60 },
        walls: [
            { x: 0, y: 0, w: 860, h: 20 },
            { x: 0, y: 540, w: 860, h: 20 },
            { x: 0, y: 0, w: 20, h: 560 },
            { x: 840, y: 0, w: 20, h: 560 },
            { x: 190, y: 220, w: 65, h: 65, type: "rock" },
            { x: 390, y: 120, w: 65, h: 65, type: "rock" },
            { x: 390, y: 360, w: 65, h: 65, type: "rock" },
            { x: 610, y: 220, w: 65, h: 65, type: "rock" }
        ],
        spikes: [],
        saws: [],
        bearTraps: [
            { x: 300, y: 280, radius: 18 },
            { x: 520, y: 280, radius: 18 }
        ],
        crumbling: [],
        mud: [],
        dartShooters: [
            { x: 25, y: 140, dirX: 1, dirY: 0, interval: 95, offset: 0 },
            { x: 830, y: 380, dirX: -1, dirY: 0, interval: 95, offset: 45 },
            { x: 420, y: 25, dirX: 0, dirY: 1, interval: 110, offset: 25 }
        ],
        foxes: [],
        hiddenPits: [
            { x: 290, y: 90, w: 50, h: 50 },
            { x: 510, y: 420, w: 50, h: 50 }
        ],
        suddenPits: [
            { x: 140, y: 360, w: 54, h: 54, offset: 0, cycleTime: 150 },
            { x: 400, y: 245, w: 54, h: 54, offset: 50, cycleTime: 150 },
            { x: 700, y: 245, w: 54, h: 54, offset: 100, cycleTime: 150 }
        ],
        collectibles: [
            { x: 100, y: 70, type: "SPEED" },
            { x: 290, y: 470, type: "EGG" },
            { x: 520, y: 70, type: "EGG" },
            { x: 740, y: 470, type: "EGG" },
            { x: 740, y: 310, type: "CORN" }
        ],
        requiredEggs: 3
    },

    // المرحلة 22: حقل الألغام والمناشير الشائكة
    {
        id: 22,
        title: "المرحلة 22: حقل المناشير والحواجز الشائكة",
        subtitle: "مناشير سريعة بين حواجز شائكة وحفر تنفتح بدون سابق إنذار!",
        theme: "thorny",
        playerStart: { x: 70, y: 75 },
        coop: { x: 760, y: 465, w: 60, h: 60 },
        walls: [
            { x: 0, y: 0, w: 860, h: 20 },
            { x: 0, y: 540, w: 860, h: 20 },
            { x: 0, y: 0, w: 20, h: 560 },
            { x: 840, y: 0, w: 20, h: 560 },
            { x: 210, y: 20, w: 24, h: 320, type: "thorny" },
            { x: 420, y: 200, w: 24, h: 340, type: "thorny" },
            { x: 630, y: 20, w: 24, h: 320, type: "thorny" }
        ],
        spikes: [
            { x: 310, y: 200, w: 40, h: 40, isTimed: true, offset: 0, cycleTime: 90 },
            { x: 520, y: 320, w: 40, h: 40, isTimed: true, offset: 45, cycleTime: 90 }
        ],
        saws: [
            { startX: 115, startY: 160, endX: 115, endY: 460, speed: 3.4, radius: 18 },
            { startX: 735, startY: 80, endX: 735, endY: 380, speed: 3.4, radius: 18 }
        ],
        bearTraps: [],
        crumbling: [],
        mud: [],
        dartShooters: [],
        foxes: [],
        hiddenPits: [
            { x: 300, y: 80, w: 50, h: 50 },
            { x: 510, y: 440, w: 50, h: 50 }
        ],
        suddenPits: [
            { x: 185, y: 410, w: 54, h: 54, offset: 0, cycleTime: 150 },
            { x: 395, y: 90, w: 54, h: 54, offset: 50, cycleTime: 150 },
            { x: 605, y: 410, w: 54, h: 54, offset: 100, cycleTime: 150 }
        ],
        ambushFoxes: [
            { x: 525, startY: 120, y: 120, speed: 2.4 }
        ],
        collectibles: [
            { x: 80, y: 480, type: "SHIELD" },
            { x: 315, y: 470, type: "EGG" },
            { x: 525, y: 70, type: "EGG" },
            { x: 740, y: 70, type: "EGG" },
            { x: 315, y: 320, type: "HEART" }
        ],
        requiredEggs: 3
    },

    // المرحلة 23: جزيرة الجليد المتصدع
    {
        id: 23,
        title: "المرحلة 23: جزيرة الجليد المتصدع",
        subtitle: "جسور جليدية منهارة فوق الهاوية وحفر مفاجئة في كل زاوية!",
        theme: "ice",
        playerStart: { x: 70, y: 280 },
        coop: { x: 760, y: 250, w: 60, h: 60 },
        walls: [
            { x: 0, y: 0, w: 860, h: 20 },
            { x: 0, y: 540, w: 860, h: 20 },
            { x: 0, y: 0, w: 20, h: 560 },
            { x: 840, y: 0, w: 20, h: 560 },
            { x: 240, y: 90, w: 70, h: 70, type: "rock" },
            { x: 240, y: 390, w: 70, h: 70, type: "rock" },
            { x: 550, y: 90, w: 70, h: 70, type: "rock" },
            { x: 550, y: 390, w: 70, h: 70, type: "rock" }
        ],
        spikes: [],
        saws: [],
        bearTraps: [],
        crumbling: [
            { x: 200, y: 240, w: 65, h: 65 },
            { x: 395, y: 240, w: 65, h: 65 },
            { x: 590, y: 240, w: 65, h: 65 }
        ],
        mud: [],
        dartShooters: [],
        foxes: [
            { startX: 430, startY: 80, endX: 430, endY: 470, speed: 2.8, isChaser: false }
        ],
        hiddenPits: [
            { x: 120, y: 120, w: 50, h: 50 },
            { x: 120, y: 390, w: 50, h: 50 }
        ],
        suddenPits: [
            { x: 315, y: 245, w: 54, h: 54, offset: 0, cycleTime: 145 },
            { x: 505, y: 245, w: 54, h: 54, offset: 72, cycleTime: 145 },
            { x: 680, y: 140, w: 54, h: 54, offset: 35, cycleTime: 145 }
        ],
        spikedBalls: [
            { type: 'orbit', pivotX: 430, pivotY: 270, length: 105, speed: 0.048, radius: 22 }
        ],
        collectibles: [
            { x: 90, y: 70, type: "FREEZE" },
            { x: 275, y: 200, type: "EGG" },
            { x: 430, y: 60, type: "EGG" },
            { x: 430, y: 480, type: "EGG" },
            { x: 680, y: 450, type: "EGG" }
        ],
        requiredEggs: 4
    },

    // المرحلة 24: بركان الصخور الملتهبة
    {
        id: 24,
        title: "المرحلة 24: بركان الصخور الملتهبة",
        subtitle: "حمم بركانية، حواجز شائكة، وثعالب مطاردة وسط الحفر المفاجئة!",
        theme: "lava",
        playerStart: { x: 70, y: 470 },
        coop: { x: 760, y: 70, w: 60, h: 60 },
        walls: [
            { x: 0, y: 0, w: 860, h: 20 },
            { x: 0, y: 540, w: 860, h: 20 },
            { x: 0, y: 0, w: 20, h: 560 },
            { x: 840, y: 0, w: 20, h: 560 },
            { x: 180, y: 280, w: 75, h: 75, type: "rock" },
            { x: 390, y: 180, w: 24, h: 220, type: "thorny" },
            { x: 600, y: 160, w: 75, h: 75, type: "rock" },
            { x: 600, y: 380, w: 75, h: 75, type: "rock" }
        ],
        spikes: [
            { x: 290, y: 120, w: 40, h: 40, isTimed: true, offset: 0, cycleTime: 85 },
            { x: 500, y: 380, w: 40, h: 40, isTimed: true, offset: 42, cycleTime: 85 }
        ],
        saws: [],
        bearTraps: [],
        crumbling: [],
        mud: [],
        dartShooters: [
            { x: 830, y: 270, dirX: -1, dirY: 0, interval: 90, offset: 0 }
        ],
        foxes: [
            { startX: 740, startY: 470, endX: 740, endY: 470, speed: 2.1, isChaser: true }
        ],
        hiddenPits: [
            { x: 280, y: 420, w: 52, h: 52 },
            { x: 490, y: 100, w: 52, h: 52 }
        ],
        suddenPits: [
            { x: 130, y: 150, w: 54, h: 54, offset: 0, cycleTime: 145 },
            { x: 480, y: 245, w: 54, h: 54, offset: 48, cycleTime: 145 },
            { x: 700, y: 245, w: 54, h: 54, offset: 96, cycleTime: 145 }
        ],
        spikedBalls: [
            { type: 'pendulum', pivotX: 290, pivotY: 260, length: 100, speed: 0.048, radius: 21, angleRange: Math.PI * 0.45 }
        ],
        collectibles: [
            { x: 90, y: 80, type: "SHIELD" },
            { x: 290, y: 60, type: "EGG" },
            { x: 495, y: 480, type: "EGG" },
            { x: 640, y: 65, type: "EGG" },
            { x: 750, y: 310, type: "EGG" },
            { x: 180, y: 470, type: "SPEED" }
        ],
        requiredEggs: 4
    },

    // المرحلة 25: حصن الأسرار السبعة
    {
        id: 25,
        title: "المرحلة 25: حصن المفتاح والكمائن",
        subtitle: "مفتاح سري محروس بقطيع ثعالب وكرات مشوكة وحفر مفاجئة!",
        theme: "abyss",
        playerStart: { x: 65, y: 280 },
        coop: { x: 760, y: 250, w: 60, h: 60 },
        walls: [
            { x: 0, y: 0, w: 860, h: 20 },
            { x: 0, y: 540, w: 860, h: 20 },
            { x: 0, y: 0, w: 20, h: 560 },
            { x: 840, y: 0, w: 20, h: 560 },
            { x: 220, y: 120, w: 24, h: 320, type: "thorny" },
            { x: 450, y: 20, w: 65, h: 65, type: "rock" },
            { x: 450, y: 455, w: 65, h: 65, type: "rock" },
            { x: 700, y: 20, w: 22, h: 200, type: "thorny" },
            { x: 700, y: 340, w: 22, h: 200, type: "thorny" },
            { x: 700, y: 220, w: 22, h: 120, isGate: true, isOpen: false }
        ],
        spikes: [],
        saws: [
            { startX: 330, startY: 90, endX: 330, endY: 470, speed: 3.6, radius: 19 }
        ],
        bearTraps: [
            { x: 590, y: 160, radius: 18 },
            { x: 590, y: 400, radius: 18 }
        ],
        crumbling: [],
        mud: [],
        dartShooters: [],
        foxes: [
            { startX: 600, startY: 280, endX: 600, endY: 280, speed: 2.1, isChaser: true }
        ],
        hiddenPits: [
            { x: 140, y: 120, w: 50, h: 50 },
            { x: 140, y: 390, w: 50, h: 50 }
        ],
        suddenPits: [
            { x: 455, y: 180, w: 54, h: 54, offset: 0, cycleTime: 140 },
            { x: 455, y: 325, w: 54, h: 54, offset: 70, cycleTime: 140 }
        ],
        spikedBalls: [
            { type: 'orbit', pivotX: 480, pivotY: 280, length: 95, speed: 0.05, radius: 22 }
        ],
        ambushFoxes: [
            { x: 330, y: 460, speed: 2.4 }
        ],
        collectibles: [
            { x: 480, y: 280, type: "KEY" },
            { x: 100, y: 80, type: "SHIELD" },
            { x: 330, y: 70, type: "EGG" },
            { x: 330, y: 490, type: "EGG" },
            { x: 620, y: 70, type: "EGG" },
            { x: 620, y: 480, type: "EGG" },
            { x: 100, y: 480, type: "FREEZE" }
        ],
        requiredEggs: 4
    },

    // المرحلة 26: أعماق الصخور الملعونة
    {
        id: 26,
        title: "المرحلة 26: أعماق الصخور الملعونة",
        subtitle: "حقل صخور متشابك، حفر مخفية ومفاجئة، وسهام متقاطعة!",
        theme: "abyss",
        playerStart: { x: 70, y: 70 },
        coop: { x: 760, y: 470, w: 60, h: 60 },
        walls: [
            { x: 0, y: 0, w: 860, h: 20 },
            { x: 0, y: 540, w: 860, h: 20 },
            { x: 0, y: 0, w: 20, h: 560 },
            { x: 840, y: 0, w: 20, h: 560 },
            { x: 170, y: 120, w: 65, h: 65, type: "rock" },
            { x: 170, y: 340, w: 65, h: 65, type: "rock" },
            { x: 370, y: 220, w: 70, h: 70, type: "rock" },
            { x: 560, y: 100, w: 65, h: 65, type: "rock" },
            { x: 560, y: 360, w: 65, h: 65, type: "rock" }
        ],
        spikes: [
            { x: 290, y: 240, w: 40, h: 40, isTimed: true, offset: 0, cycleTime: 80 },
            { x: 480, y: 240, w: 40, h: 40, isTimed: true, offset: 40, cycleTime: 80 }
        ],
        saws: [],
        bearTraps: [],
        crumbling: [],
        mud: [
            { x: 260, y: 410, w: 95, h: 65 }
        ],
        dartShooters: [
            { x: 25, y: 260, dirX: 1, dirY: 0, interval: 85, offset: 0 },
            { x: 830, y: 260, dirX: -1, dirY: 0, interval: 85, offset: 40 }
        ],
        foxes: [],
        hiddenPits: [
            { x: 280, y: 90, w: 52, h: 52 },
            { x: 470, y: 410, w: 52, h: 52 }
        ],
        suddenPits: [
            { x: 100, y: 255, w: 54, h: 54, offset: 0, cycleTime: 135 },
            { x: 380, y: 90, w: 54, h: 54, offset: 45, cycleTime: 135 },
            { x: 380, y: 400, w: 54, h: 54, offset: 90, cycleTime: 135 },
            { x: 690, y: 255, w: 54, h: 54, offset: 25, cycleTime: 135 }
        ],
        ambushFoxes: [
            { x: 720, y: 120, speed: 2.5 }
        ],
        collectibles: [
            { x: 90, y: 470, type: "SHIELD" },
            { x: 295, y: 480, type: "EGG" },
            { x: 495, y: 70, type: "EGG" },
            { x: 750, y: 70, type: "EGG" },
            { x: 640, y: 270, type: "EGG" },
            { x: 405, y: 350, type: "HEART" }
        ],
        requiredEggs: 4
    },

    // المرحلة 27: دهليز الأشواك المزدوجة
    {
        id: 27,
        title: "المرحلة 27: دهليز الأشواك المزدوجة",
        subtitle: "مناشير وكرات مشوكة بين جدران شائكة مميتة!",
        theme: "thorny",
        playerStart: { x: 70, y: 470 },
        coop: { x: 760, y: 70, w: 60, h: 60 },
        walls: [
            { x: 0, y: 0, w: 860, h: 20 },
            { x: 0, y: 540, w: 860, h: 20 },
            { x: 0, y: 0, w: 20, h: 560 },
            { x: 840, y: 0, w: 20, h: 560 },
            { x: 180, y: 130, w: 24, h: 410, type: "thorny" },
            { x: 360, y: 20, w: 24, h: 400, type: "thorny" },
            { x: 540, y: 140, w: 24, h: 400, type: "thorny" },
            { x: 700, y: 20, w: 24, h: 360, type: "thorny" }
        ],
        spikes: [],
        saws: [
            { startX: 270, startY: 80, endX: 270, endY: 480, speed: 3.7, radius: 18 },
            { startX: 620, startY: 80, endX: 620, endY: 480, speed: 3.7, radius: 18 }
        ],
        bearTraps: [],
        crumbling: [],
        mud: [],
        dartShooters: [],
        foxes: [],
        hiddenPits: [
            { x: 430, y: 250, w: 50, h: 50 }
        ],
        suddenPits: [
            { x: 85, y: 240, w: 54, h: 54, offset: 0, cycleTime: 135 },
            { x: 245, y: 250, w: 54, h: 54, offset: 45, cycleTime: 135 },
            { x: 430, y: 100, w: 54, h: 54, offset: 90, cycleTime: 135 },
            { x: 595, y: 250, w: 54, h: 54, offset: 25, cycleTime: 135 }
        ],
        spikedBalls: [
            { type: 'pendulum', pivotX: 455, pivotY: 390, length: 90, speed: 0.052, radius: 20, angleRange: Math.PI * 0.45 }
        ],
        collectibles: [
            { x: 95, y: 70, type: "SPEED" },
            { x: 270, y: 60, type: "EGG" },
            { x: 455, y: 480, type: "EGG" },
            { x: 620, y: 60, type: "EGG" },
            { x: 770, y: 470, type: "EGG" },
            { x: 455, y: 60, type: "SHIELD" }
        ],
        requiredEggs: 4
    },

    // المرحلة 28: عاصفة الجليد والنار
    {
        id: 28,
        title: "المرحلة 28: صدام الجليد والصخور",
        subtitle: "ارضية متداعية، كرات مدارية، وثعلبان متتبعان في آن واحد!",
        theme: "ice",
        playerStart: { x: 70, y: 280 },
        coop: { x: 760, y: 250, w: 60, h: 60 },
        walls: [
            { x: 0, y: 0, w: 860, h: 20 },
            { x: 0, y: 540, w: 860, h: 20 },
            { x: 0, y: 0, w: 20, h: 560 },
            { x: 840, y: 0, w: 20, h: 560 },
            { x: 210, y: 100, w: 70, h: 70, type: "rock" },
            { x: 210, y: 390, w: 70, h: 70, type: "rock" },
            { x: 430, y: 240, w: 24, h: 200, type: "thorny" },
            { x: 610, y: 100, w: 70, h: 70, type: "rock" },
            { x: 610, y: 390, w: 70, h: 70, type: "rock" }
        ],
        spikes: [
            { x: 325, y: 120, w: 40, h: 40, isTimed: true, offset: 0, cycleTime: 80 },
            { x: 525, y: 400, w: 40, h: 40, isTimed: true, offset: 40, cycleTime: 80 }
        ],
        saws: [],
        bearTraps: [],
        crumbling: [
            { x: 410, y: 120, w: 65, h: 65 }
        ],
        mud: [],
        dartShooters: [],
        foxes: [
            { startX: 730, startY: 80, endX: 730, endY: 80, speed: 2.2, isChaser: true },
            { startX: 730, startY: 470, endX: 730, endY: 470, speed: 2.0, isChaser: true }
        ],
        hiddenPits: [
            { x: 130, y: 130, w: 50, h: 50 },
            { x: 130, y: 380, w: 50, h: 50 }
        ],
        suddenPits: [
            { x: 315, y: 260, w: 54, h: 54, offset: 0, cycleTime: 130 },
            { x: 515, y: 260, w: 54, h: 54, offset: 65, cycleTime: 130 }
        ],
        spikedBalls: [
            { type: 'orbit', pivotX: 340, pivotY: 430, length: 75, speed: 0.052, radius: 20 },
            { type: 'orbit', pivotX: 540, pivotY: 130, length: 75, speed: -0.052, radius: 20 }
        ],
        collectibles: [
            { x: 90, y: 70, type: "FREEZE" },
            { x: 340, y: 490, type: "EGG" },
            { x: 540, y: 70, type: "EGG" },
            { x: 440, y: 480, type: "EGG" },
            { x: 740, y: 150, type: "EGG" },
            { x: 90, y: 470, type: "SHIELD" }
        ],
        requiredEggs: 4
    },

    // المرحلة 29: قلعة الظلام والحفر القاتلة
    {
        id: 29,
        title: "المرحلة 29: قلعة الظلام والمكر الأقصى",
        subtitle: "كل أنواع الأفخاخ تجتمع لحراسة المفتاح الذهبي قبل المعركة النهائية!",
        theme: "lava",
        playerStart: { x: 70, y: 470 },
        coop: { x: 760, y: 70, w: 60, h: 60 },
        walls: [
            { x: 0, y: 0, w: 860, h: 20 },
            { x: 0, y: 540, w: 860, h: 20 },
            { x: 0, y: 0, w: 20, h: 560 },
            { x: 840, y: 0, w: 20, h: 560 },
            { x: 200, y: 150, w: 65, h: 65, type: "rock" },
            { x: 200, y: 340, w: 24, h: 200, type: "thorny" },
            { x: 420, y: 20, w: 24, h: 240, type: "thorny" },
            { x: 420, y: 350, w: 65, h: 65, type: "rock" },
            { x: 690, y: 20, w: 22, h: 120, isGate: true, isOpen: false },
            { x: 690, y: 140, w: 150, h: 22, type: "thorny" }
        ],
        spikes: [
            { x: 310, y: 250, w: 40, h: 40, isTimed: true, offset: 0, cycleTime: 75 },
            { x: 550, y: 250, w: 40, h: 40, isTimed: true, offset: 37, cycleTime: 75 }
        ],
        saws: [
            { startX: 550, startY: 360, endX: 780, endY: 360, speed: 3.8, radius: 18 }
        ],
        bearTraps: [],
        crumbling: [],
        mud: [],
        dartShooters: [
            { x: 25, y: 100, dirX: 1, dirY: 0, interval: 80, offset: 0 },
            { x: 830, y: 450, dirX: -1, dirY: 0, interval: 80, offset: 40 }
        ],
        foxes: [
            { startX: 740, startY: 270, endX: 740, endY: 270, speed: 2.2, isChaser: true }
        ],
        hiddenPits: [
            { x: 110, y: 250, w: 50, h: 50 },
            { x: 540, y: 100, w: 50, h: 50 }
        ],
        suddenPits: [
            { x: 300, y: 100, w: 54, h: 54, offset: 0, cycleTime: 125 },
            { x: 300, y: 400, w: 54, h: 54, offset: 60, cycleTime: 125 },
            { x: 600, y: 240, w: 54, h: 54, offset: 30, cycleTime: 125 }
        ],
        spikedBalls: [
            { type: 'orbit', pivotX: 330, pivotY: 270, length: 90, speed: 0.055, radius: 22 }
        ],
        ambushFoxes: [
            { x: 480, y: 480, speed: 2.5 }
        ],
        collectibles: [
            { x: 760, y: 480, type: "KEY" },
            { x: 90, y: 70, type: "SHIELD" },
            { x: 320, y: 65, type: "EGG" },
            { x: 320, y: 480, type: "EGG" },
            { x: 560, y: 65, type: "EGG" },
            { x: 560, y: 480, type: "EGG" },
            { x: 780, y: 200, type: "EGG" },
            { x: 130, y: 370, type: "HEART" }
        ],
        requiredEggs: 5
    },

    // المرحلة 30: العرش الأسطوري - النهاية الكبرى
    {
        id: 30,
        title: "المرحلة 30: العرش الأسطوري - التحدي الأعظم",
        subtitle: "المستوى الـ 30 والأخير! صخور، حواجز شائكة، حفر مفاجئة ومخفية، وأشرس الثعالب!",
        theme: "abyss",
        playerStart: { x: 65, y: 280 },
        coop: { x: 760, y: 250, w: 60, h: 60 },
        walls: [
            { x: 0, y: 0, w: 860, h: 20 },
            { x: 0, y: 540, w: 860, h: 20 },
            { x: 0, y: 0, w: 20, h: 560 },
            { x: 840, y: 0, w: 20, h: 560 },
            { x: 180, y: 90, w: 65, h: 65, type: "rock" },
            { x: 180, y: 405, w: 65, h: 65, type: "rock" },
            { x: 350, y: 170, w: 24, h: 220, type: "thorny" },
            { x: 520, y: 90, w: 65, h: 65, type: "rock" },
            { x: 520, y: 405, w: 65, h: 65, type: "rock" },
            { x: 700, y: 20, w: 22, h: 200, type: "thorny" },
            { x: 700, y: 340, w: 22, h: 200, type: "thorny" },
            { x: 700, y: 220, w: 22, h: 120, isGate: true, isOpen: false }
        ],
        spikes: [
            { x: 265, y: 260, w: 40, h: 40, isTimed: true, offset: 0, cycleTime: 75 },
            { x: 615, y: 260, w: 40, h: 40, isTimed: true, offset: 37, cycleTime: 75 }
        ],
        saws: [
            { startX: 440, startY: 70, endX: 440, endY: 490, speed: 4.0, radius: 20 }
        ],
        bearTraps: [
            { x: 260, y: 110, radius: 18 },
            { x: 260, y: 440, radius: 18 }
        ],
        crumbling: [],
        mud: [],
        dartShooters: [
            { x: 25, y: 70, dirX: 1, dirY: 0, interval: 80, offset: 0 },
            { x: 25, y: 490, dirX: 1, dirY: 0, interval: 80, offset: 40 }
        ],
        foxes: [
            { startX: 630, startY: 80, endX: 630, endY: 80, speed: 2.3, isChaser: true },
            { startX: 630, startY: 480, endX: 630, endY: 480, speed: 2.2, isChaser: true }
        ],
        hiddenPits: [
            { x: 115, y: 160, w: 50, h: 50 },
            { x: 115, y: 350, w: 50, h: 50 },
            { x: 590, y: 170, w: 50, h: 50 }
        ],
        suddenPits: [
            { x: 260, y: 180, w: 54, h: 54, offset: 0, cycleTime: 125 },
            { x: 260, y: 330, w: 54, h: 54, offset: 60, cycleTime: 125 },
            { x: 590, y: 340, w: 54, h: 54, offset: 30, cycleTime: 125 }
        ],
        spikedBalls: [
            { type: 'orbit', pivotX: 440, pivotY: 280, length: 95, speed: 0.056, radius: 23 }
        ],
        ambushFoxes: [
            { x: 530, y: 280, speed: 2.6 }
        ],
        collectibles: [
            { x: 440, y: 280, type: "KEY" },
            { x: 90, y: 70, type: "SHIELD" },
            { x: 90, y: 490, type: "FREEZE" },
            { x: 280, y: 65, type: "EGG" },
            { x: 280, y: 495, type: "EGG" },
            { x: 440, y: 65, type: "EGG" },
            { x: 440, y: 495, type: "EGG" },
            { x: 640, y: 280, type: "EGG" },
            { x: 550, y: 200, type: "SPEED" },
            { x: 550, y: 360, type: "HEART" }
        ],
        requiredEggs: 5
    }
];

window.GAME_LEVELS = GAME_LEVELS;
