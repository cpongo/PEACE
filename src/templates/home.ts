import { getLayout } from './layout'

export function getHomePage(): string {
  const content = `
  <!-- HERO SECTION -->
  <section class="hero-gradient text-white py-20 relative overflow-hidden">
    <div class="absolute inset-0 opacity-10">
      <div class="absolute top-10 right-10 w-64 h-64 border-2 border-gold rounded-full"></div>
      <div class="absolute bottom-10 left-10 w-40 h-40 border-2 border-gold rounded-full"></div>
      <div class="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 border border-gold rounded-full opacity-30"></div>
    </div>
    <div class="max-w-7xl mx-auto px-4 relative z-10">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div>
          <div class="inline-block bg-gold/20 border border-gold/50 text-gold px-4 py-2 rounded-full text-sm font-medium mb-6">
            <i class="fas fa-globe-africa mr-2"></i>Living Faith Church Worldwide
          </div>
          <h1 class="text-4xl lg:text-6xl font-bold mb-6 leading-tight">
            Chapelle de<br>
            <span class="text-gold">Vainqueur</span><br>
            Internationale
          </h1>
          <p class="text-xl text-gray-300 mb-4 leading-relaxed">
            <span class="text-gold font-semibold">Limete, Kinshasa</span> — Affiliée à Living Faith Church Worldwide
          </p>
          <p class="text-gray-300 mb-8 leading-relaxed italic">
            "Libérer les hommes de toutes formes d'oppression du diable à travers la prédication de la Parole de Foi"
          </p>
          <div class="flex flex-wrap gap-4">
            <a href="/mandat" class="bg-gold text-white px-8 py-3 rounded-full font-bold hover:bg-yellow-500 transition shadow-lg">
              <i class="fas fa-scroll mr-2"></i>Le Mandat
            </a>
            <a href="/programmes" class="border-2 border-white text-white px-8 py-3 rounded-full font-bold hover:bg-white hover:text-royal transition">
              <i class="fas fa-calendar mr-2"></i>Nos Programmes
            </a>
          </div>
        </div>
        <div class="grid grid-cols-2 gap-4">
          <div class="bg-white/10 backdrop-blur rounded-2xl p-6 text-center card-hover">
            <div class="text-4xl font-bold text-gold" id="stat-members">342+</div>
            <div class="text-sm text-gray-300 mt-1">Membres actifs</div>
          </div>
          <div class="bg-white/10 backdrop-blur rounded-2xl p-6 text-center card-hover">
            <div class="text-4xl font-bold text-gold">3</div>
            <div class="text-sm text-gray-300 mt-1">Cultes du dimanche</div>
          </div>
          <div class="bg-white/10 backdrop-blur rounded-2xl p-6 text-center card-hover">
            <div class="text-4xl font-bold text-gold" id="stat-sermons">150+</div>
            <div class="text-sm text-gray-300 mt-1">Sermons archivés</div>
          </div>
          <div class="bg-white/10 backdrop-blur rounded-2xl p-6 text-center card-hover">
            <div class="text-4xl font-bold text-gold">12</div>
            <div class="text-sm text-gray-300 mt-1">Piliers doctrinaux</div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- HORAIRES DU DIMANCHE -->
  <section class="py-12 bg-white">
    <div class="max-w-7xl mx-auto px-4">
      <h2 class="text-3xl font-bold text-center mb-2 text-gray-800">Programmes du Dimanche</h2>
      <p class="text-center text-gray-500 mb-8">Trois cultes pour vous servir chaque dimanche</p>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div class="bg-gradient-to-br from-blue-900 to-blue-700 text-white rounded-2xl p-6 card-hover shadow-lg">
          <div class="text-gold text-4xl font-bold mb-2">1<span class="text-xl">er</span></div>
          <div class="text-2xl font-bold mb-2">06h30 – 08h00</div>
          <div class="flex items-center gap-2 mb-3">
            <i class="fas fa-language text-gold"></i>
            <span class="text-sm">Anglais & Français</span>
          </div>
          <div class="bg-white/10 rounded-lg p-3 text-sm">
            <i class="fas fa-info-circle mr-2 text-gold"></i>
            Culte matinal de louange et adoration
          </div>
        </div>
        <div class="bg-gradient-to-br from-yellow-700 to-yellow-600 text-white rounded-2xl p-6 card-hover shadow-lg transform md:scale-105">
          <div class="text-white text-4xl font-bold mb-2">2<span class="text-xl">e</span></div>
          <div class="text-2xl font-bold mb-2">08h30 – 10h00</div>
          <div class="flex items-center gap-2 mb-3">
            <i class="fas fa-language text-white"></i>
            <span class="text-sm">Anglais & Lingala</span>
          </div>
          <div class="bg-white/10 rounded-lg p-3 text-sm">
            <i class="fas fa-info-circle mr-2"></i>
            Culte principal avec enseignement
          </div>
        </div>
        <div class="bg-gradient-to-br from-blue-900 to-blue-700 text-white rounded-2xl p-6 card-hover shadow-lg">
          <div class="text-gold text-4xl font-bold mb-2">3<span class="text-xl">e</span></div>
          <div class="text-2xl font-bold mb-2">10h30 – 12h30</div>
          <div class="flex items-center gap-2 mb-3">
            <i class="fas fa-language text-gold"></i>
            <span class="text-sm">Anglais & Lingala</span>
          </div>
          <div class="bg-white/10 rounded-lg p-3 text-sm">
            <i class="fas fa-info-circle mr-2 text-gold"></i>
            Culte du matin complet
          </div>
        </div>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
        <div class="flex items-center gap-4 bg-blue-50 rounded-xl p-5 border-l-4 border-blue-900">
          <div class="w-14 h-14 bg-blue-900 text-white rounded-full flex items-center justify-center flex-shrink-0">
            <i class="fas fa-pray text-xl"></i>
          </div>
          <div>
            <div class="font-bold text-gray-800">Heure d'Alliance de Prière</div>
            <div class="text-gold font-medium">06h00 – 07h00</div>
            <div class="text-gray-500 text-sm">Lundi au Samedi — Français & Lingala</div>
          </div>
        </div>
        <div class="flex items-center gap-4 bg-orange-50 rounded-xl p-5 border-l-4 border-orange-500">
          <div class="w-14 h-14 bg-orange-600 text-white rounded-full flex items-center justify-center flex-shrink-0">
            <i class="fas fa-fire text-xl"></i>
          </div>
          <div>
            <div class="font-bold text-gray-800">Culte de Mi-Semaine</div>
            <div class="text-orange-600 font-medium">17h00 – 19h00</div>
            <div class="text-gray-500 text-sm">Mercredi — Français & Lingala</div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- VISION & MISSION -->
  <section class="py-16 bg-gray-50">
    <div class="max-w-7xl mx-auto px-4">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div>
          <div class="text-gold font-semibold text-sm uppercase tracking-wider mb-2">Notre Raison d'Être</div>
          <h2 class="text-3xl font-bold text-gray-800 mb-6">Vision & Mission</h2>
          <div class="space-y-6">
            <div class="flex gap-4">
              <div class="w-12 h-12 bg-royal text-white rounded-full flex items-center justify-center flex-shrink-0">
                <i class="fas fa-globe-africa"></i>
              </div>
              <div>
                <h3 class="font-bold text-gray-800 mb-1">Notre Vision</h3>
                <p class="text-gray-600">Libérer les hommes de toutes formes d'oppression du diable à travers la prédication de la Parole de Foi.</p>
              </div>
            </div>
            <div class="flex gap-4">
              <div class="w-12 h-12 bg-gold text-white rounded-full flex items-center justify-center flex-shrink-0">
                <i class="fas fa-crosshairs"></i>
              </div>
              <div>
                <h3 class="font-bold text-gray-800 mb-1">Notre Mission</h3>
                <div class="text-gray-600 space-y-1 text-sm">
                  <div class="flex items-center gap-2"><i class="fas fa-check text-green-500 text-xs"></i> Prêcher l'Évangile avec puissance</div>
                  <div class="flex items-center gap-2"><i class="fas fa-check text-green-500 text-xs"></i> Restaurer la dignité humaine</div>
                  <div class="flex items-center gap-2"><i class="fas fa-check text-green-500 text-xs"></i> Former des disciples matures</div>
                  <div class="flex items-center gap-2"><i class="fas fa-check text-green-500 text-xs"></i> Développer des leaders spirituels</div>
                  <div class="flex items-center gap-2"><i class="fas fa-check text-green-500 text-xs"></i> Transformer la société par la vérité biblique</div>
                </div>
              </div>
            </div>
          </div>
          <a href="/mandat" class="inline-block mt-6 bg-royal text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-900 transition">
            <i class="fas fa-arrow-right mr-2"></i>En savoir plus sur le Mandat
          </a>
        </div>
        <div class="bg-royal text-white rounded-2xl p-8">
          <h3 class="text-xl font-bold text-gold mb-6 text-center">Les 12 Piliers Doctrinaux</h3>
          <div class="grid grid-cols-3 gap-3">
            ${[
              {icon:'fa-cross', label:'La Foi'},
              {icon:'fa-bible', label:'La Parole'},
              {icon:'fa-star', label:'Le Surnaturel'},
              {icon:'fa-pray', label:'La Prière'},
              {icon:'fa-coins', label:'La Prospérité'},
              {icon:'fa-lightbulb', label:'La Sagesse'},
              {icon:'fa-trophy', label:'Le Succès'},
              {icon:'fa-eye', label:'La Vision'},
              {icon:'fa-fire', label:'La Consécration'},
              {icon:'fa-heart', label:"L'Amour"},
              {icon:'fa-handshake', label:'La Fidélité'},
              {icon:'fa-chart-line', label:'La Croissance'},
            ].map((p, i) => `
            <a href="/piliers#pilier-${i+1}" class="bg-white/10 hover:bg-gold/30 rounded-lg p-3 text-center transition card-hover">
              <i class="fas ${p.icon} text-gold text-lg mb-1 block"></i>
              <div class="text-xs text-gray-300 leading-tight">${p.label}</div>
            </a>`).join('')}
          </div>
          <a href="/piliers" class="block text-center mt-4 text-gold text-sm hover:underline">
            Découvrir les 12 Piliers →
          </a>
        </div>
      </div>
    </div>
  </section>

  <!-- ACTUALITÉS RÉCENTES -->
  <section class="py-16 bg-white">
    <div class="max-w-7xl mx-auto px-4">
      <div class="flex justify-between items-center mb-8">
        <div>
          <div class="text-gold font-semibold text-sm uppercase tracking-wider mb-1">Informations</div>
          <h2 class="text-3xl font-bold text-gray-800">Actualités Récentes</h2>
        </div>
        <a href="/actualites" class="text-royal hover:text-gold font-medium transition">Voir tout →</a>
      </div>
      <div id="news-grid" class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div class="text-center py-8 text-gray-400"><div class="loading-spinner mx-auto mb-3"></div>Chargement...</div>
      </div>
    </div>
  </section>

  <!-- DERNIER SERMON -->
  <section class="py-16 bg-gray-900 text-white">
    <div class="max-w-7xl mx-auto px-4">
      <div class="flex justify-between items-center mb-8">
        <div>
          <div class="text-gold font-semibold text-sm uppercase tracking-wider mb-1">Prédication</div>
          <h2 class="text-3xl font-bold">Sermons Récents</h2>
        </div>
        <a href="/sermons" class="text-gold hover:underline font-medium">Tous les sermons →</a>
      </div>
      <div id="sermons-grid" class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div class="text-center py-8 text-gray-400"><div class="loading-spinner mx-auto mb-3"></div>Chargement...</div>
      </div>
    </div>
  </section>

  <!-- SECTIONS IMPORTANTES -->
  <section class="py-16 bg-white">
    <div class="max-w-7xl mx-auto px-4">
      <h2 class="text-3xl font-bold text-center mb-2 text-gray-800">Notre Impact</h2>
      <p class="text-center text-gray-500 mb-12">Découvrez nos différents domaines d'action</p>
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <a href="/education" class="group block bg-gradient-to-br from-green-700 to-green-900 text-white rounded-2xl p-6 card-hover shadow-lg">
          <div class="w-14 h-14 bg-white/20 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition">
            <i class="fas fa-school text-2xl"></i>
          </div>
          <h3 class="font-bold text-lg mb-2">Mission Éducation</h3>
          <p class="text-green-100 text-sm">Écoles d'excellence académique avec formation chrétienne</p>
          <div class="mt-4 text-white/70 text-sm">3 établissements →</div>
        </a>
        <a href="/institut-biblique" class="group block bg-gradient-to-br from-purple-700 to-purple-900 text-white rounded-2xl p-6 card-hover shadow-lg">
          <div class="w-14 h-14 bg-white/20 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition">
            <i class="fas fa-book-open text-2xl"></i>
          </div>
          <h3 class="font-bold text-lg mb-2">Institut Biblique</h3>
          <p class="text-purple-100 text-sm">Formation spirituelle approfondie — Parole de Foi</p>
          <div class="mt-4 text-white/70 text-sm">12 modules →</div>
        </a>
        <a href="/sermons" class="group block bg-gradient-to-br from-blue-700 to-blue-900 text-white rounded-2xl p-6 card-hover shadow-lg">
          <div class="w-14 h-14 bg-white/20 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition">
            <i class="fas fa-microphone text-2xl"></i>
          </div>
          <h3 class="font-bold text-lg mb-2">Sermons & Médias</h3>
          <p class="text-blue-100 text-sm">Archive vidéo et audio de nos enseignements</p>
          <div class="mt-4 text-white/70 text-sm">150+ sermons →</div>
        </a>
        <a href="/dons" class="group block bg-gradient-to-br from-yellow-600 to-yellow-800 text-white rounded-2xl p-6 card-hover shadow-lg">
          <div class="w-14 h-14 bg-white/20 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition">
            <i class="fas fa-hand-holding-heart text-2xl"></i>
          </div>
          <h3 class="font-bold text-lg mb-2">Dons & Offrandes</h3>
          <p class="text-yellow-100 text-sm">Soutenez le ministère et l'expansion du Royaume</p>
          <div class="mt-4 text-white/70 text-sm">Faire un don →</div>
        </a>
      </div>
    </div>
  </section>

  <!-- TÉMOIGNAGE / CITATION -->
  <section class="py-16 bg-royal text-white">
    <div class="max-w-3xl mx-auto px-4 text-center">
      <i class="fas fa-quote-left text-4xl text-gold/40 mb-4 block"></i>
      <blockquote class="text-2xl font-light italic leading-relaxed mb-6">
        "Là où la Parole de Dieu est reçue, la vie de Dieu est opérée."
      </blockquote>
      <p class="text-gold font-semibold">— Pasteur David Oyedepo</p>
      <p class="text-gray-400 text-sm mt-1">Fondateur, Living Faith Church Worldwide</p>
    </div>
  </section>

  <script>
    // Charger les actualités
    async function loadNews() {
      try {
        const res = await axios.get('/api/news?limit=3');
        const news = res.data.data || [];
        const grid = document.getElementById('news-grid');
        if (news.length === 0) {
          grid.innerHTML = '<div class="col-span-3 text-center text-gray-400 py-8">Aucune actualité disponible</div>';
          return;
        }
        const categories = { 'annonce': 'bg-blue-100 text-blue-700', 'evenement': 'bg-green-100 text-green-700', 'education': 'bg-purple-100 text-purple-700', 'general': 'bg-gray-100 text-gray-700' };
        grid.innerHTML = news.map(n => \`
          <a href="/actualites#news-\${n.id}" class="block bg-white border border-gray-100 rounded-2xl overflow-hidden shadow card-hover">
            <div class="bg-gradient-to-r from-blue-900 to-blue-700 h-32 flex items-center justify-center">
              <i class="fas fa-newspaper text-4xl text-gold opacity-50"></i>
            </div>
            <div class="p-5">
              <span class="inline-block text-xs px-2 py-1 rounded-full \${categories[n.category] || categories.general} mb-2">\${n.category || 'Général'}</span>
              <h3 class="font-bold text-gray-800 mb-2 line-clamp-2">\${n.title}</h3>
              <p class="text-gray-500 text-sm line-clamp-3">\${n.excerpt || ''}</p>
              <div class="mt-3 text-blue-900 text-sm font-medium">Lire la suite →</div>
            </div>
          </a>\`).join('');
      } catch (e) {
        document.getElementById('news-grid').innerHTML = '<div class="col-span-3 text-center text-gray-400 py-8">Impossible de charger les actualités</div>';
      }
    }

    async function loadSermons() {
      try {
        const res = await axios.get('/api/sermons?limit=3');
        const sermons = res.data.data || [];
        const grid = document.getElementById('sermons-grid');
        if (sermons.length === 0) {
          grid.innerHTML = '<div class="col-span-3 text-center text-gray-400 py-8">Aucun sermon disponible</div>';
          return;
        }
        grid.innerHTML = sermons.map(s => \`
          <a href="/sermons#sermon-\${s.id}" class="block bg-white/10 hover:bg-white/20 rounded-xl p-5 transition card-hover border border-white/10">
            <div class="flex items-center gap-3 mb-3">
              <div class="w-10 h-10 bg-gold/20 rounded-full flex items-center justify-center">
                <i class="fas fa-play text-gold text-sm"></i>
              </div>
              <div class="text-xs text-gray-400">\${s.sermon_date || ''}</div>
            </div>
            <h3 class="font-bold text-white mb-1 line-clamp-2">\${s.title}</h3>
            <p class="text-gray-400 text-sm">\${s.preacher}</p>
            <div class="mt-3 text-gold text-sm">Écouter →</div>
          </a>\`).join('');
      } catch (e) {
        document.getElementById('sermons-grid').innerHTML = '<div class="col-span-3 text-center text-gray-400 py-8">Impossible de charger les sermons</div>';
      }
    }

    loadNews();
    loadSermons();
  </script>
  `
  return getLayout('Accueil', content, 'home')
}
