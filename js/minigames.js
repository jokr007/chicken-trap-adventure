/**
 * بوابة الألعاب الإضافية (Koko Arcade Hub - 14 لعبة متنوعة)
 * 1. صائد البيض الذهبي (Egg Catcher)
 * 2. طيران كوكو (Flappy Koko)
 * 3. ثعبان المزرعة (Farm Snake)
 * 4. كاسر الحواجز (Brick Breaker)
 * 5. تحدي الذاكرة (Memory Match)
 * 6. سباق السيارات السريع (Car Race)
 * 7. تنس المضرب (Ping Pong)
 * 8. ركلات الجزاء (Penalty Kick)
 * 9. ميدان الرماية (Target Shooter)
 * 10. القفز على الحواجز (Hurdle Jump)
 * 11. بلياردو الأبطال (Billiards)
 * 12. الرامي بالقوس (Archery)
 * 13. تحدي الأصدقاء - لاعبان (Two-Player Duel)
 * 14. تحدي الذكاء: التاريخ والجغرافيا (Trivia Quiz)
 */

class MiniGamesHub {
    constructor() {
        this.activeGameId = null;
        this.currentCategory = 'all';
        this.rafId = null;
        this.gameLoopRunning = false;
        this.canvas = null;
        this.ctx = null;
        this.sessionPoints = 0;

        this.gamesCatalog = [
            {
                id: 'carRace',
                category: 'racing',
                title: 'سباق السيارات السريع 🏎️',
                desc: 'تجاوز السيارات المنافسة على الطريق السريع واجمع النقاط الذهبية!',
                icon: '🏎️',
                color: '#ef4444',
                controlsHint: 'الأسهم يمين/يسار أو لمس جانبَي الطريق'
            },
            {
                id: 'hurdleJump',
                category: 'racing',
                title: 'القفز على الحواجز 🏃',
                desc: 'اركض بسرعة واقفز فوق الحواجز والصخور في الوقت المناسب!',
                icon: '🚧',
                color: '#f59e0b',
                controlsHint: 'مسافة / سهم للأعلى / نقر الشاشة'
            },
            {
                id: 'pingPong',
                category: 'sports',
                title: 'تنس المضرب (Pong) 🏓',
                desc: 'تحدّ الخصم في مباراة مضرب سريعة وسجّل أكبر عدد من النقاط!',
                icon: '🏓',
                color: '#06b6d4',
                controlsHint: 'الأسهم للأعلى/للأسفل أو تحريك الإصبع'
            },
            {
                id: 'penaltyKick',
                category: 'sports',
                title: 'ركلات الجزاء (كرة القدم) ⚽',
                desc: 'صوّب الكرة نحو الزوايا الخالية وخادع حارس المرمى المتحرك!',
                icon: '⚽',
                color: '#16a34a',
                controlsHint: 'انقر داخل المرمى للتسديد نحو الزاوية'
            },
            {
                id: 'billiards',
                category: 'sports',
                title: 'بلياردو الأبطال 🎱',
                desc: 'وجّه العصا واضرب الكرة البيضاء لإدخال الكرات في الجيوب!',
                icon: '🎱',
                color: '#0d9488',
                controlsHint: 'انقر في اتجاه الضربة لإطلاق الكرة'
            },
            {
                id: 'targetShooter',
                category: 'shooting',
                title: 'ميدان الرماية 🎯',
                desc: 'صوّب بسرعة على الأهداف المتحركة وأصِبها قبل اختفائها!',
                icon: '🔫',
                color: '#dc2626',
                controlsHint: 'انقر أو المس الأهداف المتحركة مباشرة'
            },
            {
                id: 'archery',
                category: 'shooting',
                title: 'الرامي بالقوس والسهم 🏹',
                desc: 'اضغط لإطلاق السهم بدقة نحو مركز الهدف الدائري المتحرك!',
                icon: '🏹',
                color: '#ea580c',
                controlsHint: 'مسافة / نقر الشاشة لإطلاق السهم'
            },
            {
                id: 'twoPlayerDuel',
                category: 'brain',
                title: 'تحدي الأصدقاء (لاعبان) ⚔️',
                desc: 'العب مع صديقك على نفس الجهاز! من يضغط أسرع خلال 15 ثانية؟',
                icon: '👥',
                color: '#7c3aed',
                controlsHint: 'لاعب 1: زر A أو النصف الأيسر | لاعب 2: زر L أو الأيمن'
            },
            {
                id: 'triviaQuiz',
                category: 'brain',
                title: 'أسئلة الذكاء (تاريخ وجغرافيا) 🌍',
                desc: 'اختبر معلوماتك في التاريخ والجغرافيا العربية والعالمية واربح نقاطاً!',
                icon: '🌍',
                color: '#2563eb',
                controlsHint: 'اختر الإجابة الصحيحة من الخيارات الـ 4'
            },
            {
                id: 'eggCatcher',
                category: 'racing',
                title: 'صائد البيض الذهبي 🥚',
                desc: 'حرّك السلة يميناً ويساراً لالتقاط البيض الذهبي وتفادي القنابل!',
                icon: '🧺',
                color: '#ff9800',
                controlsHint: 'الأسهم يمين/يسار أو المس الشاشة'
            },
            {
                id: 'flappyKoko',
                category: 'racing',
                title: 'طيران كوكو 🐦',
                desc: 'اضغط للقفز والطيران بين الأعمدة الخشبية دون السقوط!',
                icon: '🪶',
                color: '#03a9f4',
                controlsHint: 'مسافة / سهم للأعلى / نقر الشاشة'
            },
            {
                id: 'farmSnake',
                category: 'brain',
                title: 'ثعبان المزرعة 🐍',
                desc: 'التهم حبات الذرة والبيض الذهبي دون الاصطدام بالجدران!',
                icon: '🌽',
                color: '#4caf50',
                controlsHint: 'الأسهم الأربعة أو أزرار الاتجاه'
            },
            {
                id: 'brickBreaker',
                category: 'sports',
                title: 'كاسر الحواجز 🧱',
                desc: 'حطّم جميع القوالب بالكرة والمضرب واجمع نقاطاً إضافية!',
                icon: '🏏',
                color: '#e91e63',
                controlsHint: 'الأسهم يمين/يسار أو تحريك الإصبع'
            },
            {
                id: 'memoryMatch',
                category: 'brain',
                title: 'تحدي الذاكرة 🧠',
                desc: 'اكشف البطاقات وطابق كل زوج متشابه بأسرع وقت!',
                icon: '🃏',
                color: '#9c27b0',
                controlsHint: 'انقر على البطاقات لقلبها'
            }
        ];

        this.triviaQuestions = [
            { q: 'ما هي أكبر دولة عربية من حيث المساحة؟', opts: ['السعودية', 'الجزائر', 'مصر', 'السودان'], ans: 1 },
            { q: 'في أي سنة فتح المسلمون الأندلس بقيادة طارق بن زياد؟', opts: ['92 هـ / 711 م', '132 هـ / 750 م', '50 هـ / 670 م', '210 هـ / 825 م'], ans: 0 },
            { q: 'ما هو أطول نهر في العالم؟', opts: ['نهر دجلة', 'نهر الأمازون', 'نهر النيل', 'نهر المسيسيبي'], ans: 2 },
            { q: 'ما هي عاصمة المملكة المغربية؟', opts: ['الدار البيضاء', 'فاس', 'مراكش', 'الرباط'], ans: 3 },
            { q: 'من هو القائد المسلم الذي حرر القدس في معركة حطين؟', opts: ['خالد بن الوليد', 'صلاح الدين الأيوبي', 'عمر المختار', 'قطز'], ans: 1 },
            { q: 'ما اسم المضيق الذي يفصل بين المغرب وإسبانيا؟', opts: ['مضيق هرمز', 'مضيق باب المندب', 'مضيق جبل طارق', 'مضيق البوسفور'], ans: 2 },
            { q: 'أي قارة تُعرف باسم "القارة العجوز"؟', opts: ['آسيا', 'إفريقيا', 'أوروبا', 'أستراليا'], ans: 2 },
            { q: 'من بنى مدينة القيروان في تونس؟', opts: ['عقبة بن نافع', 'عمرو بن العاص', 'موسى بن نصير', 'معاوية بن أبي سفيان'], ans: 0 },
            { q: 'ما هي أعلى قمة جبلية في العالم؟', opts: ['توبقال', 'إيفرست', 'كلمنجارو', 'الألب'], ans: 1 },
            { q: 'ما هي عاصمة الدولة العباسية التي أسسها أبو جعفر المنصور؟', opts: ['دمشق', 'القاهرة', 'بغداد', 'قرطبة'], ans: 2 },
            { q: 'أي محيط هو الأكبر مساحةً على وجه الأرض؟', opts: ['المحيط الأطلسي', 'المحيط الهندي', 'المحيط الهادئ', 'المحيط المتجمد'], ans: 2 },
            { q: 'ما هي أقدم جامعة مستمرة في العالم وتوجد في مدينة فاس؟', opts: ['جامعة الأزهر', 'جامعة القرويين', 'جامعة الزيتونة', 'جامعة بغداد'], ans: 1 }
        ];

        this.input = { left: false, right: false, up: false, down: false, action: false };
        this.state = {};
        this.initUI();
    }

    initUI() {
        const setup = () => {
            this.canvas = document.getElementById('miniGameCanvas');
            this.ctx = this.canvas ? this.canvas.getContext('2d') : null;

            document.getElementById('btnCloseMiniGames')?.addEventListener('click', () => this.closeHub());
            document.getElementById('btnBackToArcadeList')?.addEventListener('click', () => this.showCatalog());
            document.getElementById('btnRestartMiniGame')?.addEventListener('click', () => {
                if (this.activeGameId) this.startMiniGame(this.activeGameId);
            });

            document.querySelectorAll('.arcade-tab-btn').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    this.currentCategory = e.currentTarget.getAttribute('data-cat') || 'all';
                    document.querySelectorAll('.arcade-tab-btn').forEach(b => b.classList.remove('active'));
                    e.currentTarget.classList.add('active');
                    this.renderCatalog();
                });
            });

            window.addEventListener('keydown', (e) => {
                if (!this.activeGameId) return;
                if (['ArrowLeft', 'KeyA'].includes(e.code)) this.input.left = true;
                if (['ArrowRight', 'KeyD'].includes(e.code)) this.input.right = true;
                if (['ArrowUp', 'KeyW'].includes(e.code)) {
                    this.input.up = true;
                    this.handleActionTap();
                }
                if (['ArrowDown', 'KeyS'].includes(e.code)) this.input.down = true;
                if (e.code === 'Space') {
                    e.preventDefault();
                    this.input.action = true;
                    this.handleActionTap();
                }

                if (this.activeGameId === 'twoPlayerDuel' && !this.state.finished) {
                    if (e.code === 'KeyA') {
                        this.state.p1 += 1;
                        if (window.soundEngine) window.soundEngine.playStep();
                    }
                    if (e.code === 'KeyL') {
                        this.state.p2 += 1;
                        if (window.soundEngine) window.soundEngine.playCollectCorn();
                    }
                }

                if (this.activeGameId === 'carRace' && this.state.lane !== undefined) {
                    if (e.code === 'ArrowLeft' || e.code === 'KeyA') this.state.lane = Math.max(0, this.state.lane - 1);
                    if (e.code === 'ArrowRight' || e.code === 'KeyD') this.state.lane = Math.min(2, this.state.lane + 1);
                }

                if (this.activeGameId === 'farmSnake' && this.state.dir) {
                    if (e.code === 'ArrowUp' && this.state.dir.y !== 1) this.state.nextDir = { x: 0, y: -1 };
                    if (e.code === 'ArrowDown' && this.state.dir.y !== -1) this.state.nextDir = { x: 0, y: 1 };
                    if (e.code === 'ArrowLeft' && this.state.dir.x !== 1) this.state.nextDir = { x: -1, y: 0 };
                    if (e.code === 'ArrowRight' && this.state.dir.x !== -1) this.state.nextDir = { x: 1, y: 0 };
                }
            });

            window.addEventListener('keyup', (e) => {
                if (['ArrowLeft', 'KeyA'].includes(e.code)) this.input.left = false;
                if (['ArrowRight', 'KeyD'].includes(e.code)) this.input.right = false;
                if (['ArrowUp', 'KeyW'].includes(e.code)) this.input.up = false;
                if (['ArrowDown', 'KeyS'].includes(e.code)) this.input.down = false;
                if (e.code === 'Space') this.input.action = false;
            });

            if (this.canvas) {
                const getCoords = (clientX, clientY) => {
                    const rect = this.canvas.getBoundingClientRect();
                    return {
                        x: ((clientX - rect.left) / rect.width) * this.canvas.width,
                        y: ((clientY - rect.top) / rect.height) * this.canvas.height
                    };
                };

                const handleMove = (clientX, clientY) => {
                    if (!this.activeGameId) return;
                    const pos = getCoords(clientX, clientY);
                    if (this.activeGameId === 'eggCatcher' && this.state.basket) {
                        this.state.basket.x = Math.max(40, Math.min(this.canvas.width - 40, pos.x));
                    } else if (this.activeGameId === 'brickBreaker' && this.state.paddle) {
                        this.state.paddle.x = Math.max(0, Math.min(this.canvas.width - this.state.paddle.w, pos.x - this.state.paddle.w / 2));
                    } else if (this.activeGameId === 'pingPong' && this.state.p1Y !== undefined) {
                        this.state.p1Y = Math.max(40, Math.min(this.canvas.height - 40, pos.y));
                    } else if (this.activeGameId === 'billiards') {
                        this.state.aimX = pos.x;
                        this.state.aimY = pos.y;
                    }
                };

                const handleDown = (clientX, clientY) => {
                    const pos = getCoords(clientX, clientY);
                    this.handleCanvasClick(pos.x, pos.y);
                    handleMove(clientX, clientY);
                };

                this.canvas.addEventListener('mousedown', (e) => handleDown(e.clientX, e.clientY));
                this.canvas.addEventListener('mousemove', (e) => {
                    if (e.buttons === 1 || this.activeGameId === 'billiards') handleMove(e.clientX, e.clientY);
                });
                this.canvas.addEventListener('touchstart', (e) => {
                    if (e.touches[0]) handleDown(e.touches[0].clientX, e.touches[0].clientY);
                }, { passive: true });
                this.canvas.addEventListener('touchmove', (e) => {
                    if (e.touches[0]) handleMove(e.touches[0].clientX, e.touches[0].clientY);
                }, { passive: true });
            }

            // أزرار اللمس الإضافية
            document.getElementById('mgBtnLeft')?.addEventListener('pointerdown', () => {
                this.input.left = true;
                if (this.activeGameId === 'farmSnake' && this.state.dir?.x !== 1) this.state.nextDir = { x: -1, y: 0 };
                if (this.activeGameId === 'carRace' && this.state.lane !== undefined) this.state.lane = Math.max(0, this.state.lane - 1);
            });
            document.getElementById('mgBtnLeft')?.addEventListener('pointerup', () => { this.input.left = false; });
            document.getElementById('mgBtnRight')?.addEventListener('pointerdown', () => {
                this.input.right = true;
                if (this.activeGameId === 'farmSnake' && this.state.dir?.x !== -1) this.state.nextDir = { x: 1, y: 0 };
                if (this.activeGameId === 'carRace' && this.state.lane !== undefined) this.state.lane = Math.min(2, this.state.lane + 1);
            });
            document.getElementById('mgBtnRight')?.addEventListener('pointerup', () => { this.input.right = false; });
            document.getElementById('mgBtnUp')?.addEventListener('pointerdown', () => {
                this.input.up = true;
                this.handleActionTap();
                if (this.activeGameId === 'farmSnake' && this.state.dir?.y !== 1) this.state.nextDir = { x: 0, y: -1 };
            });
            document.getElementById('mgBtnUp')?.addEventListener('pointerup', () => { this.input.up = false; });
            document.getElementById('mgBtnDown')?.addEventListener('pointerdown', () => {
                this.input.down = true;
                if (this.activeGameId === 'farmSnake' && this.state.dir?.y !== -1) this.state.nextDir = { x: 0, y: 1 };
            });
            document.getElementById('mgBtnDown')?.addEventListener('pointerup', () => { this.input.down = false; });
        };

        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => {
                setup();
                this.renderQuickBar();
            });
        } else {
            setup();
            this.renderQuickBar();
        }
    }

    renderQuickBar() {
        const bar = document.getElementById('quickGamesBar');
        if (!bar) return;
        bar.innerHTML = '';

        this.gamesCatalog.forEach(g => {
            const shortTitle = g.title.replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, '').trim().split(' ').slice(0, 2).join(' ');
            const pill = document.createElement('button');
            pill.type = 'button';
            pill.className = 'quick-game-pill';
            pill.title = g.title;
            pill.style.setProperty('--pill-color', g.color);
            pill.innerHTML = `<span class="qgp-icon">${g.icon}</span><span class="qgp-name">${shortTitle}</span>`;
            pill.onclick = () => this.launchDirect(g.id);
            bar.appendChild(pill);
        });
    }

    launchDirect(gameId) {
        const modal = document.getElementById('miniGamesModal');
        if (modal) modal.style.display = 'flex';
        this.startMiniGame(gameId);
    }

    openHub() {
        const modal = document.getElementById('miniGamesModal');
        if (modal) modal.style.display = 'flex';
        this.showCatalog();
    }

    closeHub() {
        this.stopLoop();
        this.activeGameId = null;
        const modal = document.getElementById('miniGamesModal');
        if (modal) modal.style.display = 'none';
    }

    showCatalog() {
        this.stopLoop();
        this.activeGameId = null;

        const catalogEl = document.getElementById('miniGamesCatalog');
        const tabsEl = document.getElementById('arcadeCategoryTabs');
        const stageEl = document.getElementById('miniGameStage');
        if (catalogEl) catalogEl.style.display = 'grid';
        if (tabsEl) tabsEl.style.display = 'flex';
        if (stageEl) stageEl.style.display = 'none';

        this.renderCatalog();
    }

    renderCatalog() {
        const catalogEl = document.getElementById('miniGamesCatalog');
        if (!catalogEl) return;
        catalogEl.innerHTML = '';

        const filtered = this.gamesCatalog.filter(g => this.currentCategory === 'all' || g.category === this.currentCategory);
        filtered.forEach(g => {
            const card = document.createElement('div');
            card.className = 'voucher-card shop-card';
            card.innerHTML = `
                <div class="voucher-game-tag" style="background: ${g.color};">لعبة أركيد مجانية</div>
                <div class="voucher-icon">${g.icon}</div>
                <div class="voucher-title">${g.title}</div>
                <div class="shop-item-desc">${g.desc}</div>
                <div style="font-size: 0.75rem; color: #80cbc4; margin-bottom: 6px;">🎮 ${g.controlsHint}</div>
                <button class="btn-redeem active" onclick="window.miniGamesHub && window.miniGamesHub.startMiniGame('${g.id}')">
                    ▶️ العب الآن واربح نقاط
                </button>
            `;
            catalogEl.appendChild(card);
        });
    }

    stopLoop() {
        this.gameLoopRunning = false;
        if (this.rafId) {
            cancelAnimationFrame(this.rafId);
            this.rafId = null;
        }
    }

    awardPoints(pts) {
        if (!pts || pts <= 0) return;
        this.sessionPoints += pts;
        this.updateStageHUD();
        if (window.game && typeof window.game.addScore === 'function') {
            window.game.addScore(pts, true);
        }
    }

    updateStageHUD() {
        const scoreEl = document.getElementById('miniGameSessionScore');
        if (scoreEl) scoreEl.innerText = this.sessionPoints.toLocaleString();
        const livesEl = document.getElementById('miniGameLives');
        if (livesEl && typeof this.state.lives === 'number') {
            livesEl.innerText = '❤️'.repeat(Math.max(0, this.state.lives)) || '💔';
        } else if (livesEl) {
            livesEl.innerText = '🎮';
        }
    }

    startMiniGame(gameId) {
        this.stopLoop();
        this.activeGameId = gameId;
        this.sessionPoints = 0;
        this.input = { left: false, right: false, up: false, down: false, action: false };

        const catalogEl = document.getElementById('miniGamesCatalog');
        const tabsEl = document.getElementById('arcadeCategoryTabs');
        const stageEl = document.getElementById('miniGameStage');
        const canvasEl = document.getElementById('miniGameCanvas');
        const memoryEl = document.getElementById('memoryBoardContainer');
        const quizEl = document.getElementById('quizBoardContainer');
        const titleEl = document.getElementById('activeMiniGameTitle');

        if (catalogEl) catalogEl.style.display = 'none';
        if (tabsEl) tabsEl.style.display = 'none';
        if (stageEl) stageEl.style.display = 'flex';

        const meta = this.gamesCatalog.find(x => x.id === gameId);
        if (titleEl && meta) titleEl.innerText = meta.title;

        if (canvasEl) canvasEl.style.display = 'none';
        if (memoryEl) memoryEl.style.display = 'none';
        if (quizEl) quizEl.style.display = 'none';

        if (gameId === 'memoryMatch') {
            if (memoryEl) memoryEl.style.display = 'grid';
            this.initMemoryMatch();
            this.updateStageHUD();
            return;
        }
        if (gameId === 'triviaQuiz') {
            if (quizEl) quizEl.style.display = 'flex';
            this.initTriviaQuiz();
            this.updateStageHUD();
            return;
        }

        if (canvasEl) canvasEl.style.display = 'block';

        if (gameId === 'eggCatcher') this.initEggCatcher();
        else if (gameId === 'flappyKoko') this.initFlappyKoko();
        else if (gameId === 'farmSnake') this.initFarmSnake();
        else if (gameId === 'brickBreaker') this.initBrickBreaker();
        else if (gameId === 'carRace') this.initCarRace();
        else if (gameId === 'pingPong') this.initPingPong();
        else if (gameId === 'penaltyKick') this.initPenaltyKick();
        else if (gameId === 'targetShooter') this.initTargetShooter();
        else if (gameId === 'hurdleJump') this.initHurdleJump();
        else if (gameId === 'billiards') this.initBilliards();
        else if (gameId === 'archery') this.initArchery();
        else if (gameId === 'twoPlayerDuel') this.initTwoPlayerDuel();

        this.updateStageHUD();
        this.gameLoopRunning = true;
        const tick = () => {
            if (!this.gameLoopRunning) return;
            this.updateActiveCanvasGame();
            this.drawActiveCanvasGame();
            this.rafId = requestAnimationFrame(tick);
        };
        this.rafId = requestAnimationFrame(tick);
    }

    handleActionTap() {
        if (this.activeGameId === 'flappyKoko' && !this.state.gameOver) {
            this.state.vy = -5.8;
            if (window.soundEngine) window.soundEngine.playStep();
        } else if (this.activeGameId === 'hurdleJump' && !this.state.gameOver && this.state.onGround) {
            this.state.vy = -10.5;
            this.state.onGround = false;
            if (window.soundEngine) window.soundEngine.playStep();
        } else if (this.activeGameId === 'archery' && !this.state.gameOver && !this.state.arrowActive) {
            this.state.arrowActive = true;
            this.state.arrowX = 75;
            this.state.arrowY = this.state.bowY;
            if (window.soundEngine) window.soundEngine.playStep();
        }
    }

    handleCanvasClick(x, y) {
        if (!this.activeGameId) return;
        this.handleActionTap();

        if (this.activeGameId === 'carRace' && !this.state.gameOver) {
            this.state.lane = Math.min(2, Math.max(0, Math.floor((x / this.canvas.width) * 3)));
        } else if (this.activeGameId === 'penaltyKick' && !this.state.shooting && !this.state.gameOver) {
            this.shootPenalty(x, y);
        } else if (this.activeGameId === 'targetShooter' && !this.state.gameOver) {
            this.shootTargetAt(x, y);
        } else if (this.activeGameId === 'billiards' && !this.state.moving && !this.state.won) {
            this.strikeCueBall(x, y);
        } else if (this.activeGameId === 'twoPlayerDuel' && !this.state.finished) {
            if (x < this.canvas.width / 2) {
                this.state.p1 += 1;
                if (window.soundEngine) window.soundEngine.playStep();
            } else {
                this.state.p2 += 1;
                if (window.soundEngine) window.soundEngine.playCollectCorn();
            }
        }
    }

    // ==========================================
    // 1. صائد البيض الذهبي
    // ==========================================
    initEggCatcher() {
        this.state = { basket: { x: 260, y: 315, w: 80, h: 22 }, items: [], spawnTimer: 0, lives: 3, gameOver: false };
    }
    updateEggCatcher() {
        const s = this.state; if (s.gameOver) return;
        const W = this.canvas.width;
        if (this.input.left) s.basket.x -= 6;
        if (this.input.right) s.basket.x += 6;
        s.basket.x = Math.max(40, Math.min(W - 40, s.basket.x));
        if (++s.spawnTimer >= 34) {
            s.spawnTimer = 0;
            const isBomb = Math.random() < 0.25;
            s.items.push({ x: 24 + Math.random() * (W - 48), y: -15, vy: 2.6 + Math.random() * 2.2, type: isBomb ? 'BOMB' : (Math.random() < 0.35 ? 'EGG' : 'CORN') });
        }
        for (let i = s.items.length - 1; i >= 0; i--) {
            const it = s.items[i]; it.y += it.vy;
            if (it.y >= s.basket.y - 10 && it.y <= s.basket.y + s.basket.h && Math.abs(it.x - s.basket.x) <= s.basket.w / 2 + 8) {
                if (it.type === 'BOMB') {
                    s.lives--; if (window.soundEngine) window.soundEngine.playHit();
                    if (s.lives <= 0) s.gameOver = true;
                    this.updateStageHUD();
                } else {
                    if (window.soundEngine) window.soundEngine.playCollectEgg();
                    this.awardPoints(it.type === 'EGG' ? 150 : 60);
                }
                s.items.splice(i, 1);
            } else if (it.y > this.canvas.height + 20) s.items.splice(i, 1);
        }
    }
    drawEggCatcher() {
        const ctx = this.ctx, W = this.canvas.width, H = this.canvas.height, s = this.state;
        ctx.fillStyle = '#1e293b'; ctx.fillRect(0, 0, W, H);
        ctx.fillStyle = '#d97706'; ctx.fillRect(s.basket.x - s.basket.w / 2, s.basket.y, s.basket.w, s.basket.h);
        ctx.font = '22px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        s.items.forEach(it => ctx.fillText(it.type === 'BOMB' ? '💣' : (it.type === 'EGG' ? '🥚' : '🌽'), it.x, it.y));
        if (s.gameOver) this.drawGameOverOverlay('انتهت المحاولات! اضغط 🔄 للإعادة');
    }

    // ==========================================
    // 2. طيران كوكو
    // ==========================================
    initFlappyKoko() {
        this.state = { y: 160, vy: 0, pipes: [], spawnTimer: 0, lives: 1, gameOver: false };
    }
    updateFlappyKoko() {
        const s = this.state; if (s.gameOver) return;
        const W = this.canvas.width, H = this.canvas.height;
        s.vy += 0.28; s.y += s.vy;
        if (s.y < 14 || s.y > H - 14) { s.lives = 0; s.gameOver = true; this.updateStageHUD(); return; }
        if (++s.spawnTimer >= 95) {
            s.spawnTimer = 0;
            s.pipes.push({ x: W + 20, gapY: 75 + Math.random() * (H - 180), gapH: 108, passed: false });
        }
        for (let i = s.pipes.length - 1; i >= 0; i--) {
            const p = s.pipes[i]; p.x -= 2.8;
            if (Math.abs(100 - (p.x + 22)) < 32 && (s.y - 12 < p.gapY || s.y + 12 > p.gapY + p.gapH)) {
                s.lives = 0; s.gameOver = true; this.updateStageHUD(); return;
            }
            if (!p.passed && p.x + 44 < 100) { p.passed = true; this.awardPoints(120); }
            if (p.x < -60) s.pipes.splice(i, 1);
        }
    }
    drawFlappyKoko() {
        const ctx = this.ctx, W = this.canvas.width, H = this.canvas.height, s = this.state;
        ctx.fillStyle = '#0c4a6e'; ctx.fillRect(0, 0, W, H);
        ctx.fillStyle = '#15803d';
        s.pipes.forEach(p => { ctx.fillRect(p.x, 0, 44, p.gapY); ctx.fillRect(p.x, p.gapY + p.gapH, 44, H - (p.gapY + p.gapH)); });
        ctx.font = '28px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText('🐔', 100, s.y);
        if (s.gameOver) this.drawGameOverOverlay('اصطدمت! اضغط 🔄 للمحاولة');
    }

    // ==========================================
    // 3. ثعبان المزرعة
    // ==========================================
    initFarmSnake() {
        this.state = { grid: 20, snake: [{ x: 10, y: 8 }, { x: 9, y: 8 }, { x: 8, y: 8 }], dir: { x: 1, y: 0 }, nextDir: { x: 1, y: 0 }, food: { x: 18, y: 8 }, tick: 0, lives: 1, gameOver: false };
    }
    updateFarmSnake() {
        const s = this.state; if (s.gameOver || ++s.tick < 8) return;
        s.tick = 0; s.dir = s.nextDir;
        const cols = Math.floor(this.canvas.width / s.grid), rows = Math.floor(this.canvas.height / s.grid);
        const head = { x: s.snake[0].x + s.dir.x, y: s.snake[0].y + s.dir.y };
        if (head.x < 0 || head.x >= cols || head.y < 0 || head.y >= rows || s.snake.some(seg => seg.x === head.x && seg.y === head.y)) {
            s.lives = 0; s.gameOver = true; this.updateStageHUD(); return;
        }
        s.snake.unshift(head);
        if (head.x === s.food.x && head.y === s.food.y) {
            this.awardPoints(100);
            s.food = { x: Math.floor(Math.random() * cols), y: Math.floor(Math.random() * rows) };
        } else s.snake.pop();
    }
    drawFarmSnake() {
        const ctx = this.ctx, W = this.canvas.width, H = this.canvas.height, s = this.state;
        ctx.fillStyle = '#14261c'; ctx.fillRect(0, 0, W, H);
        ctx.font = '18px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText('🌽', s.food.x * s.grid + s.grid / 2, s.food.y * s.grid + s.grid / 2);
        s.snake.forEach((seg, idx) => { ctx.fillStyle = idx === 0 ? '#ffd54f' : '#4ade80'; ctx.fillRect(seg.x * s.grid + 1, seg.y * s.grid + 1, s.grid - 2, s.grid - 2); });
        if (s.gameOver) this.drawGameOverOverlay('انتهت الجولة! اضغط 🔄 للإعادة');
    }

    // ==========================================
    // 4. كاسر الحواجز
    // ==========================================
    initBrickBreaker() {
        const bricks = [], colors = ['#ef4444', '#f97316', '#eab308', '#22c55e'];
        for (let r = 0; r < 4; r++) for (let c = 0; c < 8; c++) bricks.push({ x: 26 + c * 59, y: 30 + r * 26, w: 52, h: 18, alive: true, color: colors[r] });
        this.state = { paddle: { x: 210, y: 325, w: 96, h: 14 }, ball: { x: 260, y: 260, vx: 3.2, vy: -3.4, r: 8 }, bricks, lives: 3, gameOver: false, won: false };
    }
    updateBrickBreaker() {
        const s = this.state; if (s.gameOver || s.won) return;
        const W = this.canvas.width, H = this.canvas.height, b = s.ball;
        if (this.input.left) s.paddle.x -= 6.5;
        if (this.input.right) s.paddle.x += 6.5;
        s.paddle.x = Math.max(0, Math.min(W - s.paddle.w, s.paddle.x));
        b.x += b.vx; b.y += b.vy;
        if (b.x - b.r < 0 || b.x + b.r > W) b.vx *= -1;
        if (b.y - b.r < 0) b.vy *= -1;
        if (b.y + b.r >= s.paddle.y && b.y - b.r <= s.paddle.y + s.paddle.h && b.x >= s.paddle.x && b.x <= s.paddle.x + s.paddle.w && b.vy > 0) {
            b.vy = -Math.abs(b.vy); b.vx = ((b.x - (s.paddle.x + s.paddle.w / 2)) / (s.paddle.w / 2)) * 4.2;
        }
        for (const br of s.bricks) {
            if (br.alive && b.x + b.r > br.x && b.x - b.r < br.x + br.w && b.y + b.r > br.y && b.y - b.r < br.y + br.h) {
                br.alive = false; b.vy *= -1; this.awardPoints(80); break;
            }
        }
        if (s.bricks.every(br => !br.alive)) { s.won = true; this.awardPoints(500); }
        if (b.y > H + 15) {
            s.lives--; this.updateStageHUD();
            if (s.lives <= 0) s.gameOver = true;
            else { b.x = s.paddle.x + s.paddle.w / 2; b.y = 260; b.vy = -3.4; }
        }
    }
    drawBrickBreaker() {
        const ctx = this.ctx, W = this.canvas.width, H = this.canvas.height, s = this.state;
        ctx.fillStyle = '#18181b'; ctx.fillRect(0, 0, W, H);
        s.bricks.forEach(br => { if (br.alive) { ctx.fillStyle = br.color; ctx.fillRect(br.x, br.y, br.w, br.h); } });
        ctx.fillStyle = '#38bdf8'; ctx.fillRect(s.paddle.x, s.paddle.y, s.paddle.w, s.paddle.h);
        ctx.fillStyle = '#fde047'; ctx.beginPath(); ctx.arc(s.ball.x, s.ball.y, s.ball.r, 0, Math.PI * 2); ctx.fill();
        if (s.won) this.drawGameOverOverlay('🎉 أحسنت! دمرت جميع الحواجز (+500)');
        else if (s.gameOver) this.drawGameOverOverlay('انتهت الكرات! اضغط 🔄 للإعادة');
    }

    // ==========================================
    // 5. تحدي الذاكرة
    // ==========================================
    initMemoryMatch() {
        const icons = ['🐔', '🥚', '🦊', '⚔️', '👑', '🌽', '🛡️', '🔥'];
        this.state = { deck: [...icons, ...icons].sort(() => Math.random() - 0.5), flipped: [], matched: new Set(), locked: false };
        this.renderMemoryBoard();
    }
    renderMemoryBoard() {
        const container = document.getElementById('memoryBoardContainer');
        if (!container) return;
        container.innerHTML = '';
        this.state.deck.forEach((icon, idx) => {
            const isFlipped = this.state.flipped.includes(idx) || this.state.matched.has(idx);
            const btn = document.createElement('button');
            btn.className = `memory-card-btn ${isFlipped ? 'revealed' : ''} ${this.state.matched.has(idx) ? 'matched' : ''}`;
            btn.innerText = isFlipped ? icon : '❓';
            btn.onclick = () => this.flipMemoryCard(idx);
            container.appendChild(btn);
        });
    }
    flipMemoryCard(idx) {
        const s = this.state;
        if (s.locked || s.flipped.includes(idx) || s.matched.has(idx)) return;
        s.flipped.push(idx); this.renderMemoryBoard();
        if (s.flipped.length === 2) {
            const [a, b] = s.flipped;
            if (s.deck[a] === s.deck[b]) {
                s.matched.add(a); s.matched.add(b); s.flipped = [];
                this.awardPoints(150); this.renderMemoryBoard();
                if (s.matched.size === s.deck.length) this.awardPoints(400);
            } else {
                s.locked = true;
                setTimeout(() => { s.flipped = []; s.locked = false; this.renderMemoryBoard(); }, 650);
            }
        }
    }

    // ==========================================
    // 6. سباق السيارات السريع (Car Race)
    // ==========================================
    initCarRace() {
        this.state = { lane: 1, obstacles: [], roadOffset: 0, spawnTimer: 0, lives: 3, gameOver: false };
    }
    updateCarRace() {
        const s = this.state; if (s.gameOver) return;
        s.roadOffset = (s.roadOffset + 6) % 40;
        if (++s.spawnTimer >= 36) {
            s.spawnTimer = 0;
            const lane = Math.floor(Math.random() * 3);
            s.obstacles.push({ lane, y: -30, isCoin: Math.random() < 0.38 });
        }
        for (let i = s.obstacles.length - 1; i >= 0; i--) {
            const o = s.obstacles[i]; o.y += 4.6;
            if (o.lane === s.lane && o.y > 250 && o.y < 315) {
                if (o.isCoin) {
                    if (window.soundEngine) window.soundEngine.playCollectEgg();
                    this.awardPoints(120);
                } else {
                    s.lives--; if (window.soundEngine) window.soundEngine.playHit();
                    if (s.lives <= 0) s.gameOver = true;
                    this.updateStageHUD();
                }
                s.obstacles.splice(i, 1);
            } else if (o.y > this.canvas.height + 30) {
                if (!o.isCoin) this.awardPoints(30);
                s.obstacles.splice(i, 1);
            }
        }
    }
    drawCarRace() {
        const ctx = this.ctx, W = this.canvas.width, H = this.canvas.height, s = this.state;
        ctx.fillStyle = '#334155'; ctx.fillRect(0, 0, W, H);
        ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 4; ctx.setLineDash([20, 20]);
        ctx.lineDashOffset = -s.roadOffset;
        [W / 3, (W * 2) / 3].forEach(x => { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); });
        ctx.setLineDash([]);
        const laneX = (l) => (W / 6) + l * (W / 3);
        ctx.font = '32px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText('🏎️', laneX(s.lane), 285);
        s.obstacles.forEach(o => ctx.fillText(o.isCoin ? '🪙' : '🚕', laneX(o.lane), o.y));
        if (s.gameOver) this.drawGameOverOverlay('تحطمت السيارة! اضغط 🔄 للسباق مجدداً');
    }

    // ==========================================
    // 7. تنس المضرب (Ping Pong)
    // ==========================================
    initPingPong() {
        this.state = { p1Y: 175, aiY: 175, ball: { x: 260, y: 175, vx: 3.8, vy: 2.7 }, lives: 3, gameOver: false };
    }
    updatePingPong() {
        const s = this.state; if (s.gameOver) return;
        const W = this.canvas.width, H = this.canvas.height, b = s.ball;
        if (this.input.up) s.p1Y -= 5.5;
        if (this.input.down) s.p1Y += 5.5;
        s.p1Y = Math.max(40, Math.min(H - 40, s.p1Y));
        s.aiY += (b.y - s.aiY) * 0.085;
        b.x += b.vx; b.y += b.vy;
        if (b.y < 10 || b.y > H - 10) b.vy *= -1;
        if (b.x < 28 && b.x > 14 && Math.abs(b.y - s.p1Y) < 42 && b.vx < 0) {
            b.vx = Math.abs(b.vx) * 1.03; this.awardPoints(60);
            if (window.soundEngine) window.soundEngine.playStep();
        }
        if (b.x > W - 28 && b.x < W - 14 && Math.abs(b.y - s.aiY) < 42 && b.vx > 0) {
            b.vx = -Math.abs(b.vx);
            if (window.soundEngine) window.soundEngine.playStep();
        }
        if (b.x > W + 10) {
            this.awardPoints(200);
            b.x = W / 2; b.y = H / 2; b.vx = -3.8;
        } else if (b.x < -10) {
            s.lives--; this.updateStageHUD();
            if (s.lives <= 0) s.gameOver = true;
            else { b.x = W / 2; b.y = H / 2; b.vx = 3.8; }
        }
    }
    drawPingPong() {
        const ctx = this.ctx, W = this.canvas.width, H = this.canvas.height, s = this.state;
        ctx.fillStyle = '#0f172a'; ctx.fillRect(0, 0, W, H);
        ctx.strokeStyle = 'rgba(255,255,255,0.2)'; ctx.setLineDash([8, 8]);
        ctx.beginPath(); ctx.moveTo(W / 2, 0); ctx.lineTo(W / 2, H); ctx.stroke(); ctx.setLineDash([]);
        ctx.fillStyle = '#38bdf8'; ctx.fillRect(14, s.p1Y - 38, 12, 76);
        ctx.fillStyle = '#f43f5e'; ctx.fillRect(W - 26, s.aiY - 38, 12, 76);
        ctx.fillStyle = '#fde047'; ctx.beginPath(); ctx.arc(s.ball.x, s.ball.y, 9, 0, Math.PI * 2); ctx.fill();
        if (s.gameOver) this.drawGameOverOverlay('انتهت المباراة! اضغط 🔄 لإعادة التحدي');
    }

    // ==========================================
    // 8. ركلات الجزاء (Penalty Kick)
    // ==========================================
    initPenaltyKick() {
        this.state = { keeperX: 260, keeperDir: 2.8, ballX: 260, ballY: 300, targetX: 260, targetY: 90, shooting: false, lives: 5, msg: 'انقر داخل المرمى للتسديد ⚽', gameOver: false };
    }
    shootPenalty(x, y) {
        const s = this.state;
        s.targetX = Math.max(105, Math.min(415, x));
        s.targetY = Math.max(45, Math.min(130, y));
        s.shooting = true;
    }
    updatePenaltyKick() {
        const s = this.state; if (s.gameOver) return;
        s.keeperX += s.keeperDir;
        if (s.keeperX < 120 || s.keeperX > 400) s.keeperDir *= -1;
        if (s.shooting) {
            s.ballX += (s.targetX - s.ballX) * 0.16;
            s.ballY += (s.targetY - s.ballY) * 0.16;
            if (Math.hypot(s.targetX - s.ballX, s.targetY - s.ballY) < 8) {
                s.shooting = false;
                if (Math.abs(s.ballX - s.keeperX) < 38) {
                    s.lives--; s.msg = 'تصدى لها الحارس! 🧤';
                    if (window.soundEngine) window.soundEngine.playHit();
                } else {
                    s.msg = 'هدف رائع! (+200 ⭐) ⚽🔥';
                    if (window.soundEngine) window.soundEngine.playCollectEgg();
                    this.awardPoints(200);
                }
                if (s.lives <= 0) s.gameOver = true;
                this.updateStageHUD();
                s.ballX = 260; s.ballY = 300;
            }
        }
    }
    drawPenaltyKick() {
        const ctx = this.ctx, W = this.canvas.width, H = this.canvas.height, s = this.state;
        ctx.fillStyle = '#15803d'; ctx.fillRect(0, 0, W, H);
        ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 4; ctx.strokeRect(95, 35, 330, 105);
        ctx.font = '32px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText('🧤', s.keeperX, 95);
        ctx.fillText('⚽', s.ballX, s.ballY);
        ctx.fillStyle = '#ffd54f'; ctx.font = 'bold 15px sans-serif';
        ctx.fillText(s.msg, W / 2, 200);
        if (s.gameOver) this.drawGameOverOverlay('انتهت الركلات! اضغط 🔄 للعب مجدداً');
    }

    // ==========================================
    // 9. ميدان الرماية (Target Shooter)
    // ==========================================
    initTargetShooter() {
        this.state = { targets: [], spawnTimer: 0, timer: 900, lives: 3, gameOver: false };
    }
    shootTargetAt(x, y) {
        const s = this.state;
        for (let i = s.targets.length - 1; i >= 0; i--) {
            const t = s.targets[i];
            if (Math.hypot(x - t.x, y - t.y) <= t.r + 8) {
                s.targets.splice(i, 1);
                if (window.soundEngine) window.soundEngine.playCollectEgg();
                this.awardPoints(110);
                return;
            }
        }
    }
    updateTargetShooter() {
        const s = this.state; if (s.gameOver) return;
        s.timer--; if (s.timer <= 0) { s.gameOver = true; return; }
        if (++s.spawnTimer >= 42) {
            s.spawnTimer = 0;
            s.targets.push({ x: 40 + Math.random() * 440, y: 40 + Math.random() * 260, r: 22, vx: (Math.random() - 0.5) * 3, life: 130 });
        }
        for (let i = s.targets.length - 1; i >= 0; i--) {
            const t = s.targets[i]; t.x += t.vx; t.life--;
            if (t.x < 25 || t.x > 495) t.vx *= -1;
            if (t.life <= 0) s.targets.splice(i, 1);
        }
    }
    drawTargetShooter() {
        const ctx = this.ctx, W = this.canvas.width, H = this.canvas.height, s = this.state;
        ctx.fillStyle = '#1e1b4b'; ctx.fillRect(0, 0, W, H);
        ctx.font = '32px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        s.targets.forEach(t => ctx.fillText('🎯', t.x, t.y));
        ctx.fillStyle = '#cbd5e1'; ctx.font = 'bold 14px sans-serif';
        ctx.fillText(`⏱️ الوقت المتبقي: ${Math.ceil(s.timer / 60)} ث`, 90, 22);
        if (s.gameOver) this.drawGameOverOverlay('انتهى وقت الرماية! اضغط 🔄 للإعادة');
    }

    // ==========================================
    // 10. القفز على الحواجز (Hurdle Jump)
    // ==========================================
    initHurdleJump() {
        this.state = { y: 270, vy: 0, onGround: true, hurdles: [], spawnTimer: 0, lives: 3, gameOver: false };
    }
    updateHurdleJump() {
        const s = this.state; if (s.gameOver) return;
        s.vy += 0.55; s.y += s.vy;
        if (s.y >= 270) { s.y = 270; s.vy = 0; s.onGround = true; }
        if (++s.spawnTimer >= 72) {
            s.spawnTimer = 0;
            s.hurdles.push({ x: 540, h: 32 + Math.random() * 18 });
        }
        for (let i = s.hurdles.length - 1; i >= 0; i--) {
            const h = s.hurdles[i]; h.x -= 4.5;
            if (Math.abs(90 - h.x) < 20 && s.y > 280 - h.h) {
                s.lives--; if (window.soundEngine) window.soundEngine.playHit();
                s.hurdles.splice(i, 1); this.updateStageHUD();
                if (s.lives <= 0) s.gameOver = true;
            } else if (h.x < -30) {
                s.hurdles.splice(i, 1); this.awardPoints(70);
            }
        }
    }
    drawHurdleJump() {
        const ctx = this.ctx, W = this.canvas.width, H = this.canvas.height, s = this.state;
        ctx.fillStyle = '#0f172a'; ctx.fillRect(0, 0, W, H);
        ctx.fillStyle = '#334155'; ctx.fillRect(0, 290, W, 60);
        ctx.font = '30px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText('🐔', 90, s.y);
        s.hurdles.forEach(h => { ctx.fillStyle = '#ef4444'; ctx.fillRect(h.x - 10, 290 - h.h, 20, h.h); });
        if (s.gameOver) this.drawGameOverOverlay('تعثرت بالحاجز! اضغط 🔄 للإعادة');
    }

    // ==========================================
    // 11. بلياردو الأبطال (Billiards)
    // ==========================================
    initBilliards() {
        this.state = {
            cue: { x: 140, y: 175, vx: 0, vy: 0 },
            balls: [
                { x: 340, y: 175, vx: 0, vy: 0, color: '#ef4444', alive: true },
                { x: 375, y: 150, vx: 0, vy: 0, color: '#eab308', alive: true },
                { x: 375, y: 200, vx: 0, vy: 0, color: '#3b82f6', alive: true },
                { x: 410, y: 175, vx: 0, vy: 0, color: '#111827', alive: true }
            ],
            pockets: [{ x: 24, y: 24 }, { x: 260, y: 20 }, { x: 496, y: 24 }, { x: 24, y: 326 }, { x: 260, y: 330 }, { x: 496, y: 326 }],
            aimX: 340, aimY: 175, moving: false, won: false
        };
    }
    strikeCueBall(x, y) {
        const s = this.state, dx = x - s.cue.x, dy = y - s.cue.y, len = Math.hypot(dx, dy) || 1;
        s.cue.vx = (dx / len) * 9; s.cue.vy = (dy / len) * 9; s.moving = true;
        if (window.soundEngine) window.soundEngine.playStep();
    }
    updateBilliards() {
        const s = this.state; if (s.won) return;
        const all = [s.cue, ...s.balls.filter(b => b.alive)];
        let anyMoving = false;
        all.forEach(b => {
            b.x += b.vx; b.y += b.vy; b.vx *= 0.975; b.vy *= 0.975;
            if (Math.hypot(b.vx, b.vy) < 0.1) { b.vx = 0; b.vy = 0; } else anyMoving = true;
            if (b.x < 26 || b.x > 494) { b.vx *= -1; b.x = Math.max(26, Math.min(494, b.x)); }
            if (b.y < 26 || b.y > 324) { b.vy *= -1; b.y = Math.max(26, Math.min(324, b.y)); }
        });
        for (let i = 0; i < all.length; i++) {
            for (let j = i + 1; j < all.length; j++) {
                const a = all[i], b = all[j], dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy);
                if (d > 0 && d < 22) {
                    const nx = dx / d, ny = dy / d, dvx = a.vx - b.vx, dvy = a.vy - b.vy, dot = dvx * nx + dvy * ny;
                    if (dot > 0) { a.vx -= dot * nx; a.vy -= dot * ny; b.vx += dot * nx; b.vy += dot * ny; }
                }
            }
        }
        s.balls.forEach(b => {
            if (b.alive && s.pockets.some(p => Math.hypot(b.x - p.x, b.y - p.y) < 20)) {
                b.alive = false; if (window.soundEngine) window.soundEngine.playCollectEgg();
                this.awardPoints(250);
            }
        });
        s.moving = anyMoving;
        if (s.balls.every(b => !b.alive)) { s.won = true; this.awardPoints(400); }
    }
    drawBilliards() {
        const ctx = this.ctx, W = this.canvas.width, H = this.canvas.height, s = this.state;
        ctx.fillStyle = '#065f46'; ctx.fillRect(0, 0, W, H);
        ctx.strokeStyle = '#78350f'; ctx.lineWidth = 18; ctx.strokeRect(9, 9, W - 18, H - 18);
        ctx.fillStyle = '#000000';
        s.pockets.forEach(p => { ctx.beginPath(); ctx.arc(p.x, p.y, 15, 0, Math.PI * 2); ctx.fill(); });
        if (!s.moving && !s.won) {
            ctx.strokeStyle = 'rgba(255,255,255,0.45)'; ctx.lineWidth = 2; ctx.setLineDash([5, 5]);
            ctx.beginPath(); ctx.moveTo(s.cue.x, s.cue.y); ctx.lineTo(s.aimX, s.aimY); ctx.stroke(); ctx.setLineDash([]);
        }
        ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(s.cue.x, s.cue.y, 11, 0, Math.PI * 2); ctx.fill();
        s.balls.forEach(b => { if (b.alive) { ctx.fillStyle = b.color; ctx.beginPath(); ctx.arc(b.x, b.y, 11, 0, Math.PI * 2); ctx.fill(); } });
        if (s.won) this.drawGameOverOverlay('🎉 فزت بالطاولة! (+400 ⭐)');
    }

    // ==========================================
    // 12. الرامي بالقوس والسهم (Archery)
    // ==========================================
    initArchery() {
        this.state = { bowY: 175, targetY: 175, targetDir: 2.6, arrowActive: false, arrowX: 75, arrowY: 175, lives: 5, gameOver: false };
    }
    updateArchery() {
        const s = this.state; if (s.gameOver) return;
        s.targetY += s.targetDir;
        if (s.targetY < 45 || s.targetY > 305) s.targetDir *= -1;
        if (s.arrowActive) {
            s.arrowX += 11;
            if (s.arrowX >= 455) {
                s.arrowActive = false;
                if (Math.abs(s.arrowY - s.targetY) < 30) {
                    if (window.soundEngine) window.soundEngine.playCollectEgg();
                    this.awardPoints(Math.abs(s.arrowY - s.targetY) < 12 ? 250 : 120);
                } else {
                    s.lives--; if (window.soundEngine) window.soundEngine.playHit();
                    this.updateStageHUD();
                    if (s.lives <= 0) s.gameOver = true;
                }
            }
        }
    }
    drawArchery() {
        const ctx = this.ctx, W = this.canvas.width, H = this.canvas.height, s = this.state;
        ctx.fillStyle = '#1e293b'; ctx.fillRect(0, 0, W, H);
        ctx.font = '32px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText('🏹', 60, s.bowY);
        ctx.fillText('🎯', 465, s.targetY);
        if (s.arrowActive) { ctx.strokeStyle = '#ffd54f'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(s.arrowX - 18, s.arrowY); ctx.lineTo(s.arrowX, s.arrowY); ctx.stroke(); }
        if (s.gameOver) this.drawGameOverOverlay('نفدت السهام! اضغط 🔄 للإعادة');
    }

    // ==========================================
    // 13. تحدي الأصدقاء - لاعبان (Two-Player Duel)
    // ==========================================
    initTwoPlayerDuel() {
        this.state = { p1: 0, p2: 0, timer: 900, finished: false };
    }
    updateTwoPlayerDuel() {
        const s = this.state; if (s.finished) return;
        if (--s.timer <= 0) {
            s.finished = true;
            this.awardPoints(300);
        }
    }
    drawTwoPlayerDuel() {
        const ctx = this.ctx, W = this.canvas.width, H = this.canvas.height, s = this.state;
        ctx.fillStyle = '#1e3a8a'; ctx.fillRect(0, 0, W / 2, H);
        ctx.fillStyle = '#991b1b'; ctx.fillRect(W / 2, 0, W / 2, H);
        ctx.fillStyle = '#ffffff'; ctx.textAlign = 'center'; ctx.font = 'bold 20px sans-serif';
        ctx.fillText('اللاعب 1 (زر A / يسار)', W * 0.25, 65);
        ctx.fillText('اللاعب 2 (زر L / يمين)', W * 0.75, 65);
        ctx.font = 'bold 48px sans-serif';
        ctx.fillText(s.p1, W * 0.25, 175);
        ctx.fillText(s.p2, W * 0.75, 175);
        ctx.fillStyle = '#ffd54f'; ctx.font = 'bold 18px sans-serif';
        ctx.fillText(`⏱️ ${Math.ceil(s.timer / 60)} ث`, W / 2, 30);
        if (s.finished) {
            const winMsg = s.p1 > s.p2 ? '🏆 فاز اللاعب 1!' : (s.p2 > s.p1 ? '🏆 فاز اللاعب 2!' : '🤝 تعادل رائع!');
            this.drawGameOverOverlay(`${winMsg} (+300 ⭐)`);
        }
    }

    // ==========================================
    // 14. تحدي الذكاء: التاريخ والجغرافيا (Trivia Quiz)
    // ==========================================
    initTriviaQuiz() {
        const shuffled = [...this.triviaQuestions].sort(() => Math.random() - 0.5).slice(0, 6);
        this.state = { questions: shuffled, index: 0, correct: 0, answered: false };
        this.renderTriviaQuestion();
    }
    renderTriviaQuestion() {
        const container = document.getElementById('quizBoardContainer');
        if (!container) return;
        const s = this.state;
        if (s.index >= s.questions.length) {
            container.innerHTML = `
                <div style="text-align:center; padding:20px;">
                    <div style="font-size:2.5rem;">🎓🏆</div>
                    <h3 style="color:#ffd54f; margin:8px 0;">انتهت المسابقة!</h3>
                    <p style="color:#e2e8f0;">أجبت إجابة صحيحة على ${s.correct} من ${s.questions.length} أسئلة!</p>
                    <button class="btn-action" onclick="window.miniGamesHub && window.miniGamesHub.initTriviaQuiz()">🔄 جولة أسئلة جديدة</button>
                </div>
            `;
            return;
        }
        const q = s.questions[s.index];
        container.innerHTML = `
            <div style="color:#94a3b8; font-size:0.85rem;">السؤال ${s.index + 1} من ${s.questions.length} (تاريخ وجغرافيا)</div>
            <div style="font-size:1.15rem; font-weight:800; color:#fff; margin:8px 0 12px;">${q.q}</div>
            <div class="quiz-options-grid">
                ${q.opts.map((opt, idx) => `<button class="quiz-option-btn" onclick="window.miniGamesHub && window.miniGamesHub.answerTrivia(${idx})">${opt}</button>`).join('')}
            </div>
        `;
    }
    answerTrivia(choice) {
        const s = this.state;
        if (s.answered || s.index >= s.questions.length) return;
        s.answered = true;
        const q = s.questions[s.index];
        const btns = document.querySelectorAll('.quiz-option-btn');
        if (choice === q.ans) {
            s.correct++;
            if (btns[choice]) btns[choice].classList.add('correct');
            if (window.soundEngine) window.soundEngine.playCollectEgg();
            this.awardPoints(200);
        } else {
            if (btns[choice]) btns[choice].classList.add('wrong');
            if (btns[q.ans]) btns[q.ans].classList.add('correct');
            if (window.soundEngine) window.soundEngine.playHit();
        }
        setTimeout(() => {
            s.index++;
            s.answered = false;
            this.renderTriviaQuestion();
        }, 700);
    }

    // ==========================================
    // أدوات التحديث والرسم الموحدة
    // ==========================================
    updateActiveCanvasGame() {
        const map = {
            eggCatcher: 'updateEggCatcher',
            flappyKoko: 'updateFlappyKoko',
            farmSnake: 'updateFarmSnake',
            brickBreaker: 'updateBrickBreaker',
            carRace: 'updateCarRace',
            pingPong: 'updatePingPong',
            penaltyKick: 'updatePenaltyKick',
            targetShooter: 'updateTargetShooter',
            hurdleJump: 'updateHurdleJump',
            billiards: 'updateBilliards',
            archery: 'updateArchery',
            twoPlayerDuel: 'updateTwoPlayerDuel'
        };
        const fn = map[this.activeGameId];
        if (fn && typeof this[fn] === 'function') this[fn]();
    }

    drawActiveCanvasGame() {
        const map = {
            eggCatcher: 'drawEggCatcher',
            flappyKoko: 'drawFlappyKoko',
            farmSnake: 'drawFarmSnake',
            brickBreaker: 'drawBrickBreaker',
            carRace: 'drawCarRace',
            pingPong: 'drawPingPong',
            penaltyKick: 'drawPenaltyKick',
            targetShooter: 'drawTargetShooter',
            hurdleJump: 'drawHurdleJump',
            billiards: 'drawBilliards',
            archery: 'drawArchery',
            twoPlayerDuel: 'drawTwoPlayerDuel'
        };
        const fn = map[this.activeGameId];
        if (fn && typeof this[fn] === 'function') this[fn]();
    }

    drawGameOverOverlay(msg) {
        const ctx = this.ctx, W = this.canvas.width, H = this.canvas.height;
        ctx.fillStyle = 'rgba(0, 0, 0, 0.72)';
        ctx.fillRect(0, 0, W, H);
        ctx.fillStyle = '#ffd54f';
        ctx.font = 'bold 18px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(msg, W / 2, H / 2);
    }
}

window.miniGamesHub = new MiniGamesHub();
