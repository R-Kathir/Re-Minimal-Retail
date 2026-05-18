document.addEventListener('DOMContentLoaded', () => {


    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    const faqQuestions = document.querySelectorAll('.faq-question');
    faqQuestions.forEach(question => {
        question.addEventListener('click', () => {
            const item = question.parentElement;
            const answer = item.querySelector('.faq-answer');
            const isActive = item.classList.contains('active');

            document.querySelectorAll('.faq-item').forEach(otherItem => {
                otherItem.classList.remove('active');
                otherItem.querySelector('.faq-answer').style.maxHeight = '0';
                otherItem.querySelector('.faq-question').classList.remove('active');
            });

            if (!isActive) {
                item.classList.add('active');
                question.classList.add('active');
                answer.style.maxHeight = answer.scrollHeight + 'px';
            }
        });
    });

    const contactForm = document.getElementById('contactForm');
    const formGroups = document.querySelectorAll('.form-group');
    const newsletterForm = document.getElementById('newsletterForm');

    function showError(input, message) {
        const group = input.closest('.form-group');
        group.classList.add('error');
        group.classList.remove('success');
        let errorMsg = group.querySelector('.error-message');
        if (!errorMsg) {
            errorMsg = document.createElement('div');
            errorMsg.className = 'error-message';
            group.appendChild(errorMsg);
        }
        errorMsg.textContent = message;
        errorMsg.style.display = 'block';
    }

    function showSuccess(input) {
        const group = input.closest('.form-group');
        group.classList.add('success');
        group.classList.remove('error');
        const errorMsg = group.querySelector('.error-message');
        if (errorMsg) errorMsg.style.display = 'none';
    }

    function validateEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }

    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        formGroups.forEach(group => {
            group.classList.remove('error', 'success');
            const errorMsg = group.querySelector('.error-message');
            if (errorMsg) errorMsg.style.display = 'none';
        });

        const formData = new FormData(contactForm);
        const data = Object.fromEntries(formData);

        let isValid = true;

        if (!data.name || data.name.length < 2) {
            showError(contactForm.name, 'Name must be at least 2 characters');
            isValid = false;
        } else {
            showSuccess(contactForm.name);
        }

        if (!validateEmail(data.email)) {
            showError(contactForm.email, 'Please enter a valid email');
            isValid = false;
        } else {
            showSuccess(contactForm.email);
        }

        if (!data.subject) {
            showError(contactForm.subject, 'Please select a subject');
            isValid = false;
        } else {
            showSuccess(contactForm.subject);
        }

        if (!data.message || data.message.length < 10) {
            showError(contactForm.message, 'Message must be at least 10 characters');
            isValid = false;
        } else {
            showSuccess(contactForm.message);
        }

        if (isValid) {
            contactForm.querySelector('button[type="submit"]').textContent = 'Sending...';
            contactForm.querySelector('button[type="submit"]').disabled = true;

            setTimeout(() => {
                window.location.href = '404page.html'
            }, 1000);
        }
    });

    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = newsletterForm.querySelector('input[type="email"]').value;

        if (validateEmail(email)) {
            showNotification('Subscribed! Welcome to the family.', 'success');
            newsletterForm.reset();
        } else {
            showNotification('Please enter a valid email address.', 'error');
        }
    });

    document.querySelectorAll('.social-link').forEach(link => {
        link.addEventListener('mouseenter', () => {
            link.style.transform = 'translateY(-10px) scale(1.02)';
        });
        link.addEventListener('mouseleave', () => {
            link.style.transform = 'translateY(0) scale(1)';
        });
    });

    document.querySelectorAll('.value-card').forEach((card, index) => {
        card.style.transitionDelay = `${index * 0.1}s`;
    });

    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const heroImage = document.querySelector('.contact-hero .hero-image');
        if (heroImage) {
            heroImage.style.transform = `translateY(${scrolled * 0.5}px)`;
        }
    });

    document.querySelectorAll('.form-group input, .form-group select, .form-group textarea').forEach(input => {
        input.addEventListener('focus', () => {
            input.parentElement.style.transform = 'translateY(-2px)';
        });
        input.addEventListener('blur', () => {
            input.parentElement.style.transform = 'translateY(0)';
        });
    });

    function showNotification(message, type = 'success') {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.textContent = message;
        document.body.appendChild(notification);

        setTimeout(() => notification.classList.add('show'), 100);
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => document.body.removeChild(notification), 300);
        }, 3000);
    }
});

const style = document.createElement('style');
style.textContent = `
    .notification {
        position: fixed;
        top: 140px;
        right: 20px;
        padding: 1rem 1.5rem;
        border-radius: 12px;
        color: white;
        font-weight: 500;
        font-family: var(--font-body);
        transform: translateX(400px);
        z-index: 10001;
        box-shadow: var(--shadow-lg);
        transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
    }
    .notification-success { background: var(--color-action); }
    .notification-error { background: #dc2626; }
    .notification.show { transform: translateX(0); }
`;
document.head.appendChild(style);

