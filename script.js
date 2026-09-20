const commands = [
    'kodari edit src/App.js --ai "aggiungi dark mode"',
    'kodari edit --ai "crea componente Login"',
    'kodari run --port 3000',
    'kodari test --watch',
    'kodari deploy --prod',
    'kodari --help',
];

let cmdIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typingEl = document.getElementById('typing-cmd');

function typeCommand() {
    const current = commands[cmdIndex];

    if (isDeleting) {
        charIndex--;
        typingEl.textContent = current.substring(0, charIndex) + '\u2588';
    } else {
        charIndex++;
        typingEl.textContent = current.substring(0, charIndex) + '\u2588';
    }

    let delay = isDeleting ? 30 : 60 + Math.random() * 40;

    if (!isDeleting && charIndex === current.length) {
        delay = 2000;
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        cmdIndex = (cmdIndex + 1) % commands.length;
        delay = 500;
    }

    setTimeout(typeCommand, delay);
}

setTimeout(typeCommand, 1000);

const observer = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    },
    { threshold: 0.1 }
);

document.querySelectorAll('.feature-card, .step, .download-btn').forEach((el) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.5s, transform 0.5s';
    observer.observe(el);
});

document.querySelectorAll('.feature-card, .step, .download-btn').forEach((el, i) => {
    el.style.transitionDelay = `${i * 0.05}s`;
});

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

let lastScroll = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    const current = window.scrollY;
    if (current > 100) {
        navbar.style.borderBottomColor = 'rgba(255, 255, 255, 0.08)';
    } else {
        navbar.style.borderBottomColor = 'rgba(255, 255, 255, 0.04)';
    }
    lastScroll = current;
});
