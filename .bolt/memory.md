# Project memory

## Product intent & audience

- **Morocco Stay** : application web (Vite + React) de réservation de riads au Maroc.
- Villes couvertes : Marrakech, Fès, Chefchaouen, Essaouira, Agadir.
- Audience : voyageurs francophones — tous les textes de l'UI sont en français.

## Brand personality & voice

- Ton chaleureux et authentique, évoquant l'hospitalité marocaine (patios, riads traditionnels).
- Vocabulaire de confiance : garanties, coups de cœur, notes.

## Visual design & UX direction

- Palette : Terracotta `#C96F4A` (primaire) sur beige `#FFF8F0` (fond), cohérente sur tout le site.
- Typographie et composants via Tailwind ; icônes Lucide uniquement (par convention projet).
- Pages (5) :
  - **Accueil** : grand visuel d'un patio de riad, présentation des 5 villes, coups de cœur les mieux notés, garanties.
  - **Liste** : grille de riads, filtres par ville, curseur de prix max (MAD), tri (popularité, prix, notes). La ville peut être passée en paramètre d'URL.
  - **Détail** : galerie de photos cliquables, description, capacité, équipements, bouton de réservation.
  - **Formulaire** : coordonnées, dates, nombre de personnes (plafonné à la capacité du riad), demandes particulières, récapitulatif du prix total calculé en direct.
  - **Confirmation** : numéro de dossier, récapitulatif séjour + total, retours accueil/liste.
- Prix exclusivement en **MAD** — jamais en euro (règle produit stricte).

## Decisions, constraints & rationale

- Framework : Vite + React (JSX + Tailwind + lucide-react ; pas d'autres packages UI/icons).
- Alias `@/` → `src/` pour les imports (voir `.bolt/prompt` pour les instructions globales à respecter).
- Données : catalogue de 10 riads (avec vraies photos) servi via **Supabase** ; chaque réservation soumise est enregistrée en base.
- Routage maison avec type `Route` gérant un paramètre ville pour la page liste ; chargement partagé des riads dans `App.tsx`.
- Build et vérification de types passés sans erreur.

## Open questions & assumptions

- Le formulaire de réservation est actuellement sans authentification ; hypothèse d'un flux invité.
- Hypothèse que le stockage des photos/riads dans Supabase est la source de vérité (pas de back-office de gestion pour l'instant).
- Questions ouvertes : gestion des annulations/modifications, disponibilités réelles vs catalogue statique, paiement en ligne éventuel.