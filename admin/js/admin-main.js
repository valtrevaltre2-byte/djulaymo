// Admin Main - Fonctions communes à toutes les pages admin

// Toggle sidebar mobile
document.addEventListener('DOMContentLoaded', () => {
    const menuToggle = document.getElementById('menu-toggle');
    const sidebar = document.getElementById('sidebar');
    const sidebarToggle = document.getElementById('sidebar-toggle');
    
    if (menuToggle && sidebar) {
        menuToggle.addEventListener('click', () => {
            sidebar.classList.add('show');
        });
    }
    
    if (sidebarToggle && sidebar) {
        sidebarToggle.addEventListener('click', () => {
            sidebar.classList.remove('show');
        });
    }
    
    // Fermer sidebar au clic en dehors (mobile)
    document.addEventListener('click', (e) => {
        if (sidebar && sidebar.classList.contains('show')) {
            if (!sidebar.contains(e.target) && !menuToggle.contains(e.target)) {
                sidebar.classList.remove('show');
            }
        }
    });
});

// Formater les prix
function formatPrice(price) {
    return new Intl.NumberFormat('fr-FR', {
        style: 'currency',
        currency: 'EUR'
    }).format(price);
}

// Formater les dates
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('fr-FR', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric'
    });
}

// Formater les dates avec heure
function formatDateTime(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('fr-FR', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
}

// Badge de statut
function getStatusBadge(status) {
    const statusMap = {
        'pending': { text: 'En attente', class: 'warning' },
        'processing': { text: 'En traitement', class: 'info' },
        'shipped': { text: 'Expédiée', class: 'primary' },
        'delivered': { text: 'Livrée', class: 'success' },
        'cancelled': { text: 'Annulée', class: 'danger' },
        'active': { text: 'Actif', class: 'success' },
        'inactive': { text: 'Inactif', class: 'secondary' }
    };
    
    const statusInfo = statusMap[status] || { text: status, class: 'secondary' };
    return `<span class="badge badge-${statusInfo.class}">${statusInfo.text}</span>`;
}

// Confirmation avant suppression
function confirmDelete(message = 'Êtes-vous sûr de vouloir supprimer cet élément ?') {
    return confirm(message);
}

// Export CSV
function exportToCSV(data, filename) {
    if (!data || data.length === 0) {
        showNotification('Aucune donnée à exporter', 'error');
        return;
    }
    
    const headers = Object.keys(data[0]);
    let csv = headers.join(',') + '\n';
    
    data.forEach(row => {
        const values = headers.map(header => {
            const value = row[header];
            return typeof value === 'string' ? `"${value}"` : value;
        });
        csv += values.join(',') + '\n';
    });
    
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    window.URL.revokeObjectURL(url);
    
    showNotification('Export réussi !', 'success');
}

// Recherche en temps réel
function setupSearch(inputId, items, filterFn) {
    const input = document.getElementById(inputId);
    if (!input) return;
    
    input.addEventListener('input', (e) => {
        const search = e.target.value.toLowerCase();
        filterFn(search);
    });
}

// Filtre par select
function setupFilter(selectId, items, filterFn) {
    const select = document.getElementById(selectId);
    if (!select) return;
    
    select.addEventListener('change', (e) => {
        const value = e.target.value;
        filterFn(value);
    });
}

// Rendre les fonctions accessibles globalement
window.formatPrice = formatPrice;
window.formatDate = formatDate;
window.formatDateTime = formatDateTime;
window.getStatusBadge = getStatusBadge;
window.confirmDelete = confirmDelete;
window.exportToCSV = exportToCSV;
window.setupSearch = setupSearch;
window.setupFilter = setupFilter;
