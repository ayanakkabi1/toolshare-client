# ToolShare — interface web

Interface React responsive pour les parcours client, manager et administrateur de l’API ToolShare.

## Architecture

- React, React Router et Context API pour les vues et la session.
- Axios centralisé dans `src/config/axios.js`.
- TanStack Query pour les requêtes, mutations et invalidations du cache.
- API backend du dépôt `ToolShare` : magasins, matériel, réservations, emprunts et administration.
- Les données et autorisations restent contrôlées par l’API. Le frontend ne stocke pas les mots de passe et retire les champs sensibles du profil conservé.

## Prérequis et lancement local

- Node.js 20+ et npm.
- API ToolShare du Sprint 2 démarrée sur `http://localhost:3000`.

```sh
npm ci
cp .env.example .env
npm run dev
```

Le frontend est accessible sur `http://localhost:5173`. Configurez `VITE_API_URL` dans `.env` si l’API est publiée ailleurs.
Les comptes sont créés par l’administrateur ou le gestionnaire; aucune inscription publique n’est proposée.

## Qualité

```sh
npm run lint
npm test -- --run
npm run build
```

Les appels API des tests sont simulés; aucune base de données ni API distante n’est requise.

## Docker Compose

Clonez les dépôts frontend et backend côte à côte comme dans l’arborescence du projet :

```text
briefs/
├── toolshare-client/
└── ToolShare/
```

Dans `ToolShare`, créez `.env` à partir de `.env.example` et définissez un secret JWT aléatoire. Gardez les secrets dans des fichiers locaux ou un gestionnaire de secrets, jamais dans Git ou une image.

Depuis `toolshare-client` :

```sh
docker compose up --build
```

Le frontend est servi sur `http://localhost:8080`; Nginx transmet `/api` à l’API. MongoDB utilise un replica set à un membre, nécessaire aux transactions de réservation. Les routes React fonctionnent après actualisation grâce au fallback SPA. Arrêt sans supprimer les données : `docker compose down`.

La configuration Compose construit les deux images applicatives; MongoDB utilise l’image officielle `mongo:7`.

## CI/CD et Docker Hub

Les workflows GitHub vérifient ESLint, les tests et le build frontend. Le backend exécute ses tests, contrôle la syntaxe et construit son image. Une publication n’est déclenchée que sur un push dans `main`, après réussite des vérifications; une pull request seule ne publie rien.

Configurez les secrets GitHub `DOCKERHUB_USERNAME` et `DOCKERHUB_TOKEN` dans chacun des dépôts. Les workflows publient `toolshare-frontend` et `toolshare-backend`, chacun avec les tags `latest` et `sha-<commit>`. Les secrets Docker Hub ne doivent pas être placés dans les fichiers de configuration ou dans les images.

## Parcours principaux

- Client : magasins, catalogue disponible, demande de réservation avec contrôle de disponibilité, historique et annulation autorisée.
- Manager : matériels de son magasin, clients associés, mouvements, remise, retour et retards.
- Administrateur : magasins, comptes, affectation des managers et supervision globale des réservations.

Les refus 401/403 et les conflits de créneaux sont affichés; ils ne remplacent jamais les contrôles d’accès backend.
