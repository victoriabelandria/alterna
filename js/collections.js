// Collections Page JavaScript

// Content Warning Overlay Logic
(function() {
    // Check if warning has been shown in this session
    const warningShown = sessionStorage.getItem('collectionWarningShown');
    const overlay = document.getElementById('warningOverlay');
    const mainContent = document.getElementById('collectionsMain');
    const footer = document.getElementById('collectionsFooter');
    const enterButton = document.getElementById('warningEnter');

    if (warningShown !== 'true') {
        // Show warning overlay and blur content
        mainContent.classList.add('blurred');
        footer.classList.add('blurred');
        overlay.classList.remove('hidden');

        // Function to dismiss warning
        function dismissWarning() {
            sessionStorage.setItem('collectionWarningShown', 'true');
            overlay.classList.add('hidden');
            mainContent.classList.remove('blurred');
            footer.classList.remove('blurred');
        }

        // Click event on enter button
        enterButton.addEventListener('click', dismissWarning);

        // Enter key support
        enterButton.addEventListener('keydown', function(e) {
            if (e.key === 'Enter') {
                dismissWarning();
            }
        });

        // ESC key to dismiss (optional)
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape') {
                dismissWarning();
            }
        });

        // Auto-focus the button for accessibility
        setTimeout(() => {
            enterButton.focus();
        }, 100);
    } else {
        // Warning already shown, hide overlay
        overlay.classList.add('hidden');
    }
})();

// Product data for both collections
const COLLECTIONS = {
    foundation: {
        title: 'THE FOUNDATION COLLECTION',
        products: [
            {
                id: 1,
                image: 'images/products/product_1_normal.jpg',
                hoverImage: 'images/products/product_1_hover.jpg',
                title: 'ABDOMEN REFINEMENT',
                description: 'Targeted adipose tissue regulation and muscular definition through genetic metabolic adjustment. Permanent body composition restructuring independent of lifestyle factors. Stabilizes within 10-14 weeks.',
                gen: 'PPAR-γ & Myostatin Pathway Regulation',
                level: 'Semi-Invasive - Permanent Metabolic Alteration',
                genealogy: '1980s fitness culture — Celebrity body ideals — Social media physique culture — Medical aesthetics mainstreaming'
            },
            {
                id: 4,
                image: 'images/products/product_4_snake.png',
                title: 'DERMAL PATTERNING',
                description: 'Systemic dermal texture modification. Full-body transformation integrating scales, fur patterns, or hybrid textures through keratinocyte restructuring.',
                gen: 'KRT & FGF Gene Modification',
                level: 'Fully Invasive',
                genealogy: 'Furry community aesthetics — Cosplay culture — Transhumanism movement — Fantasy body modification',
                variants: [
                    { name: 'snake', image: 'images/products/product_4_snake.png', icon: 'images/variant-snake.svg' },
                    { name: 'silver', image: 'images/products/product_4_silver.png', icon: 'images/variant-silver.svg' },
                    { name: 'zebra', image: 'images/products/product_4_zebra.png', icon: 'images/variant-zebra.svg' }
                ]
            },
            {
                id: 3,
                image: 'images/products/product_3_normal.jpg',
                hoverImage: 'images/products/product_3_hover.jpg',
                title: 'HEIGHT AUGMENTATION',
                description: 'Targeted bone growth modification achieving 2-8cm lengthening through controlled epiphyseal plate stimulation. Gradual transformation over 18-24 months.',
                gen: 'FGFR3 & SHOX Gene Modification',
                level: 'Fully Invasive',
                genealogy: 'Medical origins in orthopedic reconstruction — VS runway ideal proportions — East Asian beauty standards — Digital filter social media'
            },
            {
                id: 2,
                image: 'images/products/product_2_normal.jpg',
                hoverImage: 'images/products/product_2_hover.jpg',
                title: 'OCULAR MODIFICATION',
                description: 'Complete iris restructuring and chromatic redesign. Permanent pigmentation changes through melanocyte manipulation achieving unprecedented color depth and pattern complexity.',
                gen: 'OCA2 & HERC2 Gene Modification',
                level: 'Fully Invasive',
                genealogy: 'Colored contact lens culture — Anime aesthetics — Celebrity influence — Hyper-personalization movement'
            }
        ]
    },
    expression: {
        title: 'THE EXPRESSION COLLECTION',
        products: [
            {
                id: 5,
                image: 'images/products/product_5_pink.jpg',
                title: 'EPIDERMAL CORSETRY (SKIN LACING)',
                description: 'Controlled dermal tissue engineering creating functional lacing channels through layered skin growth. Permanent structural modification allowing adjustable cinching. Fully integrated biological grommets and lacing system. 12-16 month formation period.',
                gen: 'Keratinocyte Proliferation & Fibroblast Architecture Modification',
                level: 'Fully Invasive',
                genealogy: 'Victorian corsetry ideals — Extreme body modification subculture — High fashion avant-garde — Structural beauty engineering',
                variants: [
                    { name: 'pink', image: 'images/products/product_5_pink.jpg', icon: 'images/variant-pink.svg' },
                    { name: 'black', image: 'images/products/product_5_black.jpg', icon: 'images/variant-black.svg' }
                ]
            },
            {
                id: 6,
                image: 'images/products/product_6_normal.jpg',
                hoverImage: 'images/products/product_6_hover.jpg',
                title: 'PERMANENT LIP GLOSS',
                description: 'Bio-engineered salivary gland modification producing natural light-reflective compounds. Creates permanent glossy finish through enhanced mucin secretion with embedded bioluminescent particles. Maintains hydration and shine without external products.',
                gen: 'Aquaporin-5 & Luciferase Gene Integration',
                level: 'Semi-Invasive',
                genealogy: '1990s lip gloss culture — Kardashian plump-lip era — Glass skin K-beauty movement — Permanent cosmetics demand'
            },
            {
                id: 7,
                image: 'images/products/product_7_normal.png',
                hoverImage: 'images/products/product_7_hover.webp',
                title: 'DERMAL JEWELRY',
                description: 'Subdermal metallic compound integration creating permanent jewelry-like embellishments. Biocompatible precious metal particles embedded in dermis layer form customizable patterns. Hypoallergenic and TSA-compliant.',
                gen: 'Collagen Synthesis & Melanocyte Metalloprotein Binding',
                level: 'Not Invasive',
                genealogy: 'Ancient body modification practices — Dermal piercing trends — Luxury jewelry status symbols — Biohacking body augmentation'
            },
            {
                id: 8,
                image: 'images/products/product_8_normal.jpg',
                hoverImage: 'images/products/product_8_hover.jpg',
                title: 'MELANIN TATTOOS',
                description: 'Non-invasive melanin redistribution creating organic, reversible patterns using your own melanocytes. Changeable designs through controlled pigment migration. No foreign ink or permanence. Fades naturally over 6-18 months or can be adjusted on demand.',
                gen: 'Melanocyte Stimulating Hormone Regulation & TYR Gene Modulation',
                level: 'Non-Invasive',
                genealogy: 'Traditional tattoo culture — Vitiligo reclamation movement — Temporary body art demand — Organic modification aesthetics'
            }
        ]
    }
};

document.addEventListener('DOMContentLoaded', function() {

    // Get current collection from URL parameter or default to foundation
    const urlParams = new URLSearchParams(window.location.search);
    let currentCollection = urlParams.get('collection') || 'foundation';

    // Collection dropdown toggle
    const collectionToggle = document.getElementById('collectionToggle');
    const collectionDropdown = document.getElementById('collectionDropdown');
    const collectionTitle = document.getElementById('currentCollectionTitle');
    const collectionDropdownItem = document.querySelector('.collection-dropdown-item');

    // Initialize the page with the correct collection
    loadCollection(currentCollection);

    collectionToggle.addEventListener('click', function() {
        collectionToggle.classList.toggle('active');
        collectionDropdown.classList.toggle('active');
    });

    // Collection switch
    collectionDropdownItem.addEventListener('click', function() {
        const newCollection = this.dataset.collection;
        switchCollection(newCollection);
    });

    // Function to switch collections
    function switchCollection(collectionKey) {
        currentCollection = collectionKey;

        // Update URL without reload
        const url = new URL(window.location);
        url.searchParams.set('collection', collectionKey);
        window.history.pushState({}, '', url);

        // Load new collection
        loadCollection(collectionKey);

        // Update dropdown
        const currentData = COLLECTIONS[collectionKey];
        const otherKey = collectionKey === 'foundation' ? 'expression' : 'foundation';
        const otherData = COLLECTIONS[otherKey];

        collectionTitle.textContent = currentData.title;
        collectionDropdownItem.textContent = otherData.title;
        collectionDropdownItem.dataset.collection = otherKey;

        // Close dropdown
        collectionToggle.classList.remove('active');
        collectionDropdown.classList.remove('active');
    }

    // Function to load collection products
    function loadCollection(collectionKey) {
        const collection = COLLECTIONS[collectionKey];
        const productGrid = document.getElementById('productGrid');

        // Update title
        collectionTitle.textContent = collection.title;

        // Update dropdown item to show the other collection
        const otherKey = collectionKey === 'foundation' ? 'expression' : 'foundation';
        collectionDropdownItem.textContent = COLLECTIONS[otherKey].title;
        collectionDropdownItem.dataset.collection = otherKey;

        // Clear existing products
        productGrid.innerHTML = '';

        // Render products
        collection.products.forEach(product => {
            const productElement = createProductElement(product);
            productGrid.appendChild(productElement);
        });

        // Re-initialize event listeners for new products
        initializeProductListeners();
    }

    // Function to create product HTML element
    function createProductElement(product) {
        const productDiv = document.createElement('div');
        productDiv.className = 'product-item';
        productDiv.dataset.product = product.id;

        let productHTML = `
            <div class="product-image-container">
                <img src="${product.image}" alt="${product.title}" class="product-image"${product.hoverImage ? ` data-normal="${product.image}" data-hover="${product.hoverImage}"` : ''} id="product${product.id}Image">
                <!-- Product Overlay -->
                <div class="product-overlay" id="overlay${product.id}" data-overlay="${product.id}">
                    <img src="images/icon-04.svg" alt="Close" class="overlay-close">
                    <div class="overlay-content">
                        <h2>${product.title}</h2>
                        <p>${product.description}</p>
                        <p><strong>GEN:</strong> ${product.gen}</p>
                        <p><strong>LEVEL:</strong> ${product.level}</p>
                        <p><strong>TREND GENEALOGY:</strong> ${product.genealogy}</p>
                    </div>
                </div>
            </div>`;

        // Add variants if they exist
        if (product.variants) {
            productHTML += `
            <div class="product-variants-wrapper">
                <div class="product-variants">`;

            product.variants.forEach((variant, index) => {
                productHTML += `<img src="${variant.icon}" alt="${variant.name} Variant" class="variant-circle${index === 0 ? ' active' : ''}" data-variant="${variant.name}" data-product="${product.id}">`;
            });

            productHTML += `
                </div>
                <div class="product-info-trigger">READ ABOUT THE PRODUCT</div>
            </div>`;
        } else {
            productHTML += `<div class="product-info-trigger">READ ABOUT THE PRODUCT</div>`;
        }

        productDiv.innerHTML = productHTML;
        return productDiv;
    }

    // Function to initialize product event listeners
    function initializeProductListeners() {
        // Variant switching
        const variantCircles = document.querySelectorAll('.variant-circle');
        variantCircles.forEach(circle => {
            circle.addEventListener('click', function() {
                const productId = this.dataset.product;
                const variantName = this.dataset.variant;

                // Remove active class from all circles of this product
                document.querySelectorAll(`.variant-circle[data-product="${productId}"]`).forEach(c => c.classList.remove('active'));

                // Add active class to clicked circle
                this.classList.add('active');

                // Change product image
                const productImage = document.getElementById(`product${productId}Image`);
                const collection = COLLECTIONS[currentCollection];
                const product = collection.products.find(p => p.id === parseInt(productId));
                const variant = product.variants.find(v => v.name === variantName);

                if (productImage && variant) {
                    productImage.src = variant.image;
                }
            });
        });

        // Product overlay triggers
        const productItems = document.querySelectorAll('.product-item');
        productItems.forEach(item => {
            const productNum = item.dataset.product;
            const trigger = item.querySelector('.product-info-trigger');
            const overlay = document.getElementById(`overlay${productNum}`);
            const closeBtn = overlay ? overlay.querySelector('.overlay-close') : null;

            if (trigger && overlay) {
                // Toggle overlay
                trigger.addEventListener('click', function(e) {
                    e.stopPropagation();

                    // Check if this overlay is already open
                    const isOpen = overlay.classList.contains('active');

                    // Close any open overlays first
                    document.querySelectorAll('.product-overlay').forEach(o => {
                        o.classList.remove('active');
                    });

                    // If it wasn't open, open it now
                    if (!isOpen) {
                        // On mobile, overlay is fixed full screen
                        if (window.innerWidth <= 768) {
                            overlay.style.position = 'fixed';
                            overlay.style.top = '30%';
                            overlay.style.left = '0';
                            overlay.style.width = '100%';
                            overlay.style.height = '70%';
                        } else {
                            // On desktop, position at bottom-right of image
                            overlay.style.position = 'absolute';
                            overlay.style.bottom = '0';
                            overlay.style.right = '0';
                        }

                        // Open this overlay
                        overlay.classList.add('active');
                    }
                });

                // Close overlay
                if (closeBtn) {
                    closeBtn.addEventListener('click', function(e) {
                        e.stopPropagation();
                        overlay.classList.remove('active');
                    });
                }

                // Close overlay when clicking outside on mobile
                overlay.addEventListener('click', function(e) {
                    if (e.target === overlay && window.innerWidth <= 768) {
                        overlay.classList.remove('active');
                    }
                });
            }
        });
    }

    // Close overlays when pressing Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            document.querySelectorAll('.product-overlay').forEach(overlay => {
                overlay.classList.remove('active');
            });
        }
    });

    // Handle window resize for overlay positioning
    window.addEventListener('resize', function() {
        const activeOverlay = document.querySelector('.product-overlay.active');
        if (activeOverlay) {
            if (window.innerWidth <= 768) {
                activeOverlay.style.position = 'fixed';
                activeOverlay.style.top = '30%';
                activeOverlay.style.left = '0';
                activeOverlay.style.width = '100%';
                activeOverlay.style.height = '70%';
            } else {
                activeOverlay.style.position = 'absolute';
                activeOverlay.style.bottom = '0';
                activeOverlay.style.right = '0';
                activeOverlay.style.width = '';
                activeOverlay.style.height = '';
            }
        }
    });

});
