/**
 * Get Smart Hair Saloon - Custom Vanilla JS Engine
 * Business Number: +92 345 3602565
 * Google Map Coordinates: Auto Bahn Road, Hyderabad
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Initialize Lucide Vector Icons
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }

    // 2. Select Core Elements
    const header = document.getElementById('main-header');
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenuDrawer = document.getElementById('mobile-menu-drawer');
    const menuIcon = document.getElementById('menu-icon');
    const backToTopBtn = document.getElementById('back-to-top');
    const bookingForm = document.getElementById('booking-form');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section');

    // 3. Scroll Event Listeners for Header, Nav Active States, and Back To Top
    window.addEventListener('scroll', () => {
        const scrollPos = window.scrollY;

        // Sticky Header Transition
        if (scrollPos > 50) {
            header.classList.add('header-scrolled');
        } else {
            header.classList.remove('header-scrolled');
        }

        // Back To Top Button visibility
        if (scrollPos > 400) {
            backToTopBtn.classList.remove('opacity-0', 'pointer-events-none');
        } else {
            backToTopBtn.classList.add('opacity-0', 'pointer-events-none');
        }

        // Active Link Highlighting
        let currentSectionId = 'home';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 150; // Offset for header clearance
            const sectionHeight = section.offsetHeight;
            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    });

    // 4. Mobile Navigation Drawer Action
    let isMenuOpen = false;
    mobileMenuBtn.addEventListener('click', () => {
        isMenuOpen = !isMenuOpen;
        if (isMenuOpen) {
            // Open drawer
            mobileMenuDrawer.classList.remove('translate-x-full');
            menuIcon.setAttribute('data-lucide', 'x');
        } else {
            // Close drawer
            mobileMenuDrawer.classList.add('translate-x-full');
            menuIcon.setAttribute('data-lucide', 'menu');
        }
        // Re-render only the menu icon to update Lucide's icon visual
        if (typeof lucide !== 'undefined') {
            lucide.createIcons({
                attrs: {
                    id: 'menu-icon'
                }
            });
        }
    });

    // Close mobile drawer when clicking on any mobile nav links
    const mobileLinks = document.querySelectorAll('.mobile-nav-link');
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenuDrawer.classList.add('translate-x-full');
            menuIcon.setAttribute('data-lucide', 'menu');
            isMenuOpen = false;
            if (typeof lucide !== 'undefined') {
                lucide.createIcons({
                    attrs: {
                        id: 'menu-icon'
                    }
                });
            }
        });
    });

    // 5. Back To Top Button smooth scrolling action
    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // 6. Scroll Reveal System using IntersectionObserver for high performance
    const revealItems = document.querySelectorAll('section, .service-card, .showcase-card, .bg-cardBg');
    
    // Setup observer
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                // Once revealed, don't need to observe anymore
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1, // Trigger when 10% of element is in viewport
        rootMargin: '0px 0px -50px 0px' // Slightly negative bottom margin for smoother transition entrance
    });

    // Apply observer and initial CSS state classes
    revealItems.forEach(item => {
        item.classList.add('reveal-item');
        revealObserver.observe(item);
    });

    // 7. Interactive Form Submission with Custom WhatsApp Hook (Instant Book)
    if (bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Retrieve Form Fields
            const name = document.getElementById('form-name').value.trim();
            const phone = document.getElementById('form-phone').value.trim();
            const service = document.getElementById('form-service').value;
            const date = document.getElementById('form-date').value;
            const time = document.getElementById('form-time').value;
            const message = document.getElementById('form-message').value.trim();

            if (!name || !phone || !service || !date || !time) {
                alert('Please fill in all required fields marked with *');
                return;
            }

            // Construct Beautiful WhatsApp Message
            let textMessage = `Hello Get Smart Hair Saloon, I would like to book an appointment.\n\n`;
            textMessage += `*APPOINTMENT BOOKING DETAILS*\n`;
            textMessage += `----------------------------------\n`;
            textMessage += `*Name:* ${name}\n`;
            textMessage += `*Phone / WhatsApp:* ${phone}\n`;
            textMessage += `*Requested Service:* ${service}\n`;
            textMessage += `*Preferred Date:* ${date}\n`;
            textMessage += `*Preferred Time:* ${time}\n`;
            
            if (message) {
                textMessage += `*Special Instructions:* ${message}\n`;
            }
            textMessage += `----------------------------------\n`;
            textMessage += `Please confirm my booking slot. Thank you!`;

            // Encode message for URL
            const encodedText = encodeURIComponent(textMessage);
            const whatsappUrl = `https://wa.me/923453602565?text=${encodedText}`;

            // Visual Success Notification (Custom Overlay)
            const successOverlay = document.createElement('div');
            successOverlay.className = 'fixed inset-0 z-50 flex items-center justify-center bg-primary/95 backdrop-blur-md transition-opacity duration-300';
            successOverlay.innerHTML = `
                <div class="text-center p-8 border border-accent max-w-sm mx-auto bg-cardBg">
                    <div class="w-16 h-16 rounded-full border border-accent flex items-center justify-center mx-auto mb-6 text-accent">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                            <path stroke-linecap="round" stroke-linejoin='round' d='M5 13l4 4L19 7' />
                        </svg>
                    </div>
                    <h3 class="font-display font-bold text-xl text-white uppercase tracking-wider mb-2">Booking Prepared</h3>
                    <p class="text-xs text-mutedText leading-relaxed mb-6">
                        Redirecting you to WhatsApp to instantly submit your secure appointment details to our styling team.
                    </p>
                    <div class="inline-block animate-spin rounded-full h-6 w-6 border-b-2 border-accent"></div>
                </div>
            `;
            document.body.appendChild(successOverlay);

            // Redirect to WhatsApp after 1.8 seconds
            setTimeout(() => {
                window.open(whatsappUrl, '_blank');
                document.body.removeChild(successOverlay);
                bookingForm.reset();
            }, 1800);
        });
    }

    // Configure Date Input: Limit date selection to today or future dates only
    const dateInput = document.getElementById('form-date');
    if (dateInput) {
        const today = new Date();
        const yyyy = today.getFullYear();
        let mm = today.getMonth() + 1; // Months start at 0
        let dd = today.getDate();

        if (mm < 10) mm = '0' + mm;
        if (dd < 10) dd = '0' + dd;

        const minDate = yyyy + '-' + mm + '-' + dd;
        dateInput.setAttribute('min', minDate);
    }
});
