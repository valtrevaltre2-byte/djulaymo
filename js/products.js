// Products Display Script

// Charger les produits sur la page d'accueil
function loadFeaturedProducts() {
    const container = document.getElementById('featured-products');
    if (!container) return;
    
    const products = DataManager.getProducts({ featured: true, active: true });
    const featured = products.slice(0, 8);
    
    container.innerHTML = featured.map(product => createProductCard(product)).join('');
}

// Créer une carte produit
function createProductCard(product) {
    return `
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
    `;
}

// Voir un produit
function viewProduct(productId) {
    window.location.href = `product.html?id=${productId}`;
}

// Formater le prix
function formatPrice(price) {
    return new Intl.NumberFormat('fr-FR', {
        style: 'currency',
        currency: 'EUR'
    }).format(price);
}

// Charger au chargement de la page
document.addEventListener('DOMContentLoaded', () => {
    if (window.location.pathname.includes('index.html') || window.location.pathname.endsWith('/')) {
        loadFeaturedProducts();
    }
});

// Rendre les fonctions accessibles globalement
window.viewProduct = viewProduct;
