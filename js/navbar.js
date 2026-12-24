const navbar = document.querySelector('.navbar');
const fadeRange = 1000;
const minOpacity = 0.6;
const navlinks = document.querySelector('.nav-links');

function updateNavbarOpacity() {
    const scrollTop = window.scrollY;
    let opacity = 1 - (scrollTop / fadeRange);
    opacity = Math.max(opacity, minOpacity);
    navbar.style.background = `linear-gradient(to bottom, rgba(255, 255, 255, ${opacity}), rgba(255, 255, 255, ${opacity}))`;
}

window.addEventListener('scroll', updateNavbarOpacity);

const hamburger = document.getElementById('hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
});