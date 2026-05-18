document.addEventListener('DOMContentLoaded', () => {

    AOS.init({
        duration: 1000,
        easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
        once: true,
        offset: 80
    });

    const header = document.getElementById('header');

    const triggerHeight = 150;


    window.addEventListener('scroll', () => {

        if (window.scrollY > triggerHeight) {
            header.classList.add('fixed');
        } else {
            header.classList.remove('fixed');
        }

    });

    const hamburger = document.getElementById("hamburger");
    const navMenu = document.getElementById("navMenu");
    const closeMenu = document.getElementById("closeMenu");

    function openMenu() {
        navMenu.classList.add("active");
        closeMenu.classList.add("active");
        document.body.style.overflow = "hidden";
    }

    function closeNav() {
        navMenu.classList.remove("active");
        closeMenu.classList.remove("active");
        document.body.style.overflow = "";
    }

    hamburger.addEventListener("click", openMenu);
    closeMenu.addEventListener("click", closeNav);

    document.querySelectorAll(".nav-items a").forEach(link => {
        link.addEventListener("click", closeNav);
    });

    function initTestimonialsCarousel() {
        const slides = document.querySelectorAll('.testimonial-slide');
        const dots = document.querySelectorAll('.nav-dots .dot');
        const prevBtn = document.querySelector('.nav-btn.prev');
        const nextBtn = document.querySelector('.nav-btn.next');
        const carousel = document.querySelector('.testimonials-carousel');

        let currentIndex = 0;
        let autoPlayInterval;
        let isHovering = false;
        function updateSlide(index) {
            const track = document.querySelector('.carousel-slides');
            track.style.transform = `translateX(-${index * 100}%)`;

            slides.forEach((slide, i) => {
                slide.classList.toggle('active', i === index);
            });

            dots.forEach((dot, i) => {
                dot.classList.toggle('active', i === index);
            });
        }

        function resetAutoPlay() {
            if (!isHovering) {
                stopAutoPlay();
                startAutoPlay();
            }
        }

        function nextSlide() {
            currentIndex = (currentIndex + 1) % slides.length;
            updateSlide(currentIndex);
            resetAutoPlay();
        }

        function prevSlide() {
            currentIndex = (currentIndex - 1 + slides.length) % slides.length;
            updateSlide(currentIndex);
            resetAutoPlay();
        }

        dots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                currentIndex = index;
                updateSlide(index);
                resetAutoPlay();
            });
        });
        function startAutoPlay() {
            autoPlayInterval = setInterval(nextSlide, 4000);
        }

        function stopAutoPlay() {
            clearInterval(autoPlayInterval);
        }

        nextBtn.addEventListener('click', nextSlide);
        prevBtn.addEventListener('click', prevSlide);


        carousel.addEventListener('mouseenter', () => {
            isHovering = true;
            stopAutoPlay();
        });

        carousel.addEventListener('mouseleave', () => {
            isHovering = false;
            startAutoPlay();
        });

        let startX = 0;
        carousel.addEventListener('touchstart', (e) => {
            startX = e.touches[0].clientX;
        });

        carousel.addEventListener('touchend', (e) => {
            const endX = e.changedTouches[0].clientX;
            const diff = startX - endX;
            if (Math.abs(diff) > 50) {
                if (diff > 0) {
                    nextSlide();
                } else {
                    prevSlide();
                }
            }
        });

        updateSlide(0);
        startAutoPlay();
    }

    if (document.querySelector('.testimonials-section')) {
        initTestimonialsCarousel();
    }
});


document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('newsletter-form');
    const emailInput = document.getElementById('newsletter-input');
    const feedbackMsg = document.getElementById('newsletter-feedback');

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (form) {
        form.addEventListener('submit', function (e) {
            e.preventDefault();

            const emailValue = emailInput.value.trim();

            if (!emailValue) {
                showFeedback('Please enter an email address.', 'error');
                return;
            }

            if (!emailRegex.test(emailValue)) {
                showFeedback('Please enter a valid email address.', 'error');
                return;
            }
            window.location.href = '404page.html'
            emailInput.value = '';

            setTimeout(() => {
                feedbackMsg.classList.remove('show');
            }, 4000);
        });

        emailInput.addEventListener('input', () => {
            emailInput.classList.remove('error-state');
            feedbackMsg.classList.remove('show');
        });
    }

    function showFeedback(message, type) {
        feedbackMsg.textContent = message;

        feedbackMsg.className = 'form-feedback show';
        feedbackMsg.classList.add(type);

        if (type === 'error') {
            emailInput.classList.add('error-state');
        } else {
            emailInput.classList.remove('error-state');
        }
    }
});

document.addEventListener('DOMContentLoaded', () => {

    const lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        direction: 'vertical',
        gestureDirection: 'vertical',
        smooth: true,
        mouseMultiplier: 1,
        smoothTouch: false,
        touchMultiplier: 2,
        infinite: false,
    });

    function raf(time) {
        lenis.raf(time);
        requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

});