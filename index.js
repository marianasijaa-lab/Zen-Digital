const $ = (name) => document.querySelector(name);
const $$ = (name) => document.querySelectorAll(name);

// Scroll to top
const topBtn = $(".to-top");
window.addEventListener("scroll", () => {
    topBtn.classList.toggle("apparent", window.scrollY > 300);
});
topBtn.addEventListener("click", () => window.scrollTo(0, 0));

// Page navigation
const pages = $$(".page");
const navLinks = $$(".nav-link");

navLinks.forEach(link => {
    link.addEventListener("click", (e) => {
        e.preventDefault();
        const pageId = link.getAttribute("data-page");
        
        pages.forEach(page => page.classList.toggle("active", page.id === pageId));
        
        window.scrollTo(0, 0);
    });
});

// Dark mode
const switchMode = $("#switch-mode");
switchMode.addEventListener("click", () => {
    document.body.classList.toggle("dark-theme");
    const icon = switchMode.querySelector("i");
    icon.classList.toggle("fa-moon", !document.body.classList.contains("dark-theme"));
    icon.classList.toggle("fa-sun", document.body.classList.contains("dark-theme"));
});

// Mobile menu
const mobileMenu = $("#mobile-menu");
const mobileNav = $(".mobile-nav");

mobileMenu.addEventListener("click", () => {
    mobileNav.classList.toggle("active");
    const icon = mobileMenu.querySelector("i");
    icon.classList.toggle("fa-bars", !mobileNav.classList.contains("active"));
    icon.classList.toggle("fa-times", mobileNav.classList.contains("active"));
});

// Close mobile menu when clicking links
const MobileNav=$$(".mobile-nav a");
MobileNav.forEach(link => {
    link.addEventListener("click", () => {
        mobileNav.classList.remove("active");
        mobileMenu.querySelector("i").classList.replace("fa-times", "fa-bars");
    });
});

// Slider
const slides = [
    { text: "Working with Zen Digital transformed our online presence...", author: "Sarah Johnson, Marketing Director" },
    { text: "The team delivered exactly what we needed...", author: "Michael Chen, Startup Founder" },
    { text: "Their attention to detail and creative approach...", author: "Emily Rodriguez, Business Owner" }
];

const sliderContainer = $(".slider-container");
const dotsContainer = $(".dots-container");

slides.forEach((slide, i) => {
    sliderContainer.innerHTML += `
        <div class="slide ${i===0?"active":""}" data-index="${i}">
            <p class="text">${slide.text}</p>
            <p class="author">${slide.author}</p>
        </div>`;
    
    dotsContainer.innerHTML += `<div class="dot ${i===0?"active":""}" data-index="${i}"></div>`;
});

// Slider navigation
const Dot=$$(".dot");
const Slide= $$(".slide");
Dot.forEach(dot => {
    dot.addEventListener("click", (e) => {
        const index = e.target.getAttribute("data-index");
        
        Dot.forEach(d => d.classList.remove("active"));
       Slide.forEach(s => s.classList.remove("active"));
        
        e.target.classList.add("active");
        Slide [index].classList.add("active");
    });
});

// Contact form
const contactForm=$("#contact-us");
contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = $("#name").value;
    const email = $("#email").value;
    const service = $("#service").value;
    
   alert(`Thank you, ${name}! Your message has been received. We'll contact you at ${email} about ${service} services.`);
            
            // Reset form
            contactForm.reset();
        });
// Delete portfolio items
const deleteBtn=$$(".delete-btn");
deleteBtn.forEach(btn => {
    btn.addEventListener("click", (e) => {
        e.preventDefault();
        e.target.closest(".portfolio-item").remove();
    });
});