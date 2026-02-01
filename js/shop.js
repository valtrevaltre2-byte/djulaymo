// Shop Page Script

let allProducts = [];
let filteredProducts = [];

document.addEventListener('DOMContentLoaded', () => {
    if (window.location.pathname.includes('shop.html')) {
        loadShopProducts();
        setupFilters();
    }
});

function loadShopProducts() {
    allProducts = DataManager.getProducts({ active: true });
    filteredProducts = [...allProducts];
    
    // Vérifier les paramètres URL
    const urlParams = new URLSearchParams(window.location.search);
    const category = urlParams.get('category');
    
    if (category) {
        filteredProducts = allProducts.filter(p => p.category === category);
    }
    
    renderProducts();
}

function renderProducts() {
    const container = document.getElementById('shop-products');
    const count = document.getElementById('products-count');
    
    if (!container) return;
    
    if (count) {
        count.textContent = filteredProducts.length;
    }
    
    if (filteredProducts.length === 0) {
        container.innerHTML = `
            <div style="grid-column: 1 / -1; text-align: center; padding: 60px 20px;">
                <i class="fas fa-box-open" style="font-size: 64px; color: #ccc; margin-bottom: 20px;"></i>
                <h3>Aucun produit trouvé</h3>
                <p>Essayez de modifier vos filtres</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = filteredProducts.map(product => `
        <div class="product-card" onclick="viewProduct('${product.id}')">
            <div class="product-image">
                <img src="${product.images[0]}" alt="${product.name}">
                ${product.badge ? `<span class="product-badge product-badge-${product.badge}">${product.badge === 'new' ? 'Nouveau' : 'Solde'}</span>` : ''}
            </div>
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <p class="product-price">${formatPrice(product.price)}</p>
                <button class="btn btn-primary btn-sm" onclick="event.stopPropagation(); addToCart('${product.id}')">
                    <i class="fas fa-shopping-bag"></i> Ajouter au panier
                </button>
            </div>
        </div>
    `).join('');
}

function setupFilters() {
    // Filtres par catégorie
    const categoryInputs = document.querySelectorAll('input[name="category"]');
    categoryInputs.forEach(input => {
        input.addEventListener('change', applyFilters);
    });
    
    // Filtres par prix
    const priceInputs = document.querySelectorAll('input[name="price"]');
    priceInputs.forEach(input => {
        input.addEventListener('change', applyFilters);
    });
    
    // Tri
    const sortSelect = document.getElementById('sort-products');
    if (sortSelect) {
        sortSelect.addEventListener('change', sortProducts);
    }
    
    // Effacer les filtres
    const clearBtn = document.getElementById('clear-filters');
    if (clearBtn) {
        clearBtn.addEventListener('click', clearFilters);
    }
}

function applyFilters() {
    filteredProducts = [...allProducts];
    
    // Filtrer par catégorie
    const selectedCategories = Array.from(document.querySelectorAll('input[name="category"]:checked'))
        .map(input => input.value);
    
    if (selectedCategories.length > 0) {
        filteredProducts = filteredProducts.filter(p => 
            selectedCategories.includes(p.category)
        );
    }
    
    // Filtrer par prix
    const selectedPrices = Array.from(document.querySelectorAll('input[name="price"]:checked'))
        .map(input => input.value);
    
    if (selectedPrices.length > 0) {
        filteredProducts = filteredProducts.filter(p => {
            return selectedPrices.some(range => {
                if (range === '0-50') return p.price >= 0 && p.price < 50;
                if (range === '50-100') return p.price >= 50 && p.price < 100;
                if (range === '100-200') return p.price >= 100 && p.price < 200;
                if (range === '200+') return p.price >= 200;
                return false;
            });
        });
    }
    
    renderProducts();
}

function sortProducts() {
    const sortValue = document.getElementById('sort-products').value;
    
    switch(sortValue) {
        case 'price-asc':
            filteredProducts.sort((a, b) => a.price - b.price);
            break;
        case 'price-desc':
            filteredProducts.sort((a, b) => b.price - a.price);
            break;
        case 'name':
            filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
            break;
        default:
            // Par défaut
            break;
    }
    
    renderProducts();
}

function clearFilters() {
    // Décocher toutes les cases
    document.querySelectorAll('input[type="checkbox"]').forEach(input => {
        input.checked = false;
    });
    
    // Réinitialiser le tri
    const sortSelect = document.getElementById('sort-products');
    if (sortSelect) {
        sortSelect.value = 'default';
    }
    
    // Réappliquer
    applyFilters();
}

function formatPrice(price) {
    return new Intl.NumberFormat('fr-FR', {
        style: 'currency',
        currency: 'EUR'
    }).format(price);
}
