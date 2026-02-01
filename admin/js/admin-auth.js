// Admin Authentication System

const AdminAuth = {
    SESSION_KEY: 'djulaymo_admin_session',
    CREDENTIALS: {
        username: 'admin',
        password: 'admin123'
    },

    // Vérifier si l'utilisateur est connecté
    isLoggedIn() {
        const session = localStorage.getItem(this.SESSION_KEY);
        if (!session) return false;
        
        try {
            const sessionData = JSON.parse(session);
            const now = Date.now();
            
            // Session expire après 24 heures
            if (now - sessionData.timestamp > 24 * 60 * 60 * 1000) {
                this.logout();
                return false;
            }
            
            return true;
        } catch (e) {
            return false;
        }
    },

    // Connexion
    login(username, password, remember = false) {
        if (username === this.CREDENTIALS.username && password === this.CREDENTIALS.password) {
            const session = {
                user: username,
                timestamp: Date.now(),
                remember: remember
            };
            localStorage.setItem(this.SESSION_KEY, JSON.stringify(session));
            return true;
        }
        return false;
    },

    // Déconnexion
    logout() {
        localStorage.removeItem(this.SESSION_KEY);
        window.location.href = 'admin-login.html';
    },

    // Protéger les pages admin
    requireAuth() {
        if (!this.isLoggedIn()) {
            window.location.href = 'admin-login.html';
        }
    },

    // Rediriger si déjà connecté
    redirectIfLoggedIn() {
        if (this.isLoggedIn()) {
            window.location.href = 'admin-dashboard.html';
        }
    }
};

// Fonction pour afficher les notifications
function showNotification(message, type = 'success') {
    const notification = document.getElementById('notification');
    if (!notification) return;
    
    notification.textContent = message;
    notification.className = `notification show ${type}`;
    
    setTimeout(() => {
        notification.classList.remove('show');
    }, 3000);
}

// Sur la page de connexion
if (window.location.pathname.includes('admin-login.html')) {
    // Rediriger si déjà connecté
    AdminAuth.redirectIfLoggedIn();
    
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const username = document.getElementById('username').value;
            const password = document.getElementById('password').value;
            const remember = document.getElementById('remember').checked;
            
            if (AdminAuth.login(username, password, remember)) {
                showNotification('Connexion réussie !', 'success');
                setTimeout(() => {
                    window.location.href = 'admin-dashboard.html';
                }, 500);
            } else {
                showNotification('Identifiants incorrects', 'error');
            }
        });
    }
}

// Sur les pages admin
if (window.location.pathname.includes('admin/admin-') && !window.location.pathname.includes('admin-login.html')) {
    // Protéger la page
    AdminAuth.requireAuth();
    
    // Bouton de déconnexion
    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
            if (confirm('Êtes-vous sûr de vouloir vous déconnecter ?')) {
                AdminAuth.logout();
            }
        });
    }
}

// Rendre accessible globalement
window.AdminAuth = AdminAuth;
window.showNotification = showNotification;
