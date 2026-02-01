// Admin Products Management

let allProducts = [];
let filteredProducts = [];
let currentProduct = null;

document.addEventListener('DOMContentLoaded', () => {
    loadProducts();
    setupEventListeners();
});

// Charger tous les produits
function loadProducts() {
    allProducts = DataManager.getProducts();
    filteredProducts = [...allProducts];
    renderProducts();
}

// Rendre les produits
function renderProducts() {
    const container = document.getElementById('products-list');
    if (!container) return;
    
    if (filteredProducts.length === 0) {
        container.innerHTML = '<div class="empty-state"><i class="fas fa-box-open"></i><p>Aucun produit trouvé</p></div>';
        return;
    }
    
    container.innerHTML = filteredProducts.map(product => `
        <div class="product-admin-card">
            <div class="product-admin-image">
                <img src="${product.images[0]}" alt="${product.name}">
                ${product.badge ? `<span class="product-badge-${product.badge}">${product.badge === 'new' ? 'Nouveau' : 'Solde'}</span>` : ''}
            </div>
            <div class="product-admin-info">
                <h3>${product.name}</h3>
                <p class="product-category">${getCategoryLabel(product.category)} - ${product.type}</p>
                <p class="product-price">${formatPrice(product.price)}</p>
                <div class="product-meta">
                    <span><i class="fas fa-box"></i> Stock: ${product.stock}</span>
                    <span>${getStatusBadge(product.active ? 'active' : 'inactive')}</span>
                </div>
            </div>
            <div class="product-admin-actions">
                <button class="btn btn-sm btn-primary" onclick="editProduct('${product.id}')">
                    <i class="fas fa-edit"></i> Modifier
                </button>
                <button class="btn btn-sm btn-danger" onclick="deleteProduct('${product.id}')">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        </div>
    `).join('');
}

// Configurer les événements
function setupEventListeners() {
    // Bouton ajouter
    const addBtn = document.getElementById('add-product-btn');
    if (addBtn) {
        addBtn.addEventListener('click', () => openProductModal());
    }
    
    // Recherche
    const searchInput = document.getElementById('search-products');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            filterProducts();
        });
    }
    
    // Filtres
    const categoryFilter = document.getElementById('filter-category');
    const statusFilter = document.getElementById('filter-status');
    
    if (categoryFilter) {
        categoryFilter.addEventListener('change', () => filterProducts());
    }
    if (statusFilter) {
        statusFilter.addEventListener('change', () => filterProducts());
    }
    
    // Modal
    const closeModal = document.getElementById('close-modal');
    const cancelBtn = document.getElementById('cancel-btn');
    
    if (closeModal) {
        closeModal.addEventListener('click', () => closeProductModal());
    }
    if (cancelBtn) {
        cancelBtn.addEventListener('click', () => closeProductModal());
    }
    
    // Formulaire
    const form = document.getElementById('product-form');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            saveProduct();
        });
    }
}

// Filtrer les produits
function filterProducts() {
    const search = document.getElementById('search-products')?.value.toLowerCase() || '';
    const category = document.getElementById('filter-category')?.value || '';
    const status = document.getElementById('filter-status')?.value || '';
    
    filteredProducts = allProducts.filter(product => {
        const matchSearch = product.name.toLowerCase().includes(search) || 
                          product.description.toLowerCase().includes(search);
        const matchCategory = !category || product.category === category;
        const matchStatus = !status || (status === 'active' ? product.active : !product.active);
        
        return matchSearch && matchCategory && matchStatus;
    });
    
    renderProducts();
}

// Ouvrir le modal (nouveau produit)
function openProductModal(product = null) {
    currentProduct = product;
    const modal = document.getElementById('product-modal');
    const title = document.getElementById('modal-title');
    const form = document.getElementById('product-form');
    
    if (!modal) return;
    
    if (product) {
        title.textContent = 'Modifier le produit';
        fillFormWithProduct(product);
    } else {
        title.textContent = 'Ajouter un produit';
        form.reset();
        document.getElementById('product-active').checked = true;
    }
    
    modal.classList.add('show');
}

// Fermer le modal
function closeProductModal() {
    const modal = document.getElementById('product-modal');
    if (modal) {
        modal.classList.remove('show');
    }
    currentProduct = null;
}

// Remplir le formulaire avec les données du produit
function fillFormWithProduct(product) {
    document.getElementById('product-id').value = product.id;
    document.getElementById('product-name').value = product.name;
    document.getElementById('product-price').value = product.price;
    document.getElementById('product-category').value = product.category;
    document.getElementById('product-type').value = product.type;
    document.getElementById('product-description').value = product.description || '';
    document.getElementById('product-colors').value = product.colors.join(', ');
    document.getElementById('product-sizes').value = product.sizes.join(', ');
    document.getElementById('product-stock').value = product.stock;
    document.getElementById('badge-new').checked = product.badge === 'new';
    document.getElementById('badge-sale').checked = product.badge === 'sale';
    document.getElementById('product-images').value = product.images.join(', ');
    document.getElementById('product-active').checked = product.active;
}

// Sauvegarder le produit
function saveProduct() {
    const id = document.getElementById('product-id').value;
    
    const product = {
        name: document.getElementById('product-name').value,
        price: parseFloat(document.getElementById('product-price').value),
        category: document.getElementById('product-category').value,
        type: document.getElementById('product-type').value,
        description: document.getElementById('product-description').value,
        colors: document.getElementById('product-colors').value.split(',').map(c => c.trim()).filter(c => c),
        sizes: document.getElementById('product-sizes').value.split(',').map(s => s.trim()).filter(s => s),
        stock: parseInt(document.getElementById('product-stock').value),
        badge: document.getElementById('badge-new').checked ? 'new' : (document.getElementById('badge-sale').checked ? 'sale' : ''),
        images: document.getElementById('product-images').value.split(',').map(i => i.trim()).filter(i => i),
        active: document.getElementById('product-active').checked,
        featured: false
    };
    
    let success = false;
    if (id) {
        // Mise à jour
        success = DataManager.updateProduct(id, product);
        showNotification('Produit modifié avec succès !', 'success');
    } else {
        // Nouveau produit
        success = DataManager.addProduct(product);
        showNotification('Produit ajouté avec succès !', 'success');
    }
    
    if (success) {
        closeProductModal();
        loadProducts();
    }
}

// Modifier un produit
function editProduct(id) {
    const product = DataManager.getProduct(id);
    if (product) {
        openProductModal(product);
    }
}

// Supprimer un produit
function deleteProduct(id) {
    if (confirmDelete('Êtes-vous sûr de vouloir supprimer ce produit ?')) {
        if (DataManager.deleteProduct(id)) {
            showNotification('Produit supprimé', 'success');
            loadProducts();
        }
    }
}

// Obtenir le label de la catégorie
function getCategoryLabel(category) {
    const labels = {
        'femme': 'Femme',
        'homme': 'Homme',
        'accessoires': 'Accessoires'
    };
    return labels[category] || category;
}

// Rendre les fonctions accessibles globalement
window.editProduct = editProduct;
window.deleteProduct = deleteProduct;
