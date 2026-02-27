-- =============================================================
-- SCHÉMA POSTGRESQL - Chapelle de Vainqueur Internationale Limete
-- Version: 1.0.0
-- =============================================================

-- Extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- =============================================================
-- TABLES
-- =============================================================

-- Table des utilisateurs (admin / pasteurs / modérateurs)
CREATE TABLE IF NOT EXISTS users (
  id          SERIAL PRIMARY KEY,
  email       VARCHAR(255) UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  name        VARCHAR(255) NOT NULL,
  role        VARCHAR(100) NOT NULL DEFAULT 'membre',
  is_active   BOOLEAN DEFAULT TRUE,
  last_login  TIMESTAMP,
  created_at  TIMESTAMP DEFAULT NOW()
);

-- Table des rôles
CREATE TABLE IF NOT EXISTS roles (
  id          SERIAL PRIMARY KEY,
  name        VARCHAR(100) UNIQUE NOT NULL,
  description TEXT,
  permissions TEXT,
  created_at  TIMESTAMP DEFAULT NOW()
);

-- Table des événements / cultes
CREATE TABLE IF NOT EXISTS events (
  id           SERIAL PRIMARY KEY,
  title        VARCHAR(255) NOT NULL,
  description  TEXT,
  event_type   VARCHAR(100) NOT NULL DEFAULT 'culte',
  category     VARCHAR(100) NOT NULL DEFAULT 'premier_culte',
  start_time   VARCHAR(10) NOT NULL,
  end_time     VARCHAR(10),
  day_of_week  VARCHAR(50),
  languages    VARCHAR(255) DEFAULT 'Français',
  is_recurring BOOLEAN DEFAULT TRUE,
  is_active    BOOLEAN DEFAULT TRUE,
  video_url    TEXT,
  created_by   INTEGER REFERENCES users(id),
  created_at   TIMESTAMP DEFAULT NOW()
);

-- Table des actualités
CREATE TABLE IF NOT EXISTS news (
  id           SERIAL PRIMARY KEY,
  title        VARCHAR(500) NOT NULL,
  content      TEXT NOT NULL,
  excerpt      TEXT,
  category     VARCHAR(100) DEFAULT 'general',
  author_id    INTEGER REFERENCES users(id),
  image_url    TEXT,
  is_published BOOLEAN DEFAULT FALSE,
  published_at TIMESTAMP,
  views        INTEGER DEFAULT 0,
  created_at   TIMESTAMP DEFAULT NOW(),
  updated_at   TIMESTAMP DEFAULT NOW()
);

-- Table des photos / galerie
CREATE TABLE IF NOT EXISTS photos (
  id          SERIAL PRIMARY KEY,
  title       VARCHAR(255),
  description TEXT,
  url         TEXT NOT NULL,
  category    VARCHAR(100) DEFAULT 'general',
  event_id    INTEGER REFERENCES events(id),
  uploaded_by INTEGER REFERENCES users(id),
  is_active   BOOLEAN DEFAULT TRUE,
  created_at  TIMESTAMP DEFAULT NOW()
);

-- Table des commentaires
CREATE TABLE IF NOT EXISTS comments (
  id           SERIAL PRIMARY KEY,
  content      TEXT NOT NULL,
  author_name  VARCHAR(255) NOT NULL,
  author_email VARCHAR(255),
  news_id      INTEGER REFERENCES news(id) ON DELETE CASCADE,
  is_approved  BOOLEAN DEFAULT FALSE,
  is_spam      BOOLEAN DEFAULT FALSE,
  created_at   TIMESTAMP DEFAULT NOW()
);

-- Table des sermons
CREATE TABLE IF NOT EXISTS sermons (
  id           SERIAL PRIMARY KEY,
  title        VARCHAR(500) NOT NULL,
  description  TEXT,
  preacher     VARCHAR(255) NOT NULL,
  video_url    TEXT,
  audio_url    TEXT,
  pdf_url      TEXT,
  sermon_date  DATE,
  category     VARCHAR(100) DEFAULT 'enseignement',
  tags         TEXT,
  views        INTEGER DEFAULT 0,
  is_published BOOLEAN DEFAULT TRUE,
  created_at   TIMESTAMP DEFAULT NOW()
);

-- Table des écoles
CREATE TABLE IF NOT EXISTS schools (
  id            SERIAL PRIMARY KEY,
  name          VARCHAR(255) NOT NULL,
  description   TEXT,
  level         VARCHAR(100),
  address       TEXT,
  phone         VARCHAR(50),
  email         VARCHAR(255),
  website       VARCHAR(255),
  director_name VARCHAR(255),
  logo_url      TEXT,
  is_active     BOOLEAN DEFAULT TRUE,
  created_at    TIMESTAMP DEFAULT NOW()
);

-- Table des programmes académiques
CREATE TABLE IF NOT EXISTS academic_programs (
  id          SERIAL PRIMARY KEY,
  school_id   INTEGER REFERENCES schools(id) ON DELETE CASCADE,
  name        VARCHAR(255) NOT NULL,
  description TEXT,
  duration    VARCHAR(100),
  level       VARCHAR(100),
  is_active   BOOLEAN DEFAULT TRUE,
  created_at  TIMESTAMP DEFAULT NOW()
);

-- Table des inscriptions scolaires
CREATE TABLE IF NOT EXISTS student_applications (
  id             SERIAL PRIMARY KEY,
  school_id      INTEGER REFERENCES schools(id),
  program_id     INTEGER REFERENCES academic_programs(id),
  student_name   VARCHAR(255) NOT NULL,
  student_email  VARCHAR(255) NOT NULL,
  student_phone  VARCHAR(50),
  parent_name    VARCHAR(255),
  parent_phone   VARCHAR(50),
  date_of_birth  DATE,
  address        TEXT,
  documents_url  TEXT,
  status         VARCHAR(50) DEFAULT 'pending',
  notes          TEXT,
  created_at     TIMESTAMP DEFAULT NOW()
);

-- Table des étudiants Institut Biblique
CREATE TABLE IF NOT EXISTS bible_institute_students (
  id              SERIAL PRIMARY KEY,
  user_id         INTEGER REFERENCES users(id),
  student_number  VARCHAR(50) UNIQUE,
  name            VARCHAR(255) NOT NULL,
  email           VARCHAR(255) NOT NULL,
  phone           VARCHAR(50),
  address         TEXT,
  enrollment_date DATE,
  status          VARCHAR(50) DEFAULT 'active',
  created_at      TIMESTAMP DEFAULT NOW()
);

-- Table des cours Institut Biblique
CREATE TABLE IF NOT EXISTS bible_courses (
  id            SERIAL PRIMARY KEY,
  title         VARCHAR(500) NOT NULL,
  description   TEXT,
  instructor    VARCHAR(255),
  duration      VARCHAR(100),
  pillar        VARCHAR(255),
  level         VARCHAR(50) DEFAULT 'debutant',
  materials_url TEXT,
  video_url     TEXT,
  is_active     BOOLEAN DEFAULT TRUE,
  created_at    TIMESTAMP DEFAULT NOW()
);

-- Table des résultats Institut Biblique
CREATE TABLE IF NOT EXISTS bible_results (
  id              SERIAL PRIMARY KEY,
  student_id      INTEGER REFERENCES bible_institute_students(id),
  course_id       INTEGER REFERENCES bible_courses(id),
  score           DECIMAL(5,2),
  grade           VARCHAR(10),
  status          VARCHAR(50) DEFAULT 'pending',
  certificate_url TEXT,
  exam_date       DATE,
  created_at      TIMESTAMP DEFAULT NOW()
);

-- Table des dons
CREATE TABLE IF NOT EXISTS donations (
  id              SERIAL PRIMARY KEY,
  donor_name      VARCHAR(255) DEFAULT 'Anonyme',
  donor_email     VARCHAR(255),
  amount          DECIMAL(12,2) NOT NULL,
  currency        VARCHAR(10) DEFAULT 'USD',
  payment_method  VARCHAR(100),
  transaction_id  VARCHAR(255) UNIQUE,
  status          VARCHAR(50) DEFAULT 'pending',
  purpose         VARCHAR(255) DEFAULT 'general',
  notes           TEXT,
  webhook_data    JSONB,
  created_at      TIMESTAMP DEFAULT NOW()
);

-- Table des logs d'activité
CREATE TABLE IF NOT EXISTS activity_logs (
  id          SERIAL PRIMARY KEY,
  user_id     INTEGER REFERENCES users(id),
  action      VARCHAR(255) NOT NULL,
  resource    VARCHAR(100),
  resource_id INTEGER,
  ip_address  INET,
  user_agent  TEXT,
  details     JSONB,
  created_at  TIMESTAMP DEFAULT NOW()
);

-- Table des membres de l'église
CREATE TABLE IF NOT EXISTS members (
  id              SERIAL PRIMARY KEY,
  user_id         INTEGER REFERENCES users(id),
  member_number   VARCHAR(50) UNIQUE,
  name            VARCHAR(255) NOT NULL,
  email           VARCHAR(255),
  phone           VARCHAR(50),
  address         TEXT,
  date_of_birth   DATE,
  baptism_date    DATE,
  membership_date DATE,
  department      VARCHAR(255),
  photo_url       TEXT,
  is_active       BOOLEAN DEFAULT TRUE,
  created_at      TIMESTAMP DEFAULT NOW()
);

-- =============================================================
-- INDEX POUR PERFORMANCES
-- =============================================================

CREATE INDEX IF NOT EXISTS idx_news_published    ON news(is_published, published_at DESC);
CREATE INDEX IF NOT EXISTS idx_events_type       ON events(event_type, category);
CREATE INDEX IF NOT EXISTS idx_events_active     ON events(is_active);
CREATE INDEX IF NOT EXISTS idx_comments_approved ON comments(is_approved, news_id);
CREATE INDEX IF NOT EXISTS idx_sermons_published ON sermons(is_published, sermon_date DESC);
CREATE INDEX IF NOT EXISTS idx_donations_status  ON donations(status, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_logs_user         ON activity_logs(user_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_members_active    ON members(is_active, name);
CREATE INDEX IF NOT EXISTS idx_bible_students    ON bible_institute_students(status, enrollment_date);
CREATE INDEX IF NOT EXISTS idx_applications      ON student_applications(status, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_photos_active     ON photos(is_active, category);

-- =============================================================
-- TRIGGER - updated_at auto sur news
-- =============================================================

CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ language 'plpgsql';

DROP TRIGGER IF EXISTS update_news_updated_at ON news;
CREATE TRIGGER update_news_updated_at
  BEFORE UPDATE ON news
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();
