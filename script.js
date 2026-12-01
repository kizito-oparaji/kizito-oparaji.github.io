const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('nav ul');

function setMenu(open) {
    navLinks.classList.toggle('active', open);
    menuToggle.classList.toggle('active', open);
    menuToggle.setAttribute('aria-expanded', String(open));
}

menuToggle.addEventListener('click', () => {
    setMenu(!navLinks.classList.contains('active'));
});

// Close the menu automatically when a link is clicked
document.querySelectorAll('nav ul li a').forEach(link => {
    link.addEventListener('click', () => setMenu(false));
});

// Close the menu with the Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') setMenu(false);
});
