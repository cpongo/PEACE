import { getLayout } from './layout'

export function getActualitesPage(): string {
  const content = `
  <!-- HERO -->
  <section class="hero-gradient text-white py-16">
    <div class="max-w-4xl mx-auto px-4 text-center">
      <h1 class="text-5xl font-bold mb-4">Actualités</h1>
      <p class="text-xl text-gray-300">Les dernières nouvelles de notre communauté</p>
    </div>
  </section>

  <!-- FILTRES -->
  <section class="py-6 bg-white border-b sticky top-16 z-40 shadow-sm">
    <div class="max-w-7xl mx-auto px-4">
      <div class="flex flex-wrap gap-2">
        <button onclick="filterNews('')" class="filter-btn active bg-royal text-white px-4 py-2 rounded-full text-sm font-medium" data-cat="">
          <i class="fas fa-th-large mr-1"></i>Tout
        </button>
        <button onclick="filterNews('annonce')" class="filter-btn bg-gray-100 text-gray-700 hover:bg-blue-100 px-4 py-2 rounded-full text-sm font-medium" data-cat="annonce">
          <i class="fas fa-bullhorn mr-1"></i>Annonces
        </button>
        <button onclick="filterNews('evenement')" class="filter-btn bg-gray-100 text-gray-700 hover:bg-green-100 px-4 py-2 rounded-full text-sm font-medium" data-cat="evenement">
          <i class="fas fa-calendar-star mr-1"></i>Événements
        </button>
        <button onclick="filterNews('education')" class="filter-btn bg-gray-100 text-gray-700 hover:bg-purple-100 px-4 py-2 rounded-full text-sm font-medium" data-cat="education">
          <i class="fas fa-graduation-cap mr-1"></i>Éducation
        </button>
        <button onclick="filterNews('temoignage')" class="filter-btn bg-gray-100 text-gray-700 hover:bg-yellow-100 px-4 py-2 rounded-full text-sm font-medium" data-cat="temoignage">
          <i class="fas fa-star mr-1"></i>Témoignages
        </button>
        <div class="ml-auto flex gap-2">
          <input type="text" id="searchNews" placeholder="Rechercher..." class="border rounded-full px-4 py-2 text-sm focus:outline-none focus:border-royal">
          <button onclick="searchNewsAction()" class="bg-royal text-white px-4 py-2 rounded-full text-sm">
            <i class="fas fa-search"></i>
          </button>
        </div>
      </div>
    </div>
  </section>

  <!-- ACTUALITÉS GRID -->
  <section class="py-12 bg-gray-50">
    <div class="max-w-7xl mx-auto px-4">
      <div id="news-grid" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div class="col-span-3 text-center py-16">
          <div class="loading-spinner mx-auto mb-4"></div>
          <p class="text-gray-400">Chargement des actualités...</p>
        </div>
      </div>
      <div class="text-center mt-8">
        <button id="loadMoreBtn" onclick="loadMore()" class="hidden bg-royal text-white px-8 py-3 rounded-full font-medium hover:bg-blue-900 transition">
          <i class="fas fa-plus-circle mr-2"></i>Charger plus
        </button>
      </div>
    </div>
  </section>

  <!-- MODAL ARTICLE -->
  <div id="articleModal" class="fixed inset-0 modal-bg z-50 hidden items-center justify-center p-4">
    <div class="bg-white rounded-2xl max-w-3xl w-full max-h-screen overflow-y-auto">
      <div class="p-6 border-b flex justify-between items-center">
        <h3 id="modalTitle" class="font-bold text-gray-800 text-xl pr-8"></h3>
        <button onclick="closeModal()" class="text-gray-400 hover:text-gray-600 text-2xl"><i class="fas fa-times"></i></button>
      </div>
      <div id="modalContent" class="p-6"></div>
      <div id="commentsSection" class="p-6 border-t">
        <h4 class="font-bold text-gray-800 mb-4"><i class="fas fa-comments mr-2 text-royal"></i>Commentaires</h4>
        <div id="commentsList" class="space-y-3 mb-6"></div>
        <form onsubmit="submitComment(event)" class="space-y-3">
          <div class="grid grid-cols-2 gap-3">
            <input type="text" id="commentName" placeholder="Votre nom *" required class="border rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-royal">
            <input type="email" id="commentEmail" placeholder="Email (optionnel)" class="border rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-royal">
          </div>
          <textarea id="commentContent" placeholder="Votre commentaire *" required rows="3" class="w-full border rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-royal resize-none"></textarea>
          <button type="submit" class="bg-royal text-white px-6 py-2 rounded-lg text-sm font-medium hover:bg-blue-900 transition">
            <i class="fas fa-paper-plane mr-2"></i>Envoyer
          </button>
        </form>
      </div>
    </div>
  </div>

  <script>
    let currentPage = 1;
    let currentCategory = '';
    let currentNewsId = null;

    const catColors = {
      'annonce': 'bg-blue-100 text-blue-700',
      'evenement': 'bg-green-100 text-green-700',
      'education': 'bg-purple-100 text-purple-700',
      'temoignage': 'bg-yellow-100 text-yellow-800',
      'general': 'bg-gray-100 text-gray-700'
    };

    async function loadNews(page = 1, category = '', search = '') {
      const grid = document.getElementById('news-grid');
      if (page === 1) grid.innerHTML = '<div class="col-span-3 text-center py-16"><div class="loading-spinner mx-auto mb-4"></div><p class="text-gray-400">Chargement...</p></div>';
      try {
        let url = \`/api/news?page=\${page}&limit=9\`;
        if (category) url += \`&category=\${category}\`;
        if (search) url += \`&search=\${encodeURIComponent(search)}\`;
        const res = await axios.get(url);
        const news = res.data.data || [];
        const total = res.data.total || 0;
        if (page === 1) grid.innerHTML = '';
        if (news.length === 0 && page === 1) {
          grid.innerHTML = '<div class="col-span-3 text-center py-16 text-gray-400"><i class="fas fa-inbox text-4xl mb-4 block"></i>Aucune actualité disponible</div>';
          return;
        }
        news.forEach(n => {
          const date = n.published_at ? new Date(n.published_at).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }) : '';
          const card = document.createElement('div');
          card.id = \`news-\${n.id}\`;
          card.className = 'bg-white border border-gray-100 rounded-2xl overflow-hidden shadow card-hover cursor-pointer';
          card.onclick = () => openNews(n.id);
          card.innerHTML = \`
            <div class="bg-gradient-to-r from-blue-900 to-blue-700 h-40 flex items-center justify-center relative overflow-hidden">
              \${n.image_url ? '<img src="' + n.image_url + '" class="w-full h-full object-cover" alt="' + n.title + '">' : '<i class="fas fa-newspaper text-5xl text-gold/40"></i>'}
            </div>
            <div class="p-5">
              <div class="flex items-center justify-between mb-2">
                <span class="text-xs px-2 py-1 rounded-full \${catColors[n.category] || catColors.general}">\${n.category || 'Général'}</span>
                <span class="text-xs text-gray-400">\${date}</span>
              </div>
              <h3 class="font-bold text-gray-800 mb-2 line-clamp-2">\${n.title}</h3>
              <p class="text-gray-500 text-sm line-clamp-3">\${n.excerpt || ''}</p>
              <div class="mt-3 flex items-center gap-2 text-blue-900 text-sm font-medium">
                <i class="fas fa-eye text-xs"></i>
                <span>\${n.views || 0} vues</span>
                <span class="ml-auto">Lire →</span>
              </div>
            </div>
          \`;
          grid.appendChild(card);
        });
        const loadMoreBtn = document.getElementById('loadMoreBtn');
        if (total > page * 9) loadMoreBtn.classList.remove('hidden');
        else loadMoreBtn.classList.add('hidden');
      } catch (e) {
        document.getElementById('news-grid').innerHTML = '<div class="col-span-3 text-center py-16 text-gray-400">Erreur de chargement. Réessayez plus tard.</div>';
      }
    }

    function filterNews(cat) {
      currentCategory = cat;
      currentPage = 1;
      document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('bg-royal', 'text-white');
        btn.classList.add('bg-gray-100', 'text-gray-700');
      });
      const active = document.querySelector(\`[data-cat="\${cat}"]\`);
      if (active) {
        active.classList.add('bg-royal', 'text-white');
        active.classList.remove('bg-gray-100', 'text-gray-700');
      }
      loadNews(1, cat);
    }

    function searchNewsAction() {
      const search = document.getElementById('searchNews').value;
      loadNews(1, currentCategory, search);
    }

    function loadMore() {
      currentPage++;
      loadNews(currentPage, currentCategory);
    }

    async function openNews(id) {
      currentNewsId = id;
      document.getElementById('articleModal').classList.remove('hidden');
      document.getElementById('articleModal').classList.add('flex');
      try {
        const res = await axios.get(\`/api/news/\${id}\`);
        const n = res.data.data;
        document.getElementById('modalTitle').textContent = n.title;
        document.getElementById('modalContent').innerHTML = \`
          <div class="text-gray-500 text-sm mb-4">\${n.author_name ? 'Par ' + n.author_name + ' · ' : ''}\${n.published_at ? new Date(n.published_at).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }) : ''}</div>
          <div class="prose max-w-none text-gray-700 leading-relaxed whitespace-pre-line">\${n.content}</div>
        \`;
        loadComments(id);
      } catch (e) {
        document.getElementById('modalContent').innerHTML = '<p class="text-red-500">Erreur de chargement</p>';
      }
    }

    async function loadComments(newsId) {
      try {
        const res = await axios.get(\`/api/news/\${newsId}/comments\`);
        const comments = res.data.data || [];
        const list = document.getElementById('commentsList');
        if (comments.length === 0) {
          list.innerHTML = '<p class="text-gray-400 text-sm">Aucun commentaire pour le moment. Soyez le premier !</p>';
          return;
        }
        list.innerHTML = comments.map(c => \`
          <div class="bg-gray-50 rounded-xl p-4">
            <div class="flex items-center gap-2 mb-2">
              <div class="w-8 h-8 bg-royal text-white rounded-full flex items-center justify-center text-sm font-bold">\${c.author_name[0].toUpperCase()}</div>
              <span class="font-medium text-gray-800">\${c.author_name}</span>
              <span class="text-gray-400 text-xs ml-auto">\${new Date(c.created_at).toLocaleDateString('fr-FR')}</span>
            </div>
            <p class="text-gray-600 text-sm">\${c.content}</p>
          </div>
        \`).join('');
      } catch (e) {
        document.getElementById('commentsList').innerHTML = '';
      }
    }

    async function submitComment(e) {
      e.preventDefault();
      const data = { author_name: document.getElementById('commentName').value, author_email: document.getElementById('commentEmail').value, content: document.getElementById('commentContent').value };
      try {
        await axios.post(\`/api/news/\${currentNewsId}/comments\`, data);
        window.showToast('Commentaire soumis - en attente de validation', 'success');
        document.getElementById('commentName').value = '';
        document.getElementById('commentEmail').value = '';
        document.getElementById('commentContent').value = '';
      } catch (e) {
        window.showToast('Erreur lors de l\'envoi', 'error');
      }
    }

    function closeModal() {
      document.getElementById('articleModal').classList.add('hidden');
      document.getElementById('articleModal').classList.remove('flex');
    }

    document.getElementById('searchNews').addEventListener('keyup', e => { if (e.key === 'Enter') searchNewsAction(); });

    loadNews();
    if (window.location.hash) {
      const id = window.location.hash.replace('#news-', '');
      if (id) setTimeout(() => openNews(id), 500);
    }
  </script>
  `
  return getLayout('Actualités', content, 'actualites')
}
