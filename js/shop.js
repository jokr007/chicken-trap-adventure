/**
 * متجر السكينات والأسلحة الخاص بالدجاجة كوكو (Chicken Skins & Weapons Shop)
 * يتيح للاعبين شراء وتجهيز ألوان وأشكال للدجاجة وأسلحة تظهر معها أثناء اللعب باستخدام النقاط
 */

class ChickenShop {
    constructor() {
        this.storageKey = 'chicken_game_shop_v1';
        this.currentTab = 'all'; // 'all', 'skin', 'weapon'

        this.items = [
            // ==========================================
            // 1. سكينات الدجاجة (Chicken Skins)
            // ==========================================
            {
                id: 'default',
                type: 'skin',
                name: 'كوكو الأصلية',
                desc: 'الدجاجة البيضاء الكلاسيكية بعرفها الأحمر اللطيف.',
                cost: 0,
                icon: '🐔',
                badge: 'أساسي',
                badgeColor: '#607d8b',
                previewColors: ['#ffffff', '#ffe082', '#e53935']
            },
            {
                id: 'red_fire',
                type: 'skin',
                name: 'الدجاجة الحمراء النارية',
                desc: 'ريش أحمر متوهج كاللهب مع عرف ذهبي مشرق!',
                cost: 5000,
                icon: '🔥',
                badge: 'ناري',
                badgeColor: '#e53935',
                previewColors: ['#ff5252', '#d32f2f', '#ffd740']
            },
            {
                id: 'black_ninja',
                type: 'skin',
                name: 'الدجاجة الكحلة النينجا',
                desc: 'دجاجة سوداء غامضة بعصابة رأس نينجا حمراء!',
                cost: 10000,
                icon: '🥷',
                badge: 'نينجا',
                badgeColor: '#263238',
                previewColors: ['#37474f', '#111111', '#ff1744']
            },
            {
                id: 'ice_blue',
                type: 'skin',
                name: 'الدجاجة الجليدية',
                desc: 'لون أزرق سماوي بارد كالثلج وعرف كريستالي أبيض.',
                cost: 15000,
                icon: '❄️',
                badge: 'جليدي',
                badgeColor: '#0288d1',
                previewColors: ['#80d8ff', '#0288d1', '#e0f7fa']
            },
            {
                id: 'emerald_forest',
                type: 'skin',
                name: 'الدجاجة الزمردية',
                desc: 'ريش أخضر زمردي فاخر مع لمسات ذهبية ملكية.',
                cost: 20000,
                icon: '🍀',
                badge: 'نادر',
                badgeColor: '#2e7d32',
                previewColors: ['#69f0ae', '#2e7d32', '#ffd700']
            },
            {
                id: 'golden_king',
                type: 'skin',
                name: 'الدجاجة الذهبية الملكية',
                desc: 'دجاجة من الذهب الخالص تلبس تاج الملوك اللامع!',
                cost: 35000,
                icon: '👑',
                badge: 'ملكي',
                badgeColor: '#f59e0b',
                previewColors: ['#fff176', '#ffb300', '#ffd700']
            },
            {
                id: 'galaxy_purple',
                type: 'skin',
                name: 'الدجاجة المجَرّية',
                desc: 'أندر سكين في اللعبة بلون المجرة البنفسجي وبريق النجوم!',
                cost: 50000,
                icon: '✨',
                badge: 'أسطوري',
                badgeColor: '#7b1fa2',
                previewColors: ['#ce93d8', '#4a148c', '#00e5ff']
            },

            // ==========================================
            // 2. الأسلحة والعتاد في يد الدجاجة (Weapons & Gear)
            // ==========================================
            {
                id: 'none',
                type: 'weapon',
                name: 'بدون سلاح',
                desc: 'اللعب بدون حمل أي سلاح أو أداة في اليد.',
                cost: 0,
                icon: '🕊️',
                badge: 'افتراضي',
                badgeColor: '#607d8b'
            },
            {
                id: 'wood_sword',
                type: 'weapon',
                name: 'سيف الخشب',
                desc: 'سيف تدريبي خفيف تحمله الدجاجة في جناحها.',
                cost: 3000,
                icon: '🗡️',
                badge: 'بداية',
                badgeColor: '#8d6e63'
            },
            {
                id: 'iron_sword',
                type: 'weapon',
                name: 'سيف الفارس الفضي',
                desc: 'سيف معدني لامع يضفي هيبة الفرسان على كوكو.',
                cost: 8000,
                icon: '⚔️',
                badge: 'فارس',
                badgeColor: '#546e7a'
            },
            {
                id: 'shield_arm',
                type: 'weapon',
                name: 'درع الفارس الفولاذي',
                desc: 'درع صلب تحمله الدجاجة بيدها لتبدو كالمقاتلة.',
                cost: 12000,
                icon: '🛡️',
                badge: 'دفاعي',
                badgeColor: '#1565c0'
            },
            {
                id: 'magic_wand',
                type: 'weapon',
                name: 'عصا الساحر الذهبية',
                desc: 'عصا سحرية متوهجة بنجمة ذهبية في طرفها.',
                cost: 18000,
                icon: '🪄',
                badge: 'سحري',
                badgeColor: '#8e24aa'
            },
            {
                id: 'golden_bow',
                type: 'weapon',
                name: 'قوس الصياد الذهبي',
                desc: 'قوس ذهبي أنيق مع سهم جاهز للمغامرة.',
                cost: 25000,
                icon: '🏹',
                badge: 'قناص',
                badgeColor: '#ef6c00'
            },
            {
                id: 'fire_sword',
                type: 'weapon',
                name: 'سيف النار الأسطوري',
                desc: 'أقوى سيف متوهج بالنار الذهبية والحمراء في يد الدجاجة!',
                cost: 40000,
                icon: '🔥',
                badge: 'أسطوري',
                badgeColor: '#d84315'
            }
        ];

        this.state = this.loadState();
        this.initUI();
    }

    loadState() {
        const defaults = {
            ownedSkins: ['default'],
            ownedWeapons: ['none'],
            equippedSkin: 'default',
            equippedWeapon: 'none'
        };
        try {
            const raw = localStorage.getItem(this.storageKey);
            if (raw) {
                const parsed = JSON.parse(raw);
                return {
                    ownedSkins: Array.isArray(parsed.ownedSkins) ? parsed.ownedSkins : ['default'],
                    ownedWeapons: Array.isArray(parsed.ownedWeapons) ? parsed.ownedWeapons : ['none'],
                    equippedSkin: parsed.equippedSkin || 'default',
                    equippedWeapon: parsed.equippedWeapon || 'none'
                };
            }
        } catch (e) {
            console.warn('تعذر قراءة بيانات متجر السكينات:', e);
        }
        return defaults;
    }

    saveState() {
        try {
            localStorage.setItem(this.storageKey, JSON.stringify(this.state));
        } catch (e) {
            console.warn('تعذر حفظ بيانات متجر السكينات:', e);
        }
    }

    getEquippedSkin() {
        return this.state.equippedSkin || 'default';
    }

    getEquippedWeapon() {
        return this.state.equippedWeapon || 'none';
    }

    getPlayerScore() {
        if (window.game && typeof window.game.score === 'number') {
            return window.game.score;
        }
        try {
            const saved = localStorage.getItem('chicken_game_progress');
            if (saved) {
                const parsed = JSON.parse(saved);
                if (typeof parsed.score === 'number') return parsed.score;
            }
        } catch (e) {}
        return 0;
    }

    isOwned(item) {
        if (item.type === 'skin') {
            return this.state.ownedSkins.includes(item.id);
        }
        return this.state.ownedWeapons.includes(item.id);
    }

    isEquipped(item) {
        if (item.type === 'skin') {
            return this.state.equippedSkin === item.id;
        }
        return this.state.equippedWeapon === item.id;
    }

    initUI() {
        const setup = () => {
            document.getElementById('btnCloseShop')?.addEventListener('click', () => this.closeShop());

            document.querySelectorAll('.shop-tab-btn').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const tab = e.currentTarget.getAttribute('data-tab') || 'all';
                    this.currentTab = tab;
                    document.querySelectorAll('.shop-tab-btn').forEach(b => b.classList.remove('active'));
                    e.currentTarget.classList.add('active');
                    this.renderShop();
                });
            });
        };

        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', setup);
        } else {
            setup();
        }
    }

    openShop() {
        this.renderShop();
        const modal = document.getElementById('chickenShopModal');
        if (modal) {
            modal.style.display = 'flex';
        }
    }

    closeShop() {
        const modal = document.getElementById('chickenShopModal');
        if (modal) {
            modal.style.display = 'none';
        }
    }

    buyOrEquip(itemId) {
        const item = this.items.find(i => i.id === itemId);
        if (!item) return;

        // إذا كان مملوكاً بالفعل -> تجهيز مباشر
        if (this.isOwned(item)) {
            if (item.type === 'skin') {
                this.state.equippedSkin = item.id;
            } else {
                this.state.equippedWeapon = item.id;
            }
            this.saveState();
            this.renderShop();
            if (window.soundEngine) window.soundEngine.playPowerup();
            if (window.game && typeof window.game.showToast === 'function') {
                window.game.showToast(`✅ تم تجهيز "${item.name}" بنجاح!`, 'success');
            }
            return;
        }

        // شراء العنصر بالنقاط
        const score = this.getPlayerScore();
        if (score < item.cost) {
            const needed = item.cost - score;
            alert(`⚠️ نقاطك الحالية (${score.toLocaleString()}) غير كافية!\nتحتاج إلى ${needed.toLocaleString()} نقطة إضافية لشراء "${item.name}".\n\n💡 العب واجمع البيض الذهبي للحصول على المزيد من النقاط!`);
            return;
        }

        // خصم النقاط وتحديث WAF وحفظ التقدم
        if (window.game && typeof window.game.addScore === 'function') {
            window.game.addScore(-item.cost, true);
        } else if (window.game) {
            window.game.score = Math.max(0, window.game.score - item.cost);
            if (window.securityWAF) {
                window.securityWAF.lastValidScore = window.game.score;
                window.securityWAF.lastScoreHash = window.securityWAF.generateScoreHash(window.game.score);
            }
            if (typeof window.game.saveProgress === 'function') window.game.saveProgress();
            if (typeof window.game.updateHUD === 'function') window.game.updateHUD();
        }

        if (item.type === 'skin') {
            if (!this.state.ownedSkins.includes(item.id)) this.state.ownedSkins.push(item.id);
            this.state.equippedSkin = item.id;
        } else {
            if (!this.state.ownedWeapons.includes(item.id)) this.state.ownedWeapons.push(item.id);
            this.state.equippedWeapon = item.id;
        }

        this.saveState();
        this.renderShop();
        if (window.soundEngine) window.soundEngine.playCollectEgg();

        if (window.game && typeof window.game.showToast === 'function') {
            window.game.showToast(`🎉 مبروك! تم شراء وتجهيز "${item.name}"!`, 'success');
        } else {
            alert(`🎉 مبروك! تم شراء وتجهيز "${item.name}" بنجاح!`);
        }
    }

    renderShop() {
        const scoreEl = document.getElementById('shopPlayerScore');
        const score = this.getPlayerScore();
        if (scoreEl) {
            scoreEl.innerText = score.toLocaleString();
        }

        const grid = document.getElementById('shopGrid');
        if (!grid) return;

        const filtered = this.items.filter(item => {
            if (this.currentTab === 'all') return true;
            return item.type === this.currentTab;
        });

        grid.innerHTML = '';

        filtered.forEach(item => {
            const owned = this.isOwned(item);
            const equipped = this.isEquipped(item);
            const affordable = score >= item.cost;

            const card = document.createElement('div');
            card.className = `voucher-card shop-card ${equipped ? 'equipped' : (owned ? 'owned' : (affordable ? 'affordable' : ''))}`;

            const typeLabel = item.type === 'skin' ? 'سكين دجاجة' : 'سلاح / عتاد';
            const swatchesHtml = item.previewColors
                ? `<div class="shop-swatches">${item.previewColors.map(c => `<span class="shop-swatch" style="background:${c};"></span>`).join('')}</div>`
                : '';

            let btnText = '';
            let btnClass = 'btn-redeem';
            if (equipped) {
                btnText = '✅ مُجهّز حالياً';
                btnClass += ' equipped-btn';
            } else if (owned) {
                btnText = '🔄 تجهيز الآن';
                btnClass += ' owned-btn';
            } else if (affordable) {
                btnText = `🛒 شراء (${item.cost.toLocaleString()} ⭐)`;
                btnClass += ' active';
            } else {
                btnText = `🔒 يلزم ${item.cost.toLocaleString()} ⭐`;
            }

            const progressPct = item.cost > 0 ? Math.min(100, Math.round((score / item.cost) * 100)) : 100;

            card.innerHTML = `
                <div class="voucher-game-tag" style="background: ${item.badgeColor};">
                    ${item.badge} • ${typeLabel}
                </div>
                <div class="voucher-icon">${item.icon}</div>
                <div class="voucher-title">${item.name}</div>
                ${swatchesHtml}
                <div class="shop-item-desc">${item.desc}</div>
                <div class="voucher-cost">${item.cost === 0 ? '🎁 مجاني' : `⭐ ${item.cost.toLocaleString()} نقطة`}</div>
                ${!owned ? `
                    <div class="voucher-progress-container">
                        <div class="voucher-progress-bar" style="width: ${progressPct}%;"></div>
                    </div>
                    <div class="voucher-progress-text">${score.toLocaleString()} / ${item.cost.toLocaleString()} (${progressPct}%)</div>
                ` : ''}
                <button class="${btnClass}" ${equipped ? 'disabled' : ''} onclick="window.chickenShop && window.chickenShop.buyOrEquip('${item.id}')">
                    ${btnText}
                </button>
            `;

            grid.appendChild(card);
        });
    }
}

window.chickenShop = new ChickenShop();
