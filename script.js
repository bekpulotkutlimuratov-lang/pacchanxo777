let navbar = document.querySelector('.navbar');
let menuBtn = document.querySelector('#menu-btn');

menuBtn.onclick = () =>{
    navbar.classList.toggle('active');
}
let searchForm = document.querySelector('.search-form');
let searchBtn = document.querySelector('.fa-search');

searchBtn.onclick = () =>{
    searchForm.classList.toggle('active');
}
let cart = document.querySelector('.shopping-cart');
let cartBtn = document.querySelector('.fa-shopping-cart');

cartBtn.onclick = () =>{
    cart.classList.toggle('active');
}
document.addEventListener("DOMContentLoaded", () => {
    const menuBtn = document.querySelector('#menu-btn');
    const navbar = document.querySelector('.navbar');

    if(menuBtn && navbar){
        menuBtn.addEventListener('click', () => {
            navbar.classList.toggle('active');
        });
    }
});
// Scroll animation
const faders = document.querySelectorAll('.fade-up');

const appearOptions = {
    threshold: 0.2
};

const appearOnScroll = new IntersectionObserver(function(entries, observer){
    entries.forEach(entry => {
        if(!entry.isIntersecting) return;
        entry.target.classList.add('show');
        observer.unobserve(entry.target);
    });
}, appearOptions);

faders.forEach(fader => {
    appearOnScroll.observe(fader);
});
const navbarLinks = document.querySelectorAll('.navbar a');

navbarLinks.forEach(link => {
    link.addEventListener('click', e => {
        e.preventDefault();
        const target = document.querySelector(link.getAttribute('href'));
        const headerOffset = 80; // header balandligi
        const elementPosition = target.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
        });
    });
});
// NAVBAR SMOOTH SCROLL + HEADER OFFSET
const navbarLink = document.querySelectorAll('.navbar a');

navbarLinks.forEach(link => {
    link.addEventListener('click', e => {
        e.preventDefault(); // default linkni to‘xtatamiz
        const target = document.querySelector(link.getAttribute('href')); // section id
        const headerOffset = 80; // header balandligi (px)
        const elementPosition = target.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
        });
    });
});




