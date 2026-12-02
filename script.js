// =========================================
// 1. INITIALISATION, REVEAL & EFFET TERMINAL
// =========================================
if ('scrollRestoration' in history) { history.scrollRestoration = 'manual'; }

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, { threshold: 0.1 });

const terminalStrings = {
    fr: "> Profil hybride chargé : De solides bases en développement (BTS SIO SLAM) évoluant vers une spécialisation créative en Game Design à ISART Digital.",
    en: "> Hybrid profile loaded: Strong software engineering foundation (BTS SIO SLAM) evolving toward a creative specialization in Game Design at ISART Digital."
};
let typewriterTimeout = null;

function runTypewriter(text) {
    const el = document.getElementById('typewriter-text');
    if (!el) return;
    clearTimeout(typewriterTimeout);
    el.textContent = '';
    let i = 0;
    function type() {
        if (i < text.length) {
            el.textContent += text.charAt(i);
            i++;
            typewriterTimeout = setTimeout(type, 16);
        }
    }
    type();
}

document.addEventListener('DOMContentLoaded', () => {
    window.scrollTo(0, 0);
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    runTypewriter(terminalStrings.fr);
});

// =========================================
// 2. TRADUCTION FR / EN INSTANTANÉE
// =========================================
const langToggleBtn = document.getElementById('lang-toggle');
if (langToggleBtn) {
    langToggleBtn.addEventListener('click', (e) => {
        e.preventDefault();
        const htmlEl = document.documentElement;
        const nextLang = htmlEl.lang === 'fr' ? 'en' : 'fr';
        htmlEl.lang = nextLang;

        const langText = document.getElementById('lang-text');
        if (langText) langText.innerText = nextLang === 'fr' ? 'EN' : 'FR';

        document.querySelectorAll('.lang-txt').forEach(el => {
            const val = el.getAttribute('data-' + nextLang);
            if (val) el.innerHTML = val;
        });

        runTypewriter(terminalStrings[nextLang]);
    });
}

// =========================================
// 3. MOTEUR DU CURSEUR NÉON DOUBLE
// =========================================
let mouseX = -100, mouseY = -100;
let dotX = -100, dotY = -100;
let ringX = -100, ringY = -100;
let isCursorActive = false;

const cursorDot = document.getElementById('cursor-dot');
const cursorRing = document.getElementById('cursor-ring');

window.addEventListener('mousemove', (e) => {
    if (typeof e.clientX !== 'number' || typeof e.clientY !== 'number') return;

    mouseX = e.clientX;
    mouseY = e.clientY;

    const inSandbox = e.target.closest('#gd-sandbox-canvas');
    if (inSandbox) {
        if (cursorDot) cursorDot.style.opacity = '0';
        if (cursorRing) cursorRing.style.opacity = '0';
        return;
    }

    if (!isCursorActive) {
        dotX = mouseX;
        dotY = mouseY;
        ringX = mouseX;
        ringY = mouseY;
        isCursorActive = true;
        document.body.classList.add('custom-cursor-active');
    }
    if (cursorDot) cursorDot.style.opacity = '1';
    if (cursorRing) cursorRing.style.opacity = '1';
});

window.addEventListener('touchstart', () => {
    isCursorActive = false;
    document.body.classList.remove('custom-cursor-active');
    if (cursorDot) cursorDot.style.opacity = '0';
    if (cursorRing) cursorRing.style.opacity = '0';
}, { passive: true });

function renderCursor() {
    if (isCursorActive) {
        dotX += (mouseX - dotX) * 0.85;
        dotY += (mouseY - dotY) * 0.85;
        ringX += (mouseX - ringX) * 0.25;
        ringY += (mouseY - ringY) * 0.25;

        if (cursorDot) cursorDot.style.transform = `translate3d(${dotX}px, ${dotY}px, 0) translate(-50%, -50%)`;
        if (cursorRing) cursorRing.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
    }
    requestAnimationFrame(renderCursor);
}
requestAnimationFrame(renderCursor);

const cliquables = 'a, button, .project-card, .exp-card, .close-btn, video, .node-chip, .filter-btn, .copy-email-btn, .modal-nav-btn, .dock-item, .dock-btn, .ld-tool-btn, .ld-preset-btn, .sandbox-btn, .speed-btn';
document.addEventListener('mouseover', (e) => {
    if (e.target.closest(cliquables) && cursorRing && isCursorActive) cursorRing.classList.add('hover-active');
});
document.addEventListener('mouseout', (e) => {
    if (e.target.closest(cliquables) && cursorRing) cursorRing.classList.remove('hover-active');
});

// =========================================
// 4. MODE GREYBOX / BLOCKOUT
// =========================================
let blockoutActive = false;
window.triggerBlockoutMode = function() {
    blockoutActive = !blockoutActive;
    const isFr = document.documentElement.lang === 'fr';
    if (blockoutActive) {
        document.body.classList.add('blockout-mode');
        triggerToast(
            isFr ? "MODE GREYBOX ACTIVÉ" : "GREYBOX MODE ENABLED",
            isFr ? "Inspection structurelle des volumes." : "Inspecting structural blockout layout."
        );
    } else {
        document.body.classList.remove('blockout-mode');
        triggerToast(
            isFr ? "RENDU FINAL RESTAURÉ" : "FINAL RENDER RESTORED",
            isFr ? "Shaders & néons actifs." : "Shaders & neon lighting restored."
        );
    }
};

function triggerToast(title, desc) {
    const toast = document.getElementById('achievement-toast');
    if (!toast) return;
    document.getElementById('toast-title').innerText = title;
    document.getElementById('achievement-text').innerText = desc;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 3000);
}

// =========================================
// 5. COPIER L'EMAIL EN 1 CLIC
// =========================================
window.copyEmail = function() {
    const email = "afonsoanthonyy@gmail.com";
    const isFr = document.documentElement.lang === 'fr';
    navigator.clipboard.writeText(email).then(() => {
        const label = document.getElementById('copy-label');
        if (label) {
            label.innerText = isFr ? "COPIÉ !" : "COPIED!";
            setTimeout(() => { label.innerText = isFr ? "COPIER" : "COPY"; }, 2000);
        }
        triggerToast(isFr ? "ADRESSE COPIÉE" : "EMAIL COPIED", email);
    });
};

// =========================================
// 6. BARRE DE PROGRESSION & DOCK ACTIF
// =========================================
window.addEventListener('scroll', () => {
    const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
    const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    if (scrollHeight > 0) {
        const xpBar = document.getElementById('xp-bar');
        if (xpBar) xpBar.style.width = ((scrollTop / scrollHeight) * 100) + '%';
    }

    const sections = document.querySelectorAll('section[id]');
    let current = 'about';
    sections.forEach(sec => {
        if (scrollTop >= sec.offsetTop - 250) current = sec.getAttribute('id');
    });
    document.querySelectorAll('.dock-item').forEach(item => {
        item.classList.toggle('active', item.getAttribute('href') === '#' + current);
    });
}, { passive: true });

// =========================================
// 7. SWITCH VUE GRILLE / CYBER-MAP 3D & FILTRES
// =========================================
window.switchProjectView = function(mode) {
    const view3d = document.getElementById('projects-3d-wrapper');
    const viewGrid = document.getElementById('projects-grid-wrapper');
    const btn3d = document.getElementById('btn-view-3d');
    const btnGrid = document.getElementById('btn-view-grid');

    if (mode === '3d') {
        view3d.style.display = 'block';
        viewGrid.style.display = 'none';
        btn3d.classList.add('active');
        btnGrid.classList.remove('active');
        window.dispatchEvent(new Event('resize'));
    } else {
        view3d.style.display = 'none';
        viewGrid.style.display = 'block';
        btnGrid.classList.add('active');
        btn3d.classList.remove('active');
    }
};

window.filterProjects = function(tag, btnEl) {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    if (btnEl) btnEl.classList.add('active');

    document.querySelectorAll('.project-card').forEach(card => {
        const tags = card.getAttribute('data-tags') || '';
        card.style.display = (tag === 'all' || tags.includes(tag)) ? 'flex' : 'none';
    });
};

// =========================================
// 8. GESTION DES MODALES + NAVIGATION INTERNE
// =========================================
const modal = document.getElementById("project-modal");
const projectOrder = [
    'modal-synergy',
    'modal-fling',
    'modal-kenjiro',
    'modal-dusked',
    'modal-killer',
    'modal-moonpact',
    'modal-ue5'
];
let currentModalId = null;

window.openModal = function(projectId) {
    if (!modal) return;
    currentModalId = projectId;
    modal.style.display = "block";
    modal.scrollTop = 0;
    document.body.style.overflow = "hidden";

    const navArrows = document.querySelector('.modal-nav-arrows');
    if (navArrows) {
        navArrows.style.visibility = projectOrder.includes(projectId) ? 'visible' : 'hidden';
    }

    document.querySelectorAll('.modal-project-content').forEach(c => {
        c.style.display = 'none';
        const v = c.querySelector('video');
        if (v) { v.pause(); v.currentTime = 0; }
    });

    const target = document.getElementById(projectId);
    if (target) {
        target.style.display = 'block';
        const v = target.querySelector('video');
        if (v) v.play().catch(() => {});
    }
};

window.navigateModal = function(direction) {
    const idx = projectOrder.indexOf(currentModalId);
    if (idx === -1) return;
    const nextIdx = (idx + direction + projectOrder.length) % projectOrder.length;
    openModal(projectOrder[nextIdx]);
};

window.closeModal = function() {
    if (!modal) return;
    modal.style.display = "none";
    currentModalId = null;
    document.body.style.overflow = "auto";
    document.querySelectorAll('video').forEach(v => { v.pause(); v.currentTime = 0; });
    if (window.resetCyberCamera) window.resetCyberCamera();
};

window.onclick = function(e) { if (e.target === modal) closeModal(); };
document.addEventListener('keydown', (e) => {
    if (!currentModalId) return;
    if (e.key === 'Escape') closeModal();
    if (e.key === 'ArrowRight') navigateModal(1);
    if (e.key === 'ArrowLeft') navigateModal(-1);
});

// =========================================================================
// 9. BAC À SABLE LEVEL DESIGN & MULTI-PATHS ("LD_SANDBOX")
// =========================================================================
let selectedLdTool = 'platform';
let sandboxSoundOn = true;
let simTimeScale = 1;
let audioCtx = null;

window.setSimSpeed = function(scale, btnEl) {
    simTimeScale = scale;
    document.querySelectorAll('.speed-btn').forEach(b => b.classList.remove('active'));
    if (btnEl) btnEl.classList.add('active');
};

window.selectLdTool = function(tool, btnEl) {
    selectedLdTool = tool;
    document.querySelectorAll('.ld-tool-btn').forEach(b => b.classList.remove('active'));
    if (btnEl) btnEl.classList.add('active');
};

window.toggleSandboxSound = function() {
    sandboxSoundOn = !sandboxSoundOn;
    const icon = document.getElementById('sound-icon');
    if (icon) {
        icon.className = sandboxSoundOn ? 'fa-solid fa-volume-high' : 'fa-solid fa-volume-xmark';
    }
};

function playLdNote(type) {
    if (!sandboxSoundOn) return;
    try {
        if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        if (audioCtx.state === 'suspended') audioCtx.resume();
        const now = audioCtx.currentTime;
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.connect(gain);
        gain.connect(audioCtx.destination);

        if (type === 'pad') {
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(261.63, now);
            osc.frequency.exponentialRampToValueAtTime(523.25, now + 0.14);
            gain.gain.setValueAtTime(0.06, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
            osc.start(now); osc.stop(now + 0.14);
        } else if (type === 'orb') {
            osc.type = 'sine';
            osc.frequency.setValueAtTime(392.00, now);
            osc.frequency.exponentialRampToValueAtTime(783.99, now + 0.12);
            gain.gain.setValueAtTime(0.07, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
            osc.start(now); osc.stop(now + 0.12);
        } else if (type === 'vault') {
            osc.type = 'sawtooth';
            osc.frequency.setValueAtTime(329.63, now);
            osc.frequency.exponentialRampToValueAtTime(659.25, now + 0.1);
            gain.gain.setValueAtTime(0.05, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
            osc.start(now); osc.stop(now + 0.1);
        } else if (type === 'death') {
            osc.type = 'sawtooth';
            osc.frequency.setValueAtTime(180, now);
            osc.frequency.exponentialRampToValueAtTime(55, now + 0.25);
            gain.gain.setValueAtTime(0.09, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
            osc.start(now); osc.stop(now + 0.25);
        } else if (type === 'place') {
            osc.type = 'sine';
            osc.frequency.setValueAtTime(600, now);
            gain.gain.setValueAtTime(0.04, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
            osc.start(now); osc.stop(now + 0.05);
        }
    } catch (e) {}
}

document.addEventListener('DOMContentLoaded', () => {
    const canvas = document.getElementById('gd-sandbox-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let width = canvas.width = canvas.parentElement.clientWidth;
    let height = canvas.height = canvas.parentElement.clientHeight;

    const deathCountEl = document.getElementById('ld-death-count');

    const COLS = 16;
    const ROWS = 6;
    const TOP_OFFSET = 44;
    let cellW = width / COLS;
    let groundY = height - 40;
    let rowH = (groundY - TOP_OFFSET) / ROWS;

    // Éléments LD : 'platform', 'pad', 'orb', 'slowzone', 'killzone'
    let ldModules = [];
    let particles = [];
    let hoverCell = null;
    let lastTriggeredKey = '';
    let deathCount = 0;

    const runner = {
        x: 18,
        y: groundY - 20,
        prevY: groundY - 20,
        vy: 0,
        size: 19,
        baseSpeed: 3.4,
        inSlowZone: false,
        grounded: true,
        dashTimer: 0,
        trail: []
    };

    function recalcGrid() {
        cellW = width / COLS;
        groundY = height - 40;
        rowH = (groundY - TOP_OFFSET) / ROWS;
    }

    window.respawnRunner = function(isDeath = false) {
        if (isDeath) {
            deathCount++;
            if (deathCountEl) deathCountEl.innerText = deathCount;
            playLdNote('death');
            spawnParticles(runner.x + runner.size / 2, runner.y + runner.size / 2, 22, '#ef4444');
        }
        runner.x = 18;
        runner.y = groundY - runner.size;
        runner.prevY = runner.y;
        runner.vy = 0;
        runner.grounded = true;
        runner.dashTimer = 0;
        runner.inSlowZone = false;
        runner.trail = [];
        lastTriggeredKey = '';
    };

    window.loadLdPattern = function(pattern, btnEl) {
        if (btnEl) {
            document.querySelectorAll('.ld-preset-btn').forEach(b => b.classList.remove('active'));
            btnEl.classList.add('active');
        }
        ldModules = [];
        deathCount = 0;
        if (deathCountEl) deathCountEl.innerText = '0';

        if (pattern === 'multipath') {
            ldModules = [
                { col: 2, row: ROWS - 1, type: 'pad' },
                { col: 4, row: 2, type: 'platform' },
                { col: 5, row: 2, type: 'platform' },
                { col: 6, row: 2, type: 'platform' },
                { col: 8, row: 1, type: 'orb' },
                { col: 10, row: 2, type: 'platform' },
                { col: 11, row: 2, type: 'platform' },
                { col: 7, row: ROWS - 1, type: 'slowzone' },
                { col: 8, row: ROWS - 1, type: 'killzone' },
                { col: 9, row: ROWS - 1, type: 'killzone' }
            ];
        } else if (pattern === 'skybridge') {
            ldModules = [
                { col: 2, row: ROWS - 1, type: 'pad' },
                { col: 3, row: ROWS - 1, type: 'killzone' },
                { col: 4, row: ROWS - 1, type: 'killzone' },
                { col: 5, row: ROWS - 1, type: 'killzone' },
                { col: 4, row: 3, type: 'platform' },
                { col: 5, row: 3, type: 'platform' },
                { col: 7, row: 2, type: 'orb' },
                { col: 7, row: ROWS - 1, type: 'killzone' },
                { col: 8, row: ROWS - 1, type: 'killzone' },
                { col: 9, row: 3, type: 'platform' },
                { col: 10, row: 3, type: 'platform' },
                { col: 11, row: 3, type: 'pad' },
                { col: 12, row: ROWS - 1, type: 'killzone' },
                { col: 13, row: ROWS - 1, type: 'killzone' }
            ];
        }
        respawnRunner(false);
    };

    // Démarrage sur une grille vierge
    loadLdPattern('clear');

    window.addEventListener('resize', () => {
        if (!canvas.parentElement) return;
        width = canvas.width = canvas.parentElement.clientWidth;
        height = canvas.height = canvas.parentElement.clientHeight;
        recalcGrid();
    });

    function spawnParticles(x, y, count, color) {
        for (let i = 0; i < count; i++) {
            const a = Math.random() * Math.PI * 2;
            const s = 1.5 + Math.random() * 4.5;
            particles.push({
                x, y,
                vx: Math.cos(a) * s,
                vy: Math.sin(a) * s,
                size: 2 + Math.random() * 2.5,
                color,
                life: 1
            });
        }
    }

    canvas.addEventListener('pointermove', (e) => {
        const rect = canvas.getBoundingClientRect();
        const mx = e.clientX - rect.left;
        const my = e.clientY - rect.top;
        const col = Math.floor(mx / cellW);
        const row = Math.floor((my - TOP_OFFSET) / rowH);
        if (col >= 1 && col < COLS - 1 && row >= 0 && row < ROWS) {
            hoverCell = { col, row };
        } else {
            hoverCell = null;
        }
    });

    canvas.addEventListener('pointerleave', () => { hoverCell = null; });

    canvas.addEventListener('pointerdown', (e) => {
        const rect = canvas.getBoundingClientRect();
        const mx = e.clientX - rect.left;
        const my = e.clientY - rect.top;
        const col = Math.floor(mx / cellW);
        const row = Math.floor((my - TOP_OFFSET) / rowH);

        if (col < 1 || col >= COLS - 1 || row < 0 || row >= ROWS) return;

        document.querySelectorAll('.ld-preset-btn').forEach(b => b.classList.remove('active'));

        let targetRow = row;
        if (selectedLdTool === 'killzone') {
            targetRow = ROWS - 1;
        } else if (selectedLdTool === 'pad') {
            const hasPlatBelow = ldModules.some(m => m.col === col && m.row === row + 1 && m.type === 'platform');
            targetRow = hasPlatBelow ? row : ROWS - 1;
        }

        const existingIdx = ldModules.findIndex(m => m.col === col && m.row === targetRow);
        if (selectedLdTool === 'erase') {
            if (existingIdx !== -1) {
                ldModules.splice(existingIdx, 1);
                playLdNote('place');
            }
            return;
        }

        if (existingIdx !== -1) {
            if (ldModules[existingIdx].type === selectedLdTool) {
                ldModules.splice(existingIdx, 1);
            } else {
                ldModules[existingIdx].type = selectedLdTool;
            }
        } else {
            ldModules.push({ col, row: targetRow, type: selectedLdTool });
        }
        playLdNote('place');
        spawnParticles(col * cellW + cellW / 2, TOP_OFFSET + targetRow * rowH + rowH / 2, 8, '#00f3ff');
    });

    function updateSimulation() {
        runner.prevY = runner.y;

        const rCenterX = runner.x + runner.size / 2;
        const rCenterY = runner.y + runner.size / 2;
        const rBottom = runner.y + runner.size;
        const rPrevBottom = runner.prevY + runner.size;

        // Vérifie si le cube traverse une SLOW ZONE
        runner.inSlowZone = false;
        for (const m of ldModules) {
            if (m.type === 'slowzone') {
                const zLeft = m.col * cellW;
                const zRight = (m.col + 1) * cellW;
                const zTop = TOP_OFFSET + m.row * rowH;
                const zBottom = zTop + rowH;
                if (rCenterX >= zLeft && rCenterX <= zRight && rCenterY >= zTop && rCenterY <= zBottom) {
                    runner.inSlowZone = true;
                    break;
                }
            }
        }

        const effectiveScale = simTimeScale * (runner.inSlowZone ? 0.45 : 1);
        runner.x += runner.baseSpeed * effectiveScale;

        if (runner.x > width) {
            respawnRunner(false);
            return;
        }

        // Saut automatique intelligent d'une plateforme vers une autre plateforme ou une Dash Orb
        const aheadCol = Math.floor((runner.x + runner.size + 16) / cellW);
        const currentRow = Math.min(ROWS - 1, Math.max(0, Math.floor((rBottom - 2 - TOP_OFFSET) / rowH)));
        const jumpKey = `${aheadCol}_${currentRow}`;

        if (runner.grounded && lastTriggeredKey !== jumpKey) {
            const onHighPlatform = currentRow < ROWS - 1;
            const hasPlatAhead = ldModules.some(m => m.col === aheadCol && m.row === currentRow && m.type === 'platform');
            const hasGapJumpTarget = onHighPlatform && !hasPlatAhead && ldModules.some(m => (m.col === aheadCol + 1 || m.col === aheadCol + 2) && (m.type === 'platform' || m.type === 'orb'));

            if (hasGapJumpTarget) {
                runner.vy = -10.5;
                runner.grounded = false;
                lastTriggeredKey = jumpKey;
                playLdNote('vault');
                spawnParticles(rCenterX, rBottom, 7, '#00f3ff');
            }
        }

        // Interaction avec les modules (Jump Pad, Dash Orb, Killzone)
        for (const m of ldModules) {
            const mx = m.col * cellW + cellW / 2;
            const my = TOP_OFFSET + m.row * rowH + rowH / 2;
            const modKey = `${m.col}_${m.row}_${m.type}`;

            if (m.type === 'killzone') {
                const kzLeft = m.col * cellW + 4;
                const kzRight = (m.col + 1) * cellW - 4;
                const kzTop = groundY - 12;
                if (runner.x + runner.size > kzLeft && runner.x < kzRight && rBottom >= kzTop) {
                    respawnRunner(true);
                    return;
                }
            }

            if (m.type === 'pad' && lastTriggeredKey !== modKey) {
                const padTop = (m.row === ROWS - 1) ? groundY - 10 : TOP_OFFSET + (m.row + 1) * rowH - 10;
                if (Math.abs(rCenterX - mx) < cellW * 0.55 && Math.abs(rBottom - padTop) < 16) {
                    runner.vy = -13.6;
                    runner.grounded = false;
                    lastTriggeredKey = modKey;
                    playLdNote('pad');
                    spawnParticles(mx, padTop, 12, '#00f3ff');
                }
            }

            if (m.type === 'orb' && lastTriggeredKey !== modKey) {
                if (Math.hypot(rCenterX - mx, rCenterY - my) < cellW * 0.75) {
                    runner.vy = -9.2;
                    runner.dashTimer = 14;
                    runner.grounded = false;
                    lastTriggeredKey = modKey;
                    playLdNote('orb');
                    spawnParticles(mx, my, 14, '#facc15');
                }
            }
        }

        // Gravité modulée par l'échelle de temps
        if (runner.dashTimer > 0) {
            runner.dashTimer -= effectiveScale;
            runner.vy *= Math.pow(0.85, effectiveScale);
        } else {
            runner.vy += 0.58 * effectiveScale;
        }

        runner.y += runner.vy * effectiveScale;
        runner.grounded = false;

        // Collision par le dessus avec les Plateformes
        if (runner.vy >= 0) {
            const newBottom = runner.y + runner.size;
            for (const m of ldModules) {
                if (m.type === 'platform') {
                    const pLeft = m.col * cellW;
                    const pRight = (m.col + 1) * cellW;
                    const pTop = TOP_OFFSET + (m.row + 1) * rowH - 8;

                    if (runner.x + runner.size > pLeft + 2 && runner.x < pRight - 2) {
                        if (rPrevBottom <= pTop + 6 && newBottom >= pTop) {
                            runner.y = pTop - runner.size;
                            runner.vy = 0;
                            runner.grounded = true;
                            break;
                        }
                    }
                }
            }
        }

        // Collision avec le Sol
        if (runner.y + runner.size >= groundY) {
            runner.y = groundY - runner.size;
            runner.vy = 0;
            runner.grounded = true;
        }

        runner.trail.push({ x: runner.x, y: runner.y, dash: runner.dashTimer > 0, slow: runner.inSlowZone });
        if (runner.trail.length > 10) runner.trail.shift();
    }

    function renderEditor() {
        const isGreybox = document.body.classList.contains('blockout-mode');
        ctx.clearRect(0, 0, width, height);

        // Grille Level Design
        ctx.strokeStyle = isGreybox ? 'rgba(0,0,0,0.08)' : 'rgba(0, 243, 255, 0.06)';
        ctx.lineWidth = 1;
        for (let c = 0; c <= COLS; c++) {
            const x = c * cellW;
            ctx.beginPath(); ctx.moveTo(x, TOP_OFFSET); ctx.lineTo(x, groundY); ctx.stroke();
        }
        for (let r = 0; r <= ROWS; r++) {
            const y = TOP_OFFSET + r * rowH;
            ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(width, y); ctx.stroke();
        }

        // Prévisualisation cellule survolée
        if (hoverCell) {
            const targetR = (selectedLdTool === 'killzone') ? ROWS - 1 : hoverCell.row;
            ctx.fillStyle = isGreybox ? 'rgba(0,0,0,0.1)' : 'rgba(0, 243, 255, 0.12)';
            ctx.fillRect(hoverCell.col * cellW, TOP_OFFSET + targetR * rowH, cellW, rowH);
            ctx.strokeStyle = isGreybox ? '#000' : '#00f3ff';
            ctx.strokeRect(hoverCell.col * cellW, TOP_OFFSET + targetR * rowH, cellW, rowH);
        }

        // Ligne de sol
        ctx.fillStyle = isGreybox ? '#a1a1aa' : 'rgba(0, 243, 255, 0.08)';
        ctx.fillRect(0, groundY, width, height - groundY);
        ctx.strokeStyle = isGreybox ? '#18181b' : '#00f3ff';
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(0, groundY); ctx.lineTo(width, groundY); ctx.stroke();

        // Rendu des modules LD
        for (const m of ldModules) {
            const cx = m.col * cellW + cellW / 2;
            const cy = TOP_OFFSET + m.row * rowH + rowH / 2;
            const cellTop = TOP_OFFSET + m.row * rowH;
            const cellBottom = cellTop + rowH;

            if (m.type === 'platform') {
                const pTop = cellBottom - 8;
                ctx.fillStyle = isGreybox ? '#52525b' : 'rgba(0, 243, 255, 0.25)';
                ctx.fillRect(m.col * cellW + 1, pTop, cellW - 2, 8);
                ctx.strokeStyle = isGreybox ? '#000' : '#00f3ff';
                ctx.lineWidth = 1.5;
                ctx.strokeRect(m.col * cellW + 1, pTop, cellW - 2, 8);
            } else if (m.type === 'pad') {
                const padY = (m.row === ROWS - 1) ? groundY : cellBottom;
                ctx.fillStyle = isGreybox ? '#18181b' : '#00f3ff';
                ctx.fillRect(m.col * cellW + 4, padY - 6, cellW - 8, 6);
                ctx.beginPath();
                ctx.moveTo(cx - 6, padY - 11);
                ctx.lineTo(cx, padY - 17);
                ctx.lineTo(cx + 6, padY - 11);
                ctx.strokeStyle = isGreybox ? '#18181b' : '#00f3ff';
                ctx.stroke();
            } else if (m.type === 'orb') {
                ctx.beginPath();
                ctx.arc(cx, cy, 9, 0, Math.PI * 2);
                ctx.fillStyle = isGreybox ? 'rgba(0,0,0,0.2)' : 'rgba(250, 204, 21, 0.28)';
                ctx.fill();
                ctx.strokeStyle = isGreybox ? '#000' : '#facc15';
                ctx.lineWidth = 2;
                ctx.stroke();
            } else if (m.type === 'slowzone') {
                ctx.fillStyle = isGreybox ? 'rgba(0,0,0,0.15)' : 'rgba(168, 85, 247, 0.22)';
                ctx.fillRect(m.col * cellW + 2, cellTop + 2, cellW - 4, rowH - 4);
                ctx.strokeStyle = isGreybox ? '#000' : '#a855f7';
                ctx.setLineDash([3, 3]);
                ctx.lineWidth = 1.5;
                ctx.strokeRect(m.col * cellW + 2, cellTop + 2, cellW - 4, rowH - 4);
                ctx.setLineDash([]);
            } else if (m.type === 'killzone') {
                ctx.fillStyle = isGreybox ? '#18181b' : 'rgba(239, 68, 68, 0.45)';
                ctx.fillRect(m.col * cellW + 2, groundY - 10, cellW - 4, 10);
                ctx.strokeStyle = isGreybox ? '#000' : '#ef4444';
                ctx.lineWidth = 1.5;
                ctx.strokeRect(m.col * cellW + 2, groundY - 10, cellW - 4, 10);
            }
        }

        // Particules
        for (let i = particles.length - 1; i >= 0; i--) {
            const p = particles[i];
            p.x += p.vx;
            p.y += p.vy;
            p.life -= 0.04;
            if (p.life <= 0) { particles.splice(i, 1); continue; }
            ctx.fillStyle = isGreybox ? '#18181b' : p.color;
            ctx.globalAlpha = p.life;
            ctx.fillRect(p.x - p.size / 2, p.y - p.size / 2, p.size, p.size);
            ctx.globalAlpha = 1;
        }

        // Traînée du Runner
        runner.trail.forEach((tr, idx) => {
            const ratio = idx / runner.trail.length;
            let trailColor = `rgba(0, 243, 255, ${ratio * 0.3})`;
            if (isGreybox) trailColor = `rgba(0,0,0,${ratio * 0.25})`;
            else if (tr.dash) trailColor = `rgba(250, 204, 21, ${ratio * 0.45})`;
            else if (tr.slow) trailColor = `rgba(168, 85, 247, ${ratio * 0.45})`;
            ctx.fillStyle = trailColor;
            ctx.fillRect(tr.x, tr.y, runner.size, runner.size);
        });

        // Avatar Playtester
        let cubeColor = '#00f3ff';
        if (isGreybox) cubeColor = '#18181b';
        else if (runner.dashTimer > 0) cubeColor = '#facc15';
        else if (runner.inSlowZone) cubeColor = '#c084fc';

        ctx.fillStyle = cubeColor;
        ctx.fillRect(runner.x, runner.y, runner.size, runner.size);
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(runner.x, runner.y, runner.size, runner.size);
    }

    function loop() {
        requestAnimationFrame(loop);
        updateSimulation();
        renderEditor();
    }
    loop();
});

// ========================================================
// 10. MOTEUR 3D DES PROJETS (CYBER-MAP 3D - 7 PROJETS)
// ========================================================
document.addEventListener("DOMContentLoaded", () => {
    const container = document.getElementById('cyberspace-container');
    if (!container || typeof THREE === 'undefined') return;

    const cyberNodes = [
        { id: 'modal-synergy', name: "SYNERGY OS v95.0", category: "PUZZLE / OS SIMULATOR", team: "PROJET SOLO", color: 0xff007f, css: "#ff007f", pos: [0, 0, 5], image: "synergy1.png", roles: ["GAME DESIGN", "LEVEL DESIGN", "UX", "3C"] },
        { id: 'modal-fling', name: "FLING", category: "PLATEFORME 2.5D", team: "PROJET ÉQUIPE", color: 0x00f3ff, css: "#00f3ff", pos: [6, 0, -3], image: "fling1.png", roles: ["LEVEL DESIGN", "GAME DESIGN", "INTÉGRATION"] },
        { id: 'modal-kenjiro', name: "KENJIRO", category: "ONE BUTTON GAME", team: "PROJET SOLO", color: 0xff007f, css: "#ff007f", pos: [-9, 0, 4], image: "kenjiro.png", roles: ["GAME DESIGN", "SYSTEM DESIGN", "C#", "3C"] },
        { id: 'modal-dusked', name: "DUSKED", category: "JEU DE RYTHME", team: "PROJET ÉQUIPE", color: 0x00f3ff, css: "#00f3ff", pos: [-6, 0, -2], image: "dusked1.png", roles: ["GAME DESIGN", "LEVEL DESIGN", "INTÉGRATION"] },
        { id: 'modal-killer', name: "KILLER SHARK", category: "ACTION / BRAWLER", team: "PROJET ÉQUIPE", color: 0x00f3ff, css: "#00f3ff", pos: [9, 0, 4], image: "killer1.png", roles: ["COMBAT DESIGN", "GAME FEEL"] },
        { id: 'modal-moonpact', name: "MOON PACT", category: "BOARD GAME", team: "PROJET ÉQUIPE", color: 0x00f3ff, css: "#00f3ff", pos: [-3, 0, -8], image: "moonpact1.png", roles: ["GAME DESIGN", "ÉQUILIBRAGE"] },
        { id: 'modal-ue5', name: "PROJET NON DÉVOILÉ", category: "UNREAL ENGINE 5", team: "PROJET SOLO", color: 0x64748b, css: "#94a3b8", pos: [6, 0, -8], image: "", isLocked: true, roles: ["UE5", "LEVEL DESIGN", "3C"] }
    ];

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x040407, 0.032);

    const camera = new THREE.PerspectiveCamera(45, (container.clientWidth || 800) / (container.clientHeight || 540), 0.1, 100);
    const initialCamPos = { x: 0, y: 10, z: 18 };
    camera.position.set(initialCamPos.x, initialCamPos.y, initialCamPos.z);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(container.clientWidth || 800, container.clientHeight || 540);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    container.appendChild(renderer.domElement);

    const controls = new THREE.OrbitControls(camera, renderer.domElement);
    controls.enableZoom = false;
    controls.enablePan = false;
    controls.maxPolarAngle = Math.PI / 2.1;
    controls.minPolarAngle = Math.PI / 6;
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;

    if (window.innerWidth < 960) controls.enableRotate = false;

    const gridGeo = new THREE.PlaneGeometry(110, 110, 40, 40);
    const gridMat = new THREE.MeshBasicMaterial({ color: 0x00f3ff, wireframe: true, transparent: true, opacity: 0.16 });
    const cyberOcean = new THREE.Mesh(gridGeo, gridMat);
    cyberOcean.rotation.x = -Math.PI / 2;
    cyberOcean.position.y = -1;
    scene.add(cyberOcean);

    const oceanVertices = cyberOcean.geometry.attributes.position.array;
    const oceanBaseZ = [];
    for (let i = 0; i < oceanVertices.length; i += 3) { oceanBaseZ.push(oceanVertices[i + 2]); }

    const nodeObjects = [];
    cyberNodes.forEach((node) => {
        const group = new THREE.Group();
        group.position.set(node.pos[0], node.pos[1], node.pos[2]);

        const hitbox = new THREE.Mesh(
            new THREE.SphereGeometry(3.2, 12, 12),
            new THREE.MeshBasicMaterial({ transparent: true, opacity: 0 })
        );
        hitbox.userData = node;
        group.add(hitbox);

        const baseGeo = new THREE.CylinderGeometry(1.5, 1.3, 0.4, 6);
        const baseMesh = new THREE.Mesh(baseGeo, new THREE.MeshBasicMaterial({ color: 0x0b0d14 }));
        const edges = new THREE.EdgesGeometry(baseGeo);
        const lineMat = node.isLocked
            ? new THREE.LineDashedMaterial({ color: node.color, dashSize: 0.2, gapSize: 0.1 })
            : new THREE.LineBasicMaterial({ color: node.color });
        const wireframeBase = new THREE.LineSegments(edges, lineMat);
        if (node.isLocked) wireframeBase.computeLineDistances();
        baseMesh.add(wireframeBase);
        group.add(baseMesh);

        const crystalGeo = new THREE.OctahedronGeometry(1.0, 0);
        const crystal = new THREE.Mesh(crystalGeo, new THREE.MeshBasicMaterial({ color: node.color, wireframe: true }));
        crystal.position.y = 1.5;

        const core = new THREE.Mesh(crystalGeo, new THREE.MeshBasicMaterial({ color: 0x050508, transparent: true, opacity: 0.9 }));
        crystal.add(core);
        group.add(crystal);

        const ring = new THREE.Mesh(
            new THREE.TorusGeometry(2.0, 0.025, 4, 32),
            new THREE.MeshBasicMaterial({ color: node.color, transparent: true, opacity: 0.65 })
        );
        ring.rotation.x = Math.PI / 2;
        group.add(ring);

        scene.add(group);
        nodeObjects.push({ group, hitbox, crystal, ring, baseY: node.pos[1], data: node });
    });

    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();
    let hoveredGroup = null;
    let isCinematicFlying = false;

    const hudTargetName = document.getElementById('cyber-target-name');
    const hudTargetCat = document.getElementById('cyber-target-cat');
    const hudTargetTeam = document.getElementById('cyber-target-team');
    const hudTargetRoles = document.getElementById('cyber-target-roles');
    const hudImgContainer = document.getElementById('cyber-image-container');
    const hudImg = document.getElementById('cyber-hud-image');

    let lastMoveTime = 0;

    container.addEventListener('pointermove', (e) => {
        if (isCinematicFlying || Date.now() - lastMoveTime < 25) return;
        lastMoveTime = Date.now();

        const rect = container.getBoundingClientRect();
        mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

        raycaster.setFromCamera(mouse, camera);
        const intersects = raycaster.intersectObjects(nodeObjects.map(n => n.hitbox));

        if (intersects.length > 0) {
            const hitData = intersects[0].object.userData;
            const targetObj = nodeObjects.find(n => n.data.id === hitData.id);

            if (!hoveredGroup || hoveredGroup.data.id !== hitData.id) {
                if (hoveredGroup) gsap.to(hoveredGroup.group.scale, { x: 1, y: 1, z: 1, duration: 0.25 });
                hoveredGroup = targetObj;
                const d = hoveredGroup.data;

                hudTargetName.innerText = d.name;
                hudTargetCat.innerText = `// ${d.category} //`;
                hudTargetCat.style.color = d.css;

                hudTargetTeam.innerText = d.team;
                hudTargetTeam.style.display = "inline-block";
                hudTargetTeam.style.color = d.css;
                hudTargetTeam.style.borderColor = d.css;

                hudTargetRoles.innerHTML = d.roles.map(r => `<span class="cyber-role-tag">${r}</span>`).join('');

                if (d.image) {
                    hudImg.src = d.image;
                    hudImgContainer.style.display = 'block';
                } else {
                    hudImgContainer.style.display = 'none';
                }

                gsap.to(hoveredGroup.group.scale, { x: 1.2, y: 1.2, z: 1.2, duration: 0.3, ease: "back.out(1.5)" });
            }
        } else if (hoveredGroup) {
            gsap.to(hoveredGroup.group.scale, { x: 1, y: 1, z: 1, duration: 0.25 });
            hoveredGroup = null;
            hudTargetName.innerText = "SURVOLEZ UN PROJET";
            hudTargetCat.innerText = "// SÉLECTIONNEZ UN NOEUD //";
            hudTargetCat.style.color = "var(--magenta)";
            hudTargetTeam.style.display = "none";
            hudTargetRoles.innerHTML = "";
            hudImgContainer.style.display = 'none';
        }
    });

    function flyToNode(targetObj) {
        if (isCinematicFlying || !targetObj) return;
        isCinematicFlying = true;
        controls.enabled = false;
        const pos = targetObj.group.position;
        hudTargetName.innerText = "CHARGEMENT...";

        gsap.to(camera.position, {
            x: pos.x,
            y: pos.y + 1.4,
            z: pos.z + 4.5,
            duration: 1.1,
            ease: "power3.inOut"
        });

        gsap.to(controls.target, {
            x: pos.x,
            y: pos.y + 1.4,
            z: pos.z,
            duration: 1.1,
            ease: "power3.inOut",
            onUpdate: () => controls.update(),
            onComplete: () => openModal(targetObj.data.id)
        });
    }

    container.addEventListener('pointerdown', (e) => {
        if (isCinematicFlying) return;
        const rect = container.getBoundingClientRect();
        mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

        raycaster.setFromCamera(mouse, camera);
        const intersects = raycaster.intersectObjects(nodeObjects.map(n => n.hitbox));
        if (intersects.length > 0) {
            const targetObj = nodeObjects.find(n => n.data.id === intersects[0].object.userData.id);
            flyToNode(targetObj);
        }
    });

    window.triggerNodeFly = function(modalId) {
        const found = nodeObjects.find(n => n.data.id === modalId);
        if (found) flyToNode(found);
    };

    window.resetCyberCamera = function() {
        gsap.to(camera.position, {
            x: initialCamPos.x,
            y: initialCamPos.y,
            z: initialCamPos.z,
            duration: 1.1,
            ease: "power3.inOut"
        });
        gsap.to(controls.target, {
            x: 0, y: 0, z: 0,
            duration: 1.1,
            ease: "power3.inOut",
            onUpdate: () => controls.update(),
            onComplete: () => {
                if (window.innerWidth >= 960) controls.enableRotate = true;
                controls.enabled = true;
                isCinematicFlying = false;
                hoveredGroup = null;
                hudTargetName.innerText = "SURVOLEZ UN PROJET";
                hudImgContainer.style.display = 'none';
                hudTargetTeam.style.display = "none";
                hudTargetRoles.innerHTML = "";
            }
        });
    };

    const clock = new THREE.Clock();
    function renderLoop() {
        requestAnimationFrame(renderLoop);
        const time = clock.getElapsedTime();

        if (window.innerWidth < 960 && !isCinematicFlying) scene.rotation.y += 0.0015;

        const positions = cyberOcean.geometry.attributes.position;
        for (let i = 0; i < positions.count; i++) {
            const vx = positions.getX(i);
            const vy = positions.getY(i);
            positions.setZ(i, oceanBaseZ[i] + Math.sin(vx * 0.15 + time * 0.8) * 0.35 + Math.cos(vy * 0.15 + time * 0.8) * 0.35);
        }
        positions.needsUpdate = true;

        nodeObjects.forEach((item, idx) => {
            item.group.position.y = item.baseY + Math.sin(time * 1.6 + idx) * 0.22;
            item.crystal.rotation.y += 0.012;
            item.ring.rotation.z -= 0.015;
        });

        controls.update();
        renderer.render(scene, camera);
    }
    renderLoop();

    window.addEventListener('resize', () => {
        if (!container.clientWidth) return;
        camera.aspect = container.clientWidth / container.clientHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(container.clientWidth, container.clientHeight);
        controls.enableRotate = window.innerWidth >= 960;
        if (window.innerWidth >= 960) scene.rotation.y = 0;
    });
});