// Cart Page Script

document.addEventListener('DOMContentLoaded', () => {
    if (window.location.pathname.includes('cart.html')) {
        renderCart();
        setupCartEvents();
    }
});

function renderCart() {
    const cart = DataManager.getCart();
    const cartItems = document.getElementById('cart-items');
    const settings = DataManager.getSettings();
    
    if (!cartItems) return;
    
    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-shopping-bag" style="font-size: 64px; color: #ccc; margin-bottom: 20px;"></i>
                <h3>Votre panier est vide</h3>
                <p>Découvrez nos produits et ajoutez-les à votre panier</p>
                <a href="shop.html" class="btn btn-primary" style="margin-top: 20px;">Découvrir la boutique</a>
            </div>
        `;
        updateCartSummary(0, 0, 0);
        return;
    }
    
    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.images[0]}" alt="${item.name}">
            <div class="cart-item-info">
                <h3>${item.name}</h3>
                <p class="cart-item-price">${formatPrice(item.price)}</p>
                <div class="quantity-control">
                    <button onclick="updateQuantity('${item.id}', ${item.quantity - 1})">-</button>
                    <span>${item.quantity}</span>
                    <button onclick="updateQuantity('${item.id}', ${item.quantity + 1})">+</button>
                </div>
            </div>
            <div class="cart-item-actions">
                <p class="cart-item-total">${formatPrice(item.price * item.quantity)}</p>
                <button class="btn-remove" onclick="removeFromCart('${item.id}')">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        </div>
    `).join('');
    
    // Calculer les totaux
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = subtotal >= settings.freeShippingThreshold ? 0 : settings.shippingCost;
    const total = subtotal + shipping;
    
    updateCartSummary(subtotal, shipping, total);
}

function updateCartSummary(subtotal, shipping, total) {
    const subtotalEl = document.getElementById('subtotal');
    const shippingEl = document.getElementById('shipping');
    const totalEl = document.getElementById('total');
    
    if (subtotalEl) subtotalEl.textContent = formatPrice(subtotal);
    if (shippingEl) shippingEl.textContent = shipping === 0 ? 'Gratuit' : formatPrice(shipping);
    if (totalEl) totalEl.textContent = formatPrice(total);
}

function setupCartEvents() {
    const checkoutBtn = document.getElementById('checkout-btn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
            const cart = DataManager.getCart();
            if (cart.length === 0) {
                alert('Votre panier est vide');
                return;
            }
            // Simuler la commande
            processCheckout();
        });
    }
}

function processCheckout() {
    const cart = DataManager.getCart();
    const settings = DataManager.getSettings();
    
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = subtotal >= settings.freeShippingThreshold ? 0 : settings.shippingCost;
    const total = subtotal + shipping;
    
    // Créer une commande de démonstration
    const order = {
        customerId: 'DEMO',
        customerName: 'Client Démo',
        customerEmail: 'demo@djulaymo.com',
        customerPhone: '+33 6 00 00 00 00',
        items: cart.map(item => ({
            productId: item.id,
            name: item.name,
            price: item.price,
            quantity: item.quantity
        })),
        subtotal: subtotal,
        shipping: shipping,
        total: total,
        status: 'pending',
        shippingAddress: '123 Rue de Demo, 75000 Paris'
    };
    
    if (DataManager.addOrder(order)) {
        DataManager.clearCart();
        updateCartCount();
        alert(`Commande validée !\n\nNuméro de commande: ${order.orderNumber || 'CMD' + Date.now()}\nTotal: ${formatPrice(total)}\n\nMerci pour votre achat !`);
        window.location.href = 'index.html';
    }
}

function formatPrice(price) {
    return new Intl.NumberFormat('fr-FR', {
        style: 'currency',
        currency: 'EUR'
    }).format(price);
}

// Styles additionnels pour le panier
const cartStyles = `
    <style>
        .empty-cart {
            text-align: center;
            padding: 60px 20px;
        }
        
        .cart-item {
            display: grid;
            grid-template-columns: 150px 1fr auto;
            gap: 20px;
            padding: 20px;
            background: white;
            border: 1px solid #e5e5e5;
            border-radius: 8px;
            margin-bottom: 20px;
        }
        
        .cart-item img {
            width: 100%;
            height: 150px;
            object-fit: cover;
            border-radius: 4px;
        }
        
        .cart-item-info h3 {
            font-size: 18px;
            margin-bottom: 10px;
        }
        
        .cart-item-price {
            color: #666;
            margin-bottom: 15px;
        }
        
        .quantity-control {
            display: flex;
            align-items: center;
            gap: 10px;
        }
        
        .quantity-control button {
            width: 30px;
            height: 30px;
            border: 1px solid #e5e5e5;
            background: white;
            cursor: pointer;
            font-size: 16px;
            border-radius: 4px;
        }
        
        .quantity-control button:hover {
            background: #f5f5f5;
        }
        
        .cart-item-actions {
            text-align: right;
        }
        
        .cart-item-total {
            font-size: 20px;
            font-weight: 600;
            margin-bottom: 15px;
        }
        
        .btn-remove {
            background: none;
            border: none;
            color: #dc2626;
            font-size: 18px;
            cursor: pointer;
            padding: 8px;
        }
        
        .btn-remove:hover {
            color: #991b1b;
        }
        
        @media (max-width: 768px) {
            .cart-item {
                grid-template-columns: 100px 1fr;
            }
            
            .cart-item-actions {
                grid-column: 1 / -1;
                display: flex;
                justify-content: space-between;
                align-items: center;
            }
        }
    </style>
`;

// Ajouter les styles
if (window.location.pathname.includes('cart.html')) {
    document.head.insertAdjacentHTML('beforeend', cartStyles);
}
