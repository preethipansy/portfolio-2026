document.addEventListener('DOMContentLoaded', () => {
    const menuToggle = document.getElementById('menuToggle');
    const menuOverlay = document.getElementById('menuOverlay');
    const themeToggle = document.getElementById('themeToggle');
    const body = document.body;

    // Menu Functionality
    menuToggle.addEventListener('click', () => {
        menuOverlay.classList.toggle('active');
        if (menuOverlay.classList.contains('active')) {
            menuToggle.textContent = 'Close';
        } else {
            menuToggle.textContent = 'Menu';
        }
    });

    // Theme Toggle Functionality
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
        body.setAttribute('data-theme', savedTheme);
        updateThemeText();
    } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        body.setAttribute('data-theme', 'dark');
        updateThemeText();
    }

    themeToggle.addEventListener('click', () => {
        if (body.getAttribute('data-theme') === 'dark') {
            body.setAttribute('data-theme', 'light');
            localStorage.setItem('theme', 'light');
        } else {
            body.setAttribute('data-theme', 'dark');
            localStorage.setItem('theme', 'dark');
        }
        updateThemeText();
    });

    function updateThemeText() {
        const isDark = body.getAttribute('data-theme') === 'dark';
        const span = themeToggle.querySelector('span');
        if (span) {
            span.textContent = isDark ? 'Light Mode' : 'Dark Mode';
        }
    }
});
