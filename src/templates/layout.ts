export function getLayout(title: string, content: string, activeNav: string = '') {
  return `<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title} - Chapelle de Vainqueur Internationale Limete</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" rel="stylesheet">
  <script src="https://cdn.jsdelivr.net/npm/axios@1.6.0/dist/axios.min.js"></script>
  <style>
    :root {
      --royal-blue: #1a3a6b;
      --gold: #c9a84c;
      --light-gold: #f0d080;
      --dark-blue: #0d2040;
    }
    body { font-family: 'Segoe UI', sans-serif; }
    .bg-royal { background-color: var(--royal-blue); }
    .bg-dark-blue { background-color: var(--dark-blue); }
    .text-gold { color: var(--gold); }
    .border-gold { border-color: var(--gold); }
    .bg-gold { background-color: var(--gold); }
    .hover\\:bg-gold:hover { background-color: var(--gold); }
    .hero-gradient { background: linear-gradient(135deg, #0d2040 0%, #1a3a6b 50%, #2a5298 100%); }
    .gold-gradient { background: linear-gradient(135deg, #c9a84c, #f0d080, #c9a84c); }
    .card-hover { transition: transform 0.3s ease, box-shadow 0.3s ease; }
    .card-hover:hover { transform: translateY(-4px); box-shadow: 0 20px 40px rgba(0,0,0,0.15); }
    .nav-link { transition: all 0.2s ease; }
    .nav-link:hover, .nav-link.active { color: var(--gold) !important; border-bottom: 2px solid var(--gold); }
    .pillar-icon { width: 60px; height: 60px; border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 1rem; }
    .animate-pulse-gold { animation: pulseGold 2s infinite; }
    @keyframes pulseGold { 0%, 100% { opacity: 1; } 50% { opacity: 0.7; } }
    .scrollbar-hidden::-webkit-scrollbar { display: none; }
    .modal-bg { background: rgba(0,0,0,0.6); backdrop-filter: blur(4px); }
    .loading-spinner { border: 3px solid #f3f3f3; border-top: 3px solid var(--gold); border-radius: 50%; width: 30px; height: 30px; animation: spin 1s linear infinite; }
    @keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
    .toast { position: fixed; bottom: 2rem; right: 2rem; z-index: 9999; }
    section { scroll-margin-top: 80px; }
  </style>
</head>
<body class="bg-gray-50 text-gray-800">
  <!-- NAVBAR -->
  <nav class="bg-dark-blue shadow-xl sticky top-0 z-50">
    <div class="max-w-7xl mx-auto px-4">
      <div class="flex items-center justify-between h-16">
        <!-- Logo -->
        <a href="/" class="flex items-center gap-3">
          <div class="w-10 h-10 gold-gradient rounded-full flex items-center justify-center">
            <i class="fas fa-church text-white text-lg"></i>
          </div>
          <div>
            <div class="text-white font-bold text-sm leading-tight">Chapelle de Vainqueur</div>
            <div class="text-gold text-xs">Internationale Limete</div>
          </div>
        </a>

        <!-- Desktop Nav -->
        <div class="hidden lg:flex items-center gap-1">
          <a href="/" class="nav-link ${activeNav === 'home' ? 'active' : ''} text-gray-300 px-3 py-2 text-sm font-medium">
            <i class="fas fa-home mr-1"></i>Accueil
          </a>
          <a href="/mandat" class="nav-link ${activeNav === 'mandat' ? 'active' : ''} text-gray-300 px-3 py-2 text-sm font-medium">
            <i class="fas fa-scroll mr-1"></i>Le Mandat
          </a>
          <a href="/piliers" class="nav-link ${activeNav === 'piliers' ? 'active' : ''} text-gray-300 px-3 py-2 text-sm font-medium">
            <i class="fas fa-columns mr-1"></i>12 Piliers
          </a>
          <a href="/programmes" class="nav-link ${activeNav === 'programmes' ? 'active' : ''} text-gray-300 px-3 py-2 text-sm font-medium">
            <i class="fas fa-calendar-alt mr-1"></i>Programmes
          </a>
          <a href="/actualites" class="nav-link ${activeNav === 'actualites' ? 'active' : ''} text-gray-300 px-3 py-2 text-sm font-medium">
            <i class="fas fa-newspaper mr-1"></i>Actualités
          </a>
          <a href="/sermons" class="nav-link ${activeNav === 'sermons' ? 'active' : ''} text-gray-300 px-3 py-2 text-sm font-medium">
            <i class="fas fa-video mr-1"></i>Sermons
          </a>
          <div class="relative group">
            <button class="nav-link text-gray-300 px-3 py-2 text-sm font-medium">
              <i class="fas fa-graduation-cap mr-1"></i>Formation <i class="fas fa-chevron-down text-xs ml-1"></i>
            </button>
            <div class="absolute top-full left-0 bg-dark-blue shadow-xl rounded-lg py-2 w-52 hidden group-hover:block">
              <a href="/education" class="block px-4 py-2 text-gray-300 hover:text-gold text-sm">
                <i class="fas fa-school mr-2"></i>Mission Éducation
              </a>
              <a href="/institut-biblique" class="block px-4 py-2 text-gray-300 hover:text-gold text-sm">
                <i class="fas fa-book-open mr-2"></i>Institut Biblique
              </a>
            </div>
          </div>
          <a href="/galerie" class="nav-link ${activeNav === 'galerie' ? 'active' : ''} text-gray-300 px-3 py-2 text-sm font-medium">
            <i class="fas fa-images mr-1"></i>Galerie
          </a>
          <a href="/dons" class="bg-gold text-white px-4 py-2 rounded-lg text-sm font-bold hover:opacity-90 transition ml-2">
            <i class="fas fa-heart mr-1"></i>Donner
          </a>
        </div>

        <!-- Mobile Menu Button -->
        <button id="mobileMenuBtn" class="lg:hidden text-white p-2">
          <i class="fas fa-bars text-xl"></i>
        </button>
      </div>
    </div>

    <!-- Mobile Menu -->
    <div id="mobileMenu" class="hidden lg:hidden bg-dark-blue border-t border-gray-700 px-4 py-3">
      <div class="grid grid-cols-2 gap-2">
        <a href="/" class="text-gray-300 hover:text-gold py-2 text-sm"><i class="fas fa-home mr-2"></i>Accueil</a>
        <a href="/mandat" class="text-gray-300 hover:text-gold py-2 text-sm"><i class="fas fa-scroll mr-2"></i>Le Mandat</a>
        <a href="/piliers" class="text-gray-300 hover:text-gold py-2 text-sm"><i class="fas fa-columns mr-2"></i>12 Piliers</a>
        <a href="/programmes" class="text-gray-300 hover:text-gold py-2 text-sm"><i class="fas fa-calendar mr-2"></i>Programmes</a>
        <a href="/actualites" class="text-gray-300 hover:text-gold py-2 text-sm"><i class="fas fa-newspaper mr-2"></i>Actualités</a>
        <a href="/sermons" class="text-gray-300 hover:text-gold py-2 text-sm"><i class="fas fa-video mr-2"></i>Sermons</a>
        <a href="/education" class="text-gray-300 hover:text-gold py-2 text-sm"><i class="fas fa-school mr-2"></i>Éducation</a>
        <a href="/institut-biblique" class="text-gray-300 hover:text-gold py-2 text-sm"><i class="fas fa-book mr-2"></i>Institut</a>
        <a href="/galerie" class="text-gray-300 hover:text-gold py-2 text-sm"><i class="fas fa-images mr-2"></i>Galerie</a>
        <a href="/dons" class="text-gold font-bold py-2 text-sm"><i class="fas fa-heart mr-2"></i>Donner</a>
      </div>
    </div>
  </nav>

  <!-- CONTENT -->
  <main>
    ${content}
  </main>

  <!-- FOOTER -->
  <footer class="bg-dark-blue text-white mt-16">
    <div class="max-w-7xl mx-auto px-4 py-12">
      <div class="grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <div class="flex items-center gap-3 mb-4">
            <div class="w-10 h-10 gold-gradient rounded-full flex items-center justify-center">
              <i class="fas fa-church text-white"></i>
            </div>
            <div>
              <div class="font-bold">Chapelle de Vainqueur</div>
              <div class="text-gold text-xs">Internationale Limete</div>
            </div>
          </div>
          <p class="text-gray-400 text-sm">Affiliée à Living Faith Church Worldwide. Fondée sous la vision du mandat confié à David Oyedepo.</p>
          <div class="flex gap-3 mt-4">
            <a href="#" class="w-8 h-8 bg-royal rounded-full flex items-center justify-center hover:bg-gold transition"><i class="fab fa-facebook text-sm"></i></a>
            <a href="#" class="w-8 h-8 bg-royal rounded-full flex items-center justify-center hover:bg-gold transition"><i class="fab fa-youtube text-sm"></i></a>
            <a href="#" class="w-8 h-8 bg-royal rounded-full flex items-center justify-center hover:bg-gold transition"><i class="fab fa-whatsapp text-sm"></i></a>
            <a href="#" class="w-8 h-8 bg-royal rounded-full flex items-center justify-center hover:bg-gold transition"><i class="fab fa-instagram text-sm"></i></a>
          </div>
        </div>
        <div>
          <h4 class="font-bold text-gold mb-4">Navigation</h4>
          <ul class="space-y-2 text-sm text-gray-400">
            <li><a href="/" class="hover:text-gold transition">Accueil</a></li>
            <li><a href="/mandat" class="hover:text-gold transition">Le Mandat</a></li>
            <li><a href="/piliers" class="hover:text-gold transition">12 Piliers</a></li>
            <li><a href="/programmes" class="hover:text-gold transition">Programmes</a></li>
            <li><a href="/actualites" class="hover:text-gold transition">Actualités</a></li>
          </ul>
        </div>
        <div>
          <h4 class="font-bold text-gold mb-4">Formation</h4>
          <ul class="space-y-2 text-sm text-gray-400">
            <li><a href="/sermons" class="hover:text-gold transition">Sermons & Enseignements</a></li>
            <li><a href="/education" class="hover:text-gold transition">Mission Éducation</a></li>
            <li><a href="/institut-biblique" class="hover:text-gold transition">Institut Biblique</a></li>
            <li><a href="/galerie" class="hover:text-gold transition">Galerie Média</a></li>
            <li><a href="/dons" class="hover:text-gold transition">Faire un don</a></li>
          </ul>
        </div>
        <div>
          <h4 class="font-bold text-gold mb-4">Horaires</h4>
          <div class="space-y-2 text-sm text-gray-400">
            <div class="flex items-start gap-2">
              <i class="fas fa-clock text-gold mt-0.5"></i>
              <div>
                <div class="text-white text-xs font-medium">Dimanche</div>
                <div>06h30 | 08h30 | 10h30</div>
              </div>
            </div>
            <div class="flex items-start gap-2">
              <i class="fas fa-pray text-gold mt-0.5"></i>
              <div>
                <div class="text-white text-xs font-medium">Lun - Sam</div>
                <div>Heure d'Alliance: 06h00</div>
              </div>
            </div>
            <div class="flex items-start gap-2">
              <i class="fas fa-fire text-gold mt-0.5"></i>
              <div>
                <div class="text-white text-xs font-medium">Mercredi</div>
                <div>Mi-Semaine: 17h00</div>
              </div>
            </div>
            <div class="flex items-start gap-2 mt-3">
              <i class="fas fa-map-marker-alt text-gold mt-0.5"></i>
              <div>Limete, Kinshasa, RDC</div>
            </div>
          </div>
        </div>
      </div>
      <div class="border-t border-gray-700 mt-8 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
        <p class="text-gray-500 text-sm">© 2024 Chapelle de Vainqueur Internationale Limete. Tous droits réservés.</p>
        <a href="/admin" class="text-gray-600 hover:text-gold text-xs transition">
          <i class="fas fa-lock mr-1"></i>Administration
        </a>
      </div>
    </div>
  </footer>

  <script>
    // Mobile menu toggle
    document.getElementById('mobileMenuBtn').addEventListener('click', () => {
      document.getElementById('mobileMenu').classList.toggle('hidden');
    });

    // Toast notification helper
    window.showToast = function(message, type = 'success') {
      const toast = document.createElement('div');
      const colors = { success: 'bg-green-600', error: 'bg-red-600', info: 'bg-blue-600' };
      toast.className = \`toast \${colors[type] || colors.success} text-white px-6 py-3 rounded-lg shadow-xl flex items-center gap-2 animate-bounce\`;
      toast.innerHTML = \`<i class="fas fa-\${type === 'error' ? 'times-circle' : 'check-circle'}"></i> \${message}\`;
      document.body.appendChild(toast);
      setTimeout(() => toast.remove(), 4000);
    };
  </script>
</body>
</html>`
}
