if (typeof lucide !== 'undefined') {
    lucide.createIcons();
}

const menuToggle = document.getElementById('menuToggle');
const closeSidebar = document.getElementById('closeSidebar');
const sidebar = document.getElementById('sidebar');
const overlay = document.getElementById('overlay');
const mobileMedia = window.matchMedia('(max-width: 991.98px)');

const getSidebarFocusable = () => {
    if (!sidebar) return [];
    return Array.from(
        sidebar.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')
    ).filter(el => el.offsetParent !== null);
};

const syncSidebarAria = () => {
    if (!sidebar) return;
    if (mobileMedia.matches) {
        sidebar.setAttribute('aria-hidden', sidebar.classList.contains('active') ? 'false' : 'true');
    } else {
        sidebar.removeAttribute('aria-hidden');
        sidebar.classList.remove('active');
        if (overlay) overlay.classList.remove('active');
        if (menuToggle) menuToggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
    }
};

const openMenu = () => {
    if (!sidebar || !overlay) return;
    sidebar.classList.add('active');
    overlay.classList.add('active');
    sidebar.setAttribute('aria-hidden', 'false');
    if (menuToggle) menuToggle.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';

    const focusTarget = closeSidebar || getSidebarFocusable()[0];
    if (focusTarget) focusTarget.focus();
};

const closeMenu = (restoreFocus = true) => {
    if (!sidebar || !overlay) return;
    const wasActive = sidebar.classList.contains('active');
    sidebar.classList.remove('active');
    overlay.classList.remove('active');
    if (mobileMedia.matches) {
        sidebar.setAttribute('aria-hidden', 'true');
    }
    if (menuToggle) menuToggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';

    if (restoreFocus && wasActive && menuToggle) {
        menuToggle.focus();
    }
};

if (menuToggle) menuToggle.addEventListener('click', openMenu);
if (closeSidebar) closeSidebar.addEventListener('click', () => closeMenu(true));
if (overlay) overlay.addEventListener('click', () => closeMenu(true));
mobileMedia.addEventListener('change', syncSidebarAria);
syncSidebarAria();

document.addEventListener('keydown', (e) => {
    if (!sidebar || !sidebar.classList.contains('active')) return;

    if (e.key === 'Escape') {
        closeMenu(true);
        return;
    }

    if (e.key === 'Tab') {
        const focusable = getSidebarFocusable();
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey && document.activeElement === first) {
            e.preventDefault();
            last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault();
            first.focus();
        }
    }
});

// Close drawer without returning focus to #menuToggle so anchor scroll stays on target section.
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => closeMenu(false));
});

const setupFilterSection = ({ sectionId, itemSelector, statusId, emptyId, itemLabel }) => {
    const section = document.getElementById(sectionId);
    if (!section) return;

    const filterButtons = section.querySelectorAll('.filter-btn[data-filter]');
    const items = section.querySelectorAll(itemSelector);
    const statusEl = document.getElementById(statusId);
    const emptyEl = document.getElementById(emptyId);
    const resetBtn = section.querySelector('.filter-reset');

    const applyFilter = (filterValue, activeLabel) => {
        filterButtons.forEach(btn => {
            const isActive = btn.getAttribute('data-filter') === filterValue;
            btn.classList.toggle('active', isActive);
            btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
        });

        let visibleCount = 0;
        items.forEach(item => {
            const matches = filterValue === 'all' || item.getAttribute('data-category') === filterValue;
            item.classList.toggle('hidden', !matches);
            if (matches) visibleCount += 1;
        });

        if (emptyEl) {
            emptyEl.classList.toggle('d-none', visibleCount > 0);
        }
        if (statusEl) {
            statusEl.textContent = `Showing ${visibleCount} ${itemLabel} for ${activeLabel}.`;
        }
    };

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            applyFilter(btn.getAttribute('data-filter'), btn.textContent.trim());
        });
    });

    if (resetBtn) {
        resetBtn.addEventListener('click', () => {
            applyFilter('all', 'All');
            const allBtn = section.querySelector('.filter-btn[data-filter="all"]');
            if (allBtn) allBtn.focus();
        });
    }
};

setupFilterSection({
    sectionId: 'skills',
    itemSelector: '.skill-item',
    statusId: 'skills-status',
    emptyId: 'skills-empty',
    itemLabel: 'skills'
});

setupFilterSection({
    sectionId: 'projects',
    itemSelector: '.project-item',
    statusId: 'projects-status',
    emptyId: 'projects-empty',
    itemLabel: 'projects'
});

const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-link');

const updateActiveNav = () => {
    let current = '';
    const scrollPos = window.scrollY;
    const reachedBottom = window.innerHeight + scrollPos >= document.documentElement.scrollHeight - 20;

    if (reachedBottom && sections.length > 0) {
        current = sections[sections.length - 1].getAttribute('id');
    } else {
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (scrollPos >= sectionTop - 150) {
                current = section.getAttribute('id');
            }
        });
    }

    navLinks.forEach(link => {
        const isCurrent = link.getAttribute('href') === `#${current}`;
        link.classList.toggle('active', isCurrent);
        if (isCurrent) {
            link.setAttribute('aria-current', 'location');
        } else {
            link.removeAttribute('aria-current');
        }
    });
};

window.addEventListener('scroll', updateActiveNav, { passive: true });
updateActiveNav();

const yearEl = document.getElementById('currentYear');
if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
}


