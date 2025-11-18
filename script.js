// Fade-in animation for all major sections
window.addEventListener('DOMContentLoaded', function() {
    const fadeSections = document.querySelectorAll('.section, .hero, .testimonial');
    fadeSections.forEach((el, i) => {
        el.classList.add('fade-in');
        setTimeout(() => {
            el.classList.add('visible');
        }, 300 + i * 200);
    });
});
