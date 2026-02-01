// Cart Management

// Mettre à jour le compteur du panier
function updateCartCount() {
    const cart = DataManager.getCart();
    const cartCount = document.querySelector('.cart-count');
    if (cartCount) {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCount.textContent = totalItems;
    }
}

// Ajouter au panier
function addToCart(productId, quantity = 1) {
    const product = DataManager.getProduct(productId);
    if (!product) {
        alert('Produit introuvable');
        return;
    }
    
    if (DataManager.addToCart(product, quantity)) {
        updateCartCount();
        showCartNotification('Produit ajouté au panier !');
    }
}

// Retirer du panier
function removeFromCart(productId) {
    if (DataManager.removeFromCart(productId)) {
        updateCartCount();
        if (window.location.pathname.includes('cart.html')) {
            renderCart();
        }
    }
}

// Mettre à jour la quantité
function updateQuantity(productId, quantity) {
    if (quantity <= 0) {
        removeFromCart(productId);
        return;
    }
    
    if (DataManager.updateCartQuantity(productId, quantity)) {
        updateCartCount();
        if (window.location.pathname.includes('cart.html')) {
            renderCart();
        }
    }
}

// Afficher notification panier
function showCartNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'cart-notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: #000;
        color: white;
        padding: 15px 25px;
        border-radius: 8px;
        z-index: 1000;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 2000);
}

// Initialiser au chargement
document.addEventListener('DOMContentLoaded', () => {
    updateCartCount();
});

// Rendre les fonctions accessibles globalement
window.addToCart = addToCart;
window.removeFromCart = removeFromCart;
window.updateQuantity = updateQuantity;
