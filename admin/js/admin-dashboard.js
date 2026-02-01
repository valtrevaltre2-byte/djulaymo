// Admin Dashboard Script

document.addEventListener('DOMContentLoaded', () => {
    loadDashboardStats();
    loadRecentOrders();
    loadCharts();
});

// Charger les statistiques
function loadDashboardStats() {
    const stats = DataManager.getStats();
    
    document.getElementById('stat-revenue').textContent = formatPrice(stats.monthlyRevenue);
    document.getElementById('stat-orders').textContent = stats.totalOrders;
    document.getElementById('stat-customers').textContent = stats.totalCustomers;
    document.getElementById('stat-products').textContent = stats.totalProducts;
}

// Charger les commandes récentes
function loadRecentOrders() {
    const orders = DataManager.getOrders();
    const recentOrders = orders.slice(0, 5);
    const tbody = document.getElementById('recent-orders');
    
    if (!tbody) return;
    
    if (recentOrders.length === 0) {
        tbody.innerHTML = '<tr><td colspan="5" style="text-align: center;">Aucune commande</td></tr>';
        return;
    }
    
    tbody.innerHTML = recentOrders.map(order => `
        <tr>
            <td><strong>${order.orderNumber}</strong></td>
            <td>${order.customerName}</td>
            <td>${formatDate(order.date)}</td>
            <td>${formatPrice(order.total)}</td>
            <td>${getStatusBadge(order.status)}</td>
        </tr>
    `).join('');
}

// Charger les graphiques
function loadCharts() {
    loadRevenueChart();
    loadCategoriesChart();
}

// Graphique des revenus
function loadRevenueChart() {
    const ctx = document.getElementById('revenue-chart');
    if (!ctx) return;
    
    const orders = DataManager.getOrders();
    const last7Days = [];
    const revenues = [];
    
    for (let i = 6; i >= 0; i--) {
        const date = new Date();
        date.setDate(date.getDate() - i);
        const dateStr = date.toISOString().split('T')[0];
        last7Days.push(date.toLocaleDateString('fr-FR', { day: '2-digit', month: 'short' }));
        
        const dayRevenue = orders
            .filter(o => o.date.split('T')[0] === dateStr)
            .reduce((sum, o) => sum + o.total, 0);
        
        revenues.push(dayRevenue);
    }
    
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: last7Days,
            datasets: [{
                label: 'Revenus (€)',
                data: revenues,
                borderColor: '#3b82f6',
                backgroundColor: 'rgba(59, 130, 246, 0.1)',
                tension: 0.4,
                fill: true
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        callback: function(value) {
                            return value + '€';
                        }
                    }
                }
            }
        }
    });
}

// Graphique des catégories
function loadCategoriesChart() {
    const ctx = document.getElementById('categories-chart');
    if (!ctx) return;
    
    const products = DataManager.getProducts();
    const categories = {
        'femme': { label: 'Femme', count: 0, color: '#ec4899' },
        'homme': { label: 'Homme', count: 0, color: '#3b82f6' },
        'accessoires': { label: 'Accessoires', count: 0, color: '#f59e0b' }
    };
    
    products.forEach(p => {
        if (categories[p.category]) {
            categories[p.category].count++;
        }
    });
    
    const data = Object.values(categories);
    
    new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: data.map(c => c.label),
            datasets: [{
                data: data.map(c => c.count),
                backgroundColor: data.map(c => c.color),
                borderWidth: 2,
                borderColor: '#fff'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom'
                }
            }
        }
    });
}
