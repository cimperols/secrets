# Le Plus Grand Des Secrets - Site Promotionnel
**Auteur: Franck Platon | Thriller Ésotérique 2034**

Landing Page statique prête pour GitHub Pages, optimisée conversion A+ KDP.

### 🚀 Déploiement GitHub Pages (2 minutes)

**Méthode 1: Via interface GitHub**
1. Créez un nouveau repository public: `le-plus-grand-des-secrets`
2. Uploadez tout le contenu du dossier `site/` (index.html + assets/) à la racine du repo
3. Allez dans Settings → Pages
4. Source: Deploy from a branch → Branch: `main` → Folder: `/ (root)`
5. Save. Votre site sera live en 1 min à `https://votre-pseudo.github.io/le-plus-grand-des-secrets/`

**Méthode 2: Via Git CLI**
```bash
git clone https://github.com/VOTRE_PSEUDO/le-plus-grand-des-secrets.git
cd le-plus-grand-des-secrets
cp -r /chemin/vers/site/* .
echo "" > .nojekyll
git add .
git commit -m "Launch site Le Plus Grand Des Secrets - Phase 4"
git push origin main
```

### 📁 Structure
```
site/
├── index.html (landing page principale)
├── assets/
│   ├── css/style.css (design thriller dark + responsive)
│   ├── js/script.js (lightbox, scroll, easter eggs)
│   └── images/
│       ├── IMG01_HERO_Babylone_Tablette.jpg (hero banner)
│       ├── IMG02...IMG10 (galerie A+)
```

### 🎨 Palette
- Noir Abîme #0A0A0A
- Bleu Princeton #0D1B2A
- Sable Babylonien #C2A878
- Or Codex #D4AF37
- Rouge Secret #8B0000

### 🔗 CTA
Tous les boutons pointent vers: https://amzn.eu/d/06QM3rnX
Modifiez simplement l'URL dans index.html si besoin (search & replace).

### ✅ Optimisations
- Responsive mobile-first (testé 320px à 1920px)
- Aucune dépendance externe sauf Google Fonts
- Images optimisées <500KB
- Lightbox galerie sans librairie
- SEO meta + OpenGraph
- Animations IntersectionObserver légères
- Easter egg console pour fans

### 📦 KDP A+
Réutilisez les images `assets/images/` directement dans Amazon KDP → Marketing → A+ Content Manager
Modules conseillés (voir Phase2_Architecture_Aplus_Copywriting.md)

---
Créé par Agent IA Expert Marketing Editorial - Arena Mode - Phase 4/4
