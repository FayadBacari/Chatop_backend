# ChâTop - Back-end

API REST du portail de location saisonnière ChâTop, réalisée avec NestJS 11, Prisma et MySQL.

## Prérequis

- Node.js 22 LTS ou supérieur
- MySQL 8.0+ (ou MariaDB 10.5+)

## Installation

Toutes les commandes se lancent depuis le dossier `backend/`.

### 1. Installer les dépendances

```bash
npm install
```

### 2. Créer la base de données

```bash
mysql -u root -p < ../ressources/sql/schema.sql
```

Le script crée la base `chatop_db` et les tables `USERS`, `RENTALS` et `MESSAGES`.

### 3. Configurer les variables d'environnement

Créer un fichier `backend/.env` (il n'est pas versionné) :

```env
DATABASE_URL="mysql://UTILISATEUR:MOT_DE_PASSE@localhost:3306/chatop_db"
JWT_SECRET="une-longue-chaine-aleatoire"
```

| Variable | Obligatoire | Rôle | Valeur par défaut |
|---|---|---|---|
| `DATABASE_URL` | oui | Connexion à MySQL | |
| `JWT_SECRET` | oui | Signature des tokens | |
| `PORT` | non | Port de l'API | `3001` |
| `APP_URL` | non | Début de l'adresse des photos enregistrées | `http://localhost:3001` |

Si vous changez `PORT`, adaptez aussi `APP_URL`.

### 4. Générer le client Prisma

```bash
npx prisma generate
```

## Lancement

```bash
npm run start:dev
```

Pour la production :

```bash
npm run build
```

```bash
npm run start:prod
```

L'API écoute sur http://localhost:3001. Arrêtez Mockoon avant, car il utilise le même port.

Le front-end se lance depuis `frontend/` avec `npm install` puis `npm run dev`. Seule son adresse, `http://localhost:5173`, est autorisée par CORS.

## Documentation Swagger

- Interface : http://localhost:3001/api/docs
- Fichier OpenAPI : http://localhost:3001/api/docs-json

Pour essayer une route protégée : appeler `POST /api/auth/register` ou `POST /api/auth/login`, copier le token reçu, cliquer sur **Authorize** et le coller.

## Routes

| Méthode | Route | Accès | Rôle |
|---|---|---|---|
| POST | `/api/auth/register` | public | Créer un compte, renvoie un token |
| POST | `/api/auth/login` | public | Se connecter, renvoie un token |
| GET | `/api/auth/me` | token | Utilisateur connecté |
| GET | `/api/rentals` | token | Liste des locations |
| GET | `/api/rentals/:id` | token | Détail d'une location |
| POST | `/api/rentals` | token | Créer une location (`multipart/form-data`) |
| PUT | `/api/rentals/:id` | token, propriétaire | Modifier une location (`multipart/form-data`) |
| GET | `/api/user/:id` | token | Un utilisateur |
| POST | `/api/messages` | token | Envoyer un message au sujet d'une location |

## Architecture

```
src/
├── auth/       # inscription, connexion, JWT, garde globale
├── rentals/    # locations et envoi des photos
├── users/      # consultation d'un utilisateur
├── messages/   # envoi de messages
├── prisma/     # accès à la base de données
├── common/     # filtre d'erreurs et réponses partagées
└── main.ts     # configuration de l'application et Swagger
```

Chaque module suit le même découpage : le contrôleur reçoit la requête, le service applique les règles et interroge la base avec Prisma, les DTO décrivent et valident les données.

## Sécurité et règles

- Toutes les routes exigent un token, sauf celles marquées `@Public()`. La documentation Swagger est publique.
- Les tokens expirent au bout de 30 jours.
- Les mots de passe sont chiffrés avec bcrypt et jamais renvoyés.
- Les champs non prévus par un DTO sont ignorés.
- Seul le propriétaire d'une location peut la modifier.
- L'auteur d'un message est lu dans le token, pas dans le corps de la requête.
- Photos : JPEG, PNG, WebP ou GIF, 5 Mo maximum. Elles sont enregistrées dans `uploads/` et servies sous `/uploads/`, sans token.
- Les erreurs HTTP sont renvoyées sous la forme `{ "message": "..." }`.
