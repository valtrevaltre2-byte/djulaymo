# 🛍️ Djulaymo - Boutique de Mode en Ligne avec Panneau d'Administration Complet

**Une boutique e-commerce moderne et élégante avec un système de gestion intuitif accessible depuis n'importe quel appareil (mobile/ordinateur).**

---

## 🎯 Vue d'ensemble

Djulaymo est une boutique en ligne complète pour la mode moderne avec :
- ✨ **Frontend élégant** : Design minimaliste et responsive
- 🎛️ **Panneau d'administration complet** : Gérez tout sans toucher au code
- 📱 **100% Mobile-Friendly** : Interface optimisée pour smartphone et tablette
- 💾 **Stockage local** : Toutes les données sont sauvegardées dans le navigateur
- 🚀 **Pas de backend requis** : Fonctionne entièrement côté client

---

## 📂 Structure du Projet

```
djulaymo/
├── index.html              # Page d'accueil
├── shop.html               # Boutique avec filtres
├── cart.html               # Panier d'achat
├── about.html              # À propos
├── contact.html            # Contact
│
├── admin/                  # 🔐 Panneau d'administration
│   ├── admin-login.html       # Connexion admin
│   ├── admin-dashboard.html   # Tableau de bord
│   ├── admin-products.html    # Gestion produits
│   ├── admin-orders.html      # Gestion commandes
│   ├── admin-customers.html   # Gestion clients
│   ├── admin-settings.html    # Paramètres
│   ├── admin-content.html     # Gestion contenu
│   └── js/                    # Scripts admin
│       ├── admin-auth.js
│       ├── admin-main.js
│       ├── admin-dashboard.js
│       ├── admin-products.js
│       ├── admin-orders.js
│       └── admin-settings.js
│
├── css/
│   ├── style.css           # Styles boutique
│   └── admin-style.css     # Styles admin
│
└── js/
    ├── data-manager.js     # Gestion centralisée des données
    ├── products.js         # Affichage produits
    ├── cart.js             # Gestion panier
    ├── cart-page.js        # Page panier
    ├── shop.js             # Page boutique
    └── main.js             # Scripts globaux
```

---

## 🚀 Démarrage Rapide

### Méthode 1 : Ouvrir directement (Simple)

1. Double-cliquez sur `index.html`
2. Naviguez vers la boutique

### Méthode 2 : Serveur local (Recommandé)

```bash
# Avec Python 3
python -m http.server 8000

# Avec Node.js
npx http-server

# Puis ouvrir : http://localhost:8000
```

---

## 🔐 Accès Administration

### Connexion

1. Cliquez sur le lien "Admin" dans le header
2. Ou accédez directement à `admin/admin-login.html`

### Identifiants de démonstration

```
Utilisateur : admin
Mot de passe : admin123
```

⚠️ **Important** : Changez ces identifiants en production !

---

## 📊 Fonctionnalités Principales

### 🛒 Boutique Frontend

#### Page d'Accueil
- Hero animé avec image de fond
- 3 catégories principales (Femme, Homme, Accessoires)
- 8 produits en vedette
- Newsletter

#### Boutique
- Affichage grille responsive (4 colonnes → 2 colonnes mobile)
- Filtres dynamiques :
  - Par catégorie
  - Par prix
- Tri :
  - Prix croissant/décroissant
  - Par nom
- Compteur de produits
- Ajout au panier direct

#### Panier
- Liste des articles avec images
- Modification quantités (+/-)
- Suppression d'articles
- Calcul automatique :
  - Sous-total
  - Frais de livraison (gratuit > 100€)
  - Total
- Validation de commande

#### Détails Produit
- Galerie d'images
- Description complète
- Couleurs disponibles
- Tailles disponibles
- Sélection quantité
- Ajout au panier
- Stock visible

---

### 🎛️ Panneau d'Administration

#### 📈 Dashboard

**Statistiques en temps réel :**
- 💰 Revenus du mois
- 🛒 Nombre de commandes
- 👥 Nombre de clients
- 📦 Nombre de produits

**Graphiques interactifs :**
- Revenus des 7 derniers jours (Chart.js)
- Répartition par catégories (Pie chart)

**Commandes récentes :**
- 5 dernières commandes
- Statuts en temps réel
- Accès rapide aux détails

**Actions rapides :**
- Ajouter un produit
- Voir les commandes
- Gérer les promos
- Modifier le contenu

---

#### 📦 Gestion des Produits

**Liste des produits :**
- Affichage en grille avec images
- Badges (Nouveau, Solde)
- Prix et stock visibles
- Statut (Actif/Inactif)

**Filtres :**
- 🔍 Recherche par nom/description
- 📂 Catégorie
- ✅ Statut

**Ajouter/Modifier un produit :**
- Nom
- Prix (€)
- Catégorie (Femme, Homme, Accessoires)
- Type (Robe, Chemise, etc.)
- Description
- Couleurs (liste)
- Tailles (liste)
- Stock
- Badges (Nouveau, En solde)
- Images (URLs multiples)
- Statut actif/inactif

**Supprimer un produit :**
- Confirmation avant suppression
- Suppression définitive

---

#### 📋 Gestion des Commandes

**Statistiques commandes :**
- En attente
- Expédiées
- Livrées

**Liste des commandes :**
- Numéro de commande
- Client
- Date
- Nombre d'articles
- Montant total
- Statut

**Détails commande :**
- Informations client (nom, email, téléphone)
- Adresse de livraison
- Liste des produits
- Récapitulatif (sous-total, livraison, total)
- **Modification du statut** :
  - En attente
  - En traitement
  - Expédiée
  - Livrée
  - Annulée
- Impression de facture

**Filtres :**
- 🔍 Recherche par numéro/client
- 📊 Statut

**Export :**
- Export CSV de toutes les commandes

---

#### 👥 Gestion des Clients

**Statistiques clients :**
- Total clients
- Total commandes
- Chiffre d'affaires total
- Panier moyen

**Liste des clients :**
- Nom
- Email
- Téléphone
- Nombre de commandes
- Total dépensé
- Date d'inscription

**Filtres :**
- 🔍 Recherche par nom/email/téléphone

**Export :**
- Export CSV des clients

---

#### ⚙️ Paramètres

**Onglet Général :**
- Nom de la boutique
- Description
- Email
- Téléphone
- Adresse

**Onglet Livraison :**
- Frais de livraison standard (€)
- Seuil livraison gratuite (€)
- Délai de livraison

**Onglet Codes Promo :**
- Liste des codes promo
- Ajouter un code :
  - Code (ex: WELCOME10)
  - Réduction (montant)
  - Type (Pourcentage % ou Montant fixe €)
  - Actif/Inactif
- Modifier un code
- Supprimer un code

**Codes promo inclus par défaut :**
- `WELCOME10` : -10%
- `SUMMER20` : -20%
- `SAVE15` : -15€

---

#### 📝 Gestion du Contenu

**Page d'accueil - Hero :**
- Titre principal
- Sous-titre
- Texte du bouton
- Image de fond (URL)

**Page À Propos :**
- Notre mission
- Notre histoire

**Fonctionnalités futures :**
- Bannières promotionnelles
- Blog/Actualités

---

## 💾 Gestion des Données

### Système de Stockage

Toutes les données sont stockées dans **localStorage** du navigateur :

```javascript
// Structure des données
djulaymo_products       // Produits
djulaymo_orders         // Commandes
djulaymo_customers      // Clients
djulaymo_settings       // Paramètres
djulaymo_promo_codes    // Codes promo
djulaymo_content        // Contenu
djulaymo_cart           // Panier
djulaymo_admin_session  // Session admin
```

### Synchronisation

- Les modifications admin se reflètent **immédiatement** sur la boutique
- Partage du même localStorage
- Pas de rechargement nécessaire pour la plupart des actions

### Données de Démonstration Incluses

**10 Produits :**
- Robe Élégante Midi - 129€
- Chemise Lin Blanche - 89€
- Pantalon Tailleur - 109€
- Veste Blazer - 189€
- Sac à Main Cuir - 159€
- Écharpe Laine Cachemire - 69€
- Costume Deux Pièces - 399€
- Robe Longue Soirée - 219€
- Chino Slim - 79€
- Pull Cachemire - 149€

**3 Commandes démo**
**3 Clients démo**
**3 Codes promo actifs**

---

## 🎨 Design et UX

### Palette de Couleurs

**Boutique :**
- Primaire : Noir (#000)
- Accent : Or (#c9a961)
- Texte : Gris foncé (#333)
- Fond : Blanc (#fff)

**Admin :**
- Primaire : Bleu (#3b82f6)
- Sidebar : Gris foncé (#1f2937)
- Fond : Gris clair (#f9fafb)

### Typographie

- Titres : **Playfair Display** (serif élégant)
- Texte : **Inter** (sans-serif moderne)

### Responsive Design

**Breakpoints :**
- Desktop : > 768px (vue complète)
- Mobile : ≤ 768px (vue adaptée)

**Adaptations mobile :**
- Navigation hamburger
- Grilles 2 colonnes → 1 colonne
- Sidebar collapsible
- Formulaires optimisés tactiles

---

## 📱 Utilisation Mobile

### Sur Téléphone

1. **Accéder à l'admin :**
   - Ouvrir `admin/admin-login.html` sur mobile
   - Se connecter avec les identifiants
   - Navigation via menu hamburger

2. **Gérer les produits :**
   - Ouvrir menu (☰)
   - Sélectionner "Produits"
   - Utiliser les gros boutons tactiles
   - Formulaires optimisés pour le clavier mobile

3. **Modifier une commande :**
   - Accéder à "Commandes"
   - Cliquer sur l'œil pour voir détails
   - Changer statut dans le dropdown
   - Sauvegarder

### Sur Tablette

- Mise en page hybride
- Sidebar visible en mode paysage
- Interface tactile optimisée

---

## 🔧 Personnalisation

### Changer les Couleurs

**Fichier `css/style.css` :**
```css
:root {
    --primary: #000;        /* Votre couleur primaire */
    --secondary: #c9a961;   /* Votre couleur accent */
    --text: #333;           /* Couleur du texte */
}
```

**Fichier `css/admin-style.css` :**
```css
:root {
    --admin-primary: #3b82f6;  /* Couleur primaire admin */
}
```

### Ajouter des Produits

**Via l'interface admin :**
1. Se connecter à l'admin
2. Aller dans "Produits"
3. Cliquer "Ajouter un produit"
4. Remplir le formulaire
5. Sauvegarder

**Images gratuites recommandées :**
- [Unsplash](https://unsplash.com) : Mode et lifestyle
- [Pexels](https://pexels.com) : Photos gratuites

### Modifier les Textes

**Via l'interface admin :**
1. Aller dans "Contenu"
2. Modifier les sections :
   - Hero de la page d'accueil
   - Page À Propos
3. Sauvegarder

**Via les paramètres :**
1. Aller dans "Paramètres"
2. Modifier :
   - Nom boutique
   - Description
   - Coordonnées
3. Sauvegarder

---

## 🛠️ Guide d'Utilisation Détaillé

### Scénario 1 : Ajouter un Nouveau Produit (3 étapes)

1. **Accéder à la gestion** :
   - Se connecter à l'admin
   - Cliquer sur "Produits" dans le menu

2. **Créer le produit** :
   - Cliquer sur "+ Ajouter un produit"
   - Remplir :
     - Nom : "Chemise en soie"
     - Prix : 95.00
     - Catégorie : Femme
     - Type : Chemise
     - Description : "Chemise élégante en soie naturelle"
     - Couleurs : Blanc, Noir, Beige
     - Tailles : S, M, L, XL
     - Stock : 30
     - Badges : Cocher "Nouveau"
     - Images : Coller les URLs (séparées par des virgules)
     - Cocher "Produit actif"

3. **Sauvegarder** :
   - Cliquer "Enregistrer"
   - Le produit apparaît immédiatement sur la boutique

### Scénario 2 : Traiter une Commande (2 clics)

1. **Voir les détails** :
   - Aller dans "Commandes"
   - Cliquer sur l'icône œil (👁️) de la commande

2. **Changer le statut** :
   - Dans le modal, sélectionner le nouveau statut (ex: "Expédiée")
   - Cliquer "Mettre à jour"

### Scénario 3 : Créer un Code Promo (2 étapes)

1. **Accéder aux promos** :
   - Aller dans "Paramètres"
   - Cliquer sur l'onglet "Codes Promo"

2. **Créer le code** :
   - Cliquer "+ Ajouter un code"
   - Renseigner :
     - Code : BLACK50
     - Réduction : 50
     - Type : Pourcentage
     - Actif : ✓
   - Enregistrer

### Scénario 4 : Modifier le Hero (1 minute)

1. **Accéder au contenu** :
   - Aller dans "Contenu"

2. **Modifier les champs** :
   - Titre : "Collection Été 2026"
   - Sous-titre : "Fraîcheur et élégance"
   - Bouton : "Voir la collection"

3. **Sauvegarder** :
   - Cliquer "Enregistrer"
   - Recharger la page d'accueil pour voir

---

## 📊 Statistiques et Rapports

### Dashboard

**Métriques disponibles :**
- Revenus du mois en cours
- Nombre total de commandes
- Nombre total de clients
- Nombre total de produits

**Graphiques :**
- Évolution des revenus (7 derniers jours)
- Répartition des ventes par catégorie

### Exports

**Commandes :**
- Format : CSV
- Contenu : Numéro, Client, Date, Articles, Montant, Statut

**Clients :**
- Format : CSV
- Contenu : Nom, Email, Téléphone, Commandes, Total dépensé

---

## 🔒 Sécurité

### Authentification

- Session stockée dans localStorage
- Expiration après 24h
- Option "Se souvenir de moi"
- Protection des routes admin

### Identifiants par Défaut

```
Username: admin
Password: admin123
```

⚠️ **À changer en production !**

### Recommandations

1. **Changez les identifiants** dans `admin/js/admin-auth.js`
2. **Utilisez HTTPS** en production
3. **Nettoyez les données de démo** avant le lancement
4. **Implémentez un vrai backend** pour la production

---

## 🚀 Déploiement

### Hébergement Statique (Recommandé)

**Netlify (Gratuit) :**
1. Glisser-déposer le dossier sur [netlify.com/drop](https://netlify.com/drop)
2. Votre site est en ligne !

**Vercel (Gratuit) :**
```bash
npm install -g vercel
vercel
```

**GitHub Pages (Gratuit) :**
1. Push le code sur GitHub
2. Activer GitHub Pages dans les settings
3. Votre site est accessible via `username.github.io/djulaymo`

### Serveur Web Classique

1. Upload tous les fichiers via FTP
2. Pointer le domaine vers le dossier
3. Configurer HTTPS (Let's Encrypt)

---

## 🔄 Sauvegarde et Restauration

### Sauvegarder les Données

```javascript
// Dans la console du navigateur
const backup = {
    products: localStorage.getItem('djulaymo_products'),
    orders: localStorage.getItem('djulaymo_orders'),
    customers: localStorage.getItem('djulaymo_customers'),
    settings: localStorage.getItem('djulaymo_settings'),
    promos: localStorage.getItem('djulaymo_promo_codes'),
    content: localStorage.getItem('djulaymo_content')
};

console.log(JSON.stringify(backup));
// Copier et sauvegarder dans un fichier
```

### Restaurer les Données

```javascript
// Coller votre backup
const backup = {/* votre backup */};

Object.keys(backup).forEach(key => {
    if (backup[key]) {
        localStorage.setItem('djulaymo_' + key, backup[key]);
    }
});

location.reload();
```

---

## 🎯 Fonctionnalités Futures

### À venir dans les prochaines versions

- [ ] Système de wishlist
- [ ] Comparateur de produits
- [ ] Avis et notes clients
- [ ] Recherche avancée avec suggestions
- [ ] Filtres avancés (matière, marque)
- [ ] Multi-devises
- [ ] Multi-langues
- [ ] Intégration paiement réel (Stripe)
- [ ] Envoi d'emails automatiques
- [ ] Suivi de commande en temps réel
- [ ] Programme de fidélité
- [ ] Blog intégré
- [ ] Chat support client
- [ ] Analytics intégrés

---

## 🐛 Dépannage

### Le panier ne se met pas à jour

**Solution :** Vider le cache et recharger
```javascript
localStorage.clear();
location.reload();
```

### Je ne peux pas me connecter à l'admin

**Vérifications :**
1. Identifiants corrects : `admin` / `admin123`
2. Vider le cache du navigateur
3. Vérifier la console pour les erreurs JavaScript

### Les produits ne s'affichent pas

**Solution :**
1. Ouvrir la console (F12)
2. Vérifier les erreurs
3. Réinitialiser les données :
```javascript
localStorage.removeItem('djulaymo_products');
location.reload(); // Les produits par défaut seront recréés
```

### L'admin ne s'affiche pas sur mobile

**Solution :**
1. Vérifier que vous utilisez un navigateur moderne
2. Activer JavaScript
3. Utiliser le mode paysage pour plus d'espace

---

## 📝 Technologies Utilisées

### Frontend
- HTML5
- CSS3 (Grid, Flexbox, Variables)
- JavaScript ES6+
- Font Awesome 6 (Icônes)
- Google Fonts (Typographie)
- Chart.js (Graphiques)

### Stockage
- localStorage API

### Design
- Mobile-First Responsive Design
- CSS Grid & Flexbox
- Animations CSS

---

## 📄 Licence

Ce projet est à usage personnel et éducatif.

---

## 👏 Crédits

- **Images** : Unsplash (photos de mode)
- **Icônes** : Font Awesome
- **Polices** : Google Fonts (Playfair Display, Inter)
- **Graphiques** : Chart.js

---

## 📞 Support

Pour toute question ou problème :
- 📧 Email : contact@djulaymo.com
- 💬 Ouvrez une issue sur GitHub

---

## 🎉 Conclusion

**Djulaymo** est une solution complète clé en main pour lancer votre boutique de mode en ligne avec un panneau d'administration puissant et facile à utiliser, accessible depuis n'importe quel appareil.

**Caractéristiques principales :**
- ✅ Zéro configuration requise
- ✅ Interface intuitive mobile et desktop
- ✅ Gestion complète sans code
- ✅ Design moderne et professionnel
- ✅ Données sauvegardées localement
- ✅ Facile à personnaliser
- ✅ Prêt pour le déploiement

**Lancez votre boutique en 5 minutes ! 🚀**

---

**Fait avec ❤️ pour les entrepreneurs de la mode moderne**
