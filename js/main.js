// Parallax effect
window.addEventListener('scroll', () => {
    const parallax = document.querySelector('.parallax-bg');
    const scrolled = window.pageYOffset;
    parallax.style.transform = `translateY(${scrolled * 0.5}px)`;
});

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// CTA button animation
const ctaButton = document.getElementById('ctaButton');
ctaButton.addEventListener('click', () => {
    ctaButton.style.transform = 'scale(0.95)';
    setTimeout(() => {
        ctaButton.style.transform = 'scale(1)';
    }, 200);
});

// Feature card hover effect
const featureCards = document.querySelectorAll('.feature-card');
featureCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.backgroundColor = '#f8fafc';
    });
    card.addEventListener('mouseleave', () => {
        card.style.backgroundColor = 'white';
    });
});

// Hero content parallax effect
const heroContent = document.querySelector('.hero-content');
window.addEventListener('mousemove', (e) => {
    const mouseX = e.clientX / window.innerWidth - 0.5;
    const mouseY = e.clientY / window.innerHeight - 0.5;
    heroContent.style.transform = `translate(${mouseX * 20}px, ${mouseY * 20}px)`;
});