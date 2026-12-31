# ChâTop - Back-end

C'est l'API du projet ChâTop (locations saisonnières). Elle est faite avec NestJS, Prisma et MySQL.

## Ce qu'il faut avoir

- Node.js 22 ou plus
- MySQL 8 ou plus

## Installation

Toutes les commandes sont à faire dans le dossier `backend`.

### 1. Installer les dépendances

```bash
npm install
```

### 2. Créer la base de données

```bash
mysql -u root -p < ../ressources/sql/schema.sql
```

Ça crée la base `chatop_db` avec les tables `USERS`, `RENTALS` et `MESSAGES`.

### 3. Créer le fichier .env

Il faut créer un fichier `.env` dans `backend` (il n'est pas sur GitHub) :

```env
DATABASE_URL="mysql://UTILISATEUR:MOT_DE_PASSE@localhost:3306/chatop_db"
JWT_SECRET="mettre_une_longue_phrase_secrete"
```

Remplace `UTILISATEUR` et `MOT_DE_PASSE` par ceux de ton MySQL.

On peut aussi ajouter (pas obligatoire) :

- `PORT` : le port de l'API (3001 par défaut)
- `APP_URL` : le début du lien des photos (`http://localhost:3001` par défaut)

### 4. Générer Prisma

```bash
npx prisma generate
```

## Lancer le projet

```bash
npm run start:dev
```

L'API est sur http://localhost:3001. Il faut couper Mockoon avant parce qu'il utilise le même port.

## Swagger

Le Swagger est ici : http://localhost:3001/api/docs

Pour tester une route protégée :

1. Faire `register` ou `login`
2. Copier le token
3. Cliquer sur **Authorize** et coller le token

## Les routes

| Méthode | Route | Token | À quoi ça sert |
|---|---|---|---|
| POST | `/api/auth/register` | non | Créer un compte |
| POST | `/api/auth/login` | non | Se connecter |
| GET | `/api/auth/me` | oui | Voir son profil |
| GET | `/api/rentals` | oui | Voir les locations |
| GET | `/api/rentals/:id` | oui | Voir une location |
| POST | `/api/rentals` | oui | Créer une location avec une photo |
| PUT | `/api/rentals/:id` | oui | Modifier sa location |
| GET | `/api/user/:id` | oui | Voir un utilisateur |
| POST | `/api/messages` | oui | Envoyer un message |

## Organisation du code

```
src/
├── auth/       # inscription, connexion et JWT
├── rentals/    # les locations et les photos
├── users/      # les utilisateurs
├── messages/   # les messages
├── prisma/     # la connexion à la base
├── common/     # la gestion des erreurs
└── main.ts     # le démarrage et le Swagger
```

Dans chaque module : le controller reçoit la requête, le service fait le travail avec Prisma et les DTO vérifient les données.

## Sécurité

- Les mots de passe sont cryptés avec bcrypt
- Le token dure 30 jours
- Seul le propriétaire peut modifier sa location
- Les photos : JPEG, PNG, WebP ou GIF, 5 Mo maximum
