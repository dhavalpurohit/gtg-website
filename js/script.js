document.addEventListener('DOMContentLoaded', () => {
    initSubscriptionLogic();
    initAccordion();
    initCounters();
    initMobileMenu();
    initGallery();
    initSearchToggle();
    initScrollAnimations();
});

// --- Search Toggle Logic ---
function initSearchToggle() {
    const searchBtn = document.querySelector('.search-btn');
    const searchContainer = document.querySelector('.search-container');
    const searchInput = document.querySelector('.search-input');
    const headerActions = document.querySelector('.header-actions');

    if (searchBtn && searchContainer) {
        searchBtn.addEventListener('click', (e) => {
            e.preventDefault();
            const isActive = searchContainer.classList.toggle('active');

            // Toggle container class for button hiding
            if (headerActions) {
                headerActions.classList.toggle('search-mode', isActive);
            }

            if (isActive) {
                searchInput.focus();
            } else {
                searchInput.blur();
                searchInput.value = '';
            }
        });

        // Close when clicking outside
        document.addEventListener('click', (e) => {
            if (!searchContainer.contains(e.target) && !searchBtn.contains(e.target)) {
                searchContainer.classList.remove('active');
                if (headerActions) headerActions.classList.remove('search-mode');
            }
        });
    }
}

// --- Scroll Animations ---
function initScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, { threshold: 0.1 });

    // Select elements to animate
    const animatedElements = document.querySelectorAll('.hero-content, .product-section, .collection-section, .stats-section, .comparison-section');

    animatedElements.forEach((el) => {
        el.classList.add('reveal');
        observer.observe(el);
    });
}

// --- Gallery Logic (Fixed Arrows) ---
// --- Gallery Logic (Fixed Arrows & Dots) ---
function initGallery() {
    const thumbnails = document.querySelectorAll('.thumb');
    const dots = document.querySelectorAll('.dot');
    const mainImg = document.querySelector('.main-img');
    const prevBtn = document.querySelector('.gallery-arrow.prev');
    const nextBtn = document.querySelector('.gallery-arrow.next');

    // If no main image, skip
    if (!mainImg) return;

    // Use thumbnails count as source of truth for total images
    const totalImages = thumbnails.length;
    let currentIndex = 0;

    function updateGallery(index) {
        // Update Thumbnails
        thumbnails.forEach(t => t.classList.remove('active'));
        if (thumbnails[index]) thumbnails[index].classList.add('active');

        // Update Dots
        dots.forEach((d, i) => {
            d.classList.toggle('active', i === index % dots.length);
        });

        // Update Main Image Source
        if (thumbnails[index] && thumbnails[index].src) {
            mainImg.src = thumbnails[index].src;
        }

        // Animation effect
        mainImg.style.opacity = 0;
        setTimeout(() => {
            mainImg.style.opacity = 1;
        }, 150);
    }

    // Thumbnail Clicks
    thumbnails.forEach((thumb, index) => {
        thumb.addEventListener('click', () => {
            currentIndex = index;
            updateGallery(currentIndex);
        });
    });

    // Dot Clicks
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            currentIndex = index;
            updateGallery(currentIndex);
        });
    });

    // Arrow Clicks
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            currentIndex--;
            if (currentIndex < 0) {
                currentIndex = totalImages - 1;
            }
            updateGallery(currentIndex);
        });
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            currentIndex++;
            if (currentIndex >= totalImages) {
                currentIndex = 0;
            }
            updateGallery(currentIndex);
        });
    }
}

// --- Subscription Logic ---
function initSubscriptionLogic() {
    const singleSubOption = document.getElementById('single-sub-option');
    const doubleSubOption = document.getElementById('double-sub-option');
    const singleSubDetails = singleSubOption ? singleSubOption.querySelector('.sub-details') : null;
    const doubleSubDetails = doubleSubOption ? doubleSubOption.querySelector('.sub-details') : null;
    const addToCartBtn = document.querySelector('.add-to-cart-action');

    if (!singleSubOption || !doubleSubOption) return;

    // Radio inputs
    const purchaseRadios = document.querySelectorAll('input[name="purchaseType"]');

    function updateState() {
        // Find which is checked
        const selectedRadio = document.querySelector('input[name="purchaseType"]:checked');
        if (!selectedRadio) return;

        const selected = selectedRadio.value;

        // Reset classes
        singleSubOption.classList.remove('active');
        doubleSubOption.classList.remove('active');

        if (singleSubDetails) singleSubDetails.classList.add('hidden');
        if (doubleSubDetails) doubleSubDetails.classList.add('hidden');

        let price = '$0.00';

        if (selected === 'single') {
            singleSubOption.classList.add('active');
            if (singleSubDetails) singleSubDetails.classList.remove('hidden');
            price = '$33.00';
        } else if (selected === 'double') {
            doubleSubOption.classList.add('active');
            if (doubleSubDetails) doubleSubDetails.classList.remove('hidden');
            price = '$180.00';
        }

        if (addToCartBtn) {
            addToCartBtn.textContent = `Add to Cart - ${price}`;
        }
    }

    // Add click listeners to container headers
    singleSubOption.querySelector('.sub-header').addEventListener('click', () => {
        const radio = singleSubOption.querySelector('input[type="radio"]');
        if (radio) {
            radio.checked = true;
            updateState();
        }
    });

    doubleSubOption.querySelector('.sub-header').addEventListener('click', () => {
        const radio = doubleSubOption.querySelector('input[type="radio"]');
        if (radio) {
            radio.checked = true;
            updateState();
        }
    });

    // Also listen for direct changes
    purchaseRadios.forEach(radio => radio.addEventListener('change', updateState));

    updateState();
}

// --- Accordion Logic ---
function initAccordion() {
    const items = document.querySelectorAll('.accordion-item');

    items.forEach(item => {
        const header = item.querySelector('.accordion-header');
        header.addEventListener('click', () => {
            const isActive = item.classList.contains('active');

            items.forEach(i => {
                i.classList.remove('active');
                i.querySelector('.toggle-icon').textContent = '+';
            });

            if (!isActive) {
                item.classList.add('active');
                item.querySelector('.toggle-icon').textContent = '-';
            }
        });
    });
}

// --- Number Counter Animation ---
function initCounters() {
    const counters = document.querySelectorAll('.counter');
    const speed = 200;

    const animateCounters = () => {
        counters.forEach(counter => {
            const updateCount = () => {
                const target = +counter.getAttribute('data-target');
                const text = counter.innerText.replace('%', '');
                let count = +text;
                if (isNaN(count)) count = 0;

                const inc = target / speed;

                if (count < target) {
                    counter.innerText = Math.ceil(count + inc) + '%';
                    setTimeout(updateCount, 20);
                } else {
                    counter.innerText = target + '%';
                }
            };
            updateCount();
        });
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounters();
                observer.disconnect();
            }
        });
    }, { threshold: 0.5 });

    const section = document.querySelector('.stats-section');
    if (section) {
        observer.observe(section);
    }
}

// --- Mobile Menu ---
function initMobileMenu() {
    const hamburger = document.querySelector('.hamburger-menu');
    const navContent = document.querySelector('.nav-content');
    const closeBtn = document.querySelector('.mobile-menu-close');

    if (hamburger && navContent) {
        hamburger.addEventListener('click', () => {
            navContent.classList.toggle('active');
            hamburger.classList.toggle('open');
        });
    }

    if (closeBtn && navContent) {
        closeBtn.addEventListener('click', () => {
            navContent.classList.remove('active');
            if (hamburger) hamburger.classList.remove('open');
        });
    }

    // Close on overlay click (if we had an overlay, or click outside)
    document.addEventListener('click', (e) => {
        if (navContent.classList.contains('active') &&
            !navContent.contains(e.target) &&
            !hamburger.contains(e.target)) {
            navContent.classList.remove('active');
            if (hamburger) hamburger.classList.remove('open');
        }
    });
}
