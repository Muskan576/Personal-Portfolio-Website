// Smooth scroll for navigation
document.querySelectorAll('nav a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        target.scrollIntoView({ behavior: 'smooth' });
    });
});

// Fade-in animation on scroll
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('section').forEach(section => {
    observer.observe(section);
});

// Enhanced contact form with validation and message
document.getElementById('contact-form').addEventListener('submit', function(e) {
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();
    const messageEl = document.getElementById('form-message');
    
    if (!name || !email || !message) {
        messageEl.textContent = 'Please fill in all fields.';
        messageEl.style.color = 'red';
        return;
    }
    
    if (!/\S+@\S+\.\S+/.test(email)) {
        messageEl.textContent = 'Please enter a valid email.';
        messageEl.style.color = 'red';
        return;
    }
    
    // Simulate form submission (replace with real backend if needed)
    messageEl.textContent = 'Thank you for your message, ' + name + '! I\'ll get back to you soon.';
    messageEl.style.color = 'green';
    document.getElementById('contact-form').reset();
});