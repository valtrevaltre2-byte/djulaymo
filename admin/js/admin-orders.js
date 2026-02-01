// Admin Orders Management

let allOrders = [];
let filteredOrders = [];
let currentOrder = null;

document.addEventListener('DOMContentLoaded', () => {
    loadOrders();
    loadOrderStats();
    setupEventListeners();
});

// Charger toutes les commandes
function loadOrders() {
    allOrders = DataManager.getOrders();
    filteredOrders = [...allOrders];
    renderOrders();
}

// Charger les statistiques des commandes
function loadOrderStats() {
    const pending = allOrders.filter(o => o.status === 'pending').length;
    const shipped = allOrders.filter(o => o.status === 'shipped').length;
    const delivered = allOrders.filter(o => o.status === 'delivered').length;
    
    document.getElementById('pending-orders').textContent = pending;
    document.getElementById('shipped-orders').textContent = shipped;
    document.getElementById('delivered-orders').textContent = delivered;
}

// Rendre les commandes
function renderOrders() {
    const tbody = document.getElementById('orders-list');
    if (!tbody) return;
    
    if (filteredOrders.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" style="text-align: center;">Aucune commande trouvée</td></tr>';
        return;
    }
    
    tbody.innerHTML = filteredOrders.map(order => `
        <tr>
            <td><strong>${order.orderNumber}</strong></td>
            <td>${order.customerName}</td>
            <td>${formatDate(order.date)}</td>
            <td>${order.items.length} article(s)</td>
            <td><strong>${formatPrice(order.total)}</strong></td>
            <td>${getStatusBadge(order.status)}</td>
            <td>
                <button class="btn btn-sm btn-primary" onclick="viewOrder('${order.id}')">
                    <i class="fas fa-eye"></i>
                </button>
            </td>
        </tr>
    `).join('');
}

// Configurer les événements
function setupEventListeners() {
    // Recherche
    const searchInput = document.getElementById('search-orders');
    if (searchInput) {
        searchInput.addEventListener('input', () => filterOrders());
    }
    
    // Filtre statut
    const statusFilter = document.getElementById('filter-status');
    if (statusFilter) {
        statusFilter.addEventListener('change', () => filterOrders());
    }
    
    // Export
    const exportBtn = document.getElementById('export-orders');
    if (exportBtn) {
        exportBtn.addEventListener('click', () => exportOrders());
    }
    
    // Modal
    const closeModal = document.getElementById('close-modal');
    const closeDetail = document.getElementById('close-detail');
    
    if (closeModal) {
        closeModal.addEventListener('click', () => closeOrderModal());
    }
    if (closeDetail) {
        closeDetail.addEventListener('click', () => closeOrderModal());
    }
    
    // Mise à jour du statut
    const saveStatus = document.getElementById('save-status');
    if (saveStatus) {
        saveStatus.addEventListener('click', () => updateOrderStatus());
    }
    
    // Imprimer facture
    const printBtn = document.getElementById('print-invoice');
    if (printBtn) {
        printBtn.addEventListener('click', () => printInvoice());
    }
}

// Filtrer les commandes
function filterOrders() {
    const search = document.getElementById('search-orders')?.value.toLowerCase() || '';
    const status = document.getElementById('filter-status')?.value || '';
    
    filteredOrders = allOrders.filter(order => {
        const matchSearch = order.orderNumber.toLowerCase().includes(search) || 
                          order.customerName.toLowerCase().includes(search) ||
                          order.customerEmail.toLowerCase().includes(search);
        const matchStatus = !status || order.status === status;
        
        return matchSearch && matchStatus;
    });
    
    renderOrders();
}

// Voir les détails d'une commande
function viewOrder(id) {
    currentOrder = DataManager.getOrder(id);
    if (!currentOrder) return;
    
    const modal = document.getElementById('order-modal');
    if (!modal) return;
    
    // Remplir les détails
    document.getElementById('order-number').textContent = currentOrder.orderNumber;
    document.getElementById('detail-customer-name').textContent = currentOrder.customerName;
    document.getElementById('detail-customer-email').textContent = currentOrder.customerEmail;
    document.getElementById('detail-customer-phone').textContent = currentOrder.customerPhone;
    document.getElementById('detail-shipping-address').textContent = currentOrder.shippingAddress;
    
    // Items
    const itemsTable = document.getElementById('detail-items');
    itemsTable.innerHTML = currentOrder.items.map(item => `
        <tr>
            <td>${item.name}</td>
            <td>${item.quantity}</td>
            <td>${formatPrice(item.price)}</td>
            <td><strong>${formatPrice(item.price * item.quantity)}</strong></td>
        </tr>
    `).join('');
    
    // Totaux
    document.getElementById('detail-subtotal').textContent = formatPrice(currentOrder.subtotal);
    document.getElementById('detail-shipping').textContent = formatPrice(currentOrder.shipping);
    document.getElementById('detail-total').textContent = formatPrice(currentOrder.total);
    
    // Statut
    document.getElementById('update-status').value = currentOrder.status;
    
    modal.classList.add('show');
}

// Fermer le modal
function closeOrderModal() {
    const modal = document.getElementById('order-modal');
    if (modal) {
        modal.classList.remove('show');
    }
    currentOrder = null;
}

// Mettre à jour le statut
function updateOrderStatus() {
    if (!currentOrder) return;
    
    const newStatus = document.getElementById('update-status').value;
    
    if (DataManager.updateOrderStatus(currentOrder.id, newStatus)) {
        showNotification('Statut mis à jour avec succès !', 'success');
        loadOrders();
        loadOrderStats();
        closeOrderModal();
    } else {
        showNotification('Erreur lors de la mise à jour', 'error');
    }
}

// Exporter les commandes
function exportOrders() {
    const data = filteredOrders.map(order => ({
        'Numéro': order.orderNumber,
        'Client': order.customerName,
        'Email': order.customerEmail,
        'Date': formatDate(order.date),
        'Articles': order.items.length,
        'Montant': order.total,
        'Statut': order.status
    }));
    
    const filename = `commandes_${new Date().toISOString().split('T')[0]}.csv`;
    exportToCSV(data, filename);
}

// Imprimer la facture
function printInvoice() {
    if (!currentOrder) return;
    
    const printWindow = window.open('', '', 'width=800,height=600');
    
    const invoiceHTML = `
        <!DOCTYPE html>
        <html>
        <head>
            <title>Facture ${currentOrder.orderNumber}</title>
            <style>
                body { font-family: Arial, sans-serif; padding: 20px; }
                .header { text-align: center; margin-bottom: 30px; }
                .header h1 { margin: 0; }
                .info { margin-bottom: 20px; }
                .info h3 { margin: 10px 0; }
                table { width: 100%; border-collapse: collapse; margin: 20px 0; }
                th, td { border: 1px solid #ddd; padding: 10px; text-align: left; }
                th { background: #f4f4f4; }
                .total { text-align: right; margin-top: 20px; }
                .total strong { font-size: 18px; }
                @media print {
                    .no-print { display: none; }
                }
            </style>
        </head>
        <body>
            <div class="header">
                <h1>DJULAYMO</h1>
                <p>Facture ${currentOrder.orderNumber}</p>
            </div>
            
            <div class="info">
                <h3>Informations client</h3>
                <p><strong>Nom:</strong> ${currentOrder.customerName}</p>
                <p><strong>Email:</strong> ${currentOrder.customerEmail}</p>
                <p><strong>Téléphone:</strong> ${currentOrder.customerPhone}</p>
                <p><strong>Date:</strong> ${formatDate(currentOrder.date)}</p>
            </div>
            
            <div class="info">
                <h3>Adresse de livraison</h3>
                <p>${currentOrder.shippingAddress}</p>
            </div>
            
            <table>
                <thead>
                    <tr>
                        <th>Produit</th>
                        <th>Quantité</th>
                        <th>Prix unitaire</th>
                        <th>Total</th>
                    </tr>
                </thead>
                <tbody>
                    ${currentOrder.items.map(item => `
                        <tr>
                            <td>${item.name}</td>
                            <td>${item.quantity}</td>
                            <td>${formatPrice(item.price)}</td>
                            <td>${formatPrice(item.price * item.quantity)}</td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
            
            <div class="total">
                <p>Sous-total: ${formatPrice(currentOrder.subtotal)}</p>
                <p>Livraison: ${formatPrice(currentOrder.shipping)}</p>
                <p><strong>Total: ${formatPrice(currentOrder.total)}</strong></p>
            </div>
            
            <div class="no-print" style="text-align: center; margin-top: 30px;">
                <button onclick="window.print()">Imprimer</button>
                <button onclick="window.close()">Fermer</button>
            </div>
        </body>
        </html>
    `;
    
    printWindow.document.write(invoiceHTML);
    printWindow.document.close();
}

// Rendre les fonctions accessibles globalement
window.viewOrder = viewOrder;
