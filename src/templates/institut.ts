import { getLayout } from './layout'

export function getInstitutPage(): string {
  const content = `
  <section class="hero-gradient text-white py-20">
    <div class="max-w-4xl mx-auto px-4 text-center">
      <div class="w-20 h-20 gold-gradient rounded-full flex items-center justify-center mx-auto mb-6">
        <i class="fas fa-book-open text-white text-3xl"></i>
      </div>
      <h1 class="text-5xl font-bold mb-4">Institut Biblique</h1>
      <p class="text-xl text-gold">Parole de Foi</p>
      <p class="text-gray-300 mt-3">Formation spirituelle approfondie pour leaders du Royaume</p>
    </div>
  </section>

  <!-- OBJECTIFS -->
  <section class="py-16 bg-white">
    <div class="max-w-6xl mx-auto px-4">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div>
          <div class="text-gold font-semibold text-sm uppercase tracking-wider mb-2">Notre Institut</div>
          <h2 class="text-3xl font-bold text-gray-800 mb-6">Former des Champions de la Foi</h2>
          <div class="space-y-4 text-gray-600 leading-relaxed">
            <p>L'Institut Biblique Parole de Foi est le centre de formation spirituelle approfondie de la Chapelle de Vainqueur Internationale Limete. Notre mission est de former des leaders spirituels équipés pour impacter leur famille, leur communauté et leur nation.</p>
            <p>Basé sur les 12 piliers doctrinaux de Living Faith Church Worldwide, notre programme offre une formation complète allant des fondements bibliques aux applications pratiques du ministère.</p>
          </div>
          <div class="grid grid-cols-3 gap-4 mt-6">
            <div class="bg-purple-50 rounded-xl p-4 text-center">
              <div class="text-3xl font-bold text-purple-700">12</div>
              <div class="text-gray-500 text-xs">Modules</div>
            </div>
            <div class="bg-blue-50 rounded-xl p-4 text-center">
              <div class="text-3xl font-bold text-royal">3</div>
              <div class="text-gray-500 text-xs">Niveaux</div>
            </div>
            <div class="bg-gold/10 rounded-xl p-4 text-center">
              <div class="text-3xl font-bold text-gold">87+</div>
              <div class="text-gray-500 text-xs">Étudiants</div>
            </div>
          </div>
        </div>
        <div class="space-y-4">
          <div class="bg-purple-900 text-white rounded-2xl p-6">
            <h3 class="text-lg font-bold text-gold mb-4">🎓 Objectifs</h3>
            <ul class="space-y-2 text-sm text-gray-200">
              <li class="flex items-start gap-2"><i class="fas fa-check-circle text-gold flex-shrink-0 mt-0.5"></i>Former des leaders spirituels matures et équipés</li>
              <li class="flex items-start gap-2"><i class="fas fa-check-circle text-gold flex-shrink-0 mt-0.5"></i>Approfondir la doctrine biblique selon les 12 piliers</li>
              <li class="flex items-start gap-2"><i class="fas fa-check-circle text-gold flex-shrink-0 mt-0.5"></i>Équiper les membres pour les différents ministères</li>
              <li class="flex items-start gap-2"><i class="fas fa-check-circle text-gold flex-shrink-0 mt-0.5"></i>Développer des capacités de prédication et d'enseignement</li>
              <li class="flex items-start gap-2"><i class="fas fa-check-circle text-gold flex-shrink-0 mt-0.5"></i>Préparer des planteurs d'églises</li>
            </ul>
          </div>
          <div class="grid grid-cols-3 gap-3">
            <div class="bg-green-100 rounded-xl p-4 text-center">
              <div class="text-2xl mb-1">🌱</div>
              <div class="font-bold text-green-700 text-sm">Débutant</div>
              <div class="text-xs text-gray-500">Fondements</div>
            </div>
            <div class="bg-blue-100 rounded-xl p-4 text-center">
              <div class="text-2xl mb-1">📖</div>
              <div class="font-bold text-blue-700 text-sm">Intermédiaire</div>
              <div class="text-xs text-gray-500">Approfondissement</div>
            </div>
            <div class="bg-purple-100 rounded-xl p-4 text-center">
              <div class="text-2xl mb-1">🎓</div>
              <div class="font-bold text-purple-700 text-sm">Avancé</div>
              <div class="text-xs text-gray-500">Leadership</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- MODULES / COURS -->
  <section class="py-16 bg-gray-50">
    <div class="max-w-7xl mx-auto px-4">
      <div class="text-center mb-10">
        <h2 class="text-3xl font-bold text-gray-800 mb-2">Nos Modules</h2>
        <p class="text-gray-500">12 modules basés sur les piliers doctrinaux</p>
      </div>
      <div id="courses-grid" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <div class="col-span-3 text-center py-8"><div class="loading-spinner mx-auto mb-3"></div>Chargement...</div>
      </div>
    </div>
  </section>

  <!-- INSCRIPTION -->
  <section class="py-16 bg-white" id="inscription-ibpf">
    <div class="max-w-3xl mx-auto px-4">
      <div class="text-center mb-10">
        <h2 class="text-3xl font-bold text-gray-800 mb-2">S'inscrire à l'Institut</h2>
        <p class="text-gray-500">Rejoignez notre communauté d'apprenants de la Parole de Foi</p>
      </div>
      <div class="bg-white shadow-xl rounded-2xl p-8 border border-gray-100">
        <form id="ibpfForm" onsubmit="submitIBPF(event)" class="space-y-5">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Nom complet *</label>
              <input type="text" id="ibpfName" required placeholder="Votre nom" class="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500">
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Email *</label>
              <input type="email" id="ibpfEmail" required placeholder="votre@email.com" class="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500">
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Téléphone</label>
              <input type="tel" id="ibpfPhone" placeholder="+243..." class="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500">
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Adresse</label>
              <input type="text" id="ibpfAddress" placeholder="Votre quartier/commune" class="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500">
            </div>
          </div>
          <div class="bg-purple-50 border border-purple-200 rounded-xl p-4 text-sm text-purple-700">
            <i class="fas fa-info-circle mr-2"></i>
            Après inscription, vous recevrez un numéro d'étudiant et serez contacté pour les modalités d'accès aux cours.
          </div>
          <button type="submit" id="ibpfBtn" class="w-full bg-purple-700 text-white py-4 rounded-xl font-bold hover:bg-purple-800 transition flex items-center justify-center gap-2">
            <i class="fas fa-graduation-cap"></i>S'inscrire à l'Institut Biblique
          </button>
        </form>
      </div>

      <!-- Résultat d'inscription -->
      <div id="enrollSuccess" class="hidden mt-6 bg-green-50 border border-green-200 rounded-2xl p-6 text-center">
        <i class="fas fa-check-circle text-green-600 text-4xl mb-3 block"></i>
        <h3 class="font-bold text-green-800 text-xl mb-2">Inscription confirmée !</h3>
        <p class="text-green-700 mb-2">Votre numéro d'étudiant : <strong id="studentNumber" class="text-purple-700 text-lg"></strong></p>
        <p class="text-green-600 text-sm">Nous vous contacterons prochainement pour les modalités d'accès aux cours.</p>
      </div>
    </div>
  </section>

  <script>
    async function loadCourses() {
      try {
        const res = await axios.get('/api/bible-courses');
        const courses = res.data.data || [];
        const grid = document.getElementById('courses-grid');
        const levelColors = { 'debutant': 'bg-green-100 text-green-700', 'intermediaire': 'bg-blue-100 text-blue-700', 'avance': 'bg-purple-100 text-purple-700' };
        const levelLabels = { 'debutant': '🌱 Débutant', 'intermediaire': '📖 Intermédiaire', 'avance': '🎓 Avancé' };
        if (courses.length === 0) { grid.innerHTML = '<div class="col-span-3 text-center py-8 text-gray-400">Aucun cours disponible</div>'; return; }
        grid.innerHTML = courses.map((c, i) => \`
          <div class="bg-white rounded-xl p-5 shadow border border-gray-100 card-hover">
            <div class="flex items-start justify-between mb-3">
              <div class="w-10 h-10 bg-purple-100 text-purple-700 rounded-lg flex items-center justify-center text-lg font-bold flex-shrink-0">\${i + 1}</div>
              <span class="text-xs px-2 py-1 rounded-full \${levelColors[c.level] || 'bg-gray-100 text-gray-700'}">\${levelLabels[c.level] || c.level}</span>
            </div>
            <h3 class="font-bold text-gray-800 mb-1">\${c.title}</h3>
            <p class="text-gold text-sm font-medium mb-2">\${c.pillar}</p>
            \${c.description ? \`<p class="text-gray-500 text-xs mb-3 line-clamp-2">\${c.description}</p>\` : ''}
            <div class="flex items-center justify-between text-xs text-gray-400 pt-3 border-t border-gray-100">
              \${c.instructor ? \`<span><i class="fas fa-user mr-1"></i>\${c.instructor}</span>\` : '<span></span>'}
              \${c.duration ? \`<span><i class="fas fa-clock mr-1"></i>\${c.duration}</span>\` : ''}
            </div>
          </div>
        \`).join('');
      } catch (e) {
        document.getElementById('courses-grid').innerHTML = '<div class="col-span-3 text-center py-8 text-gray-400">Erreur de chargement</div>';
      }
    }

    async function submitIBPF(e) {
      e.preventDefault();
      const btn = document.getElementById('ibpfBtn');
      btn.innerHTML = '<div class="loading-spinner"></div>Inscription...';
      btn.disabled = true;
      const data = {
        name: document.getElementById('ibpfName').value,
        email: document.getElementById('ibpfEmail').value,
        phone: document.getElementById('ibpfPhone').value,
        address: document.getElementById('ibpfAddress').value,
      };
      try {
        const res = await axios.post('/api/bible-institute/enroll', data);
        document.getElementById('ibpfForm').classList.add('hidden');
        document.getElementById('enrollSuccess').classList.remove('hidden');
        document.getElementById('studentNumber').textContent = res.data.student_number || 'IBPF-000000';
        window.showToast(res.data.message || 'Inscription réussie !', 'success');
      } catch (error) {
        window.showToast('Erreur lors de l\'inscription. Veuillez réessayer.', 'error');
        btn.innerHTML = '<i class="fas fa-graduation-cap"></i>S\'inscrire à l\'Institut Biblique';
        btn.disabled = false;
      }
    }

    loadCourses();
  </script>
  `
  return getLayout('Institut Biblique Parole de Foi', content, 'institut')
}
