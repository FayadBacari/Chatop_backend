# ChâTop

Application de location saisonnière : on peut voir des locations, en créer et envoyer un message.

- `frontend/` : le front en React (il était fourni)
- `backend/` : l'API en NestJS
- `ressources/` : le script SQL et le fichier Mockoon

## Lancer le projet

1. Installer et lancer le back : tout est expliqué dans [backend/README.md](backend/README.md) (base de données, `.env`, lancement)
2. Lancer le front dans un autre terminal :

```bash
cd frontend
npm install
npm run dev
```

Le front est sur http://localhost:5173

## Swagger

Quand le back est lancé, le Swagger est sur http://localhost:3001/api/docs
