import { getLayout } from './layout'

export function getSermonsPage(): string {
  const content = `
  <section class="hero-gradient text-white py-16">
    <div class="max-w-4xl mx-auto px-4 text-center">
      <h1 class="text-5xl font-bold mb-4">Sermons & Enseignements</h1>
      <p class="text-xl text-gray-300">Archives de nos prédications et enseignements</p>
    </div>
  </section>

  <!-- FILTRES -->
  <section class="py-6 bg-white border-b sticky top-16 z-40 shadow-sm">
    <div class="max-w-7xl mx-auto px-4">
      <div class="flex flex-wrap gap-2 items-center">
        <div class="flex gap-2 overflow-x-auto scrollbar-hidden">
          <button onclick="filterSermons('')" class="sermon-filter active bg-royal text-white px-4 py-2 rounded-full text-sm font-medium flex-shrink-0" data-cat="">Tout</button>
          <button onclick="filterSermons('enseignement')" class="sermon-filter bg-gray-100 text-gray-700 px-4 py-2 rounded-full text-sm font-medium flex-shrink-0" data-cat="enseignement"><i class="fas fa-book mr-1"></i>Enseignement</button>
          <button onclick="filterSermons('vision')" class="sermon-filter bg-gray-100 text-gray-700 px-4 py-2 rounded-full text-sm font-medium flex-shrink-0" data-cat="vision"><i class="fas fa-eye mr-1"></i>Vision</button>
          <button onclick="filterSermons('delivrance')" class="sermon-filter bg-gray-100 text-gray-700 px-4 py-2 rounded-full text-sm font-medium flex-shrink-0" data-cat="delivrance"><i class="fas fa-dove mr-1"></i>Délivrance</button>
          <button onclick="filterSermons('formation')" class="sermon-filter bg-gray-100 text-gray-700 px-4 py-2 rounded-full text-sm font-medium flex-shrink-0" data-cat="formation"><i class="fas fa-graduation-cap mr-1"></i>Formation</button>
        </div>
        <div class="ml-auto flex gap-2">
          <input type="text" id="searchSermon" placeholder="Rechercher..." class="border rounded-full px-4 py-2 text-sm focus:outline-none focus:border-royal">
          <button onclick="searchAction()" class="bg-royal text-white px-4 py-2 rounded-full text-sm"><i class="fas fa-search"></i></button>
        </div>
      </div>
    </div>
  </section>

  <!-- SERMONS GRID -->
  <section class="py-12 bg-gray-900">
    <div class="max-w-7xl mx-auto px-4">
      <div id="sermons-grid" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div class="col-span-3 py-16 text-center text-gray-400">
          <div class="loading-spinner mx-auto mb-4"></div>
          <p>Chargement des sermons...</p>
        </div>
      </div>
      <div class="text-center mt-8">
        <button id="loadMoreSermons" onclick="loadMoreSermons()" class="hidden bg-gold text-white px-8 py-3 rounded-full font-medium hover:opacity-90 transition">
          <i class="fas fa-plus-circle mr-2"></i>Charger plus
        </button>
      </div>
    </div>
  </section>

  <!-- MODAL SERMON -->
  <div id="sermonModal" class="fixed inset-0 modal-bg z-50 hidden items-center justify-center p-4">
    <div class="bg-white rounded-2xl max-w-2xl w-full max-h-screen overflow-y-auto">
      <div class="p-6 border-b flex justify-between items-center">
        <h3 id="sermonModalTitle" class="font-bold text-gray-800 text-lg pr-8"></h3>
        <button onclick="closeSermonModal()" class="text-gray-400 hover:text-gray-600 text-2xl"><i class="fas fa-times"></i></button>
      </div>
      <div id="sermonModalContent" class="p-6"></div>
    </div>
  </div>

  <script>
    let sermonsPage = 1;
    let sermonsCategory = '';

    const catColorsS = {
      'enseignement': 'bg-blue-900', 'vision': 'bg-purple-900',
      'delivrance': 'bg-green-900', 'formation': 'bg-orange-900', 'general': 'bg-gray-800'
    };

    async function loadSermons(page = 1, cat = '', search = '') {
      const grid = document.getElementById('sermons-grid');
      if (page === 1) grid.innerHTML = '<div class="col-span-3 py-16 text-center text-gray-400"><div class="loading-spinner mx-auto mb-4"></div><p>Chargement...</p></div>';
      try {
        let url = \`/api/sermons?page=\${page}&limit=9\`;
        if (cat) url += \`&category=\${cat}\`;
        if (search) url += \`&search=\${encodeURIComponent(search)}\`;
        const res = await axios.get(url);
        const sermons = res.data.data || [];
        if (page === 1) grid.innerHTML = '';
        if (sermons.length === 0 && page === 1) {
          grid.innerHTML = '<div class="col-span-3 text-center py-16 text-gray-400"><i class="fas fa-video-slash text-4xl mb-4 block"></i>Aucun sermon trouvé</div>';
          return;
        }
        sermons.forEach(s => {
          const div = document.createElement('div');
          div.id = \`sermon-\${s.id}\`;
          div.className = 'bg-gray-800 rounded-2xl overflow-hidden card-hover cursor-pointer border border-gray-700 hover:border-gold transition';
          div.onclick = () => openSermon(s);
          const date = s.sermon_date ? new Date(s.sermon_date).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }) : '';
          div.innerHTML = \`
            <div class="\${catColorsS[s.category] || 'bg-gray-900'} h-40 flex items-center justify-center relative group">
              <div class="w-20 h-20 bg-white/10 rounded-full flex items-center justify-center group-hover:bg-gold/30 transition">
                <i class="fas fa-play text-gold text-3xl ml-1"></i>
              </div>
              <div class="absolute bottom-3 right-3">
                <span class="bg-black/50 text-white text-xs px-2 py-1 rounded">\${s.category || 'Sermon'}</span>
              </div>
            </div>
            <div class="p-5">
              <h3 class="font-bold text-white mb-1 line-clamp-2">\${s.title}</h3>
              <p class="text-gray-400 text-sm">\${s.preacher}</p>
              <div class="mt-3 flex items-center justify-between text-xs text-gray-500">
                <span><i class="fas fa-calendar mr-1"></i>\${date}</span>
                <span><i class="fas fa-eye mr-1"></i>\${s.views || 0} vues</span>
              </div>
              <div class="mt-3 flex gap-2">
                \${s.video_url ? \`<span class="bg-red-900/50 text-red-300 text-xs px-2 py-1 rounded"><i class="fas fa-video mr-1"></i>Vidéo</span>\` : ''}
                \${s.audio_url ? \`<span class="bg-blue-900/50 text-blue-300 text-xs px-2 py-1 rounded"><i class="fas fa-headphones mr-1"></i>Audio</span>\` : ''}
                \${s.pdf_url ? \`<span class="bg-green-900/50 text-green-300 text-xs px-2 py-1 rounded"><i class="fas fa-file-pdf mr-1"></i>PDF</span>\` : ''}
              </div>
            </div>
          \`;
          grid.appendChild(div);
        });
        document.getElementById('loadMoreSermons').classList.toggle('hidden', sermons.length < 9);
      } catch (e) {
        if (page === 1) grid.innerHTML = '<div class="col-span-3 text-center py-16 text-gray-400">Erreur de chargement</div>';
      }
    }

    function filterSermons(cat) {
      sermonsCategory = cat;
      sermonsPage = 1;
      document.querySelectorAll('.sermon-filter').forEach(b => { b.classList.remove('bg-royal','text-white'); b.classList.add('bg-gray-100','text-gray-700'); });
      const active = document.querySelector(\`[data-cat="\${cat}"]\`);
      if (active) { active.classList.add('bg-royal','text-white'); active.classList.remove('bg-gray-100','text-gray-700'); }
      loadSermons(1, cat);
    }

    function searchAction() {
      loadSermons(1, sermonsCategory, document.getElementById('searchSermon').value);
    }

    function loadMoreSermons() {
      sermonsPage++;
      loadSermons(sermonsPage, sermonsCategory);
    }

    function openSermon(s) {
      document.getElementById('sermonModal').classList.remove('hidden');
      document.getElementById('sermonModal').classList.add('flex');
      document.getElementById('sermonModalTitle').textContent = s.title;
      const date = s.sermon_date ? new Date(s.sermon_date).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }) : '';
      let mediaHtml = '';
      if (s.video_url) mediaHtml += \`<a href="\${s.video_url}" target="_blank" class="flex items-center gap-2 bg-red-600 text-white px-4 py-3 rounded-lg hover:bg-red-700 transition"><i class="fas fa-play-circle text-xl"></i><span>Regarder la vidéo</span></a>\`;
      if (s.audio_url) mediaHtml += \`<a href="\${s.audio_url}" target="_blank" class="flex items-center gap-2 bg-blue-600 text-white px-4 py-3 rounded-lg hover:bg-blue-700 transition"><i class="fas fa-headphones text-xl"></i><span>Écouter l'audio</span></a>\`;
      if (s.pdf_url) mediaHtml += \`<a href="\${s.pdf_url}" target="_blank" class="flex items-center gap-2 bg-green-600 text-white px-4 py-3 rounded-lg hover:bg-green-700 transition"><i class="fas fa-file-pdf text-xl"></i><span>Télécharger PDF</span></a>\`;
      if (!mediaHtml) mediaHtml = \`<div class="bg-gray-100 rounded-lg p-6 text-center text-gray-400"><i class="fas fa-video-slash text-3xl mb-2 block"></i><p>Les médias de ce sermon seront disponibles prochainement</p></div>\`;
      document.getElementById('sermonModalContent').innerHTML = \`
        <div class="text-sm text-gray-500 mb-4 flex gap-4">
          <span><i class="fas fa-user mr-1"></i>\${s.preacher}</span>
          <span><i class="fas fa-calendar mr-1"></i>\${date}</span>
          <span><i class="fas fa-tag mr-1"></i>\${s.category}</span>
        </div>
        \${s.description ? \`<p class="text-gray-600 mb-6 leading-relaxed">\${s.description}</p>\` : ''}
        <div class="space-y-3">\${mediaHtml}</div>
      \`;
    }

    function closeSermonModal() {
      document.getElementById('sermonModal').classList.add('hidden');
      document.getElementById('sermonModal').classList.remove('flex');
    }

    document.getElementById('searchSermon').addEventListener('keyup', e => { if (e.key === 'Enter') searchAction(); });
    loadSermons();
  </script>
  `
  return getLayout('Sermons & Enseignements', content, 'sermons')
}
