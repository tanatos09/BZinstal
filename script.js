// Mobile Menu Toggle
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');

navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// Close mobile menu when a link is clicked
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});

// Navbar scroll effect
const nav = document.querySelector('nav');

window.addEventListener('scroll', () => {
    if (window.scrollY > 0) {
        nav.classList.add('scrolled');
    } else {
        nav.classList.remove('scrolled');
    }
});

// Smooth anchor link scrolling and form handling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        
        // Skip form submission button
        if (href === '#' || this.closest('form')) {
            return;
        }
        
        const target = document.querySelector(href);
        if (target) {
            e.preventDefault();
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Contact Form Handler
const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('form-message');
const submitBtn = document.getElementById('submit-btn');
const submitText = document.getElementById('submit-text');
const submitSpinner = document.getElementById('submit-spinner');

if (contactForm) {
    contactForm.addEventListener('submit', async function (e) {
        e.preventDefault();
        
        const formData = new FormData(this);
        const formAction = this.getAttribute('action');
        
        try {
            // Show loading state
            if (submitBtn) {
                submitBtn.disabled = true;
            }
            if (submitText) {
                submitText.textContent = 'Odosielame...';
            }
            if (submitSpinner) {
                submitSpinner.style.display = 'inline-block';
            }
            if (formMessage) {
                formMessage.style.display = 'none';
            }
            
            const response = await fetch(formAction, {
                method: 'POST',
                body: formData,
                headers: {
                    'Accept': 'application/json'
                }
            });
            
            if (response.ok) {
                // Success - display success message
                if (formMessage) {
                    formMessage.textContent = '✓ Vaša ponuka bola úspešne odoslaná. Čoskoro sa vám ozveme!';
                    formMessage.style.background = '#d4edda';
                    formMessage.style.color = '#155724';
                    formMessage.style.border = '1px solid #c3e6cb';
                    formMessage.style.display = 'block';
                }
                
                // Reset form
                contactForm.reset();
                
                if (submitText) {
                    submitText.textContent = 'Odoslať ponuku';
                }
                
                // Scroll to message
                setTimeout(() => {
                    if (formMessage) {
                        formMessage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                    }
                }, 100);
            } else {
                throw new Error('Form submission failed');
            }
        } catch (error) {
            // Show error message
            if (formMessage) {
                formMessage.textContent = '✗ Chyba pri odosielaní. Prosím skúste neskôr alebo nás kontaktujte priamo.';
                formMessage.style.background = '#f8d7da';
                formMessage.style.color = '#721c24';
                formMessage.style.border = '1px solid #f5c6cb';
                formMessage.style.display = 'block';
            }
            console.error('Form submission error:', error);
        } finally {
            // Reset button state
            if (submitBtn) {
                submitBtn.disabled = false;
            }
            if (submitSpinner) {
                submitSpinner.style.display = 'none';
            }
        }
    });
}
