// =========================================
// 1. TRADUCTION FR / EN
// =========================================
const langToggle = document.getElementById('lang-toggle');
if (langToggle) {
    langToggle.addEventListener('click', () => {
        const html = document.documentElement;
        const nextLang = html.lang === 'fr' ? 'en' : 'fr';
        html.lang = nextLang;

        const langText = document.getElementById('lang-text');
        if (langText) langText.innerText = nextLang === 'fr' ? 'EN' : 'FR';

        document.querySelectorAll('.lang-txt').forEach(el => {
            const val = el.getAttribute('data-' + nextLang);
            if (val) el.innerHTML = val;
        });
    });
}

// =========================================
// 2. FILTRAGE DES PROJETS (TOUS / SOLO / ÉQUIPE)
// =========================================
window.filterProjects = function(tag, btnEl) {
    document.querySelectorAll('.filter-tab').forEach(btn => btn.classList.remove('active'));
    if (btnEl) btnEl.classList.add('active');

    document.querySelectorAll('.project-card').forEach(card => {
        const tags = card.getAttribute('data-tags') || '';
        card.style.display = (tag === 'all' || tags.includes(tag)) ? 'flex' : 'none';
    });
};

// =========================================
// 3. MODALES PROJETS + NAVIGATION FLÉCHÉE
// =========================================
const modalBackdrop = document.getElementById('project-modal');
const projectIds = [
    'modal-synergy',
    'modal-fling',
    'modal-kenjiro',
    'modal-dusked',
    'modal-killer',
    'modal-moonpact',
    'modal-shapeshooter',
    'modal-ue5'
];
let activeModalId = null;

window.openModal = function(id) {
    if (!modalBackdrop) return;
    activeModalId = id;
    modalBackdrop.style.display = 'block';
    modalBackdrop.scrollTop = 0;
    document.body.style.overflow = 'hidden';

    const arrows = document.querySelector('.modal-arrows');
    if (arrows) {
        arrows.style.visibility = projectIds.includes(id) ? 'visible' : 'hidden';
    }

    document.querySelectorAll('.modal-item').forEach(item => {
        item.style.display = 'none';
        const vid = item.querySelector('video');
        if (vid) {
            vid.pause();
            vid.currentTime = 0;
        }
    });

    const target = document.getElementById(id);
    if (target) {
        target.style.display = 'block';
        const vid = target.querySelector('video');
        if (vid) vid.play().catch(() => {});
    }
};

window.navigateModal = function(step) {
    const currentIndex = projectIds.indexOf(activeModalId);
    if (currentIndex === -1) return;
    const nextIndex = (currentIndex + step + projectIds.length) % projectIds.length;
    openModal(projectIds[nextIndex]);
};

window.closeModal = function() {
    if (!modalBackdrop) return;
    modalBackdrop.style.display = 'none';
    activeModalId = null;
    document.body.style.overflow = 'auto';

    document.querySelectorAll('.modal-item video').forEach(vid => {
        vid.pause();
        vid.currentTime = 0;
    });
};

window.addEventListener('click', (e) => {
    if (e.target === modalBackdrop) closeModal();
});

document.addEventListener('keydown', (e) => {
    if (!activeModalId) return;
    if (e.key === 'Escape') closeModal();
    if (e.key === 'ArrowRight') navigateModal(1);
    if (e.key === 'ArrowLeft') navigateModal(-1);
});

// =========================================
// 4. COPIE D'ADRESSE EMAIL EN 1 CLIC
// =========================================
window.copyEmail = function() {
    const email = 'afonsoanthonyy@gmail.com';
    const isFr = document.documentElement.lang === 'fr';
    navigator.clipboard.writeText(email).then(() => {
        const label = document.getElementById('copy-label');
        if (label) {
            label.innerText = isFr ? 'COPIÉ !' : 'COPIED!';
            setTimeout(() => {
                label.innerText = isFr ? 'COPIER' : 'COPY';
            }, 2000);
        }
    });
};

// =========================================
// 5. CURSEUR PERSONNALISÉ CYAN
// =========================================
const cursorDot = document.getElementById('custom-cursor-dot');
const cursorRing = document.getElementById('custom-cursor-ring');

if (cursorDot && cursorRing) {
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;

    window.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        cursorDot.style.left = mouseX + 'px';
        cursorDot.style.top = mouseY + 'px';
    });

    function animateCursor() {
        ringX += (mouseX - ringX) * 0.22;
        ringY += (mouseY - ringY) * 0.22;
        cursorRing.style.left = ringX + 'px';
        cursorRing.style.top = ringY + 'px';
        requestAnimationFrame(animateCursor);
    }
    animateCursor();

    document.querySelectorAll('a, button, .project-card, .exp-banner, .skill-group-header').forEach(el => {
        el.addEventListener('mouseenter', () => cursorRing.classList.add('hovering'));
        el.addEventListener('mouseleave', () => cursorRing.classList.remove('hovering'));
    });
}