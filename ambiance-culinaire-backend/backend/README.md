# Ambiance Culinaire — Backend API

API REST complète développée avec NestJS pour le projet **Ambiance Culinaire**.

## Fonctionnalités

- Authentification JWT
- Autorisation basée sur les rôles (admin, manager, client)
- CRUD complet des restaurants
- Gestion des réservations
- Validation des entrées avec DTO + class-validator
- Base relationnelle SQLite via TypeORM
- Documentation Swagger
- Intégration d'une API externe météo (Open-Meteo) pour le tableau de bord
- Données de démonstration automatiquement créées au démarrage

## Lancement

```bash
cd backend-api
cp .env.example .env
npm install
npm run start:dev
```

## URL utiles

- API : `http://localhost:3000/api/v1`
- Swagger : `http://localhost:3000/api/docs`

## Comptes seedés

- Admin : `admin@ambianceculinaire.sn` / `Admin123!`
- Manager : `manager@ambianceculinaire.sn` / `Manager123!`
- Client : `client@ambianceculinaire.sn` / `Client123!`

## Principaux endpoints

### Auth
- `POST /api/v1/auth/register`
- `POST /api/v1/auth/login`
- `GET /api/v1/auth/me`

### Restaurants
- `GET /api/v1/restaurants`
- `GET /api/v1/restaurants/featured`
- `GET /api/v1/restaurants/:id`
- `POST /api/v1/restaurants` (admin/manager)
- `PATCH /api/v1/restaurants/:id` (admin/manager)
- `DELETE /api/v1/restaurants/:id` (admin)

### Réservations
- `POST /api/v1/reservations`
- `GET /api/v1/reservations/public?email=...`
- `GET /api/v1/reservations/me` (auth)
- `GET /api/v1/reservations` (admin/manager)
- `PATCH /api/v1/reservations/:id/status` (admin/manager)
- `DELETE /api/v1/reservations/:id` (admin/manager/client propriétaire)

### Dashboard / API externe
- `GET /api/v1/dashboard/stats`
- `GET /api/v1/dashboard/weather`
