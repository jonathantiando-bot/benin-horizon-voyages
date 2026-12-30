# Bénin Horizon Voyages

Site web moderne, bilingue (FR / EN) et responsive d'une agence de voyage et de tourisme spécialisée dans la découverte du Bénin.

## Aperçu & Fonctionnalités

- **9 pages complètes** :
  1. **Accueil (`/`)** : Hero plein écran avec vidéo HD (`benin-hero-reel.mp4`), barre de recherche, destinations populaires, section « Découvrez le Bénin » avec carte interactive Leaflet, circuits recommandés, expériences, présentation de l'agence et avis voyageurs.
  2. **Destinations (`/destinations`)** : 12 destinations du Sud au Nord du Bénin, recherche, filtres par région et catégorie, bascule grille / carte interactive.
  3. **Détail d'une destination (`/destinations/:slug`)** : Galerie photo avec visionneuse plein écran (lightbox), récit historique, vue touristique, activités, meilleure période, informations pratiques (incluant point de vigilance actualisé pour le Parc de la Pendjari), carte Leaflet et circuits associés.
  4. **Circuits touristiques (`/circuits`)** : 6 itinéraires organisés (4 à 12 jours) avec filtres durée/région et modal de programme détaillé jour par jour (inclus / non inclus, tarifs en EUR et FCFA).
  5. **Activités & expériences (`/activities`)** : 10 expériences emblématiques (pirogue, musées, Dantokpa, monuments, safari, gastronomie béninoise, culture Vodun & Gaani, villages Tata Somba, plages, artisanat).
  6. **Réservation (`/booking`)** : Formulaire complet avec pré-remplissage par URL, validation, récapitulatif en temps réel, estimation indicative, confirmation avec numéro de dossier et envoi direct WhatsApp. *(Note : sauvegarde locale de démonstration ; la persistance serveur nécessitera un backend ou service externe.)*
  7. **À propos (`/about`)** : Histoire, mission, vision, valeurs, équipe de guides certifiés et engagement tourisme durable.
  8. **Contact (`/contact`)** : Formulaire de contact validé, coordonnées complètes à Cotonou, réseaux sociaux, WhatsApp et carte Leaflet.
  9. **FAQ (`/faq`)** : Recherche instantanée, filtres par catégorie et accordéons couvrant les formalités e-Visa (`evisa.bj`), santé (fièvre jaune), saisons, paiements et circuits.
- **Multilingue intégral** : bascule français / anglais persistée en `localStorage`.
- **Direction artistique** : palette inspirée du Bénin (`#087443`, `#F5C542`, `#D93636`, `#FAFAF5`, `#202020`), typographies `Playfair Display` et `Plus Jakarta Sans`, animations `framer-motion`.

## Stack technique

- **React 19** & **Vite 6**
- **Tailwind CSS v4**
- **React Router DOM v7**
- **Framer Motion**
- **Lucide React**
- **Leaflet** (OpenStreetMap)
- Déploiement **Vercel** (`vercel.json` inclus avec réécriture SPA)

## Installation & scripts

```bash
npm install
npm run dev      # Serveur de développement (http://localhost:5173)
npm run build    # Build de production (dist/)
npm run preview  # Prévisualisation du build
```

## Médias & crédits

- Photographies authentiques du Bénin récupérées depuis Wikipédia / Wikimedia Commons et optimisées localement dans `public/images/` (les visuels d'équipe proviennent de portraits éditoriaux libres Unsplash et la vue safari principale de la Pendjari a été générée localement).
- Film promotionnel `public/videos/benin-hero-reel.mp4` assemblé en H.264 720p à partir des photographies phares du pays.
