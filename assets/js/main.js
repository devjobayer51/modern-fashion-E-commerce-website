// LOADER
window.addEventListener('load', function () {
    const loader = document.getElementById('vastraa-loader');
    if (!loader) return;
    setTimeout(() => {
        loader.classList.add('loaded');
        setTimeout(() => {
            loader.style.display = 'none';
        }, 300);
    }, 500);
});

// BACK TO TOP
document.addEventListener('DOMContentLoaded', function () {
    const backToTop = document.getElementById('backToTop');
    const progressPath = document.querySelector('.progress-circle path');
    if (!backToTop || !progressPath) return;
    const pathLength = progressPath.getTotalLength();
    // Set initial stroke dash properties
    progressPath.style.strokeDasharray = `${pathLength} ${pathLength}`;
    progressPath.style.transition = 'stroke-dashoffset 10ms linear';
    const updateProgress = () => {
        const scroll = window.pageYOffset;
        const height = document.documentElement.scrollHeight - window.innerHeight;
        const progress = pathLength - (scroll * pathLength / height);
        progressPath.style.strokeDashoffset = progress;
        // Show/Hide button based on scroll position
        if (scroll > 300) {
            backToTop.classList.add('active');
        } else {
            backToTop.classList.remove('active');
        }
    };
    // Click to scroll top
    backToTop.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    let isScrollTicking = false;
    window.addEventListener('scroll', () => {
        if (isScrollTicking) return;
        isScrollTicking = true;
        window.requestAnimationFrame(() => {
            updateProgress();
            isScrollTicking = false;
        });
    }, { passive: true });
    updateProgress(); // Initial call
});

// Initialize AOS - Animation On Scroll
AOS.init({
    duration: 900,
    once: true,
    offset: 100,
    easing: 'ease-in-out-cubic',
    delay: 0,
    mirror: false,
    anchorPlacement: 'top-bottom',
    disableMutationObserver: true
});

let aosResizeTimer;
window.addEventListener('resize', () => {
    clearTimeout(aosResizeTimer);
    aosResizeTimer = setTimeout(() => {
        AOS.refresh();
    }, 150);
}, { passive: true });

const SLIDER_AUTOPLAY_DELAY = 5000;
const sliderElement = document.querySelector('.hero-swiper');

if (sliderElement) {
    // Initialize Swiper
    new Swiper('.hero-swiper', {
        loop: false,
        autoplay: {
            delay: SLIDER_AUTOPLAY_DELAY,
            disableOnInteraction: false,
        },
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
            dynamicBullets: true,
        },
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
        },
        effect: 'fade',
        fadeEffect: {
            crossFade: true,
        },
        speed: 1200,
        spaceBetween: 0,
        keyboard: {
            enabled: true,
        },
        mousewheel: false,
        on: {
            init: function () {
                updateProgressBar();
            },
            slideChange: function () {
                updateProgressBar();
            },
        }
    });
}

// Progress Bar Animation
// Fills over the current autoplay delay for a consistent visual.
function updateProgressBar() {
    const progressBar = document.querySelector('.slider-progress');
    if (!progressBar) return;
    // reset
    progressBar.style.transition = 'none';
    progressBar.style.width = '0%';
    // force reflow so transition applies
    // eslint-disable-next-line no-unused-expressions
    progressBar.offsetHeight;
    progressBar.style.transition = `width ${SLIDER_AUTOPLAY_DELAY}ms linear`;
    progressBar.style.width = '100%';
}

// Add loading animation
window.addEventListener('load', () => {
    document.querySelectorAll('.slide-background').forEach(bg => {
        bg.classList.add('loading');
    });
});
function openQuickView(btn) {
    document.getElementById('quickViewModal').classList.add('show');
    document.body.style.overflow = 'hidden';
}
function closeQuickView() {
    document.getElementById('quickViewModal').classList.remove('show');
    document.body.style.overflow = '';
}
document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeQuickView();
});
// DEAL OF THE DAY COUNTDOWN TIMER
function startCountdown() {
    // Get all timer elements
    const daysEl = document.getElementById("days");
    const hoursEl = document.getElementById("hours");
    const minutesEl = document.getElementById("minutes");
    const secondsEl = document.getElementById("seconds");
    // Stop if any element is missing
    if (!daysEl || !hoursEl || !minutesEl || !secondsEl) {
        return;
    }
    // Current time
    const now = new Date().getTime();
    // Add 2 days
    const targetDate = now + (2 * 24 * 60 * 60 * 1000);
    const timer = setInterval(function () {
        const now = new Date().getTime();
        const distance = targetDate - now;
        // Time calculations
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor(
            (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
        );
        const minutes = Math.floor(
            (distance % (1000 * 60 * 60)) / (1000 * 60)
        );
        const seconds = Math.floor(
            (distance % (1000 * 60)) / 1000
        );
        // Update timer safely
        daysEl.innerText = days.toString().padStart(2, '0');
        hoursEl.innerText = hours.toString().padStart(2, '0');
        minutesEl.innerText = minutes.toString().padStart(2, '0');
        secondsEl.innerText = seconds.toString().padStart(2, '0');
        // Timer finished
        if (distance < 0) {
            clearInterval(timer);
            const countdownTimer = document.querySelector(".countdown-timer");
            if (countdownTimer) {
                countdownTimer.innerHTML =
                    "<h3 class='text-white'>DEAL EXPIRED</h3>";
            }
        }
    }, 1000);
}
// Initialize timer
document.addEventListener('DOMContentLoaded', function () {
    startCountdown();
    // Bootstrap Tooltips
    const tooltipTriggerList = [].slice.call(
        document.querySelectorAll('[data-bs-toggle="tooltip"]')
    );
    tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });
});
// TESTIMONIAL SLIDER
document.addEventListener('DOMContentLoaded', function () {
    if (document.querySelector('.testimonial-swiper')) {
        new Swiper('.testimonial-swiper', {
            loop: true,
            speed: 800,
            spaceBetween: 30,
            slidesPerView: 2,
            autoplay: {
                delay: 5000,
                disableOnInteraction: false,
            },
            pagination: {
                el: '.testimonial-pagination',
                clickable: true,
                type: 'bullets',
            },
            navigation: {
                nextEl: '.testimonial-next',
                prevEl: '.testimonial-prev',
            },
            keyboard: {
                enabled: true,
            },
            breakpoints: {
                0: {
                    slidesPerView: 1,
                    spaceBetween: 20,
                },
                768: {
                    slidesPerView: 1,
                    spaceBetween: 24,
                },
                992: {
                    slidesPerView: 2,
                    spaceBetween: 30,
                }
            }
        });
    }
});

// GRID / LIST VIEW TOGGLE
const gridBtn = document.getElementById('grid-view');
const listBtn = document.getElementById('list-view');
const productContainer = document.getElementById('product-container');

if (gridBtn && listBtn && productContainer) {
    gridBtn.addEventListener('click', () => {
        gridBtn.classList.add('active');
        listBtn.classList.remove('active');
        productContainer.classList.remove('list-view');
    });

    listBtn.addEventListener('click', () => {
        listBtn.classList.add('active');
        gridBtn.classList.remove('active');
        productContainer.classList.add('list-view');
    });
}

// PRODUCT GALLERY SWAP
const thumbs = document.querySelectorAll('.thumb-item');
const mainDisplay = document.querySelector('.main-display');
thumbs.forEach(thumb => {
    thumb.addEventListener('click', function () {
        if (!mainDisplay || !mainDisplay.parentElement) return;
        // Remove active class from all
        thumbs.forEach(t => t.classList.remove('active'));
        // Add to clicked
        this.classList.add('active');
        // Update main image src
        const newSrc = this.querySelector('img').src;
        mainDisplay.src = newSrc;
        // Update Fancybox href if using zoom
        mainDisplay.parentElement.href = newSrc;
    });
});


// Show/Hide Card Details based on payment method
const paymentRadios = document.querySelectorAll('input[name="payment"]');
const cardDetails = document.getElementById('cardDetails');
function toggleCardDetails() {
    const checked = document.querySelector('input[name="payment"]:checked');
    if (!checked || !cardDetails) return;
    cardDetails.style.display = checked.value === 'card' ? 'block' : 'none';
}
paymentRadios.forEach(radio => {
    radio.addEventListener('change', toggleCardDetails);
});
// Initialize
toggleCardDetails();
// Format card number input
const cardNumberInput = document.getElementById('cardNumber');
if (cardNumberInput) {
    cardNumberInput.addEventListener('input', function (e) {
        let value = e.target.value.replace(/\s/g, '');
        let formattedValue = value.replace(/(.{4})/g, '$1 ').trim();
        e.target.value = formattedValue;
    });
}
// Format expiry date
const expiryInput = document.getElementById('expiry');
if (expiryInput) {
    expiryInput.addEventListener('input', function (e) {
        let value = e.target.value.replace(/\D/g, '');
        if (value.length >= 2) {
            value = value.slice(0, 2) + '/' + value.slice(2, 4);
        }
        e.target.value = value;
    });
}
// OTP AUTO-FORWARD LOGIC
document.addEventListener('DOMContentLoaded', function () {
    const inputs = document.querySelectorAll('.otp-field');
    inputs.forEach((input, index) => {
        // Handle typing
        input.addEventListener('keyup', function (e) {
            if (e.key >= 0 && e.key <= 9) {
                if (index < inputs.length - 1) {
                    inputs[index + 1].focus();
                }
            } else if (e.key === 'Backspace') {
                if (index > 0) {
                    inputs[index - 1].focus();
                }
            }
        });
        // Handle Paste (For mobile and desktop)
        input.addEventListener('paste', function (e) {
            e.preventDefault();
            const data = e.clipboardData.getData('text').slice(0, inputs.length).split('');
            data.forEach((char, i) => {
                if (inputs[i]) {
                    inputs[i].value = char;
                }
            });
            // Focus the last box after paste
            if (data.length > 0) {
                inputs[Math.min(data.length - 1, inputs.length - 1)].focus();
            }
        });
    });
});

// MOBILE MENU BODY SCROLL FIX
document.addEventListener('DOMContentLoaded', function () {
    const mobileMenu = document.getElementById('mobileMenu');
    if (mobileMenu) {
        mobileMenu.addEventListener('shown.bs.collapse', function () {
            document.body.classList.add('menu-open');
        });
        mobileMenu.addEventListener('hidden.bs.collapse', function () {
            document.body.classList.remove('menu-open');
        });
    }
});
// MOBILE MENU DYNAMIC POSITION FIX
document.addEventListener('DOMContentLoaded', function () {
    const header = document.querySelector('.header');
    if (!header) return;
    function handleHeaderCompact() {
        if (window.scrollY > 50) {
            header.classList.add('is-compact');
        } else {
            header.classList.remove('is-compact');
        }
    }
    window.addEventListener('scroll', handleHeaderCompact, { passive: true });
    handleHeaderCompact();
});