import { getLayout } from './layout'

export function getGalleriePage(): string {
  const content = `
  <section class="hero-gradient text-white py-16">
    <div class="max-w-4xl mx-auto px-4 text-center">
      <h1 class="text-5xl font-bold mb-4">Galerie Média</h1>
      <p class="text-xl text-gray-300">Photos et moments de notre communauté</p>
    </div>
  </section>

  <!-- FILTRES CATÉGORIES -->
  <section class="py-6 bg-white border-b sticky top-16 z-40 shadow-sm">
    <div class="max-w-7xl mx-auto px-4">
      <div class="flex gap-2 overflow-x-auto scrollbar-hidden pb-1">
        <button onclick="filterPhotos('')" class="gallery-filter active bg-royal text-white px-4 py-2 rounded-full text-sm font-medium flex-shrink-0" data-cat="">
          <i class="fas fa-th mr-1"></i>Tout
        </button>
        <button onclick="filterPhotos('premier_culte')" class="gallery-filter bg-gray-100 text-gray-700 hover:bg-blue-100 px-4 py-2 rounded-full text-sm font-medium flex-shrink-0" data-cat="premier_culte">
          1er Culte
        </button>
        <button onclick="filterPhotos('deuxieme_culte')" class="gallery-filter bg-gray-100 text-gray-700 hover:bg-blue-100 px-4 py-2 rounded-full text-sm font-medium flex-shrink-0" data-cat="deuxieme_culte">
          2e Culte
        </button>
        <button onclick="filterPhotos('troisieme_culte')" class="gallery-filter bg-gray-100 text-gray-700 hover:bg-blue-100 px-4 py-2 rounded-full text-sm font-medium flex-shrink-0" data-cat="troisieme_culte">
          3e Culte
        </button>
        <button onclick="filterPhotos('heure_alliance')" class="gallery-filter bg-gray-100 text-gray-700 hover:bg-teal-100 px-4 py-2 rounded-full text-sm font-medium flex-shrink-0" data-cat="heure_alliance">
          Heure d'Alliance
        </button>
        <button onclick="filterPhotos('mi_semaine')" class="gallery-filter bg-gray-100 text-gray-700 hover:bg-orange-100 px-4 py-2 rounded-full text-sm font-medium flex-shrink-0" data-cat="mi_semaine">
          Mi-Semaine
        </button>
        <button onclick="filterPhotos('evenement_special')" class="gallery-filter bg-gray-100 text-gray-700 hover:bg-yellow-100 px-4 py-2 rounded-full text-sm font-medium flex-shrink-0" data-cat="evenement_special">
          Événements Spéciaux
        </button>
      </div>
    </div>
  </section>

  <!-- GALLERY GRID -->
  <section class="py-12 bg-gray-50">
    <div class="max-w-7xl mx-auto px-4">
      <div id="gallery-grid" class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        <!-- Photos seront chargées ici -->
        <div class="col-span-4 py-20 text-center">
          <div class="loading-spinner mx-auto mb-4"></div>
          <p class="text-gray-400">Chargement de la galerie...</p>
        </div>
      </div>
    </div>
  </section>

  <!-- LIGHTBOX -->
  <div id="lightbox" class="fixed inset-0 modal-bg z-50 hidden items-center justify-center p-4">
    <div class="relative max-w-4xl w-full">
      <button onclick="closeLightbox()" class="absolute top-4 right-4 text-white text-3xl z-10 hover:text-gold"><i class="fas fa-times"></i></button>
      <button onclick="prevPhoto()" class="absolute left-4 top-1/2 transform -translate-y-1/2 text-white text-3xl z-10 hover:text-gold"><i class="fas fa-chevron-left"></i></button>
      <button onclick="nextPhoto()" class="absolute right-16 top-1/2 transform -translate-y-1/2 text-white text-3xl z-10 hover:text-gold"><i class="fas fa-chevron-right"></i></button>
      <div class="rounded-2xl overflow-hidden bg-black">
        <img id="lightboxImg" src="" alt="" class="w-full max-h-96 object-contain">
        <div class="p-4 text-white">
          <h3 id="lightboxTitle" class="font-bold text-lg"></h3>
          <p id="lightboxDesc" class="text-gray-400 text-sm mt-1"></p>
        </div>
      </div>
    </div>
  </div>

  <script>
    let allPhotos = [];
    let filteredPhotos = [];
    let currentPhotoIndex = 0;

    const catLabels = {
      'premier_culte': '1er Culte',
      'deuxieme_culte': '2e Culte',
      'troisieme_culte': '3e Culte',
      'heure_alliance': "Heure d'Alliance",
      'mi_semaine': 'Mi-Semaine',
      'evenement_special': 'Événement Spécial',
      'general': 'Général'
    };

    // Mock photos avec des gradients colorés
    const mockPhotos = Array.from({length: 12}, (_, i) => ({
      id: i + 1,
      title: ['Louange du Dimanche', 'Culte de Prière', 'Enseignement Biblique', 'Heure d\'Alliance', 'Conférence de Foi', 'Culte de Mi-Semaine', 'Baptême', 'Mariage Chrétien', 'Sortie des Jeunes', 'Concert de Louange', 'Conférence Femmes', 'Retraite Spirituelle'][i],
      description: 'Photo de nos activités',
      category: ['premier_culte','deuxieme_culte','troisieme_culte','heure_alliance','mi_semaine','evenement_special'][i % 6],
      url: null
    }));

    const gradients = [
      'from-blue-700 to-blue-900','from-purple-700 to-purple-900','from-teal-700 to-teal-900',
      'from-orange-600 to-orange-900','from-green-700 to-green-900','from-pink-600 to-pink-900',
      'from-yellow-600 to-yellow-800','from-indigo-700 to-indigo-900','from-red-700 to-red-900',
      'from-cyan-700 to-cyan-900','from-emerald-700 to-emerald-900','from-rose-700 to-rose-900'
    ];

    async function loadGallery(category = '') {
      const grid = document.getElementById('gallery-grid');
      grid.innerHTML = '<div class="col-span-4 py-20 text-center"><div class="loading-spinner mx-auto mb-4"></div><p class="text-gray-400">Chargement...</p></div>';
      try {
        let url = '/api/photos';
        if (category) url += \`?category=\${category}\`;
        const res = await axios.get(url);
        let photos = res.data.data || [];
        if (photos.length === 0) photos = category ? mockPhotos.filter(p => p.category === category) : mockPhotos;
        allPhotos = photos;
        filteredPhotos = photos;
        renderGallery(photos);
      } catch (e) {
        allPhotos = category ? mockPhotos.filter(p => p.category === category) : mockPhotos;
        filteredPhotos = allPhotos;
        renderGallery(allPhotos);
      }
    }

    function renderGallery(photos) {
      const grid = document.getElementById('gallery-grid');
      if (photos.length === 0) {
        grid.innerHTML = '<div class="col-span-4 text-center py-16 text-gray-400"><i class="fas fa-images text-4xl mb-4 block"></i>Aucune photo disponible</div>';
        return;
      }
      grid.innerHTML = photos.map((p, i) => \`
        <div class="group relative aspect-square rounded-xl overflow-hidden cursor-pointer shadow hover:shadow-xl transition" onclick="openLightbox(\${i})">
          \${p.url && p.url !== '/static/img/placeholder.jpg' ?
            \`<img src="\${p.url}" alt="\${p.title}" class="w-full h-full object-cover group-hover:scale-110 transition duration-300">\` :
            \`<div class="w-full h-full bg-gradient-to-br \${gradients[i % gradients.length]} flex items-center justify-center group-hover:scale-105 transition duration-300">
              <i class="fas fa-church text-white/30 text-5xl"></i>
            </div>\`
          }
          <div class="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition duration-300 flex items-end p-3">
            <div class="text-white opacity-0 group-hover:opacity-100 transition duration-300">
              <div class="font-medium text-sm line-clamp-1">\${p.title || 'Photo'}</div>
              <div class="text-xs text-gray-300">\${catLabels[p.category] || p.category}</div>
            </div>
          </div>
        </div>
      \`).join('');
    }

    function filterPhotos(cat) {
      document.querySelectorAll('.gallery-filter').forEach(btn => {
        btn.classList.remove('bg-royal', 'text-white');
        btn.classList.add('bg-gray-100', 'text-gray-700');
      });
      const active = document.querySelector(\`[data-cat="\${cat}"]\`);
      if (active) { active.classList.add('bg-royal','text-white'); active.classList.remove('bg-gray-100','text-gray-700'); }
      loadGallery(cat);
    }

    function openLightbox(index) {
      currentPhotoIndex = index;
      const photo = filteredPhotos[index];
      document.getElementById('lightbox').classList.remove('hidden');
      document.getElementById('lightbox').classList.add('flex');
      updateLightbox(photo, index);
    }

    function updateLightbox(photo, index) {
      const img = document.getElementById('lightboxImg');
      if (photo.url && photo.url !== '/static/img/placeholder.jpg') {
        img.src = photo.url; img.style.display = 'block';
      } else {
        img.src = ''; img.style.display = 'none';
      }
      document.getElementById('lightboxTitle').textContent = photo.title || 'Photo';
      document.getElementById('lightboxDesc').textContent = (catLabels[photo.category] || photo.category) + ' · ' + (photo.description || '');
    }

    function closeLightbox() {
      document.getElementById('lightbox').classList.add('hidden');
      document.getElementById('lightbox').classList.remove('flex');
    }

    function prevPhoto() {
      currentPhotoIndex = (currentPhotoIndex - 1 + filteredPhotos.length) % filteredPhotos.length;
      updateLightbox(filteredPhotos[currentPhotoIndex], currentPhotoIndex);
    }

    function nextPhoto() {
      currentPhotoIndex = (currentPhotoIndex + 1) % filteredPhotos.length;
      updateLightbox(filteredPhotos[currentPhotoIndex], currentPhotoIndex);
    }

    document.addEventListener('keydown', e => {
      if (document.getElementById('lightbox').classList.contains('flex')) {
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft') prevPhoto();
        if (e.key === 'ArrowRight') nextPhoto();
      }
    });

    loadGallery();
  </script>
  `
  return getLayout('Galerie Média', content, 'galerie')
}
