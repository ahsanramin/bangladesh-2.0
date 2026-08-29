// PRELOADER
window.addEventListener('load', () => {
    const preloader = document.getElementById('preloader');
    if (preloader) { preloader.style.display = 'none'; }
});

// THEME TOGGLE (DARK = GREEN BG, LIGHT = RED BG)
const themeToggle = document.getElementById('theme-toggle');
const html = document.documentElement;

const applyTheme = (theme) => {
    html.setAttribute('data-theme', theme);
    themeToggle.innerHTML = theme === 'dark' ? '<i class="fa-solid fa-sun"></i>' : '<i class="fa-solid fa-moon"></i>';
    localStorage.setItem('theme', theme);
};
applyTheme(localStorage.getItem('theme') || 'dark');

themeToggle.addEventListener('click', () => {
    applyTheme(html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
});

// MOBILE MENU
const btn = document.getElementById('mobile-menu-btn');
const navLinks = document.getElementById('nav-links');
btn.addEventListener('click', () => navLinks.classList.toggle('show'));

// CURSOR GLOW
const cursor = document.getElementById('cursor-glow');
document.addEventListener('mousemove', e => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
});

// TYPEWRITER EFFECT
const typing = document.querySelector('.typewriter');
if(typing){
    const text = typing.getAttribute('data-text');
    let i = 0;
    const type = () => {
        if(i < text.length){ typing.textContent += text.charAt(i); i++; setTimeout(type, 50); }
    };
    type();
}

// NUMBER COUNTERS
const counters = document.querySelectorAll('.counter');
counters.forEach(counter => {
    const target = +counter.getAttribute('data-target');
    let current = 0;
    const increment = target / 50;
    const update = () => {
        if (current < target) { current += increment; counter.innerText = Math.ceil(current); setTimeout(update, 30); }
        else counter.innerText = target;
    };
    update();
});

// SCROLL REVEAL ANIMATIONS
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if(entry.isIntersecting) entry.target.classList.add('active');
    });
}, { threshold: 0.1 });
document.querySelectorAll('.sections, .glass-panel, .section-title').forEach(el => {
    el.classList.add('reveal');
    revealObserver.observe(el);
});