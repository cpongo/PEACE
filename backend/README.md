# Backend API - Chapelle de Vainqueur Internationale Limete

## Architecture

```
backend/
├── src/
│   ├── server.ts              # Point d'entrée Express
│   ├── db/
│   │   └── pool.ts            # Pool de connexions PostgreSQL
│   ├── middleware/
│   │   └── auth.ts            # JWT + contrôle des rôles
│   └── routes/
│       ├── auth.ts            # Login / Register / Profil
│       ├── api.ts             # API publique (événements, news, sermons…)
│       └── admin.ts           # API protégée (CRUD complet)
├── migrations/
│   ├── 001_initial_schema.sql # Schéma PostgreSQL complet
│   ├── 002_seed_data.sql      # Données initiales (raw SQL)
│   ├── run.ts                 # Script de migration
│   ├── seed.ts                # Script de seed (avec bcrypt)
│   └── reset.ts               # Reset complet de la DB
├── .env.example               # Template de configuration
├── package.json
└── tsconfig.json
```

---

## Prérequis

- **Node.js** ≥ 18
- **PostgreSQL** ≥ 14 (local ou Docker)
- **npm** ou **yarn**

---

## Installation

### 1. Configurer PostgreSQL

**Option A — PostgreSQL local :**
```bash
# Créer la base de données
psql -U postgres -c "CREATE DATABASE chapelle_vainqueur;"
```

**Option B — Docker :**
```bash
docker-compose up -d postgres
```

### 2. Configurer l'environnement

```bash
cd backend
cp .env.example .env
# Éditez .env avec vos paramètres PostgreSQL
```

Paramètres clés dans `.env` :
```env
DB_HOST=localhost
DB_PORT=5432
DB_NAME=chapelle_vainqueur
DB_USER=postgres
DB_PASSWORD=votre_mot_de_passe

JWT_SECRET=changez_ce_secret_en_production
ADMIN_EMAIL=admin@chapellevainqueur.org
ADMIN_PASSWORD=Admin@2024
```

### 3. Installer les dépendances

```bash
cd backend
npm install
```

### 4. Appliquer les migrations

```bash
npm run db:migrate
```

### 5. Injecter les données initiales

```bash
npm run db:seed
```

### 6. Démarrer le serveur

```bash
# Mode développement (avec rechargement automatique)
npm run dev

# Mode production
npm run build && npm start
```

---

## Endpoints API

### Authentification (`/auth`)

| Méthode | Endpoint              | Description                    |
|---------|-----------------------|--------------------------------|
| POST    | `/auth/login`         | Connexion (retourne JWT)       |
| GET     | `/auth/me`            | Profil de l'utilisateur connecté |
| POST    | `/auth/change-password` | Changer le mot de passe      |
| POST    | `/auth/register`      | Créer un utilisateur (admin)   |

**Exemple login :**
```bash
curl -X POST http://localhost:3001/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@chapellevainqueur.org","password":"Admin@2024"}'
```

---

### API Publique (`/api`)

| Méthode | Endpoint                        | Description                   |
|---------|---------------------------------|-------------------------------|
| GET     | `/api/events`                   | Liste des cultes/événements   |
| GET     | `/api/news`                     | Actualités (paginées)         |
| GET     | `/api/news/:id`                 | Détail d'une actualité        |
| POST    | `/api/news/:id/comments`        | Soumettre un commentaire      |
| GET     | `/api/photos`                   | Galerie photos                |
| GET     | `/api/sermons`                  | Sermons (filtrables)          |
| GET     | `/api/schools`                  | Écoles avec nb de programmes  |
| POST    | `/api/schools/:id/apply`        | Demande d'inscription scolaire|
| GET     | `/api/bible-courses`            | Cours Institut Biblique        |
| POST    | `/api/bible-institute/enroll`   | Inscription Institut Biblique  |
| POST    | `/api/donations`                | Enregistrer un don            |
| GET     | `/api/stats`                    | Statistiques publiques        |

---

### API Admin (`/admin/api`) — 🔒 Token JWT requis

```bash
# Toujours inclure le header Authorization:
Authorization: Bearer <votre_token_jwt>
```

| Méthode | Endpoint                           | Description                    |
|---------|------------------------------------|--------------------------------|
| GET     | `/admin/api/stats`                 | Stats du tableau de bord       |
| GET/POST/PUT/DELETE | `/admin/api/news`      | CRUD Actualités                |
| GET/PUT/DELETE      | `/admin/api/comments`  | Modération commentaires        |
| GET/PUT             | `/admin/api/applications` | Inscriptions scolaires      |
| GET/POST/PUT        | `/admin/api/bible-courses` | Cours Institut Biblique    |
| GET/PUT             | `/admin/api/bible-students` | Étudiants Institut         |
| GET/PUT             | `/admin/api/donations`  | Gestion des dons              |
| GET/POST/PUT/DELETE | `/admin/api/events`    | Gestion événements             |
| GET/POST/PUT        | `/admin/api/members`   | Gestion membres                |
| GET/POST/PUT/DELETE | `/admin/api/sermons`   | Gestion sermons                |
| GET/POST/DELETE     | `/admin/api/photos`    | Galerie photos                 |
| GET/PUT             | `/admin/api/users`     | Utilisateurs (super_admin)     |
| GET                 | `/admin/api/logs`      | Logs d'activité               |

---

## Rôles et permissions

| Rôle            | Accès                                           |
|-----------------|--------------------------------------------------|
| `super_admin`   | Tout (accès total)                              |
| `pasteur`       | News, Events, Sermons, Members, Bible Institute  |
| `equipe_media`  | News, Photos, Sermons, Events                    |
| `moderateur`    | Commentaires                                     |
| `resp_education`| Écoles, Inscriptions                            |
| `resp_institut` | Institut Biblique                                |
| `secretariat`   | Membres, Inscriptions                            |

---

## Comptes par défaut

| Email                              | Mot de passe  | Rôle          |
|------------------------------------|---------------|---------------|
| admin@chapellevainqueur.org        | Admin@2024    | super_admin   |
| pasteur@chapellevainqueur.org      | Pasteur@2024  | pasteur       |

> ⚠️ **Changez ces mots de passe dès la mise en production !**

---

## Commandes utiles

```bash
# Migrations
npm run db:migrate    # Appliquer les migrations
npm run db:seed       # Injecter les données initiales
npm run db:reset      # Reset complet (⚠️ détruit les données)

# Développement
npm run dev           # Serveur dev avec hot-reload

# Production
npm run build         # Compiler TypeScript
npm start             # Démarrer en production
```

---

## Health Check

```bash
curl http://localhost:3001/health
```

Réponse :
```json
{
  "success": true,
  "status": "OK",
  "database": "connected",
  "timestamp": "2024-01-01T00:00:00.000Z",
  "version": "1.0.0"
}
```
