// Admin Settings Management

let allPromoCodes = [];

document.addEventListener('DOMContentLoaded', () => {
    loadSettings();
    loadPromoCodes();
    setupEventListeners();
    setupTabs();
});

// Configuration des onglets
function setupTabs() {
    const tabBtns = document.querySelectorAll('.tab-btn');
    
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const tabName = btn.dataset.tab;
            
            // Activer l'onglet
            tabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            // Afficher le contenu
            document.querySelectorAll('.tab-content').forEach(content => {
                content.classList.remove('active');
            });
            document.getElementById(tabName + '-tab').classList.add('active');
        });
    });
}

// Charger les paramètres
function loadSettings() {
    const settings = DataManager.getSettings();
    
    document.getElementById('shop-name').value = settings.shopName || '';
    document.getElementById('shop-description').value = settings.shopDescription || '';
    document.getElementById('shop-email').value = settings.email || '';
    document.getElementById('shop-phone').value = settings.phone || '';
    document.getElementById('shop-address').value = settings.address || '';
    document.getElementById('shipping-cost').value = settings.shippingCost || 0;
    document.getElementById('free-shipping-threshold').value = settings.freeShippingThreshold || 0;
    document.getElementById('delivery-time').value = settings.deliveryTime || '';
}

// Charger les codes promo
function loadPromoCodes() {
    allPromoCodes = DataManager.getPromoCodes();
    renderPromoCodes();
}

// Rendre les codes promo
function renderPromoCodes() {
    const tbody = document.getElementById('promo-list');
    if (!tbody) return;
    
    if (allPromoCodes.length === 0) {
        tbody.innerHTML = '<tr><td colspan="5" style="text-align: center;">Aucun code promo</td></tr>';
        return;
    }
    
    tbody.innerHTML = allPromoCodes.map(promo => `
        <tr>
            <td><strong>${promo.code}</strong></td>
            <td>${promo.discount}${promo.type === 'percentage' ? '%' : '€'}</td>
            <td>${promo.type === 'percentage' ? 'Pourcentage' : 'Montant fixe'}</td>
            <td>${getStatusBadge(promo.active ? 'active' : 'inactive')}</td>
            <td>
                <button class="btn btn-sm btn-primary" onclick="editPromo('${promo.id}')">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="btn btn-sm btn-danger" onclick="deletePromo('${promo.id}')">
                    <i class="fas fa-trash"></i>
                </button>
            </td>
        </tr>
    `).join('');
}

// Configurer les événements
function setupEventListeners() {
    // Formulaire général
    const generalForm = document.getElementById('general-form');
    if (generalForm) {
        generalForm.addEventListener('submit', (e) => {
            e.preventDefault();
            saveGeneralSettings();
        });
    }
    
    // Formulaire livraison
    const shippingForm = document.getElementById('shipping-form');
    if (shippingForm) {
        shippingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            saveShippingSettings();
        });
    }
    
    // Bouton ajouter promo
    const addPromoBtn = document.getElementById('add-promo-btn');
    if (addPromoBtn) {
        addPromoBtn.addEventListener('click', () => openPromoModal());
    }
    
    // Modal promo
    const closePromoModal = document.getElementById('close-promo-modal');
    const cancelPromo = document.getElementById('cancel-promo');
    
    if (closePromoModal) {
        closePromoModal.addEventListener('click', () => closePromo());
    }
    if (cancelPromo) {
        cancelPromo.addEventListener('click', () => closePromo());
    }
    
    // Formulaire promo
    const promoForm = document.getElementById('promo-form');
    if (promoForm) {
        promoForm.addEventListener('submit', (e) => {
            e.preventDefault();
            savePromo();
        });
    }
}

// Sauvegarder les paramètres généraux
function saveGeneralSettings() {
    const settings = DataManager.getSettings();
    
    settings.shopName = document.getElementById('shop-name').value;
    settings.shopDescription = document.getElementById('shop-description').value;
    settings.email = document.getElementById('shop-email').value;
    settings.phone = document.getElementById('shop-phone').value;
    settings.address = document.getElementById('shop-address').value;
    
    if (DataManager.updateSettings(settings)) {
        showNotification('Paramètres enregistrés avec succès !', 'success');
    } else {
        showNotification('Erreur lors de la sauvegarde', 'error');
    }
}

// Sauvegarder les paramètres de livraison
function saveShippingSettings() {
    const settings = DataManager.getSettings();
    
    settings.shippingCost = parseFloat(document.getElementById('shipping-cost').value);
    settings.freeShippingThreshold = parseFloat(document.getElementById('free-shipping-threshold').value);
    settings.deliveryTime = document.getElementById('delivery-time').value;
    
    if (DataManager.updateSettings(settings)) {
        showNotification('Paramètres de livraison enregistrés !', 'success');
    } else {
        showNotification('Erreur lors de la sauvegarde', 'error');
    }
}

// Ouvrir le modal promo
function openPromoModal(promo = null) {
    const modal = document.getElementById('promo-modal');
    const title = document.getElementById('promo-modal-title');
    const form = document.getElementById('promo-form');
    
    if (!modal) return;
    
    if (promo) {
        title.textContent = 'Modifier le code promo';
        document.getElementById('promo-id').value = promo.id;
        document.getElementById('promo-code').value = promo.code;
        document.getElementById('promo-discount').value = promo.discount;
        document.getElementById('promo-type').value = promo.type;
        document.getElementById('promo-active').checked = promo.active;
    } else {
        title.textContent = 'Ajouter un code promo';
        form.reset();
        document.getElementById('promo-active').checked = true;
    }
    
    modal.classList.add('show');
}

// Fermer le modal promo
function closePromo() {
    const modal = document.getElementById('promo-modal');
    if (modal) {
        modal.classList.remove('show');
    }
}

// Sauvegarder le code promo
function savePromo() {
    const id = document.getElementById('promo-id').value;
    
    const promo = {
        code: document.getElementById('promo-code').value.toUpperCase(),
        discount: parseFloat(document.getElementById('promo-discount').value),
        type: document.getElementById('promo-type').value,
        active: document.getElementById('promo-active').checked
    };
    
    let success = false;
    if (id) {
        // Mise à jour
        success = DataManager.updatePromoCode(id, promo);
        showNotification('Code promo modifié !', 'success');
    } else {
        // Nouveau
        success = DataManager.addPromoCode(promo);
        showNotification('Code promo ajouté !', 'success');
    }
    
    if (success) {
        closePromo();
        loadPromoCodes();
    }
}

// Modifier un code promo
function editPromo(id) {
    const promo = allPromoCodes.find(p => p.id === id);
    if (promo) {
        openPromoModal(promo);
    }
}

// Supprimer un code promo
function deletePromo(id) {
    if (confirmDelete('Êtes-vous sûr de vouloir supprimer ce code promo ?')) {
        if (DataManager.deletePromoCode(id)) {
            showNotification('Code promo supprimé', 'success');
            loadPromoCodes();
        }
    }
}

// Rendre les fonctions accessibles globalement
window.editPromo = editPromo;
window.deletePromo = deletePromo;
