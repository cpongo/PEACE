export function getAdminPage(): string {
  return `<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Administration - Chapelle de Vainqueur Internationale Limete</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" rel="stylesheet">
  <script src="https://cdn.jsdelivr.net/npm/axios@1.6.0/dist/axios.min.js"></script>
  <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
  <style>
    :root { --royal-blue: #1a3a6b; --gold: #c9a84c; --dark-blue: #0d2040; }
    body { font-family: 'Segoe UI', sans-serif; }
    .bg-royal { background-color: var(--royal-blue); }
    .bg-dark-blue { background-color: var(--dark-blue); }
    .text-gold { color: var(--gold); }
    .bg-gold { background-color: var(--gold); }
    .sidebar { width: 260px; min-height: 100vh; transition: transform 0.3s; }
    .main-content { margin-left: 260px; min-height: 100vh; }
    @media (max-width: 768px) { .sidebar { position: fixed; z-index: 100; transform: translateX(-100%); } .sidebar.open { transform: translateX(0); } .main-content { margin-left: 0; } }
    .nav-item { transition: all 0.2s; }
    .nav-item:hover, .nav-item.active { background-color: rgba(201,168,76,0.15); color: var(--gold) !important; border-left: 3px solid var(--gold); }
    .card-stat { transition: transform 0.2s, box-shadow 0.2s; }
    .card-stat:hover { transform: translateY(-2px); box-shadow: 0 8px 30px rgba(0,0,0,0.1); }
    .loading-spinner { border: 3px solid #f3f3f3; border-top: 3px solid var(--gold); border-radius: 50%; width: 24px; height: 24px; animation: spin 1s linear infinite; }
    @keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
    .page-section { display: none; }
    .page-section.active { display: block; }
    .toast-container { position: fixed; bottom: 2rem; right: 2rem; z-index: 9999; }
    .modal-overlay { background: rgba(0,0,0,0.6); backdrop-filter: blur(4px); }
    .tab-btn.active { background-color: var(--royal-blue); color: white; }
  </style>
</head>
<body class="bg-gray-100">

  <!-- LOGIN SCREEN -->
  <div id="loginScreen" class="fixed inset-0 bg-gradient-to-br from-blue-900 to-blue-700 flex items-center justify-center z-50">
    <div class="bg-white rounded-2xl p-8 w-full max-w-md shadow-2xl">
      <div class="text-center mb-6">
        <div class="w-16 h-16 bg-blue-900 rounded-full flex items-center justify-center mx-auto mb-3">
          <i class="fas fa-church text-white text-2xl"></i>
        </div>
        <h1 class="text-2xl font-bold text-gray-800">Administration</h1>
        <p class="text-gray-500 text-sm">Chapelle de Vainqueur Internationale Limete</p>
      </div>
      <form onsubmit="handleLogin(event)" class="space-y-4">
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">Email</label>
          <input type="email" id="loginEmail" placeholder="admin@chapellevainqueur.org" class="w-full border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500" required>
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">Mot de passe</label>
          <input type="password" id="loginPass" placeholder="••••••••" class="w-full border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500" required>
        </div>
        <button type="submit" class="w-full bg-blue-900 text-white py-3 rounded-xl font-bold hover:bg-blue-800 transition">
          <i class="fas fa-sign-in-alt mr-2"></i>Se connecter
        </button>
      </form>
      <p class="text-center text-xs text-gray-400 mt-4">Démo: admin@chapellevainqueur.org / admin123</p>
    </div>
  </div>

  <!-- ADMIN LAYOUT -->
  <div id="adminApp" class="hidden">
    <!-- SIDEBAR -->
    <aside class="sidebar bg-dark-blue text-white fixed top-0 left-0 flex flex-col" id="sidebar">
      <div class="p-4 border-b border-gray-700">
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 bg-gold rounded-full flex items-center justify-center">
            <i class="fas fa-church text-white"></i>
          </div>
          <div>
            <div class="font-bold text-sm">Chapelle Vainqueur</div>
            <div class="text-gold text-xs">Administration</div>
          </div>
        </div>
      </div>
      
      <nav class="flex-1 overflow-y-auto py-4">
        <div class="px-3 mb-2 text-gray-500 text-xs uppercase tracking-wider font-medium">Tableau de bord</div>
        <a onclick="showPage('dashboard')" class="nav-item active flex items-center gap-3 px-4 py-3 text-gray-300 cursor-pointer text-sm" id="nav-dashboard">
          <i class="fas fa-tachometer-alt w-5"></i>Vue d'ensemble
        </a>
        
        <div class="px-3 mt-4 mb-2 text-gray-500 text-xs uppercase tracking-wider font-medium">Contenus</div>
        <a onclick="showPage('news')" class="nav-item flex items-center gap-3 px-4 py-3 text-gray-300 cursor-pointer text-sm" id="nav-news">
          <i class="fas fa-newspaper w-5"></i>Actualités
        </a>
        <a onclick="showPage('comments')" class="nav-item flex items-center gap-3 px-4 py-3 text-gray-300 cursor-pointer text-sm" id="nav-comments">
          <i class="fas fa-comments w-5"></i>Commentaires
          <span id="pendingBadge" class="ml-auto bg-red-500 text-white text-xs px-2 py-0.5 rounded-full hidden">0</span>
        </a>
        <a onclick="showPage('sermons')" class="nav-item flex items-center gap-3 px-4 py-3 text-gray-300 cursor-pointer text-sm" id="nav-sermons">
          <i class="fas fa-microphone w-5"></i>Sermons
        </a>
        <a onclick="showPage('events')" class="nav-item flex items-center gap-3 px-4 py-3 text-gray-300 cursor-pointer text-sm" id="nav-events">
          <i class="fas fa-calendar w-5"></i>Événements
        </a>

        <div class="px-3 mt-4 mb-2 text-gray-500 text-xs uppercase tracking-wider font-medium">Formation</div>
        <a onclick="showPage('education')" class="nav-item flex items-center gap-3 px-4 py-3 text-gray-300 cursor-pointer text-sm" id="nav-education">
          <i class="fas fa-school w-5"></i>Éducation
        </a>
        <a onclick="showPage('institut')" class="nav-item flex items-center gap-3 px-4 py-3 text-gray-300 cursor-pointer text-sm" id="nav-institut">
          <i class="fas fa-book-open w-5"></i>Institut Biblique
        </a>

        <div class="px-3 mt-4 mb-2 text-gray-500 text-xs uppercase tracking-wider font-medium">Communauté</div>
        <a onclick="showPage('members')" class="nav-item flex items-center gap-3 px-4 py-3 text-gray-300 cursor-pointer text-sm" id="nav-members">
          <i class="fas fa-users w-5"></i>Membres
        </a>
        <a onclick="showPage('donations')" class="nav-item flex items-center gap-3 px-4 py-3 text-gray-300 cursor-pointer text-sm" id="nav-donations">
          <i class="fas fa-heart w-5"></i>Dons
        </a>

        <div class="px-3 mt-4 mb-2 text-gray-500 text-xs uppercase tracking-wider font-medium">Système</div>
        <a onclick="showPage('logs')" class="nav-item flex items-center gap-3 px-4 py-3 text-gray-300 cursor-pointer text-sm" id="nav-logs">
          <i class="fas fa-history w-5"></i>Journaux
        </a>
        <a href="/" class="nav-item flex items-center gap-3 px-4 py-3 text-gray-300 cursor-pointer text-sm">
          <i class="fas fa-external-link-alt w-5"></i>Voir le site
        </a>
      </nav>

      <div class="p-4 border-t border-gray-700">
        <div class="flex items-center gap-3">
          <div class="w-8 h-8 bg-gold rounded-full flex items-center justify-center text-white text-sm font-bold" id="userAvatar">A</div>
          <div class="flex-1 min-w-0">
            <div class="text-white text-sm font-medium truncate" id="userName">Administrateur</div>
            <div class="text-gray-400 text-xs" id="userRole">Super Admin</div>
          </div>
          <button onclick="logout()" class="text-gray-400 hover:text-white"><i class="fas fa-sign-out-alt"></i></button>
        </div>
      </div>
    </aside>

    <!-- MAIN CONTENT -->
    <div class="main-content bg-gray-100">
      <!-- TOP BAR -->
      <header class="bg-white shadow-sm px-6 py-4 flex items-center gap-4 sticky top-0 z-40">
        <button onclick="toggleSidebar()" class="md:hidden text-gray-600 text-xl"><i class="fas fa-bars"></i></button>
        <h2 class="font-bold text-gray-800 text-lg flex-1" id="pageTitle">Vue d'ensemble</h2>
        <button onclick="refreshPage()" class="text-gray-500 hover:text-royal px-3 py-2 rounded-lg hover:bg-gray-100 transition">
          <i class="fas fa-sync-alt"></i>
        </button>
        <div class="text-sm text-gray-500" id="currentTime"></div>
      </header>

      <div class="p-6">
        <!-- ===== DASHBOARD ===== -->
        <div id="page-dashboard" class="page-section active">
          <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            <div class="card-stat bg-white rounded-xl p-5 shadow-sm border-l-4 border-blue-900">
              <div class="flex justify-between items-start">
                <div><div class="text-gray-500 text-xs mb-1">Membres</div><div class="text-3xl font-bold text-gray-800" id="stat-members">--</div></div>
                <div class="w-10 h-10 bg-blue-100 text-blue-900 rounded-xl flex items-center justify-center"><i class="fas fa-users"></i></div>
              </div>
            </div>
            <div class="card-stat bg-white rounded-xl p-5 shadow-sm border-l-4 border-green-600">
              <div class="flex justify-between items-start">
                <div><div class="text-gray-500 text-xs mb-1">Actualités</div><div class="text-3xl font-bold text-gray-800" id="stat-news">--</div></div>
                <div class="w-10 h-10 bg-green-100 text-green-700 rounded-xl flex items-center justify-center"><i class="fas fa-newspaper"></i></div>
              </div>
            </div>
            <div class="card-stat bg-white rounded-xl p-5 shadow-sm border-l-4 border-yellow-500">
              <div class="flex justify-between items-start">
                <div><div class="text-gray-500 text-xs mb-1">Commentaires en attente</div><div class="text-3xl font-bold text-gray-800" id="stat-comments">--</div></div>
                <div class="w-10 h-10 bg-yellow-100 text-yellow-700 rounded-xl flex items-center justify-center"><i class="fas fa-comments"></i></div>
              </div>
            </div>
            <div class="card-stat bg-white rounded-xl p-5 shadow-sm border-l-4 border-purple-600">
              <div class="flex justify-between items-start">
                <div><div class="text-gray-500 text-xs mb-1">Étudiants Institut</div><div class="text-3xl font-bold text-gray-800" id="stat-students">--</div></div>
                <div class="w-10 h-10 bg-purple-100 text-purple-700 rounded-xl flex items-center justify-center"><i class="fas fa-graduation-cap"></i></div>
              </div>
            </div>
          </div>
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            <div class="card-stat bg-white rounded-xl p-5 shadow-sm border-l-4 border-orange-500">
              <div class="flex justify-between items-start">
                <div><div class="text-gray-500 text-xs mb-1">Inscriptions scolaires en attente</div><div class="text-3xl font-bold text-gray-800" id="stat-applications">--</div></div>
                <div class="w-10 h-10 bg-orange-100 text-orange-700 rounded-xl flex items-center justify-center"><i class="fas fa-school"></i></div>
              </div>
            </div>
            <div class="card-stat bg-white rounded-xl p-5 shadow-sm border-l-4 border-gold">
              <div class="flex justify-between items-start">
                <div><div class="text-gray-500 text-xs mb-1">Total Dons reçus</div><div class="text-3xl font-bold text-gray-800" id="stat-donations">--</div></div>
                <div class="w-10 h-10 bg-yellow-50 text-gold rounded-xl flex items-center justify-center"><i class="fas fa-heart"></i></div>
              </div>
            </div>
          </div>
          <!-- Accès rapides -->
          <div class="bg-white rounded-xl p-6 shadow-sm">
            <h3 class="font-bold text-gray-800 mb-4">Accès Rapides</h3>
            <div class="grid grid-cols-2 md:grid-cols-4 gap-3">
              <button onclick="showPage('news'); openNewsModal()" class="flex flex-col items-center gap-2 p-4 bg-blue-50 rounded-xl hover:bg-blue-100 transition">
                <i class="fas fa-plus-circle text-2xl text-blue-700"></i><span class="text-sm text-gray-700">Nouvelle actualité</span>
              </button>
              <button onclick="showPage('comments')" class="flex flex-col items-center gap-2 p-4 bg-yellow-50 rounded-xl hover:bg-yellow-100 transition">
                <i class="fas fa-check-circle text-2xl text-yellow-600"></i><span class="text-sm text-gray-700">Modérer commentaires</span>
              </button>
              <button onclick="showPage('members'); openMemberModal()" class="flex flex-col items-center gap-2 p-4 bg-green-50 rounded-xl hover:bg-green-100 transition">
                <i class="fas fa-user-plus text-2xl text-green-700"></i><span class="text-sm text-gray-700">Ajouter un membre</span>
              </button>
              <button onclick="showPage('sermons'); openSermonModal()" class="flex flex-col items-center gap-2 p-4 bg-purple-50 rounded-xl hover:bg-purple-100 transition">
                <i class="fas fa-microphone text-2xl text-purple-700"></i><span class="text-sm text-gray-700">Ajouter un sermon</span>
              </button>
            </div>
          </div>
        </div>

        <!-- ===== ACTUALITÉS ===== -->
        <div id="page-news" class="page-section">
          <div class="flex justify-between items-center mb-4">
            <h3 class="font-bold text-gray-800">Gestion des Actualités</h3>
            <button onclick="openNewsModal()" class="bg-royal text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-900 transition">
              <i class="fas fa-plus mr-2"></i>Nouvelle actualité
            </button>
          </div>
          <div class="bg-white rounded-xl shadow-sm overflow-hidden">
            <div id="news-table" class="p-4 text-center text-gray-400"><div class="loading-spinner mx-auto mb-2"></div>Chargement...</div>
          </div>
        </div>

        <!-- ===== COMMENTAIRES ===== -->
        <div id="page-comments" class="page-section">
          <div class="flex gap-2 mb-4">
            <button onclick="loadComments('pending')" class="tab-btn active bg-royal text-white px-4 py-2 rounded-lg text-sm" id="tab-pending">En attente</button>
            <button onclick="loadComments('approved')" class="tab-btn bg-white text-gray-700 px-4 py-2 rounded-lg text-sm" id="tab-approved">Approuvés</button>
          </div>
          <div id="comments-list" class="space-y-3"><div class="text-center py-8 text-gray-400"><div class="loading-spinner mx-auto mb-2"></div>Chargement...</div></div>
        </div>

        <!-- ===== SERMONS ===== -->
        <div id="page-sermons" class="page-section">
          <div class="flex justify-between items-center mb-4">
            <h3 class="font-bold text-gray-800">Gestion des Sermons</h3>
            <button onclick="openSermonModal()" class="bg-royal text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-900 transition">
              <i class="fas fa-plus mr-2"></i>Ajouter un sermon
            </button>
          </div>
          <div id="sermons-list" class="bg-white rounded-xl shadow-sm overflow-hidden">
            <div class="p-4 text-center text-gray-400"><div class="loading-spinner mx-auto mb-2"></div>Chargement...</div>
          </div>
        </div>

        <!-- ===== ÉVÉNEMENTS ===== -->
        <div id="page-events" class="page-section">
          <div class="flex justify-between items-center mb-4">
            <h3 class="font-bold text-gray-800">Gestion des Événements & Cultes</h3>
            <button onclick="openEventModal()" class="bg-royal text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-900 transition">
              <i class="fas fa-plus mr-2"></i>Ajouter un événement
            </button>
          </div>
          <div id="events-list" class="bg-white rounded-xl shadow-sm overflow-hidden">
            <div class="p-4 text-center text-gray-400"><div class="loading-spinner mx-auto mb-2"></div>Chargement...</div>
          </div>
        </div>

        <!-- ===== ÉDUCATION ===== -->
        <div id="page-education" class="page-section">
          <h3 class="font-bold text-gray-800 mb-4">Gestion des Inscriptions Scolaires</h3>
          <div class="flex gap-2 mb-4">
            <button onclick="loadApplications('pending')" class="tab-btn active bg-royal text-white px-4 py-2 rounded-lg text-sm" id="tab-app-pending">En attente</button>
            <button onclick="loadApplications('approved')" class="tab-btn bg-white text-gray-700 px-4 py-2 rounded-lg text-sm" id="tab-app-approved">Approuvées</button>
            <button onclick="loadApplications('rejected')" class="tab-btn bg-white text-gray-700 px-4 py-2 rounded-lg text-sm" id="tab-app-rejected">Refusées</button>
          </div>
          <div id="applications-list" class="space-y-3"><div class="text-center py-8 text-gray-400"><div class="loading-spinner mx-auto mb-2"></div>Chargement...</div></div>
        </div>

        <!-- ===== INSTITUT BIBLIQUE ===== -->
        <div id="page-institut" class="page-section">
          <div class="flex justify-between items-center mb-4">
            <h3 class="font-bold text-gray-800">Institut Biblique Parole de Foi</h3>
          </div>
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div class="bg-white rounded-xl shadow-sm overflow-hidden">
              <div class="p-4 border-b"><h4 class="font-bold text-gray-700"><i class="fas fa-users mr-2 text-purple-600"></i>Étudiants inscrits</h4></div>
              <div id="bible-students-list" class="p-4 max-h-96 overflow-y-auto"><div class="text-center py-4 text-gray-400"><div class="loading-spinner mx-auto mb-2"></div></div></div>
            </div>
            <div class="bg-white rounded-xl shadow-sm overflow-hidden">
              <div class="p-4 border-b flex justify-between items-center">
                <h4 class="font-bold text-gray-700"><i class="fas fa-book mr-2 text-purple-600"></i>Cours / Modules</h4>
                <button onclick="openCourseModal()" class="bg-purple-700 text-white px-3 py-1.5 rounded-lg text-sm"><i class="fas fa-plus mr-1"></i>Ajouter</button>
              </div>
              <div id="bible-courses-list" class="p-4 max-h-96 overflow-y-auto"><div class="text-center py-4 text-gray-400"><div class="loading-spinner mx-auto mb-2"></div></div></div>
            </div>
          </div>
        </div>

        <!-- ===== MEMBRES ===== -->
        <div id="page-members" class="page-section">
          <div class="flex justify-between items-center mb-4">
            <h3 class="font-bold text-gray-800">Gestion des Membres</h3>
            <button onclick="openMemberModal()" class="bg-royal text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-900 transition">
              <i class="fas fa-user-plus mr-2"></i>Ajouter un membre
            </button>
          </div>
          <div id="members-list" class="bg-white rounded-xl shadow-sm overflow-hidden">
            <div class="p-4 text-center text-gray-400"><div class="loading-spinner mx-auto mb-2"></div>Chargement...</div>
          </div>
        </div>

        <!-- ===== DONS ===== -->
        <div id="page-donations" class="page-section">
          <h3 class="font-bold text-gray-800 mb-4">Gestion des Dons</h3>
          <div id="donations-list" class="bg-white rounded-xl shadow-sm overflow-hidden">
            <div class="p-4 text-center text-gray-400"><div class="loading-spinner mx-auto mb-2"></div>Chargement...</div>
          </div>
        </div>

        <!-- ===== JOURNAUX ===== -->
        <div id="page-logs" class="page-section">
          <h3 class="font-bold text-gray-800 mb-4">Journaux d'Activité</h3>
          <div id="logs-list" class="bg-white rounded-xl shadow-sm overflow-hidden">
            <div class="p-4 text-center text-gray-400"><div class="loading-spinner mx-auto mb-2"></div>Chargement...</div>
          </div>
        </div>
      </div>
    </div>
  </div>

  <!-- MODALS -->
  <!-- Modal Actualité -->
  <div id="newsModal" class="fixed inset-0 modal-overlay z-50 hidden items-center justify-center p-4">
    <div class="bg-white rounded-2xl max-w-2xl w-full max-h-screen overflow-y-auto">
      <div class="p-6 border-b flex justify-between"><h3 class="font-bold text-gray-800" id="newsModalTitle">Nouvelle Actualité</h3><button onclick="closeModal('newsModal')" class="text-gray-400 text-xl"><i class="fas fa-times"></i></button></div>
      <form id="newsForm" onsubmit="submitNews(event)" class="p-6 space-y-4">
        <input type="hidden" id="newsId">
        <div><label class="block text-sm font-medium text-gray-700 mb-1">Titre *</label><input type="text" id="newsTitle" required class="w-full border rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-royal" placeholder="Titre de l'actualité"></div>
        <div><label class="block text-sm font-medium text-gray-700 mb-1">Extrait</label><input type="text" id="newsExcerpt" class="w-full border rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-royal" placeholder="Résumé court"></div>
        <div><label class="block text-sm font-medium text-gray-700 mb-1">Contenu *</label><textarea id="newsContent" required rows="6" class="w-full border rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-royal resize-none"></textarea></div>
        <div class="grid grid-cols-2 gap-4">
          <div><label class="block text-sm font-medium text-gray-700 mb-1">Catégorie</label>
            <select id="newsCategory" class="w-full border rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-royal">
              <option value="general">Général</option><option value="annonce">Annonce</option><option value="evenement">Événement</option><option value="education">Éducation</option><option value="temoignage">Témoignage</option>
            </select>
          </div>
          <div><label class="block text-sm font-medium text-gray-700 mb-1">URL Image</label><input type="url" id="newsImage" class="w-full border rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-royal" placeholder="https://..."></div>
        </div>
        <div class="flex gap-3 pt-2">
          <button type="submit" class="flex-1 bg-royal text-white py-3 rounded-xl font-medium"><i class="fas fa-save mr-2"></i>Enregistrer</button>
          <button type="button" onclick="closeModal('newsModal')" class="px-6 border border-gray-200 rounded-xl text-gray-600">Annuler</button>
        </div>
      </form>
    </div>
  </div>

  <!-- Modal Sermon -->
  <div id="sermonModal" class="fixed inset-0 modal-overlay z-50 hidden items-center justify-center p-4">
    <div class="bg-white rounded-2xl max-w-xl w-full max-h-screen overflow-y-auto">
      <div class="p-6 border-b flex justify-between"><h3 class="font-bold text-gray-800">Ajouter un Sermon</h3><button onclick="closeModal('sermonModal')" class="text-gray-400 text-xl"><i class="fas fa-times"></i></button></div>
      <form id="sermonForm" onsubmit="submitSermon(event)" class="p-6 space-y-4">
        <div><label class="block text-sm font-medium text-gray-700 mb-1">Titre *</label><input type="text" id="sermonTitle" required class="w-full border rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-royal"></div>
        <div class="grid grid-cols-2 gap-4">
          <div><label class="block text-sm font-medium text-gray-700 mb-1">Prédicateur *</label><input type="text" id="sermonPreacher" required class="w-full border rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-royal"></div>
          <div><label class="block text-sm font-medium text-gray-700 mb-1">Date</label><input type="date" id="sermonDate" class="w-full border rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-royal"></div>
        </div>
        <div><label class="block text-sm font-medium text-gray-700 mb-1">Catégorie</label>
          <select id="sermonCategory" class="w-full border rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-royal">
            <option value="enseignement">Enseignement</option><option value="vision">Vision</option><option value="delivrance">Délivrance</option><option value="formation">Formation</option>
          </select>
        </div>
        <div><label class="block text-sm font-medium text-gray-700 mb-1">URL Vidéo</label><input type="url" id="sermonVideo" class="w-full border rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-royal" placeholder="https://youtube.com/..."></div>
        <div><label class="block text-sm font-medium text-gray-700 mb-1">URL Audio</label><input type="url" id="sermonAudio" class="w-full border rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-royal"></div>
        <div><label class="block text-sm font-medium text-gray-700 mb-1">Description</label><textarea id="sermonDesc" rows="3" class="w-full border rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-royal resize-none"></textarea></div>
        <div class="flex gap-3 pt-2">
          <button type="submit" class="flex-1 bg-royal text-white py-3 rounded-xl font-medium"><i class="fas fa-save mr-2"></i>Enregistrer</button>
          <button type="button" onclick="closeModal('sermonModal')" class="px-6 border border-gray-200 rounded-xl text-gray-600">Annuler</button>
        </div>
      </form>
    </div>
  </div>

  <!-- Modal Membre -->
  <div id="memberModal" class="fixed inset-0 modal-overlay z-50 hidden items-center justify-center p-4">
    <div class="bg-white rounded-2xl max-w-xl w-full max-h-screen overflow-y-auto">
      <div class="p-6 border-b flex justify-between"><h3 class="font-bold text-gray-800">Ajouter un Membre</h3><button onclick="closeModal('memberModal')" class="text-gray-400 text-xl"><i class="fas fa-times"></i></button></div>
      <form id="memberForm" onsubmit="submitMember(event)" class="p-6 space-y-4">
        <div class="grid grid-cols-2 gap-4">
          <div><label class="block text-sm font-medium text-gray-700 mb-1">Nom *</label><input type="text" id="memberName" required class="w-full border rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-royal"></div>
          <div><label class="block text-sm font-medium text-gray-700 mb-1">Email</label><input type="email" id="memberEmail" class="w-full border rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-royal"></div>
          <div><label class="block text-sm font-medium text-gray-700 mb-1">Téléphone</label><input type="tel" id="memberPhone" class="w-full border rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-royal"></div>
          <div><label class="block text-sm font-medium text-gray-700 mb-1">Département</label><input type="text" id="memberDept" class="w-full border rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-royal"></div>
          <div><label class="block text-sm font-medium text-gray-700 mb-1">Date de Baptême</label><input type="date" id="memberBaptism" class="w-full border rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-royal"></div>
          <div><label class="block text-sm font-medium text-gray-700 mb-1">Adresse</label><input type="text" id="memberAddress" class="w-full border rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-royal"></div>
        </div>
        <div class="flex gap-3 pt-2">
          <button type="submit" class="flex-1 bg-royal text-white py-3 rounded-xl font-medium"><i class="fas fa-save mr-2"></i>Enregistrer</button>
          <button type="button" onclick="closeModal('memberModal')" class="px-6 border border-gray-200 rounded-xl text-gray-600">Annuler</button>
        </div>
      </form>
    </div>
  </div>

  <!-- Modal Événement -->
  <div id="eventModal" class="fixed inset-0 modal-overlay z-50 hidden items-center justify-center p-4">
    <div class="bg-white rounded-2xl max-w-xl w-full max-h-screen overflow-y-auto">
      <div class="p-6 border-b flex justify-between"><h3 class="font-bold text-gray-800">Ajouter un Événement</h3><button onclick="closeModal('eventModal')" class="text-gray-400 text-xl"><i class="fas fa-times"></i></button></div>
      <form id="eventForm" onsubmit="submitEvent(event)" class="p-6 space-y-4">
        <div><label class="block text-sm font-medium text-gray-700 mb-1">Titre *</label><input type="text" id="eventTitle" required class="w-full border rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-royal"></div>
        <div class="grid grid-cols-2 gap-4">
          <div><label class="block text-sm font-medium text-gray-700 mb-1">Type</label>
            <select id="eventType" class="w-full border rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-royal">
              <option value="culte">Culte</option><option value="priere">Prière</option><option value="conference">Conférence</option><option value="autre">Autre</option>
            </select>
          </div>
          <div><label class="block text-sm font-medium text-gray-700 mb-1">Catégorie</label>
            <select id="eventCategory" class="w-full border rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-royal">
              <option value="premier_culte">1er Culte</option><option value="deuxieme_culte">2e Culte</option><option value="troisieme_culte">3e Culte</option><option value="heure_alliance">Heure d'Alliance</option><option value="mi_semaine">Mi-Semaine</option><option value="evenement_special">Événement Spécial</option>
            </select>
          </div>
          <div><label class="block text-sm font-medium text-gray-700 mb-1">Heure début *</label><input type="time" id="eventStart" required class="w-full border rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-royal"></div>
          <div><label class="block text-sm font-medium text-gray-700 mb-1">Heure fin</label><input type="time" id="eventEnd" class="w-full border rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-royal"></div>
          <div><label class="block text-sm font-medium text-gray-700 mb-1">Jour(s)</label><input type="text" id="eventDay" class="w-full border rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-royal" placeholder="Dimanche"></div>
          <div><label class="block text-sm font-medium text-gray-700 mb-1">Langues</label><input type="text" id="eventLang" class="w-full border rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-royal" placeholder="Français & Lingala"></div>
        </div>
        <div class="flex gap-3 pt-2">
          <button type="submit" class="flex-1 bg-royal text-white py-3 rounded-xl font-medium"><i class="fas fa-save mr-2"></i>Enregistrer</button>
          <button type="button" onclick="closeModal('eventModal')" class="px-6 border border-gray-200 rounded-xl text-gray-600">Annuler</button>
        </div>
      </form>
    </div>
  </div>

  <!-- Toast Container -->
  <div class="toast-container" id="toastContainer"></div>

  <script>
    const API_TOKEN = 'admin-demo-token-2024';
    const headers = { Authorization: 'Bearer ' + API_TOKEN };

    // ===== AUTH =====
    function handleLogin(e) {
      e.preventDefault();
      const email = document.getElementById('loginEmail').value;
      const pass = document.getElementById('loginPass').value;
      if ((email === 'admin@chapellevainqueur.org' && pass === 'admin123') ||
          (email === 'pasteur@chapellevainqueur.org' && pass === 'admin123')) {
        document.getElementById('loginScreen').style.display = 'none';
        document.getElementById('adminApp').classList.remove('hidden');
        document.getElementById('userName').textContent = email.split('@')[0];
        document.getElementById('userAvatar').textContent = email[0].toUpperCase();
        loadDashboard();
        showToast('Bienvenue dans le dashboard !', 'success');
      } else {
        showToast('Identifiants incorrects. Utilisez: admin@chapellevainqueur.org / admin123', 'error');
      }
    }

    function logout() {
      document.getElementById('loginScreen').style.display = 'flex';
      document.getElementById('adminApp').classList.add('hidden');
    }

    // ===== NAVIGATION =====
    function showPage(page) {
      document.querySelectorAll('.page-section').forEach(s => s.classList.remove('active'));
      document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
      document.getElementById('page-' + page).classList.add('active');
      document.getElementById('nav-' + page)?.classList.add('active');
      const titles = { dashboard: 'Vue d\\'ensemble', news: 'Actualités', comments: 'Commentaires', sermons: 'Sermons', events: 'Événements & Cultes', education: 'Mission Éducation', institut: 'Institut Biblique', members: 'Membres', donations: 'Dons & Offrandes', logs: 'Journaux d\\'Activité' };
      document.getElementById('pageTitle').textContent = titles[page] || page;
      if (page === 'dashboard') loadDashboard();
      else if (page === 'news') loadNewsAdmin();
      else if (page === 'comments') loadComments('pending');
      else if (page === 'sermons') loadSermonsAdmin();
      else if (page === 'events') loadEventsAdmin();
      else if (page === 'education') loadApplications('pending');
      else if (page === 'institut') loadInstitut();
      else if (page === 'members') loadMembersAdmin();
      else if (page === 'donations') loadDonationsAdmin();
      else if (page === 'logs') loadLogs();
      document.getElementById('sidebar').classList.remove('open');
    }

    function toggleSidebar() {
      document.getElementById('sidebar').classList.toggle('open');
    }

    function refreshPage() { location.reload(); }

    // ===== DASHBOARD =====
    async function loadDashboard() {
      try {
        const res = await axios.get('/admin/api/stats', { headers });
        const d = res.data.data;
        document.getElementById('stat-members').textContent = d.members || 0;
        document.getElementById('stat-news').textContent = d.news || 0;
        document.getElementById('stat-comments').textContent = d.pending_comments || 0;
        document.getElementById('stat-students').textContent = d.bible_students || 0;
        document.getElementById('stat-applications').textContent = d.pending_applications || 0;
        document.getElementById('stat-donations').textContent = '$' + (d.total_donations || 0).toFixed(2);
        if (d.pending_comments > 0) {
          const badge = document.getElementById('pendingBadge');
          badge.textContent = d.pending_comments;
          badge.classList.remove('hidden');
        }
      } catch (e) {
        console.error('Stats error:', e);
      }
    }

    // ===== NEWS ADMIN =====
    async function loadNewsAdmin() {
      try {
        const res = await axios.get('/admin/api/news', { headers });
        const news = res.data.data || [];
        const container = document.getElementById('news-table');
        if (news.length === 0) { container.innerHTML = '<div class="p-8 text-center text-gray-400">Aucune actualité</div>'; return; }
        container.innerHTML = \`<table class="w-full text-sm">
          <thead class="bg-gray-50"><tr>
            <th class="text-left p-4 text-gray-600">Titre</th>
            <th class="text-left p-4 text-gray-600">Catégorie</th>
            <th class="text-left p-4 text-gray-600">Statut</th>
            <th class="text-left p-4 text-gray-600">Date</th>
            <th class="text-right p-4 text-gray-600">Actions</th>
          </tr></thead>
          <tbody>\${news.map(n => \`<tr class="border-t hover:bg-gray-50">
            <td class="p-4 font-medium">\${n.title}</td>
            <td class="p-4"><span class="bg-blue-100 text-blue-700 text-xs px-2 py-1 rounded">\${n.category}</span></td>
            <td class="p-4"><span class="\${n.is_published ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'} text-xs px-2 py-1 rounded">\${n.is_published ? 'Publié' : 'Brouillon'}</span></td>
            <td class="p-4 text-gray-500">\${n.created_at ? new Date(n.created_at).toLocaleDateString('fr-FR') : ''}</td>
            <td class="p-4 text-right">
              <button onclick='editNews(\${JSON.stringify(n).replace(/\\'/g,"\\\\'")})'  class="text-blue-600 hover:text-blue-800 mr-3 text-sm"><i class="fas fa-edit"></i></button>
              <button onclick="deleteNews(\${n.id})" class="text-red-500 hover:text-red-700 text-sm"><i class="fas fa-trash"></i></button>
            </td>
          </tr>\`).join('')}</tbody>
        </table>\`;
      } catch (e) { document.getElementById('news-table').innerHTML = '<div class="p-8 text-center text-red-400">Erreur de chargement</div>'; }
    }

    function openNewsModal(news = null) {
      document.getElementById('newsId').value = news?.id || '';
      document.getElementById('newsTitle').value = news?.title || '';
      document.getElementById('newsExcerpt').value = news?.excerpt || '';
      document.getElementById('newsContent').value = news?.content || '';
      document.getElementById('newsCategory').value = news?.category || 'general';
      document.getElementById('newsImage').value = news?.image_url || '';
      document.getElementById('newsModalTitle').textContent = news ? 'Modifier l\\'actualité' : 'Nouvelle Actualité';
      showModal('newsModal');
    }

    function editNews(n) { openNewsModal(n); }

    async function submitNews(e) {
      e.preventDefault();
      const id = document.getElementById('newsId').value;
      const data = { title: document.getElementById('newsTitle').value, excerpt: document.getElementById('newsExcerpt').value, content: document.getElementById('newsContent').value, category: document.getElementById('newsCategory').value, image_url: document.getElementById('newsImage').value, is_published: true };
      try {
        if (id) await axios.put(\`/admin/api/news/\${id}\`, data, { headers });
        else await axios.post('/admin/api/news', data, { headers });
        closeModal('newsModal');
        loadNewsAdmin();
        showToast(id ? 'Actualité modifiée !' : 'Actualité créée !', 'success');
      } catch (e) { showToast('Erreur lors de l\\'enregistrement', 'error'); }
    }

    async function deleteNews(id) {
      if (!confirm('Supprimer cette actualité ?')) return;
      try {
        await axios.delete(\`/admin/api/news/\${id}\`, { headers });
        loadNewsAdmin();
        showToast('Actualité supprimée', 'success');
      } catch (e) { showToast('Erreur', 'error'); }
    }

    // ===== COMMENTAIRES =====
    async function loadComments(status) {
      document.getElementById('tab-pending').className = status === 'pending' ? 'tab-btn active bg-royal text-white px-4 py-2 rounded-lg text-sm' : 'tab-btn bg-white text-gray-700 px-4 py-2 rounded-lg text-sm';
      document.getElementById('tab-approved').className = status === 'approved' ? 'tab-btn active bg-royal text-white px-4 py-2 rounded-lg text-sm' : 'tab-btn bg-white text-gray-700 px-4 py-2 rounded-lg text-sm';
      const container = document.getElementById('comments-list');
      container.innerHTML = '<div class="text-center py-8 text-gray-400"><div class="loading-spinner mx-auto mb-2"></div></div>';
      try {
        const res = await axios.get(\`/admin/api/comments?status=\${status}\`, { headers });
        const comments = res.data.data || [];
        if (comments.length === 0) { container.innerHTML = '<div class="bg-white rounded-xl p-8 text-center text-gray-400">Aucun commentaire</div>'; return; }
        container.innerHTML = comments.map(c => \`
          <div class="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <div class="flex items-start justify-between gap-4">
              <div class="flex-1">
                <div class="flex items-center gap-3 mb-2">
                  <div class="w-8 h-8 bg-royal text-white rounded-full flex items-center justify-center text-sm font-bold">\${c.author_name[0].toUpperCase()}</div>
                  <div>
                    <span class="font-medium text-gray-800">\${c.author_name}</span>
                    <span class="text-gray-400 text-xs ml-2">\${c.news_title ? '— ' + c.news_title : ''}</span>
                  </div>
                </div>
                <p class="text-gray-600 text-sm">\${c.content}</p>
                <div class="text-gray-400 text-xs mt-2">\${new Date(c.created_at).toLocaleString('fr-FR')}</div>
              </div>
              <div class="flex gap-2 flex-shrink-0">
                \${status === 'pending' ? \`<button onclick="approveComment(\${c.id})" class="bg-green-600 text-white px-3 py-1.5 rounded-lg text-xs hover:bg-green-700"><i class="fas fa-check mr-1"></i>Approuver</button>\` : ''}
                <button onclick="deleteComment(\${c.id})" class="bg-red-500 text-white px-3 py-1.5 rounded-lg text-xs hover:bg-red-600"><i class="fas fa-trash"></i></button>
              </div>
            </div>
          </div>
        \`).join('');
      } catch (e) { container.innerHTML = '<div class="bg-white rounded-xl p-8 text-center text-red-400">Erreur</div>'; }
    }

    async function approveComment(id) {
      try {
        await axios.put(\`/admin/api/comments/\${id}/approve\`, {}, { headers });
        loadComments('pending');
        showToast('Commentaire approuvé !', 'success');
      } catch (e) { showToast('Erreur', 'error'); }
    }

    async function deleteComment(id) {
      if (!confirm('Supprimer ce commentaire ?')) return;
      try {
        await axios.delete(\`/admin/api/comments/\${id}\`, { headers });
        loadComments('pending');
        showToast('Commentaire supprimé', 'success');
      } catch (e) { showToast('Erreur', 'error'); }
    }

    // ===== SERMONS ADMIN =====
    async function loadSermonsAdmin() {
      try {
        const res = await axios.get('/api/sermons?limit=50', { headers });
        const sermons = res.data.data || [];
        const container = document.getElementById('sermons-list');
        if (sermons.length === 0) { container.innerHTML = '<div class="p-8 text-center text-gray-400">Aucun sermon</div>'; return; }
        container.innerHTML = \`<table class="w-full text-sm"><thead class="bg-gray-50"><tr><th class="text-left p-4">Titre</th><th class="text-left p-4">Prédicateur</th><th class="text-left p-4">Catégorie</th><th class="text-left p-4">Date</th><th class="text-right p-4">Actions</th></tr></thead><tbody>
          \${sermons.map(s => \`<tr class="border-t hover:bg-gray-50">
            <td class="p-4 font-medium">\${s.title}</td>
            <td class="p-4 text-gray-600">\${s.preacher}</td>
            <td class="p-4"><span class="bg-purple-100 text-purple-700 text-xs px-2 py-1 rounded">\${s.category}</span></td>
            <td class="p-4 text-gray-500">\${s.sermon_date || ''}</td>
            <td class="p-4 text-right">
              <button onclick="deleteSermon(\${s.id})" class="text-red-500 hover:text-red-700 text-sm"><i class="fas fa-trash"></i></button>
            </td>
          </tr>\`).join('')}
        </tbody></table>\`;
      } catch (e) { document.getElementById('sermons-list').innerHTML = '<div class="p-8 text-center text-red-400">Erreur</div>'; }
    }

    function openSermonModal() { showModal('sermonModal'); }

    async function submitSermon(e) {
      e.preventDefault();
      const data = { title: document.getElementById('sermonTitle').value, preacher: document.getElementById('sermonPreacher').value, sermon_date: document.getElementById('sermonDate').value, category: document.getElementById('sermonCategory').value, video_url: document.getElementById('sermonVideo').value, audio_url: document.getElementById('sermonAudio').value, description: document.getElementById('sermonDesc').value };
      try {
        await axios.post('/admin/api/sermons', data, { headers });
        closeModal('sermonModal');
        loadSermonsAdmin();
        showToast('Sermon ajouté !', 'success');
        document.getElementById('sermonForm').reset();
      } catch (e) { showToast('Erreur', 'error'); }
    }

    async function deleteSermon(id) {
      if (!confirm('Supprimer ce sermon ?')) return;
      try {
        await axios.delete(\`/admin/api/sermons/\${id}\`, { headers });
        loadSermonsAdmin();
        showToast('Sermon supprimé', 'success');
      } catch (e) { showToast('Erreur', 'error'); }
    }

    // ===== ÉVÉNEMENTS =====
    async function loadEventsAdmin() {
      try {
        const res = await axios.get('/api/events');
        const events = res.data.data || [];
        const container = document.getElementById('events-list');
        if (events.length === 0) { container.innerHTML = '<div class="p-8 text-center text-gray-400">Aucun événement</div>'; return; }
        container.innerHTML = \`<table class="w-full text-sm"><thead class="bg-gray-50"><tr><th class="text-left p-4">Titre</th><th class="text-left p-4">Horaire</th><th class="text-left p-4">Jour</th><th class="text-left p-4">Langues</th><th class="text-right p-4">Actions</th></tr></thead><tbody>
          \${events.map(ev => \`<tr class="border-t hover:bg-gray-50">
            <td class="p-4 font-medium">\${ev.title}</td>
            <td class="p-4 text-gray-600">\${ev.start_time} – \${ev.end_time || ''}</td>
            <td class="p-4"><span class="bg-teal-100 text-teal-700 text-xs px-2 py-1 rounded">\${ev.day_of_week || ''}</span></td>
            <td class="p-4 text-gray-500 text-xs">\${ev.languages || ''}</td>
            <td class="p-4 text-right">
              <button onclick="deleteEvent(\${ev.id})" class="text-red-500 hover:text-red-700 text-sm"><i class="fas fa-trash"></i></button>
            </td>
          </tr>\`).join('')}
        </tbody></table>\`;
      } catch (e) { document.getElementById('events-list').innerHTML = '<div class="p-8 text-center text-red-400">Erreur</div>'; }
    }

    function openEventModal() { showModal('eventModal'); }

    async function submitEvent(e) {
      e.preventDefault();
      const data = { title: document.getElementById('eventTitle').value, event_type: document.getElementById('eventType').value, category: document.getElementById('eventCategory').value, start_time: document.getElementById('eventStart').value, end_time: document.getElementById('eventEnd').value, day_of_week: document.getElementById('eventDay').value, languages: document.getElementById('eventLang').value };
      try {
        await axios.post('/admin/api/events', data, { headers });
        closeModal('eventModal');
        loadEventsAdmin();
        showToast('Événement ajouté !', 'success');
        document.getElementById('eventForm').reset();
      } catch (e) { showToast('Erreur', 'error'); }
    }

    async function deleteEvent(id) {
      if (!confirm('Supprimer cet événement ?')) return;
      try {
        await axios.delete(\`/admin/api/events/\${id}\`, { headers });
        loadEventsAdmin();
        showToast('Événement supprimé', 'success');
      } catch (e) { showToast('Erreur', 'error'); }
    }

    // ===== APPLICATIONS =====
    async function loadApplications(status) {
      document.querySelectorAll('[id^="tab-app-"]').forEach(t => t.classList.remove('bg-royal','text-white'));
      document.getElementById('tab-app-' + status)?.classList.add('bg-royal','text-white');
      const container = document.getElementById('applications-list');
      container.innerHTML = '<div class="text-center py-8 text-gray-400"><div class="loading-spinner mx-auto mb-2"></div></div>';
      try {
        const res = await axios.get(\`/admin/api/applications?status=\${status}\`, { headers });
        const apps = res.data.data || [];
        if (apps.length === 0) { container.innerHTML = '<div class="bg-white rounded-xl p-8 text-center text-gray-400">Aucune inscription</div>'; return; }
        container.innerHTML = apps.map(a => \`
          <div class="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <div class="flex items-start justify-between">
              <div>
                <div class="font-bold text-gray-800">\${a.student_name}</div>
                <div class="text-gray-500 text-sm">\${a.student_email} | \${a.school_name || 'École'}</div>
                <div class="text-gray-400 text-xs mt-1">Parent: \${a.parent_name || 'N/A'} | Tél: \${a.parent_phone || 'N/A'}</div>
                <div class="text-gray-400 text-xs">Soumis: \${new Date(a.created_at).toLocaleDateString('fr-FR')}</div>
              </div>
              <div class="flex gap-2 flex-shrink-0">
                \${status === 'pending' ? \`
                  <button onclick="updateApplication(\${a.id}, 'approved')" class="bg-green-600 text-white px-3 py-1.5 rounded-lg text-xs hover:bg-green-700"><i class="fas fa-check mr-1"></i>Approuver</button>
                  <button onclick="updateApplication(\${a.id}, 'rejected')" class="bg-red-500 text-white px-3 py-1.5 rounded-lg text-xs hover:bg-red-600"><i class="fas fa-times mr-1"></i>Refuser</button>
                \` : \`<span class="text-xs px-3 py-1.5 rounded-lg \${a.status === 'approved' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}">\${a.status === 'approved' ? 'Approuvée' : 'Refusée'}</span>\`}
              </div>
            </div>
          </div>
        \`).join('');
      } catch (e) { container.innerHTML = '<div class="bg-white rounded-xl p-8 text-center text-red-400">Erreur</div>'; }
    }

    async function updateApplication(id, status) {
      try {
        await axios.put(\`/admin/api/applications/\${id}\`, { status }, { headers });
        loadApplications('pending');
        showToast(status === 'approved' ? 'Inscription approuvée !' : 'Inscription refusée', status === 'approved' ? 'success' : 'info');
      } catch (e) { showToast('Erreur', 'error'); }
    }

    // ===== INSTITUT =====
    async function loadInstitut() {
      try {
        const [studRes, courseRes] = await Promise.all([
          axios.get('/admin/api/bible-students', { headers }),
          axios.get('/admin/api/bible-courses', { headers })
        ]);
        const students = studRes.data.data || [];
        const courses = courseRes.data.data || [];
        document.getElementById('bible-students-list').innerHTML = students.length === 0 ? '<div class="text-center py-4 text-gray-400">Aucun étudiant</div>' :
          students.map(s => \`<div class="flex items-center gap-3 py-2 border-b last:border-0">
            <div class="w-8 h-8 bg-purple-700 text-white rounded-full flex items-center justify-center text-sm font-bold">\${s.name[0].toUpperCase()}</div>
            <div><div class="font-medium text-gray-800 text-sm">\${s.name}</div><div class="text-gray-500 text-xs">\${s.student_number} | \${s.email}</div></div>
            <span class="ml-auto text-xs \${s.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'} px-2 py-1 rounded">\${s.status}</span>
          </div>\`).join('');
        document.getElementById('bible-courses-list').innerHTML = courses.length === 0 ? '<div class="text-center py-4 text-gray-400">Aucun cours</div>' :
          courses.map(c => \`<div class="flex items-center gap-3 py-2 border-b last:border-0">
            <div class="w-8 h-8 bg-blue-100 text-blue-700 rounded-lg flex items-center justify-center text-sm font-bold">\${c.id}</div>
            <div><div class="font-medium text-gray-800 text-sm">\${c.title}</div><div class="text-gold text-xs">\${c.pillar}</div></div>
            <span class="ml-auto text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">\${c.level}</span>
          </div>\`).join('');
      } catch (e) {
        document.getElementById('bible-students-list').innerHTML = '<div class="text-center py-4 text-gray-400">Erreur</div>';
      }
    }

    function openCourseModal() { showToast('Fonctionnalité d\'ajout de cours disponible via l\'API', 'info'); }

    // ===== MEMBRES ADMIN =====
    async function loadMembersAdmin() {
      try {
        const res = await axios.get('/admin/api/members', { headers });
        const members = res.data.data || [];
        const container = document.getElementById('members-list');
        if (members.length === 0) { container.innerHTML = '<div class="p-8 text-center text-gray-400">Aucun membre enregistré</div>'; return; }
        container.innerHTML = \`<table class="w-full text-sm"><thead class="bg-gray-50"><tr><th class="text-left p-4">Nom</th><th class="text-left p-4">N° Membre</th><th class="text-left p-4">Email</th><th class="text-left p-4">Département</th><th class="text-left p-4">Statut</th></tr></thead><tbody>
          \${members.map(m => \`<tr class="border-t hover:bg-gray-50">
            <td class="p-4 font-medium">\${m.name}</td>
            <td class="p-4 text-gray-500">\${m.member_number || ''}</td>
            <td class="p-4 text-gray-600">\${m.email || '—'}</td>
            <td class="p-4 text-gray-600">\${m.department || '—'}</td>
            <td class="p-4"><span class="\${m.is_active ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'} text-xs px-2 py-1 rounded">\${m.is_active ? 'Actif' : 'Inactif'}</span></td>
          </tr>\`).join('')}
        </tbody></table>\`;
      } catch (e) { document.getElementById('members-list').innerHTML = '<div class="p-8 text-center text-red-400">Erreur</div>'; }
    }

    function openMemberModal() { showModal('memberModal'); }

    async function submitMember(e) {
      e.preventDefault();
      const data = { name: document.getElementById('memberName').value, email: document.getElementById('memberEmail').value, phone: document.getElementById('memberPhone').value, department: document.getElementById('memberDept').value, baptism_date: document.getElementById('memberBaptism').value, address: document.getElementById('memberAddress').value };
      try {
        await axios.post('/admin/api/members', data, { headers });
        closeModal('memberModal');
        loadMembersAdmin();
        showToast('Membre ajouté !', 'success');
        document.getElementById('memberForm').reset();
      } catch (e) { showToast('Erreur', 'error'); }
    }

    // ===== DONS ADMIN =====
    async function loadDonationsAdmin() {
      try {
        const res = await axios.get('/admin/api/donations', { headers });
        const donations = res.data.data || [];
        const container = document.getElementById('donations-list');
        if (donations.length === 0) { container.innerHTML = '<div class="p-8 text-center text-gray-400">Aucun don enregistré</div>'; return; }
        const total = donations.reduce((sum, d) => sum + (d.amount || 0), 0);
        container.innerHTML = \`
          <div class="p-4 bg-gold/10 border-b border-gold/20 flex items-center gap-3">
            <i class="fas fa-chart-bar text-gold"></i>
            <span class="font-bold text-gray-800">Total des dons: \$\${total.toFixed(2)}</span>
            <span class="text-gray-500 text-sm ml-2">(\${donations.length} transactions)</span>
          </div>
          <table class="w-full text-sm"><thead class="bg-gray-50"><tr><th class="text-left p-4">Donateur</th><th class="text-left p-4">Montant</th><th class="text-left p-4">Méthode</th><th class="text-left p-4">Destination</th><th class="text-left p-4">Statut</th><th class="text-left p-4">Date</th></tr></thead><tbody>
          \${donations.map(d => \`<tr class="border-t hover:bg-gray-50">
            <td class="p-4 font-medium">\${d.donor_name || 'Anonyme'}</td>
            <td class="p-4 text-green-700 font-bold">\$\${d.amount}</td>
            <td class="p-4 text-gray-600">\${d.payment_method || ''}</td>
            <td class="p-4 text-gray-600">\${d.purpose || 'Général'}</td>
            <td class="p-4"><span class="\${d.status === 'completed' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'} text-xs px-2 py-1 rounded">\${d.status || 'pending'}</span></td>
            <td class="p-4 text-gray-500">\${new Date(d.created_at).toLocaleDateString('fr-FR')}</td>
          </tr>\`).join('')}
          </tbody></table>\`;
      } catch (e) { document.getElementById('donations-list').innerHTML = '<div class="p-8 text-center text-red-400">Erreur</div>'; }
    }

    // ===== LOGS =====
    async function loadLogs() {
      try {
        const res = await axios.get('/admin/api/logs', { headers });
        const logs = res.data.data || [];
        const container = document.getElementById('logs-list');
        if (logs.length === 0) { container.innerHTML = '<div class="p-8 text-center text-gray-400">Aucun journal</div>'; return; }
        container.innerHTML = \`<table class="w-full text-sm"><thead class="bg-gray-50"><tr><th class="text-left p-4">Action</th><th class="text-left p-4">Utilisateur</th><th class="text-left p-4">Ressource</th><th class="text-left p-4">Date</th></tr></thead><tbody>
          \${logs.map(l => \`<tr class="border-t hover:bg-gray-50">
            <td class="p-4"><span class="bg-blue-100 text-blue-700 text-xs px-2 py-1 rounded">\${l.action}</span></td>
            <td class="p-4 text-gray-600">\${l.user_name || 'Système'}</td>
            <td class="p-4 text-gray-600">\${l.resource || ''}</td>
            <td class="p-4 text-gray-500">\${new Date(l.created_at).toLocaleString('fr-FR')}</td>
          </tr>\`).join('')}
        </tbody></table>\`;
      } catch (e) { document.getElementById('logs-list').innerHTML = '<div class="p-8 text-center text-gray-400">Aucun journal disponible</div>'; }
    }

    // ===== MODALS =====
    function showModal(id) {
      document.getElementById(id).classList.remove('hidden');
      document.getElementById(id).classList.add('flex');
    }

    function closeModal(id) {
      document.getElementById(id).classList.add('hidden');
      document.getElementById(id).classList.remove('flex');
    }

    // ===== TOAST =====
    function showToast(message, type = 'success') {
      const colors = { success: 'bg-green-600', error: 'bg-red-600', info: 'bg-blue-600' };
      const icons = { success: 'fa-check-circle', error: 'fa-times-circle', info: 'fa-info-circle' };
      const toast = document.createElement('div');
      toast.className = \`\${colors[type]} text-white px-5 py-3 rounded-xl shadow-xl flex items-center gap-2 mb-2 animate-bounce\`;
      toast.innerHTML = \`<i class="fas \${icons[type]}"></i> \${message}\`;
      document.getElementById('toastContainer').appendChild(toast);
      setTimeout(() => toast.remove(), 4000);
    }

    // ===== CLOCK =====
    function updateTime() {
      document.getElementById('currentTime').textContent = new Date().toLocaleString('fr-FR', { dateStyle: 'medium', timeStyle: 'short' });
    }
    updateTime();
    setInterval(updateTime, 60000);
  </script>
</body>
</html>`
}
