document.addEventListener('DOMContentLoaded', () => {
    
    // --- Mobile Menu Toggle ---
    const mobileMenuButton = document.getElementById('mobile-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');
    const hamburgerIcon = document.getElementById('hamburger-icon');
    const closeIcon = document.getElementById('close-icon');

    if (mobileMenuButton && mobileMenu) {
        const toggleMenu = () => {
            mobileMenu.classList.toggle('hidden');
            hamburgerIcon.classList.toggle('hidden');
            closeIcon.classList.toggle('hidden');
        };
        
        mobileMenuButton.addEventListener('click', toggleMenu);
        
        // Close menu when a link inside it is clicked
        mobileMenu.addEventListener('click', (e) => {
            if (e.target.tagName === 'A') {
                toggleMenu();
            }
        });
    }

    // --- Portfolio Filtering (only on portfolio.html) ---
    const portfolioFilters = document.getElementById('portfolio-filters');
    if (portfolioFilters) {
        const filterButtons = portfolioFilters.querySelectorAll('.filter-btn');
        const portfolioItems = document.querySelectorAll('.project-card');

        portfolioFilters.addEventListener('click', (e) => {
            if (e.target.classList.contains('filter-btn')) {
                // Update active button style
                filterButtons.forEach(button => button.classList.remove('active'));
                e.target.classList.add('active');

                const filter = e.target.getAttribute('data-filter');

                // Show/hide portfolio items
                portfolioItems.forEach(item => {
                    const category = item.getAttribute('data-category');
                    if (filter === 'All' || filter === category) {
                        item.style.display = 'block';
                    } else {
                        item.style.display = 'none';
                    }
                });
            }
        });
    }

    // --- Contact Form (only on index.html) ---
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            // This is a static site, so we just show an alert.
            alert('شكراً لرسالتك! سيتم التواصل معك قريباً.');
            contactForm.reset();
        });
    }
  
    // --- Dynamic Footer Year ---
    const footerYear = document.getElementById('footer-year');
    if (footerYear) {
        footerYear.textContent = `© ${new Date().getFullYear()} مصمم جرافيك. جميع الحقوق محفوظة.`;
    }

});