# CellR UP! — Refonte du site (proposition)

Refonte moderne, claire et professionnelle du site [cellrup.fr](https://cellrup.fr/),
en conservant l'identité de la marque : **nom, logo, couleurs et photos d'origine**.

> Maquette de démonstration réalisée pour une proposition commerciale de refonte web.

## ✨ Ce qui change

- Design **premium et sombre** cohérent avec l'univers detailing / automobile.
- Navigation claire : Atelier · Boutique · Stickers · Instagram · Avis · Contact.
- **Hero** percutant avec la Porsche de l'atelier en arrière-plan.
- **Section Atelier / Services** : covering, vitres teintées, ligne d'échappement
  sur mesure, detailing & céramique (toutes les prestations de l'entreprise).
- Grille **produits** lisible avec prix, badges et ajout au panier.
- **Personnalisateur de stickers Instagram** interactif : pseudo + couleur +
  taille, avec aperçu en direct et ajout au panier.
- **Carte cadeau** (montant au choix) et bloc **Accessoires**.
- **Feed Instagram @cellr.automobile** (galerie de réalisations).
- **Formulaire de contact** pour les demandes de devis.
- **Panier latéral** fonctionnel (ajout, quantités, total, livraison offerte).
- **Avis clients** en étoiles (style Google Reviews) + **newsletter**.
- 100% **responsive** (mobile, tablette, desktop) et animations au scroll.

> Reprend **toutes les options du site d'origine** (Boutique, Produits,
> Accessoires, Stickers, Carte-Cadeau, Contact) dans une présentation modernisée.

## 🎨 Charte reprise de la marque

| Élément | Valeur |
|--------|--------|
| Noir   | `#0b0b0d` |
| Vert-olive (logo ELLR) | `#c4cf1e` |
| Rouge (logo) | `#fc2c25` |
| Police titres | Oswald |
| Police texte | Figtree |

> Polices **identiques au site officiel** (Oswald pour les titres, Figtree pour le texte).
> Icônes en **SVG** (rendu net et homogène sur tous les navigateurs).
> Entreprise basée dans la **Drôme (26)**.

## 🚀 Lancer le site en local

Aucune dépendance, c'est du HTML/CSS/JS statique.

```bash
# Option 1 — ouvrir directement
# double-cliquer sur index.html

# Option 2 — serveur local (recommandé)
python -m http.server 5500
# puis ouvrir http://localhost:5500
```

## 📁 Structure (site multi-pages)

```
cellr-auto-app/
├── index.html         # Accueil (résumé de tout)
├── atelier.html       # Prestations : covering, teintage, échappement, detailing
├── boutique.html      # Les 13 produits
├── stickers.html      # Personnalisateur de stickers Instagram
├── carte-cadeau.html  # Carte cadeau + accessoires
├── contact.html       # Formulaire de contact
├── styles.css         # Design & responsive
├── assets/app.js      # En-tête/pied/panier partagés + données + interactions
├── assets/products/   # Photos des 13 produits
├── assets/brand/      # Logo + photos atelier + stickers + carte cadeau
└── README.md
```

- **En-tête, pied de page et panier** sont injectés par `assets/app.js` sur chaque page (une seule source à maintenir).
- **Le panier persiste d'une page à l'autre** via `localStorage`.

## 🔧 Pistes d'évolution

- Connexion à une vraie boutique (Shopify/Stripe) pour le paiement.
- Fiches produits détaillées + pages dédiées.
- Galerie « avant/après » de l'atelier custom (photos Instagram @cellr.automobile).
- Blog / conseils detailing pour le SEO.

## Déploiement sur GitHub Pages (démo en ligne)

1. Crée un dépôt sur [github.com/new](https://github.com/new) (ex. `cellr-up-demo`, public).
2. Dans le terminal, à la racine du projet :

```powershell
git branch -M main
git remote add origin https://github.com/TON-USERNAME/cellr-up-demo.git
git push -u origin main
```

3. Sur GitHub : **Settings → Pages → Source** : branche `main`, dossier `/ (root)`.
4. Après 1–2 min, la démo est en ligne à : `https://TON-USERNAME.github.io/cellr-up-demo/`

**Lien à envoyer au client :** `https://TON-USERNAME.github.io/cellr-up-demo/index.html`

### Admin fournisseur (démo)
- URL : `.../admin-commandes.html`
- Mot de passe : `cellr26` (modifiable dans `assets/app.js` → `ADMIN.password`)

### E-mails (EmailJS)
Les clés EmailJS sont dans `assets/app.js`. Pour les e-mails avec images en production, renseigne aussi `siteUrl` avec l’URL GitHub Pages.
