document.addEventListener('DOMContentLoaded', () => {
    AOS.init({
        duration: 1000,
        easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
        once: true,
        offset: 100
    });

    const products = [
        { id: 1, name: 'Linen Lounge Shirt', price: 85, category: 'apparel', image: './assets/featured1.webp', altImage: './assets/featured11.webp', badge: 'New', rating: 4.9, reviews: 127, desc: 'Organic linen with relaxed fit' },
        { id: 2, name: 'Ceramic Pour-Over Set', price: 110, category: 'ceramics', image: './assets/featured2.webp', altImage: './assets/featured22.webp', badge: '', rating: 5.0, reviews: 89, desc: 'Hand-thrown stoneware coffee set' },
        { id: 3, name: 'Heavyweight Canvas Tote', price: 45, category: 'accessories', image: './assets/featured3.webp', altImage: './assets/featured33.webp', badge: '', rating: 4.8, reviews: 203, desc: 'Durable recycled canvas bag' },
        { id: 4, name: 'Organic Cotton Throw', price: 130, category: 'home', image: './assets/featured4.webp', altImage: './assets/featured44.webp', badge: 'Almost Gone', rating: 4.9, reviews: 156, desc: 'Hand-loomed throw blanket' },
        { id: 5, name: 'Washed Linen Pants', price: 95, category: 'apparel', image: './assets/hero2.webp', altImage: './assets/hero.webp', rating: 4.7, reviews: 67, desc: 'Relaxed fit trousers' },
        { id: 6, name: 'Oak Coffee Table', price: 450, category: 'home', image: './assets/hotspot.webp', altImage: './assets/hero3.webp', rating: 5.0, reviews: 34, desc: 'Solid oak dining table' },
        { id: 7, name: 'Porcelain Dinner Plate', price: 38, category: 'ceramics', image: './assets/featured1.webp', rating: 4.8, reviews: 92, desc: 'Handmade reactive glaze' },
        { id: 8, name: 'Cotton Crew Sweater', price: 75, category: 'apparel', image: './assets/featured2.webp', rating: 4.9, reviews: 145, desc: 'Heavyweight organic cotton' },
        { id: 9, name: 'Brass Desk Lamp', price: 220, category: 'home', image: './assets/featured3.webp', rating: 4.9, reviews: 78, desc: 'Articulating arm lamp' },
        { id: 10, name: 'Leather Journal', price: 65, category: 'accessories', image: './assets/hero4.webp', rating: 4.8, reviews: 112, desc: 'Vegetable tanned cover' },
        { id: 11, name: 'Mug Set of 4', price: 68, category: 'ceramics', image: './assets/featured4.webp', rating: 5.0, reviews: 201, desc: 'Matte finish stoneware' },
        { id: 12, name: 'Linen Bed Sheet Set', price: 285, category: 'home', image: './assets/story1.webp', rating: 4.9, reviews: 89, desc: '400TC organic linen sheets' },
        { id: 13, name: 'Wool Blend Scarf', price: 58, category: 'accessories', image: './assets/hero.webp', rating: 4.7, reviews: 56, desc: 'Hand-knitted scarf' },
        { id: 14, name: 'Serving Platter', price: 95, category: 'ceramics', image: './assets/featured11.webp', rating: 4.9, reviews: 67, desc: 'Large oval platter' },
        { id: 15, name: 'Canvas Apron', price: 42, category: 'apparel', image: './assets/featured22.webp', rating: 4.8, reviews: 134, desc: 'Cross-back work apron' },
        { id: 16, name: 'Wooden Cutting Board', price: 78, category: 'home', image: './assets/featured33.webp', rating: 5.0, reviews: 98, desc: 'Hand-shaped walnut' },
        { id: 17, name: 'Ceramic Vase', price: 125, category: 'home', image: './assets/featured44.webp', rating: 4.9, reviews: 45, desc: 'Wheel-thrown vessel' },
        { id: 18, name: 'Linen Napkins Set', price: 35, category: 'home', image: './assets/hero2.webp', rating: 4.8, reviews: 167, desc: 'Set of 4 dinner napkins' },
        { id: 19, name: 'Cotton Tote Bag', price: 28, category: 'accessories', image: './assets/hero3.webp', rating: 4.7, reviews: 89, desc: 'Market tote bag' },
        { id: 20, name: 'Teapot', price: 89, category: 'ceramics', image: './assets/hotspot.webp', rating: 4.9, reviews: 76, desc: 'Kyoto style teapot' },
        { id: 21, name: 'Pima Cotton Tee', price: 55, category: 'apparel', image: './assets/story1.webp', rating: 4.8, reviews: 234, desc: 'Ultra-soft crewneck' },
        { id: 22, name: 'Bookshelf', price: 650, category: 'home', image: './assets/hero.webp', rating: 5.0, reviews: 23, desc: 'Modular oak shelf' },
        { id: 23, name: 'Bowl Set', price: 52, category: 'ceramics', image: './assets/hero4.webp', rating: 4.9, reviews: 156, desc: 'Nestling mixing bowls' },
        { id: 24, name: 'Cashmere Blend Socks', price: 39, category: 'apparel', image: './assets/featured1.webp', rating: 4.9, reviews: 301, desc: 'Mid-calf knit socks' }
    ];

    let currentProducts = [...products];
    let currentPage = 1;
    const itemsPerPage = 12;
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    let isAnimating = false;

    const productsGrid = document.getElementById('productsGrid');
    const productCount = document.getElementById('productCount');
    const currentPageEl = document.getElementById('currentPage');
    const totalPagesEl = document.getElementById('totalPages');
    const searchInput = document.getElementById('searchInput');
    const cartBtn = document.getElementById('cartBtn');
    const cartDrawer = document.getElementById('cartDrawer');
    const cartTotalItems = document.getElementById('cartTotalItems');
    const cartTotalPrice = document.getElementById('cartTotalPrice');
    const cartItemsContainer = document.getElementById('cartItems');
    const checkoutBtn = document.getElementById('checkoutBtn');
    const quickViewModal = document.getElementById('quickViewModal');
    const sortSelect = document.getElementById('sortSelect');
    const priceMin = document.getElementById('priceMin');
    const priceMax = document.getElementById('priceMax');
    const minPriceEl = document.getElementById('minPrice');
    const maxPriceEl = document.getElementById('maxPrice');
    const clearFiltersBtn = document.getElementById('clearFilters');
    const pagination = document.getElementById('pagination');
    const filterCheckboxes = document.querySelectorAll('.filter-list input[type="checkbox"]');
    const mobileFiltersToggle = document.querySelector('.mobile-filters-toggle');
    const shopSidebar = document.querySelector('.shop-sidebar');
    const viewBtns = document.querySelectorAll('.view-btn');
    const modalClose = document.querySelector('.modal-close');

    updateCartCount();
    renderProducts();
    updatePagination();

    function applyFilters() {
        if (isAnimating) return;

        isAnimating = true;
        productsGrid.classList.add('loading');

        setTimeout(() => {
            const searchTerm = searchInput.value.toLowerCase().trim();
            const selectedCategories = Array.from(filterCheckboxes)
                .filter(cb => cb.checked && cb.value !== 'all')
                .map(cb => cb.value);
            const minPrice = parseInt(priceMin.value);
            const maxPrice = parseInt(priceMax.value);
            const sortValue = sortSelect.value;

            currentProducts = products.filter(product => {
                const matchesSearch = product.name.toLowerCase().includes(searchTerm);
                const matchesCategory = selectedCategories.length === 0 || selectedCategories.includes(product.category);
                const matchesPrice = product.price >= minPrice && product.price <= maxPrice;
                return matchesSearch && matchesCategory && matchesPrice;
            });

            currentProducts.sort((a, b) => {
                switch (sortValue) {
                    case 'price-low': return a.price - b.price;
                    case 'price-high': return b.price - a.price;
                    case 'name': return a.name.localeCompare(b.name);
                    case 'newest': return 0;
                    default: return 0;
                }
            });

            currentPage = 1;
            renderProducts();
            updatePagination();

            productsGrid.classList.remove('loading');
            isAnimating = false;
        }, 300);
    }

    function renderProducts() {
        const start = (currentPage - 1) * itemsPerPage;
        const end = start + itemsPerPage;
        const pageProducts = currentProducts.slice(start, end);

        productsGrid.innerHTML = '';
        productCount.textContent = `${currentProducts.length} Products`;

        if (pageProducts.length === 0) {
            productsGrid.innerHTML = `
                <div class="no-results" data-aos="fade-up">
                    <span class="material-icons" style="font-size: 4rem; opacity: 0.5;">search_off</span>
                    <h3>No products found</h3>
                    <p>Try adjusting your filters or search terms</p>
                    <button class="btn btn-secondary" onclick="clearAllFilters()">Clear Filters</button>
                </div>
            `;
            return;
        }

        pageProducts.forEach((product, index) => {
            const delay = index * 0.1;
            const productEl = createProductCard(product, delay);
            productsGrid.appendChild(productEl);
        });

        AOS.refresh();
    }

    function createProductCard(product, view = 'grid', aosDelay = 0) {
        const card = document.createElement('div');
        card.className = `shop-product-card ${view === 'list' ? 'list-view' : ''}`;
        card.dataset.productId = product.id;
        card.setAttribute('data-aos', 'fade-up');
        card.setAttribute('data-aos-delay', aosDelay * 100);

        const isNew = product.badge === 'new';
        const badgeContent = product.badge || '';

        card.innerHTML = `
            <div class="product-front">
                <div class="product-image-wrapper">
                    <img src="${product.image}" alt="${product.name}" loading="lazy" class="img-primary">
                   ${product.altImage ? ` <img src="${product.altImage || product.image}" alt="${product.name}" loading="lazy" class="img-secondary">` : ""}
                    ${badgeContent ? `<span class="product-badge">${badgeContent}</span>` : ''}
                </div>
                <div class="product-info">
                    <h3 class="product-title">${product.name}</h3>
                    <div class="product-price">$${product.price.toLocaleString()}</div>
                    <div class="product-rating">
                        <span class="stars-small">★★★★★</span>
                        <span>(${product.reviews})</span>
                    </div> 
                </div>
            </div>
            <div class="product-back">
                <h3 class="product-title">${product.name}</h3>
                <p>${product.desc}</p>
                <div class="quick-actions">
                    <button class="btn btn-primary" onclick="openQuickView(${product.id})">Quick View</button>
                    <button class="btn btn-secondary" onclick="addToCart(${product.id}, 1)">Add to Cart</button>
                </div>
            </div>
        `;

        card.addEventListener('click', (e) => {
            if (!e.target.closest('.add-to-cart-btn') && !e.target.closest('.quick-actions')) {
                openQuickView(product.id);
            }
        });

        return card;
    }

    function updatePagination() {
        const totalPages = Math.ceil(currentProducts.length / itemsPerPage);
        currentPageEl.textContent = currentPage;
        totalPagesEl.textContent = totalPages;

        pagination.style.display = totalPages > 1 ? 'flex' : 'none';
    }

    document.querySelectorAll('.page-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const page = btn.dataset.page;
            if (page === 'prev' && currentPage > 1) currentPage--;
            if (page === 'next' && currentPage < Math.ceil(currentProducts.length / itemsPerPage)) currentPage++;
            renderProducts();
            updatePagination();
            window.scrollTo({ top: productsGrid.offsetTop - 120, behavior: 'smooth' });
        });
    });

    searchInput.addEventListener('input', applyFilters);
    sortSelect.addEventListener('change', applyFilters);
    priceMin.addEventListener('input', () => {
        minPriceEl.textContent = priceMin.value;
        if (parseInt(priceMin.value) > parseInt(priceMax.value)) priceMax.value = priceMin.value;
        applyFilters();
    });
    priceMax.addEventListener('input', () => {
        maxPriceEl.textContent = priceMax.value;
        if (parseInt(priceMax.value) < parseInt(priceMin.value)) priceMin.value = priceMax.value;
        applyFilters();
    });

    filterCheckboxes.forEach(cb => cb.addEventListener('change', applyFilters));
    clearFiltersBtn.addEventListener('click', clearAllFilters);
    cartBtn.addEventListener('click', toggleCartDrawer);
    document.querySelector('.cart-close').addEventListener('click', toggleCartDrawer);
    modalClose.addEventListener('click', closeQuickView);
    quickViewModal.addEventListener('click', (e) => {
        if (e.target === quickViewModal) closeQuickView();
    });

    viewBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelector('.view-btn.active').classList.remove('active');
            btn.classList.add('active');
            const view = btn.dataset.view;
            renderProducts();
        });
    });

    if (mobileFiltersToggle) {
        mobileFiltersToggle.addEventListener('click', () => {
            shopSidebar.classList.toggle('active');
        });
    }

    function updateCartCount() {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartTotalItems.textContent = `(${totalItems})`;
    }

    function addToCart(productId, quantity = 1) {
        const product = products.find(p => p.id === productId);
        const existing = cart.find(item => item.id === productId);

        if (existing) {
            existing.quantity += quantity;
        } else {
            cart.push({ ...product, quantity });
        }

        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartCount();
        renderCart();
        showNotification('Added to cart!', 'success');
    }

    function quickAddToCart(productId, event) {
        event.stopPropagation();
        addToCart(productId);
        event.target.closest('.shop-product-card').classList.add('adding');
        setTimeout(() => {
            event.target.closest('.shop-product-card').classList.remove('adding');
        }, 600);
    }

    function removeFromCart(productId) {
        cart = cart.filter(item => item.id !== productId);
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartCount();
        renderCart();
    }

    function renderCart() {
        if (cart.length === 0) {
            cartItemsContainer.innerHTML = '<p style="text-align: center; color: var(--color-text-secondary);">Your cart is empty</p>';
            checkoutBtn.disabled = true;
            return;
        }

        checkoutBtn.disabled = false;
        cartItemsContainer.innerHTML = cart.map((item, index) => `
            <div class="cart-item" style="animation-delay: ${index * 0.1}s">
                <img src="${item.image}" alt="${item.name}" class="cart-item-image">
                <div class="cart-item-details">
                    <h4 class="cart-item-title">${item.name}</h4>
                    <div class="cart-item-price">$${item.price.toLocaleString()}</div>
                    <div class="cart-item-qty">Qty: ${item.quantity}</div>
                </div>
                <button class="remove-item" onclick="removeFromCart(${item.id})">
                    <span class="material-icons">close</span>
                </button>
            </div>
        `).join('');

        const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        cartTotalPrice.textContent = subtotal.toLocaleString();
    }

    function toggleCartDrawer() {
        cartDrawer.classList.toggle('active');
        if (cartDrawer.classList.contains('active')) {
            renderCart();
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
    }

    function openQuickView(productId) {
        const product = products.find(p => p.id === productId);
        if (!product) return;

        document.getElementById('modalMainImg').src = product.image;
        document.getElementById('modalTitle').textContent = product.name;
        document.getElementById('modalPrice').innerHTML = `<span class="current-price">$${product.price}</span>`;
        document.getElementById('modalDesc').textContent = product.desc;
        document.getElementById('modalReviews').textContent = `(${product.reviews})`;
        document.getElementById('modalQty').value = 1;

        document.getElementById('modalThumbs').innerHTML = '';

        [product.image, product.altImage].filter(Boolean).forEach(imgSrc => {
            const thumb = document.createElement('img');
            thumb.src = imgSrc;
            thumb.className = 'thumbnail';

            thumb.onclick = () => {
                document.querySelectorAll('.thumbnail').forEach(t => t.classList.remove('active'));
                thumb.classList.add('active');
                document.getElementById('modalMainImg').src = imgSrc;
            };

            if (imgSrc === product.image) thumb.classList.add('active');

            document.getElementById('modalThumbs').appendChild(thumb);
        });

        quickViewModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeQuickView() {
        quickViewModal.classList.remove('active');
        document.body.style.overflow = '';
    }

    document.getElementById('addToCartModal').onclick = () => {
        const qty = parseInt(document.getElementById('modalQty').value);
        const productId = parseInt(quickViewModal.dataset.productId || '1');
        addToCart(productId, qty);
        closeQuickView();
    };

    document.getElementById('qtyPlus').onclick = () => {
        const qty = parseInt(document.getElementById('modalQty').value);
        document.getElementById('modalQty').value = qty + 1;
    };

    document.getElementById('qtyMinus').onclick = () => {
        const qty = parseInt(document.getElementById('modalQty').value);
        if (qty > 1) document.getElementById('modalQty').value = qty - 1;
    };

    function clearAllFilters() {
        searchInput.value = '';
        filterCheckboxes.forEach(cb => cb.checked = false);
        document.querySelector('input[value="all"]').checked = true;
        priceMin.value = 20;
        priceMax.value = 300;
        minPriceEl.textContent = '20';
        maxPriceEl.textContent = '300';
        sortSelect.value = 'default';
        applyFilters();
    }

    function showNotification(message, type = 'success') {
        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        toast.textContent = message;
        document.body.appendChild(toast);

        setTimeout(() => {
            toast.classList.add('show');
        }, 100);

        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => document.body.removeChild(toast), 300);
        }, 2500);
    }

    const toastStyle = document.createElement('style');
    toastStyle.textContent = `
        .toast {
            position: fixed;
            top: 120px;
            right: 20px;
            padding: 1rem 1.5rem;
            border-radius: 8px;
            color: white;
            font-weight: 500;
            transform: translateX(400px);
            z-index: 10001;
            transition: all 0.3s var(--ease-cinematic);
        }
        .toast-success { background: var(--color-action); }
        .toast-error { background: #dc2626; }
        .toast.show { transform: translateX(0); }
    `;
    document.head.appendChild(toastStyle);

    checkoutBtn.onclick = () => {
        if (cart.length > 0) {
            window.location.href = '404page.html'
        }
    };

    window.quickAddToCart = quickAddToCart;
    window.addToCart = addToCart;
    window.removeFromCart = removeFromCart;
    window.openQuickView = openQuickView;
    window.closeQuickView = closeQuickView;
    window.clearAllFilters = clearAllFilters;
});


