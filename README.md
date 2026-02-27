# 🏛️ Plateforme Digitale — Chapelle de Vainqueur Internationale Limete

> Affiliée à **Living Faith Church Worldwide** — Fondée sous la vision du mandat confié à David Oyedepo

---

## 🎯 Vue d'ensemble

Plateforme web officielle de la Chapelle de Vainqueur Internationale Limete, Kinshasa, RDC.

**Stack technique :** Hono + TypeScript + Cloudflare Pages + D1 SQLite + TailwindCSS

---

## ✅ Fonctionnalités Complètes

### 🌐 Site Public
| Page | URL | Description |
|------|-----|-------------|
| Accueil | `/` | Hero, horaires, vision/mission, 12 piliers, actualités, sermons |
| Le Mandat | `/mandat` | Histoire, commission prophétique, impact local |
| 12 Piliers | `/piliers` | Les 12 piliers doctrinaux avec versets et enseignements |
| Programmes | `/programmes` | Cultes dimanche, heure d'alliance, mi-semaine, calendrier |
| Actualités | `/actualites` | Articles, filtres, commentaires modérés, recherche |
| Galerie | `/galerie` | Photos par catégorie, lightbox, navigation |
| Sermons | `/sermons` | Archives vidéo/audio, filtres, recherche avancée |
| Éducation | `/education` | 3 écoles, vision éducative, inscription en ligne |
| Institut Biblique | `/institut-biblique` | 12 modules, niveaux, inscription IBPF |
| Dons | `/dons` | Formulaire de don, méthodes de paiement |

### 🔐 Dashboard Admin
**URL:** `/admin`  
**Accès démo:** `admin@chapellevainqueur.org` / `admin123`

| Module | Fonctionnalités |
|--------|----------------|
| 📊 Tableau de bord | Stats en temps réel, accès rapides |
| 📰 Actualités | CRUD complet, publication, catégories |
| 💬 Commentaires | Modération (approuver/rejeter/supprimer) |
| 🎤 Sermons | Ajout de sermons avec liens vidéo/audio |
| 📅 Événements | Gestion cultes et événements spéciaux |
| 🏫 Éducation | Inscriptions scolaires, validation dossiers |
| 📖 Institut Biblique | Étudiants, cours, modules |
| 👥 Membres | Registre des membres, ajout, profils |
| 💰 Dons | Journal des transactions |
| 📋 Journaux | Logs d'activité système |

---

## 📡 API Endpoints

| Méthode | URL | Description |
|---------|-----|-------------|
| GET | `/api/events` | Liste des cultes/événements |
| GET | `/api/news` | Actualités (pagination, filtre catégorie) |
| GET | `/api/news/:id` | Détail d'une actualité |
| POST | `/api/news/:id/comments` | Soumettre un commentaire |
| GET | `/api/photos` | Galerie photos (filtre catégorie) |
| GET | `/api/sermons` | Sermons (pagination, filtre, recherche) |
| GET | `/api/schools` | Liste des écoles |
| POST | `/api/schools/:id/apply` | Inscription scolaire |
| GET | `/api/bible-courses` | Modules Institut Biblique |
| POST | `/api/bible-institute/enroll` | Inscription Institut Biblique |
| POST | `/api/donations` | Enregistrer un don |
| GET | `/api/stats` | Statistiques générales |

---

## 🗄️ Architecture Base de Données (D1 SQLite)

### Tables principales
- `users` — Utilisateurs et administrateurs
- `roles` — Rôles et permissions (9 rôles)
- `events` — Cultes et événements
- `news` — Actualités et articles
- `photos` — Galerie multimédia
- `comments` — Commentaires (modération)
- `sermons` — Archive des prédications
- `schools` — Établissements scolaires
- `academic_programs` — Programmes académiques
- `student_applications` — Inscriptions scolaires
- `bible_institute_students` — Étudiants IBPF
- `bible_courses` — Modules bibliques (12 piliers)
- `bible_results` — Résultats et attestations
- `donations` — Transactions de dons
- `members` — Registre des membres
- `activity_logs` — Journal d'activité

---

## 📅 Programmes

| Jour | Heure | Programme | Langues |
|------|-------|-----------|---------|
| Dimanche | 06h30 – 08h00 | 1er Culte | Anglais & Français |
| Dimanche | 08h30 – 10h00 | 2e Culte | Anglais & Lingala |
| Dimanche | 10h30 – 12h30 | 3e Culte | Anglais & Lingala |
| Lun – Sam | 06h00 – 07h00 | Heure d'Alliance | Français & Lingala |
| Mercredi | 17h00 – 19h00 | Culte de Mi-Semaine | Français & Lingala |

---

## 🚀 Déploiement

### Développement local

```bash
npm install
npm run build
npm run db:migrate:local
npm run db:seed
pm2 start ecosystem.config.cjs
```

### Déploiement Cloudflare Pages

```bash
# 1. Créer la DB D1 de production
npx wrangler d1 create chapelle-production
# Copier le database_id dans wrangler.jsonc

# 2. Appliquer les migrations en production
npm run db:migrate:prod

# 3. Déployer
npm run deploy:prod
```

---

## 🔗 Liens

- **GitHub:** https://github.com/cpongo/Site-final
- **Développé avec:** [Hono](https://hono.dev) + [Cloudflare Pages](https://pages.cloudflare.com)
- **Affilié à:** [Living Faith Church Worldwide](https://www.livingfaithchurch.org)

---

## 🛡️ Sécurité

- Authentification par token JWT (production)
- Modération des commentaires avant publication
- Validation des formulaires (frontend + backend)
- Rôles et permissions séparés (9 rôles)
- Logs d'activité complets

---

*© 2024 Chapelle de Vainqueur Internationale Limete — Tous droits réservés*
