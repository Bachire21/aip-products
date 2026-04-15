# API Produit Améliorée

## Améliorations apportées:
- Structure modulaire (routes séparées)
- Validation des données (Joi)
- Sécurité: Helmet, CORS, Rate limiting
- Gestion d'erreurs globale
- Health check endpoint
- Prête pour déploiement gratuit (Render, Railway)

## Installation & Test local:
```
npm install
npm run dev
```
- Test: http://localhost:3000/api/produits
- Health: http://localhost:3000/health

## Endpoints:
- GET /api/produits - Liste produits
- GET /api/produits/:id
- POST /api/produits - Créer (JSON: {nom, prix, description})
- PUT /api/produits/:id
- DELETE /api/produits/:id

## Déploiement gratuit (prochaines étapes):
1. Push sur GitHub
2. Déployer sur Render/Railway (build: npm install, start: npm start)

Contactez pour hébergement gratuit!

