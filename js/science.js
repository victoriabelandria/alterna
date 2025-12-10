// Science Page JavaScript

document.addEventListener('DOMContentLoaded', function() {

    // Mobile carousel functionality
    function initializeCarousel(gridSelector, indicatorsSelector) {
        const grid = document.querySelector(gridSelector);
        const indicators = document.querySelectorAll(`${indicatorsSelector} .indicator`);

        if (!grid || indicators.length === 0) return;

        // Update indicators on scroll
        grid.addEventListener('scroll', function() {
            const scrollLeft = grid.scrollLeft;
            const itemWidth = grid.querySelector('.article-item').offsetWidth;
            const currentIndex = Math.round(scrollLeft / itemWidth);

            indicators.forEach((indicator, index) => {
                if (index === currentIndex) {
                    indicator.classList.add('active');
                } else {
                    indicator.classList.remove('active');
                }
            });
        });

        // Click indicators to navigate
        indicators.forEach((indicator, index) => {
            indicator.addEventListener('click', function() {
                const itemWidth = grid.querySelector('.article-item').offsetWidth;
                grid.scrollTo({
                    left: itemWidth * index,
                    behavior: 'smooth'
                });
            });
        });
    }

    // Initialize both carousels
    initializeCarousel('.publications-grid', '.publications-indicators');
    initializeCarousel('.relevant-grid', '.relevant-indicators');

    // Mobile article overlay toggle
    if (window.innerWidth <= 768) {
        const articleItems = document.querySelectorAll('.article-item');

        articleItems.forEach(item => {
            item.addEventListener('click', function() {
                // Toggle overlay for this item
                this.classList.toggle('show-overlay');

                // Close other overlays
                articleItems.forEach(otherItem => {
                    if (otherItem !== this) {
                        otherItem.classList.remove('show-overlay');
                    }
                });
            });
        });

        // Close overlay when clicking outside
        document.addEventListener('click', function(e) {
            if (!e.target.closest('.article-item')) {
                articleItems.forEach(item => {
                    item.classList.remove('show-overlay');
                });
            }
        });
    }

    // Handle window resize
    window.addEventListener('resize', function() {
        const articleItems = document.querySelectorAll('.article-item');

        if (window.innerWidth > 768) {
            // Desktop: remove mobile overlay classes
            articleItems.forEach(item => {
                item.classList.remove('show-overlay');
            });
        }
    });

});
