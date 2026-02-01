// Data Manager - Système centralisé de gestion des données
// Toutes les données sont stockées dans localStorage pour persistance

const DataManager = {
    // Keys pour localStorage
    KEYS: {
        PRODUCTS: 'djulaymo_products',
        ORDERS: 'djulaymo_orders',
        CUSTOMERS: 'djulaymo_customers',
        SETTINGS: 'djulaymo_settings',
        PROMO_CODES: 'djulaymo_promo_codes',
        CONTENT: 'djulaymo_content',
        CART: 'djulaymo_cart',
        ADMIN_SESSION: 'djulaymo_admin_session'
    },

    // Initialisation des données par défaut
    init() {
        if (!this.getData(this.KEYS.PRODUCTS)) {
            this.initDefaultProducts();
        }
        if (!this.getData(this.KEYS.SETTINGS)) {
            this.initDefaultSettings();
        }
        if (!this.getData(this.KEYS.PROMO_CODES)) {
            this.initDefaultPromoCodes();
        }
        if (!this.getData(this.KEYS.ORDERS)) {
            this.initDefaultOrders();
        }
        if (!this.getData(this.KEYS.CUSTOMERS)) {
            this.initDefaultCustomers();
        }
        if (!this.getData(this.KEYS.CONTENT)) {
            this.initDefaultContent();
        }
    },

    // Obtenir des données
    getData(key) {
        try {
            const data = localStorage.getItem(key);
            return data ? JSON.parse(data) : null;
        } catch (e) {
            console.error('Erreur lors de la lecture des données:', e);
            return null;
        }
    },

    // Sauvegarder des données
    setData(key, data) {
        try {
            localStorage.setItem(key, JSON.stringify(data));
            return true;
        } catch (e) {
            console.error('Erreur lors de la sauvegarde des données:', e);
            return false;
        }
    },

    // Générer un ID unique
    generateId() {
        return 'ID' + Date.now() + Math.random().toString(36).substr(2, 9);
    },

    // ========== PRODUITS ==========
    
    initDefaultProducts() {
        const products = [
            {
                id: this.generateId(),
                name: 'Robe Élégante Midi',
                price: 129.00,
                category: 'femme',
                type: 'Robe',
                description: 'Robe élégante parfaite pour toutes occasions',
                colors: ['Noir', 'Bleu marine', 'Rouge'],
                sizes: ['S', 'M', 'L', 'XL'],
                images: [
                    'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800',
                    'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=800'
                ],
                stock: 25,
                badge: 'new',
                active: true,
                featured: true
            },
            {
                id: this.generateId(),
                name: 'Chemise Lin Blanche',
                price: 89.00,
                category: 'homme',
                type: 'Chemise',
                description: 'Chemise en lin léger et respirant',
                colors: ['Blanc', 'Beige'],
                sizes: ['M', 'L', 'XL'],
                images: [
                    'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=800'
                ],
                stock: 30,
                badge: '',
                active: true,
                featured: true
            },
            {
                id: this.generateId(),
                name: 'Pantalon Tailleur Femme',
                price: 109.00,
                category: 'femme',
                type: 'Pantalon',
                description: 'Pantalon tailleur confortable et chic',
                colors: ['Noir', 'Gris', 'Bleu marine'],
                sizes: ['S', 'M', 'L', 'XL'],
                images: [
                    'https://images.unsplash.com/photo-1594633313593-bab3825d0caf?w=800'
                ],
                stock: 20,
                badge: '',
                active: true,
                featured: true
            },
            {
                id: this.generateId(),
                name: 'Veste Blazer Premium',
                price: 189.00,
                category: 'femme',
                type: 'Veste',
                description: 'Blazer élégant pour un look professionnel',
                colors: ['Noir', 'Camel', 'Gris'],
                sizes: ['S', 'M', 'L'],
                images: [
                    'https://images.unsplash.com/photo-1591369822096-ffd140ec948f?w=800'
                ],
                stock: 15,
                badge: 'sale',
                active: true,
                featured: true
            },
            {
                id: this.generateId(),
                name: 'Sac à Main Cuir',
                price: 159.00,
                category: 'accessoires',
                type: 'Sac',
                description: 'Sac à main en cuir véritable de qualité',
                colors: ['Noir', 'Camel', 'Bordeaux'],
                sizes: ['Unique'],
                images: [
                    'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=800'
                ],
                stock: 12,
                badge: '',
                active: true,
                featured: true
            },
            {
                id: this.generateId(),
                name: 'Écharpe Laine Cachemire',
                price: 69.00,
                category: 'accessoires',
                type: 'Écharpe',
                description: 'Écharpe douce en laine et cachemire',
                colors: ['Beige', 'Gris', 'Noir', 'Rouge'],
                sizes: ['Unique'],
                images: [
                    'https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?w=800'
                ],
                stock: 40,
                badge: '',
                active: true,
                featured: true
            },
            {
                id: this.generateId(),
                name: 'Costume Deux Pièces',
                price: 399.00,
                category: 'homme',
                type: 'Costume',
                description: 'Costume élégant coupe ajustée',
                colors: ['Bleu marine', 'Gris anthracite', 'Noir'],
                sizes: ['M', 'L', 'XL', 'XXL'],
                images: [
                    'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=800'
                ],
                stock: 10,
                badge: '',
                active: true,
                featured: true
            },
            {
                id: this.generateId(),
                name: 'Robe Longue Soirée',
                price: 219.00,
                category: 'femme',
                type: 'Robe',
                description: 'Robe de soirée longue élégante',
                colors: ['Noir', 'Bordeaux', 'Bleu roi'],
                sizes: ['S', 'M', 'L'],
                images: [
                    'https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=800'
                ],
                stock: 8,
                badge: 'new',
                active: true,
                featured: true
            },
            {
                id: this.generateId(),
                name: 'Chino Slim Homme',
                price: 79.00,
                category: 'homme',
                type: 'Pantalon',
                description: 'Pantalon chino coupe slim moderne',
                colors: ['Beige', 'Kaki', 'Bleu marine'],
                sizes: ['M', 'L', 'XL'],
                images: [
                    'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=800'
                ],
                stock: 35,
                badge: 'sale',
                active: true,
                featured: false
            },
            {
                id: this.generateId(),
                name: 'Pull Cachemire',
                price: 149.00,
                category: 'femme',
                type: 'Pull',
                description: 'Pull en cachemire doux et confortable',
                colors: ['Beige', 'Gris', 'Noir', 'Rose poudré'],
                sizes: ['S', 'M', 'L', 'XL'],
                images: [
                    'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=800'
                ],
                stock: 22,
                badge: 'new',
                active: true,
                featured: false
            }
        ];
        this.setData(this.KEYS.PRODUCTS, products);
    },

    getProducts(filters = {}) {
        let products = this.getData(this.KEYS.PRODUCTS) || [];
        
        if (filters.category) {
            products = products.filter(p => p.category === filters.category);
        }
        if (filters.active !== undefined) {
            products = products.filter(p => p.active === filters.active);
        }
        if (filters.featured) {
            products = products.filter(p => p.featured === true);
        }
        if (filters.search) {
            const search = filters.search.toLowerCase();
            products = products.filter(p => 
                p.name.toLowerCase().includes(search) ||
                p.description.toLowerCase().includes(search)
            );
        }
        
        return products;
    },

    getProduct(id) {
        const products = this.getData(this.KEYS.PRODUCTS) || [];
        return products.find(p => p.id === id);
    },

    addProduct(product) {
        const products = this.getData(this.KEYS.PRODUCTS) || [];
        product.id = this.generateId();
        products.push(product);
        return this.setData(this.KEYS.PRODUCTS, products);
    },

    updateProduct(id, updates) {
        const products = this.getData(this.KEYS.PRODUCTS) || [];
        const index = products.findIndex(p => p.id === id);
        if (index !== -1) {
            products[index] = { ...products[index], ...updates };
            return this.setData(this.KEYS.PRODUCTS, products);
        }
        return false;
    },

    deleteProduct(id) {
        const products = this.getData(this.KEYS.PRODUCTS) || [];
        const filtered = products.filter(p => p.id !== id);
        return this.setData(this.KEYS.PRODUCTS, filtered);
    },

    // ========== COMMANDES ==========

    initDefaultOrders() {
        const orders = [
            {
                id: this.generateId(),
                orderNumber: 'CMD001',
                customerId: 'CUST001',
                customerName: 'Marie Dupont',
                customerEmail: 'marie.dupont@email.com',
                customerPhone: '+33 6 12 34 56 78',
                date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
                items: [
                    { productId: 'P1', name: 'Robe Élégante Midi', price: 129, quantity: 1 }
                ],
                subtotal: 129,
                shipping: 5.90,
                total: 134.90,
                status: 'pending',
                shippingAddress: '15 Rue de la Paix, 75001 Paris'
            },
            {
                id: this.generateId(),
                orderNumber: 'CMD002',
                customerId: 'CUST002',
                customerName: 'Jean Martin',
                customerEmail: 'jean.martin@email.com',
                customerPhone: '+33 6 23 45 67 89',
                date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
                items: [
                    { productId: 'P2', name: 'Chemise Lin Blanche', price: 89, quantity: 2 }
                ],
                subtotal: 178,
                shipping: 0,
                total: 178,
                status: 'delivered',
                shippingAddress: '32 Avenue Montaigne, 75008 Paris'
            },
            {
                id: this.generateId(),
                orderNumber: 'CMD003',
                customerId: 'CUST003',
                customerName: 'Sophie Laurent',
                customerEmail: 'sophie.laurent@email.com',
                customerPhone: '+33 6 34 56 78 90',
                date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
                items: [
                    { productId: 'P3', name: 'Pantalon Tailleur', price: 109, quantity: 1 },
                    { productId: 'P4', name: 'Veste Blazer', price: 189, quantity: 1 }
                ],
                subtotal: 298,
                shipping: 0,
                total: 298,
                status: 'shipped',
                shippingAddress: '8 Boulevard Saint-Germain, 75005 Paris'
            }
        ];
        this.setData(this.KEYS.ORDERS, orders);
    },

    getOrders(filters = {}) {
        let orders = this.getData(this.KEYS.ORDERS) || [];
        
        if (filters.status) {
            orders = orders.filter(o => o.status === filters.status);
        }
        if (filters.search) {
            const search = filters.search.toLowerCase();
            orders = orders.filter(o => 
                o.orderNumber.toLowerCase().includes(search) ||
                o.customerName.toLowerCase().includes(search)
            );
        }
        
        return orders.sort((a, b) => new Date(b.date) - new Date(a.date));
    },

    getOrder(id) {
        const orders = this.getData(this.KEYS.ORDERS) || [];
        return orders.find(o => o.id === id);
    },

    addOrder(order) {
        const orders = this.getData(this.KEYS.ORDERS) || [];
        order.id = this.generateId();
        order.orderNumber = 'CMD' + String(orders.length + 1).padStart(3, '0');
        order.date = new Date().toISOString();
        orders.push(order);
        return this.setData(this.KEYS.ORDERS, orders);
    },

    updateOrderStatus(id, status) {
        const orders = this.getData(this.KEYS.ORDERS) || [];
        const index = orders.findIndex(o => o.id === id);
        if (index !== -1) {
            orders[index].status = status;
            return this.setData(this.KEYS.ORDERS, orders);
        }
        return false;
    },

    // ========== CLIENTS ==========

    initDefaultCustomers() {
        const customers = [
            {
                id: 'CUST001',
                name: 'Marie Dupont',
                email: 'marie.dupont@email.com',
                phone: '+33 6 12 34 56 78',
                totalOrders: 3,
                totalSpent: 487.50,
                joinDate: '2025-12-15'
            },
            {
                id: 'CUST002',
                name: 'Jean Martin',
                email: 'jean.martin@email.com',
                phone: '+33 6 23 45 67 89',
                totalOrders: 5,
                totalSpent: 892.00,
                joinDate: '2025-11-20'
            },
            {
                id: 'CUST003',
                name: 'Sophie Laurent',
                email: 'sophie.laurent@email.com',
                phone: '+33 6 34 56 78 90',
                totalOrders: 2,
                totalSpent: 356.80,
                joinDate: '2026-01-10'
            }
        ];
        this.setData(this.KEYS.CUSTOMERS, customers);
    },

    getCustomers() {
        return this.getData(this.KEYS.CUSTOMERS) || [];
    },

    // ========== PARAMÈTRES ==========

    initDefaultSettings() {
        const settings = {
            shopName: 'DJULAYMO',
            shopDescription: 'Mode moderne et élégante pour tous',
            email: 'contact@djulaymo.com',
            phone: '+33 1 23 45 67 89',
            address: '123 Avenue des Champs-Élysées, 75008 Paris',
            shippingCost: 5.90,
            freeShippingThreshold: 100,
            deliveryTime: '3-5 jours ouvrés'
        };
        this.setData(this.KEYS.SETTINGS, settings);
    },

    getSettings() {
        return this.getData(this.KEYS.SETTINGS) || {};
    },

    updateSettings(settings) {
        return this.setData(this.KEYS.SETTINGS, settings);
    },

    // ========== CODES PROMO ==========

    initDefaultPromoCodes() {
        const promoCodes = [
            { id: this.generateId(), code: 'WELCOME10', discount: 10, type: 'percentage', active: true },
            { id: this.generateId(), code: 'SUMMER20', discount: 20, type: 'percentage', active: true },
            { id: this.generateId(), code: 'SAVE15', discount: 15, type: 'fixed', active: true }
        ];
        this.setData(this.KEYS.PROMO_CODES, promoCodes);
    },

    getPromoCodes() {
        return this.getData(this.KEYS.PROMO_CODES) || [];
    },

    addPromoCode(promo) {
        const promos = this.getPromoCodes();
        promo.id = this.generateId();
        promos.push(promo);
        return this.setData(this.KEYS.PROMO_CODES, promos);
    },

    updatePromoCode(id, updates) {
        const promos = this.getPromoCodes();
        const index = promos.findIndex(p => p.id === id);
        if (index !== -1) {
            promos[index] = { ...promos[index], ...updates };
            return this.setData(this.KEYS.PROMO_CODES, promos);
        }
        return false;
    },

    deletePromoCode(id) {
        const promos = this.getPromoCodes();
        const filtered = promos.filter(p => p.id !== id);
        return this.setData(this.KEYS.PROMO_CODES, filtered);
    },

    // ========== CONTENU ==========

    initDefaultContent() {
        const content = {
            hero: {
                title: 'Collection Printemps 2026',
                subtitle: 'Découvrez notre nouvelle collection élégante',
                buttonText: 'Découvrir'
            },
            about: {
                mission: 'Créer une mode accessible, durable et élégante pour tous',
                story: 'Fondée en 2024, Djulaymo est née de la passion pour la mode intemporelle...'
            }
        };
        this.setData(this.KEYS.CONTENT, content);
    },

    getContent() {
        return this.getData(this.KEYS.CONTENT) || {};
    },

    updateContent(content) {
        return this.setData(this.KEYS.CONTENT, content);
    },

    // ========== PANIER ==========

    getCart() {
        return this.getData(this.KEYS.CART) || [];
    },

    setCart(cart) {
        return this.setData(this.KEYS.CART, cart);
    },

    addToCart(product, quantity = 1) {
        const cart = this.getCart();
        const existingItem = cart.find(item => item.id === product.id);
        
        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            cart.push({ ...product, quantity });
        }
        
        return this.setCart(cart);
    },

    removeFromCart(productId) {
        const cart = this.getCart();
        const filtered = cart.filter(item => item.id !== productId);
        return this.setCart(filtered);
    },

    updateCartQuantity(productId, quantity) {
        const cart = this.getCart();
        const item = cart.find(i => i.id === productId);
        if (item) {
            item.quantity = quantity;
            return this.setCart(cart);
        }
        return false;
    },

    clearCart() {
        return this.setCart([]);
    },

    // ========== STATISTIQUES ==========

    getStats() {
        const orders = this.getOrders();
        const products = this.getProducts();
        const customers = this.getCustomers();
        
        const thisMonth = new Date().getMonth();
        const thisYear = new Date().getFullYear();
        
        const monthlyOrders = orders.filter(o => {
            const orderDate = new Date(o.date);
            return orderDate.getMonth() === thisMonth && orderDate.getFullYear() === thisYear;
        });
        
        const monthlyRevenue = monthlyOrders.reduce((sum, order) => sum + order.total, 0);
        
        return {
            totalProducts: products.length,
            totalOrders: orders.length,
            totalCustomers: customers.length,
            monthlyRevenue: monthlyRevenue,
            pendingOrders: orders.filter(o => o.status === 'pending').length,
            shippedOrders: orders.filter(o => o.status === 'shipped').length,
            deliveredOrders: orders.filter(o => o.status === 'delivered').length
        };
    }
};

// Initialiser les données au chargement
DataManager.init();

// Rendre accessible globalement
if (typeof window !== 'undefined') {
    window.DataManager = DataManager;
}
