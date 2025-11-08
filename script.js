// Initialize AOS (Animate on Scroll)
AOS.init();

document.addEventListener('DOMContentLoaded', function() {
    // Scroll Spy Implementation
    const sections = document.querySelectorAll("section");
    const navLinks = document.querySelectorAll("nav a");
    
    function updateActiveSection() {
        const scrollPosition = window.scrollY + window.innerHeight / 2;

        sections.forEach(section => {
            if (!section.getAttribute("id")) return;
            
            const sectionTop = section.offsetTop;
            const sectionBottom = sectionTop + section.offsetHeight;
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
                navLinks.forEach(link => {
                    link.classList.remove("active");
                    if (link.getAttribute("href") === "#" + section.getAttribute("id")) {
                        link.classList.add("active");
                    }
                });
            }
        });
    }

    // Update active section on scroll
    window.addEventListener("scroll", updateActiveSection);
    // Update active section on page load
    updateActiveSection();

    // Mobile Menu Implementation
    // 1. Get references to the three elements involved
    const header = document.querySelector('header');
    const openButton = document.querySelector('.open-btn');
    const closeButton = document.querySelector('.close-btn');

    // Hide close button on load (for mobile)
    if (closeButton) {
        closeButton.style.display = 'none';
    }

    // Helper: is mobile menu active?
    function isMobileMenu() {
        return window.innerWidth <= 1500;
    }

    // 2. Define the core menu opening function
    function openMenu() {
        // A. Show the entire header (this reveals the menu and the close button)
        if (header) {
            if (isMobileMenu()) {
                header.style.display = 'grid';
            } else {
                header.style.display = 'flex'; // For desktop, always flex
            }
        }
        
        // B. Hide the external open button
        if (openButton && isMobileMenu()) {
            openButton.style.display = 'none';
        }

        // C. Show the close button (it's now visible inside the header)
        if (closeButton && isMobileMenu()) {
            closeButton.style.display = 'block';
        }
    }

    // 3. Define the core menu closing function
    function closeMenu() {
        // A. Hide the entire header (hiding the menu and the close button)
        if (header && isMobileMenu()) {
            header.style.display = 'none';
        }

        // B. Show the external open button
        if (openButton && isMobileMenu()) {
            openButton.style.display = 'block';
        }

        // C. Hide the close button
        if (closeButton && isMobileMenu()) {
            closeButton.style.display = 'none';
        }
    }

    // 4. Attach event listeners to the buttons
    if (openButton) {
        openButton.addEventListener('click', openMenu);
    }
    if (closeButton) {
        closeButton.addEventListener('click', closeMenu);
    }

    // On resize, reset header display for desktop
    window.addEventListener('resize', function() {
        if (!isMobileMenu() && header) {
            header.style.display = 'flex';
            if (openButton) openButton.style.display = 'none';
            if (closeButton) closeButton.style.display = 'none';
        } else if (isMobileMenu() && header) {
            header.style.display = 'none';
            if (openButton) openButton.style.display = 'block';
        }
    });

    // Initial state for desktop/mobile
    if (!isMobileMenu() && header) {
        header.style.display = 'flex';
        if (openButton) openButton.style.display = 'none';
        if (closeButton) closeButton.style.display = 'none';
    } else if (isMobileMenu() && header) {
        header.style.display = 'none';
        if (openButton) openButton.style.display = 'block';
    }
});