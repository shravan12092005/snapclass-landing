// Enhanced interactions for SnapClass
document.addEventListener('DOMContentLoaded', () => {
    // Scroll Reveal for Feature Cards and Flow Steps
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                revealObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe elements — initial hidden styles are defined in CSS
    const revealElements = document.querySelectorAll('.feature-card, .flow-step');
    revealElements.forEach(el => {
        revealObserver.observe(el);
    });
});
