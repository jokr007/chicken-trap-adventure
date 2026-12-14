/**
 * بوابة الألعاب الإضافية (Koko Arcade Hub - 5 ألعاب إضافية)
 * 1. صائد البيض الذهبي (Egg Catcher)
 * 2. طيران كوكو (Flappy Koko)
 * 3. ثعبان المزرعة (Farm Snake)
 * 4. كاسر الحواجز (Brick Breaker)
 * 5. تحدي الذاكرة (Memory Match)
 */

class MiniGamesHub {
    constructor() {
        this.activeGameId = null;
        this.rafId = null;
        this.gameLoopRunning = false;
        this.canvas = null;
        this.ctx = null;
        this.sessionPoints = 0;

        this.gamesCatalog = [
            {
                id: 'eggCatcher',
                title: 'صائد البيض الذهبي 🥚',
                desc: 'حرّك السلة يميناً ويساراً لالتقاط البيض الذهبي وتفادي القنابل!',
                icon: '🧺',
                color: '#ff9800',
                controlsHint: 'الأسهم يمين/يسار أو المس الشاشة'
            },
            {
                id: 'flappyKoko',
                title: 'طيران كوكو 🐦',
                desc: 'اضغط للقفز والطيران بين الأعمدة الخشبية دون السقوط!',
                icon: '🪶',
                color: '#03a9f4',
                controlsHint: 'مسافة / سهم للأعلى / نقر الشاشة'
            },
            {
                id: 'farmSnake',
                title: 'ثعبان المزرعة 🐍',
                desc: 'التهم حبات الذرة والبيض الذهبي دون الاصطدام بالجدران!',
                icon: '🌽',
                color: '#4caf50',
                controlsHint: 'الأسهم الأربعة أو أزرار الاتجاه'
            },
            {
                id: 'brickBreaker',
                title: 'كاسر الحواجز 🧱',
                desc: 'حطّم جميع القوالب بالكرة والمضرب واجمع نقاطاً إضافية!',
                icon: '🏏',
                color: '#e91e63',
                controlsHint: 'الأسهم يمين/يسار أو تحريك الإصبع'
            },
            {
                id: 'memoryMatch',
                title: 'تحدي الذاكرة 🧠',
                desc: 'اكشف البطاقات وطابق كل زوج متشابه بأسرع وقت!',
                icon: '🃏',
                color: '#9c27b0',
                controlsHint: 'انقر على البطاقات لقلبها'
            }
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

            // تحكم لوحة المفاتيح للألعاب الإضافية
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

            // تحكم اللمس والماوس على الـ Canvas
            if (this.canvas) {
                const handlePointer = (clientX) => {
                    if (!this.activeGameId || !this.canvas) return;
                    const rect = this.canvas.getBoundingClientRect();
                    const relX = ((clientX - rect.left) / rect.width) * this.canvas.width;
                    if (this.activeGameId === 'eggCatcher' && this.state.basket) {
                        this.state.basket.x = Math.max(40, Math.min(this.canvas.width - 40, relX));
                    } else if (this.activeGameId === 'brickBreaker' && this.state.paddle) {
                        this.state.paddle.x = Math.max(0, Math.min(this.canvas.width - this.state.paddle.w, relX - this.state.paddle.w / 2));
                    }
                };

                this.canvas.addEventListener('mousedown', (e) => {
                    this.handleActionTap();
                    handlePointer(e.clientX);
                });
                this.canvas.addEventListener('mousemove', (e) => {
                    if (e.buttons === 1) handlePointer(e.clientX);
                });
                this.canvas.addEventListener('touchstart', (e) => {
                    this.handleActionTap();
                    if (e.touches[0]) handlePointer(e.touches[0].clientX);
                }, { passive: true });
                this.canvas.addEventListener('touchmove', (e) => {
                    if (e.touches[0]) handlePointer(e.touches[0].clientX);
                }, { passive: true });
            }

            // أزرار اللمس الإضافية للثعبان والحركة
            document.getElementById('mgBtnLeft')?.addEventListener('pointerdown', () => {
                this.input.left = true;
                if (this.activeGameId === 'farmSnake' && this.state.dir?.x !== 1) this.state.nextDir = { x: -1, y: 0 };
            });
            document.getElementById('mgBtnLeft')?.addEventListener('pointerup', () => { this.input.left = false; });
            document.getElementById('mgBtnRight')?.addEventListener('pointerdown', () => {
                this.input.right = true;
                if (this.activeGameId === 'farmSnake' && this.state.dir?.x !== -1) this.state.nextDir = { x: 1, y: 0 };
            });
            document.getElementById('mgBtnRight')?.addEventListener('pointerup', () => { this.input.right = false; });
            document.getElementById('mgBtnUp')?.addEventListener('pointerdown', () => {
                this.handleActionTap();
                if (this.activeGameId === 'farmSnake' && this.state.dir?.y !== 1) this.state.nextDir = { x: 0, y: -1 };
            });
            document.getElementById('mgBtnDown')?.addEventListener('pointerdown', () => {
                if (this.activeGameId === 'farmSnake' && this.state.dir?.y !== -1) this.state.nextDir = { x: 0, y: 1 };
            });
        };

        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', setup);
        } else {
            setup();
        }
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
        const stageEl = document.getElementById('miniGameStage');
        if (catalogEl) catalogEl.style.display = 'grid';
        if (stageEl) stageEl.style.display = 'none';

        if (!catalogEl) return;
        catalogEl.innerHTML = '';

        this.gamesCatalog.forEach(g => {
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
        const stageEl = document.getElementById('miniGameStage');
        const canvasEl = document.getElementById('miniGameCanvas');
        const memoryEl = document.getElementById('memoryBoardContainer');
        const titleEl = document.getElementById('activeMiniGameTitle');

        if (catalogEl) catalogEl.style.display = 'none';
        if (stageEl) stageEl.style.display = 'flex';

        const meta = this.gamesCatalog.find(x => x.id === gameId);
        if (titleEl && meta) titleEl.innerText = meta.title;

        if (gameId === 'memoryMatch') {
            if (canvasEl) canvasEl.style.display = 'none';
            if (memoryEl) memoryEl.style.display = 'grid';
            this.initMemoryMatch();
            this.updateStageHUD();
            return;
        }

        if (canvasEl) canvasEl.style.display = 'block';
        if (memoryEl) memoryEl.style.display = 'none';

        if (gameId === 'eggCatcher') this.initEggCatcher();
        else if (gameId === 'flappyKoko') this.initFlappyKoko();
        else if (gameId === 'farmSnake') this.initFarmSnake();
        else if (gameId === 'brickBreaker') this.initBrickBreaker();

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
        }
    }

    // ==========================================
    // 1. صائد البيض الذهبي (Egg Catcher)
    // ==========================================
    initEggCatcher() {
        this.state = {
            basket: { x: 260, y: 315, w: 80, h: 22 },
            items: [],
            spawnTimer: 0,
            lives: 3,
            gameOver: false
        };
    }

    updateEggCatcher() {
        const s = this.state;
        if (s.gameOver) return;
        const W = this.canvas.width;
        if (this.input.left) s.basket.x -= 6;
        if (this.input.right) s.basket.x += 6;
        s.basket.x = Math.max(s.basket.w / 2, Math.min(W - s.basket.w / 2, s.basket.x));

        s.spawnTimer++;
        if (s.spawnTimer >= 34) {
            s.spawnTimer = 0;
            const isBomb = Math.random() < 0.25;
            s.items.push({
                x: 24 + Math.random() * (W - 48),
                y: -15,
                vy: 2.6 + Math.random() * 2.2,
                type: isBomb ? 'BOMB' : (Math.random() < 0.35 ? 'EGG' : 'CORN')
            });
        }

        for (let i = s.items.length - 1; i >= 0; i--) {
            const it = s.items[i];
            it.y += it.vy;

            if (
                it.y >= s.basket.y - 10 &&
                it.y <= s.basket.y + s.basket.h &&
                Math.abs(it.x - s.basket.x) <= s.basket.w / 2 + 8
            ) {
                if (it.type === 'BOMB') {
                    s.lives--;
                    if (window.soundEngine) window.soundEngine.playHit();
                    if (s.lives <= 0) s.gameOver = true;
                    this.updateStageHUD();
                } else {
                    const pts = it.type === 'EGG' ? 150 : 60;
                    if (window.soundEngine) window.soundEngine.playCollectEgg();
                    this.awardPoints(pts);
                }
                s.items.splice(i, 1);
                continue;
            }
            if (it.y > this.canvas.height + 20) {
                s.items.splice(i, 1);
            }
        }
    }

    drawEggCatcher() {
        const ctx = this.ctx, W = this.canvas.width, H = this.canvas.height;
        const s = this.state;
        ctx.fillStyle = '#1e293b';
        ctx.fillRect(0, 0, W, H);
        ctx.fillStyle = '#334155';
        ctx.fillRect(0, H - 20, W, 20);

        // السلة
        ctx.fillStyle = '#d97706';
        ctx.strokeStyle = '#fbbf24';
        ctx.lineWidth = 2;
        ctx.fillRect(s.basket.x - s.basket.w / 2, s.basket.y, s.basket.w, s.basket.h);
        ctx.strokeRect(s.basket.x - s.basket.w / 2, s.basket.y, s.basket.w, s.basket.h);

        ctx.font = '22px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        s.items.forEach(it => {
            const icon = it.type === 'BOMB' ? '💣' : (it.type === 'EGG' ? '🥚' : '🌽');
            ctx.fillText(icon, it.x, it.y);
        });

        if (s.gameOver) this.drawGameOverOverlay('انتهت المحاولات! اضغط 🔄 للإعادة');
    }

    // ==========================================
    // 2. طيران كوكو (Flappy Koko)
    // ==========================================
    initFlappyKoko() {
        this.state = {
            y: 160,
            vy: 0,
            pipes: [],
            spawnTimer: 0,
            lives: 1,
            gameOver: false
        };
    }

    updateFlappyKoko() {
        const s = this.state;
        if (s.gameOver) return;
        const W = this.canvas.width, H = this.canvas.height;

        s.vy += 0.28;
        s.y += s.vy;
        if (s.y < 14 || s.y > H - 14) {
            s.lives = 0;
            s.gameOver = true;
            this.updateStageHUD();
            if (window.soundEngine) window.soundEngine.playHit();
            return;
        }

        s.spawnTimer++;
        if (s.spawnTimer >= 95) {
            s.spawnTimer = 0;
            const gapY = 75 + Math.random() * (H - 180);
            s.pipes.push({ x: W + 20, gapY, gapH: 108, passed: false });
        }

        for (let i = s.pipes.length - 1; i >= 0; i--) {
            const p = s.pipes[i];
            p.x -= 2.8;
            const hitX = Math.abs(100 - (p.x + 22)) < 32;
            if (hitX && (s.y - 12 < p.gapY || s.y + 12 > p.gapY + p.gapH)) {
                s.lives = 0;
                s.gameOver = true;
                this.updateStageHUD();
                if (window.soundEngine) window.soundEngine.playHit();
                return;
            }
            if (!p.passed && p.x + 44 < 100) {
                p.passed = true;
                if (window.soundEngine) window.soundEngine.playCollectCorn();
                this.awardPoints(120);
            }
            if (p.x < -60) s.pipes.splice(i, 1);
        }
    }

    drawFlappyKoko() {
        const ctx = this.ctx, W = this.canvas.width, H = this.canvas.height;
        const s = this.state;
        ctx.fillStyle = '#0c4a6e';
        ctx.fillRect(0, 0, W, H);

        ctx.fillStyle = '#15803d';
        ctx.strokeStyle = '#86efac';
        ctx.lineWidth = 2;
        s.pipes.forEach(p => {
            ctx.fillRect(p.x, 0, 44, p.gapY);
            ctx.strokeRect(p.x, 0, 44, p.gapY);
            ctx.fillRect(p.x, p.gapY + p.gapH, 44, H - (p.gapY + p.gapH));
            ctx.strokeRect(p.x, p.gapY + p.gapH, 44, H - (p.gapY + p.gapH));
        });

        ctx.font = '28px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('🐔', 100, s.y);

        if (s.gameOver) this.drawGameOverOverlay('اصطدمت! اضغط 🔄 للمحاولة مجدداً');
    }

    // ==========================================
    // 3. ثعبان المزرعة (Farm Snake)
    // ==========================================
    initFarmSnake() {
        this.state = {
            grid: 20,
            snake: [{ x: 10, y: 8 }, { x: 9, y: 8 }, { x: 8, y: 8 }],
            dir: { x: 1, y: 0 },
            nextDir: { x: 1, y: 0 },
            food: { x: 18, y: 8 },
            tick: 0,
            lives: 1,
            gameOver: false
        };
    }

    updateFarmSnake() {
        const s = this.state;
        if (s.gameOver) return;
        s.tick++;
        if (s.tick < 8) return;
        s.tick = 0;

        s.dir = s.nextDir;
        const cols = Math.floor(this.canvas.width / s.grid);
        const rows = Math.floor(this.canvas.height / s.grid);
        const head = { x: s.snake[0].x + s.dir.x, y: s.snake[0].y + s.dir.y };

        if (head.x < 0 || head.x >= cols || head.y < 0 || head.y >= rows || s.snake.some(seg => seg.x === head.x && seg.y === head.y)) {
            s.lives = 0;
            s.gameOver = true;
            this.updateStageHUD();
            if (window.soundEngine) window.soundEngine.playHit();
            return;
        }

        s.snake.unshift(head);
        if (head.x === s.food.x && head.y === s.food.y) {
            if (window.soundEngine) window.soundEngine.playCollectEgg();
            this.awardPoints(100);
            s.food = {
                x: Math.floor(Math.random() * cols),
                y: Math.floor(Math.random() * rows)
            };
        } else {
            s.snake.pop();
        }
    }

    drawFarmSnake() {
        const ctx = this.ctx, W = this.canvas.width, H = this.canvas.height;
        const s = this.state;
        ctx.fillStyle = '#14261c';
        ctx.fillRect(0, 0, W, H);

        ctx.font = '18px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('🌽', s.food.x * s.grid + s.grid / 2, s.food.y * s.grid + s.grid / 2);

        s.snake.forEach((seg, idx) => {
            ctx.fillStyle = idx === 0 ? '#ffd54f' : '#4ade80';
            ctx.fillRect(seg.x * s.grid + 1, seg.y * s.grid + 1, s.grid - 2, s.grid - 2);
        });

        if (s.gameOver) this.drawGameOverOverlay('انتهت الجولة! اضغط 🔄 لإعادة اللعب');
    }

    // ==========================================
    // 4. كاسر الحواجز (Brick Breaker)
    // ==========================================
    initBrickBreaker() {
        const bricks = [];
        const colors = ['#ef4444', '#f97316', '#eab308', '#22c55e'];
        for (let r = 0; r < 4; r++) {
            for (let c = 0; c < 8; c++) {
                bricks.push({ x: 26 + c * 59, y: 30 + r * 26, w: 52, h: 18, alive: true, color: colors[r] });
            }
        }
        this.state = {
            paddle: { x: 210, y: 325, w: 96, h: 14 },
            ball: { x: 260, y: 260, vx: 3.2, vy: -3.4, r: 8 },
            bricks,
            lives: 3,
            gameOver: false,
            won: false
        };
    }

    updateBrickBreaker() {
        const s = this.state;
        if (s.gameOver || s.won) return;
        const W = this.canvas.width, H = this.canvas.height;

        if (this.input.left) s.paddle.x -= 6.5;
        if (this.input.right) s.paddle.x += 6.5;
        s.paddle.x = Math.max(0, Math.min(W - s.paddle.w, s.paddle.x));

        const b = s.ball;
        b.x += b.vx;
        b.y += b.vy;

        if (b.x - b.r < 0 || b.x + b.r > W) b.vx *= -1;
        if (b.y - b.r < 0) b.vy *= -1;

        if (
            b.y + b.r >= s.paddle.y &&
            b.y - b.r <= s.paddle.y + s.paddle.h &&
            b.x >= s.paddle.x &&
            b.x <= s.paddle.x + s.paddle.w &&
            b.vy > 0
        ) {
            b.vy = -Math.abs(b.vy);
            const hitPos = (b.x - (s.paddle.x + s.paddle.w / 2)) / (s.paddle.w / 2);
            b.vx = hitPos * 4.2;
            if (window.soundEngine) window.soundEngine.playStep();
        }

        for (const br of s.bricks) {
            if (!br.alive) continue;
            if (b.x + b.r > br.x && b.x - b.r < br.x + br.w && b.y + b.r > br.y && b.y - b.r < br.y + br.h) {
                br.alive = false;
                b.vy *= -1;
                if (window.soundEngine) window.soundEngine.playCollectCorn();
                this.awardPoints(80);
                break;
            }
        }

        if (s.bricks.every(br => !br.alive)) {
            s.won = true;
            this.awardPoints(500);
            return;
        }

        if (b.y > H + 15) {
            s.lives--;
            this.updateStageHUD();
            if (s.lives <= 0) {
                s.gameOver = true;
                if (window.soundEngine) window.soundEngine.playHit();
            } else {
                b.x = s.paddle.x + s.paddle.w / 2;
                b.y = 260;
                b.vy = -3.4;
            }
        }
    }

    drawBrickBreaker() {
        const ctx = this.ctx, W = this.canvas.width, H = this.canvas.height;
        const s = this.state;
        ctx.fillStyle = '#18181b';
        ctx.fillRect(0, 0, W, H);

        s.bricks.forEach(br => {
            if (!br.alive) return;
            ctx.fillStyle = br.color;
            ctx.fillRect(br.x, br.y, br.w, br.h);
        });

        ctx.fillStyle = '#38bdf8';
        ctx.fillRect(s.paddle.x, s.paddle.y, s.paddle.w, s.paddle.h);

        ctx.fillStyle = '#fde047';
        ctx.beginPath();
        ctx.arc(s.ball.x, s.ball.y, s.ball.r, 0, Math.PI * 2);
        ctx.fill();

        if (s.won) this.drawGameOverOverlay('🎉 أحسنت! دمرت جميع الحواجز (+500 نقطة)');
        else if (s.gameOver) this.drawGameOverOverlay('انتهت الكرات! اضغط 🔄 للإعادة');
    }

    // ==========================================
    // 5. تحدي الذاكرة (Memory Match)
    // ==========================================
    initMemoryMatch() {
        const icons = ['🐔', '🥚', '🦊', '⚔️', '👑', '🌽', '🛡️', '🔥'];
        const deck = [...icons, ...icons].sort(() => Math.random() - 0.5);
        this.state = { deck, flipped: [], matched: new Set(), locked: false };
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

        s.flipped.push(idx);
        this.renderMemoryBoard();

        if (s.flipped.length === 2) {
            const [a, b] = s.flipped;
            if (s.deck[a] === s.deck[b]) {
                s.matched.add(a);
                s.matched.add(b);
                s.flipped = [];
                if (window.soundEngine) window.soundEngine.playCollectEgg();
                this.awardPoints(150);
                this.renderMemoryBoard();
                if (s.matched.size === s.deck.length) {
                    this.awardPoints(400);
                    if (window.game && typeof window.game.showToast === 'function') {
                        window.game.showToast('🎉 مبروك! أكملت تحدي الذاكرة بنجاح!', 'success');
                    }
                }
            } else {
                s.locked = true;
                setTimeout(() => {
                    s.flipped = [];
                    s.locked = false;
                    this.renderMemoryBoard();
                }, 650);
            }
        }
    }

    // ==========================================
    // أدوات التحديث والرسم الموحدة
    // ==========================================
    updateActiveCanvasGame() {
        if (this.activeGameId === 'eggCatcher') this.updateEggCatcher();
        else if (this.activeGameId === 'flappyKoko') this.updateFlappyKoko();
        else if (this.activeGameId === 'farmSnake') this.updateFarmSnake();
        else if (this.activeGameId === 'brickBreaker') this.updateBrickBreaker();
    }

    drawActiveCanvasGame() {
        if (this.activeGameId === 'eggCatcher') this.drawEggCatcher();
        else if (this.activeGameId === 'flappyKoko') this.drawFlappyKoko();
        else if (this.activeGameId === 'farmSnake') this.drawFarmSnake();
        else if (this.activeGameId === 'brickBreaker') this.drawBrickBreaker();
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
