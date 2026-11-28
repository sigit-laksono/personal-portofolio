// Initialize Lucide Icons
lucide.createIcons();

// Mobile Sidebar Logic
const menuToggle = document.getElementById('menuToggle');
const closeSidebar = document.getElementById('closeSidebar');
const sidebar = document.getElementById('sidebar');
const overlay = document.getElementById('overlay');

const openMenu = () => {
    if (!sidebar || !overlay) return;
    sidebar.classList.add('active');
    overlay.classList.add('active');
    if (menuToggle) menuToggle.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
};

const closeMenu = () => {
    if (!sidebar || !overlay) return;
    sidebar.classList.remove('active');
    overlay.classList.remove('active');
    if (menuToggle) menuToggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
};

if (menuToggle) menuToggle.addEventListener('click', openMenu);
if (closeSidebar) closeSidebar.addEventListener('click', closeMenu);
if (overlay) overlay.addEventListener('click', closeMenu);

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && sidebar && sidebar.classList.contains('active')) {
        closeMenu();
    }
});

// Close sidebar when clicking nav links
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', closeMenu);
});

// Skills Filter Logic
const skillsSection = document.getElementById('skills');
if (skillsSection) {
    const skillFilterButtons = skillsSection.querySelectorAll('.filter-btn');
    const skillItems = skillsSection.querySelectorAll('.skill-item');

    skillFilterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            skillFilterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            skillItems.forEach(item => {
                if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
                    item.classList.remove('hidden');
                } else {
                    item.classList.add('hidden');
                }
            });
        });
    });
}

// Projects Filter Logic
const projectsSection = document.getElementById('projects');
if (projectsSection) {
    const projectFilterButtons = projectsSection.querySelectorAll('.filter-btn');
    const projectItems = projectsSection.querySelectorAll('.project-item');

    projectFilterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            projectFilterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            projectItems.forEach(item => {
                if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
                    item.classList.remove('hidden');
                } else {
                    item.classList.add('hidden');
                }
            });
        });
    });
}

// Active Navigation on Scroll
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
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
};

window.addEventListener('scroll', updateActiveNav, { passive: true });
updateActiveNav();

// Dynamic Copyright Year
const yearEl = document.getElementById('currentYear');
if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
}

