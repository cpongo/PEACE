-- Seed data - Données initiales

-- Rôles par défaut
INSERT OR IGNORE INTO roles (name, description, permissions) VALUES
  ('super_admin', 'Super Administrateur - Accès total', 'all'),
  ('pasteur', 'Pasteur - Accès spirituel et direction', 'news,events,sermons,members,bible_institute'),
  ('equipe_media', 'Équipe Média - Gestion contenus', 'news,photos,sermons,events'),
  ('moderateur', 'Modérateur - Modération commentaires', 'comments'),
  ('resp_education', 'Responsable Éducation', 'schools,applications'),
  ('resp_institut', 'Responsable Institut Biblique', 'bible_institute'),
  ('secretariat', 'Secrétariat', 'members,applications'),
  ('membre', 'Membre', 'read_only'),
  ('etudiant', 'Étudiant Institut Biblique', 'bible_courses');

-- Admin par défaut (mot de passe: Admin@2024)
INSERT OR IGNORE INTO users (email, password_hash, name, role) VALUES
  ('admin@chapellevainqueur.org', '$2a$10$example_hash_admin', 'Super Admin', 'super_admin'),
  ('pasteur@chapellevainqueur.org', '$2a$10$example_hash_pasteur', 'Pasteur Principal', 'pasteur');

-- Événements/Cultes officiels
INSERT OR IGNORE INTO events (title, description, event_type, category, start_time, end_time, day_of_week, languages, is_recurring) VALUES
  ('1er Culte du Dimanche', 'Premier culte dominical', 'culte', 'premier_culte', '06:30', '08:00', 'Dimanche', 'Anglais & Français', 1),
  ('2e Culte du Dimanche', 'Deuxième culte dominical', 'culte', 'deuxieme_culte', '08:30', '10:00', 'Dimanche', 'Anglais & Lingala', 1),
  ('3e Culte du Dimanche', 'Troisième culte dominical', 'culte', 'troisieme_culte', '10:30', '12:30', 'Dimanche', 'Anglais & Lingala', 1),
  ('Heure d''Alliance de Prière', 'Prière matinale quotidienne', 'priere', 'heure_alliance', '06:00', '07:00', 'Lundi-Samedi', 'Français & Lingala', 1),
  ('Culte de Mi-Semaine', 'Culte du mercredi soir', 'culte', 'mi_semaine', '17:00', '19:00', 'Mercredi', 'Français & Lingala', 1);

-- Actualités de bienvenue
INSERT OR IGNORE INTO news (title, content, excerpt, category, is_published, published_at) VALUES
  ('Bienvenue sur notre plateforme digitale !', 
   'La Chapelle de Vainqueur Internationale Limete est fière de lancer sa plateforme digitale officielle. Retrouvez ici toutes les informations sur nos activités, nos enseignements, nos écoles et notre Institut Biblique Parole de Foi. Cette plateforme est dédiée à l''extension du Mandat confié au Pasteur David Oyedepo : libérer les hommes de toutes formes d''oppression du diable à travers la prédication de la Parole de Foi.',
   'La Chapelle de Vainqueur Internationale Limete lance sa plateforme digitale officielle.',
   'annonce', 1, CURRENT_TIMESTAMP),
  
  ('Conférence Annuelle de Foi 2024',
   'Nous avons le plaisir de vous annoncer la Conférence Annuelle de Foi 2024. Un événement exceptionnel de trois jours rempli d''enseignements puissants, de louange et d''adoration. Tous les membres et visiteurs sont cordialement invités. La grâce de Dieu sera manifestée de manière extraordinaire.',
   'Rejoignez-nous pour la Conférence Annuelle de Foi 2024 - 3 jours de puissance spirituelle.',
   'evenement', 1, CURRENT_TIMESTAMP),

  ('Ouverture des inscriptions - Institut Biblique Parole de Foi',
   'L''Institut Biblique Parole de Foi ouvre ses inscriptions pour la nouvelle année académique. Les cours couvrent les 12 piliers doctrinaux de l''église : La Foi, La Parole, Le Surnaturel, La Prière, La Prospérité, La Sagesse, Le Succès, La Vision, La Consécration, L''Amour, La Fidélité et la Croissance de l''Église.',
   'Inscrivez-vous à l''Institut Biblique Parole de Foi - Formation spirituelle approfondie.',
   'education', 1, CURRENT_TIMESTAMP);

-- Cours Institut Biblique (12 Piliers)
INSERT OR IGNORE INTO bible_courses (title, description, instructor, duration, pillar, level) VALUES
  ('La Foi - Fondement de la vie chrétienne', 'Étude approfondie de la foi biblique', 'Pasteur Principal', '4 semaines', 'La Foi', 'debutant'),
  ('La Parole de Dieu - Puissance et Autorité', 'La puissance de la Parole dans notre vie', 'Pasteur Principal', '4 semaines', 'La Parole', 'debutant'),
  ('Le Surnaturel - Opérer dans les miracles', 'Comprendre et opérer dans le surnaturel', 'Pasteur Principal', '3 semaines', 'Le Surnaturel', 'intermediaire'),
  ('La Prière - Communion avec Dieu', 'Les principes de la prière efficace', 'Pasteur Principal', '4 semaines', 'La Prière', 'debutant'),
  ('La Prospérité - Bénédiction divine', 'Les lois de la prospérité biblique', 'Pasteur Principal', '4 semaines', 'La Prospérité', 'intermediaire'),
  ('La Sagesse - Intelligence divine', 'Marcher dans la sagesse de Dieu', 'Pasteur Principal', '3 semaines', 'La Sagesse', 'avance'),
  ('Le Succès - Triompher dans la vie', 'Les clés du succès biblique', 'Pasteur Principal', '3 semaines', 'Le Succès', 'intermediaire'),
  ('La Vision - Voir avec les yeux de Dieu', 'Recevoir et accomplir la vision divine', 'Pasteur Principal', '3 semaines', 'La Vision', 'avance'),
  ('La Consécration - Vie dédiée à Dieu', 'Vivre une vie de consécration totale', 'Pasteur Principal', '3 semaines', 'La Consécration', 'intermediaire'),
  ('L''Amour - Agape divine', 'L''amour comme fondement du ministère', 'Pasteur Principal', '3 semaines', 'L''Amour', 'debutant'),
  ('La Fidélité - Intégrité chrétienne', 'Être fidèle dans toutes les dimensions', 'Pasteur Principal', '3 semaines', 'La Fidélité', 'intermediaire'),
  ('Croissance de l''Église - Bâtir le Royaume', 'Principes de croissance de l''Église', 'Pasteur Principal', '4 semaines', 'La Croissance de l''Église', 'avance');

-- École associée
INSERT OR IGNORE INTO schools (name, description, level, address, director_name) VALUES
  ('École Primaire Parole de Foi', 'Excellence académique et formation chrétienne', 'Primaire', 'Limete, Kinshasa', 'Directeur Général'),
  ('Collège Parole de Foi', 'Formation secondaire avec valeurs chrétiennes', 'Secondaire', 'Limete, Kinshasa', 'Directeur Général'),
  ('Lycée Parole de Foi', 'Enseignement supérieur basé sur des valeurs bibliques', 'Lycée', 'Limete, Kinshasa', 'Directeur Général');

-- Sermons
INSERT OR IGNORE INTO sermons (title, description, preacher, sermon_date, category, is_published) VALUES
  ('Le Mandat - Vision globale', 'Message fondateur sur le mandat confié', 'Pasteur Principal', '2024-01-07', 'vision', 1),
  ('La Puissance de la Foi', 'Comment opérer dans la foi absolue', 'Pasteur Principal', '2024-01-14', 'enseignement', 1),
  ('Prospérité divine et travail', 'Les clés de la prospérité selon la Parole', 'Pasteur Principal', '2024-01-21', 'enseignement', 1),
  ('Libération totale en Christ', 'La délivrance complète en Jésus-Christ', 'Pasteur Principal', '2024-01-28', 'delivrance', 1),
  ('Leadership chrétien', 'Former des leaders pour le Royaume', 'Pasteur Principal', '2024-02-04', 'formation', 1);
