import { getLayout } from './layout'

export function getEducationPage(): string {
  const content = `
  <section class="hero-gradient text-white py-20">
    <div class="max-w-4xl mx-auto px-4 text-center">
      <div class="w-20 h-20 gold-gradient rounded-full flex items-center justify-center mx-auto mb-6">
        <i class="fas fa-school text-white text-3xl"></i>
      </div>
      <h1 class="text-5xl font-bold mb-4">Mission Éducation</h1>
      <p class="text-xl text-gray-300">Excellence académique avec des valeurs chrétiennes</p>
    </div>
  </section>

  <!-- VISION ÉDUCATIVE -->
  <section class="py-16 bg-white">
    <div class="max-w-6xl mx-auto px-4">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div>
          <div class="text-gold font-semibold text-sm uppercase tracking-wider mb-2">Notre Approche</div>
          <h2 class="text-3xl font-bold text-gray-800 mb-6">Vision Éducative</h2>
          <div class="space-y-4 text-gray-600 leading-relaxed">
            <p>La Chapelle de Vainqueur Internationale Limete croit que l'éducation est un instrument puissant pour transformer les individus et les communautés. Nos établissements scolaires sont fondés sur la conviction que l'excellence académique et la formation chrétienne ne s'excluent pas — au contraire, elles se renforcent mutuellement.</p>
            <p>Chaque étudiant est traité comme un individu unique créé à l'image de Dieu, avec un potentiel illimité à développer.</p>
          </div>
          <div class="grid grid-cols-2 gap-4 mt-6">
            <div class="bg-green-50 rounded-xl p-4 text-center">
              <div class="text-3xl font-bold text-green-700">3</div>
              <div class="text-gray-500 text-sm">Établissements</div>
            </div>
            <div class="bg-blue-50 rounded-xl p-4 text-center">
              <div class="text-3xl font-bold text-royal">100%</div>
              <div class="text-gray-500 text-sm">Formation chrétienne</div>
            </div>
          </div>
        </div>
        <div class="grid grid-cols-1 gap-4">
          <div class="flex gap-4 p-4 bg-green-50 rounded-xl border-l-4 border-green-600">
            <div class="w-10 h-10 bg-green-700 text-white rounded-lg flex items-center justify-center flex-shrink-0"><i class="fas fa-star"></i></div>
            <div><h4 class="font-bold text-gray-800">Excellence Académique</h4><p class="text-gray-500 text-sm">Des programmes rigoureux alignés aux standards nationaux et internationaux</p></div>
          </div>
          <div class="flex gap-4 p-4 bg-blue-50 rounded-xl border-l-4 border-royal">
            <div class="w-10 h-10 bg-royal text-white rounded-lg flex items-center justify-center flex-shrink-0"><i class="fas fa-bible"></i></div>
            <div><h4 class="font-bold text-gray-800">Formation Chrétienne</h4><p class="text-gray-500 text-sm">Intégration des valeurs bibliques dans tous les aspects de l'apprentissage</p></div>
          </div>
          <div class="flex gap-4 p-4 bg-purple-50 rounded-xl border-l-4 border-purple-600">
            <div class="w-10 h-10 bg-purple-700 text-white rounded-lg flex items-center justify-center flex-shrink-0"><i class="fas fa-users"></i></div>
            <div><h4 class="font-bold text-gray-800">Leadership des Jeunes</h4><p class="text-gray-500 text-sm">Formation de la prochaine génération de leaders pour l'Église et la société</p></div>
          </div>
          <div class="flex gap-4 p-4 bg-yellow-50 rounded-xl border-l-4 border-gold">
            <div class="w-10 h-10 bg-gold text-white rounded-lg flex items-center justify-center flex-shrink-0"><i class="fas fa-hand-holding-heart"></i></div>
            <div><h4 class="font-bold text-gray-800">Soutien Familial</h4><p class="text-gray-500 text-sm">Partenariat étroit avec les parents pour un suivi complet de chaque enfant</p></div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- NOS ÉCOLES -->
  <section class="py-16 bg-gray-50">
    <div class="max-w-6xl mx-auto px-4">
      <div class="text-center mb-12">
        <h2 class="text-3xl font-bold text-gray-800 mb-2">Nos Établissements</h2>
        <p class="text-gray-500">Des écoles d'excellence au cœur de Limete</p>
      </div>
      <div id="schools-container" class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div class="col-span-3 text-center py-8"><div class="loading-spinner mx-auto mb-3"></div>Chargement...</div>
      </div>
    </div>
  </section>

  <!-- FORMULAIRE D'INSCRIPTION -->
  <section class="py-16 bg-white" id="inscription">
    <div class="max-w-4xl mx-auto px-4">
      <div class="text-center mb-10">
        <h2 class="text-3xl font-bold text-gray-800 mb-2">Inscription en Ligne</h2>
        <p class="text-gray-500">Remplissez ce formulaire pour soumettre une demande d'inscription</p>
      </div>
      <div class="bg-white shadow-xl rounded-2xl p-8">
        <form id="enrollForm" onsubmit="submitEnrollment(event)" class="space-y-6">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">École *</label>
              <select id="schoolSelect" required class="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-royal">
                <option value="">-- Sélectionner une école --</option>
                <option value="1">École Primaire Parole de Foi</option>
                <option value="2">Collège Parole de Foi</option>
                <option value="3">Lycée Parole de Foi</option>
              </select>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Nom de l'élève *</label>
              <input type="text" id="studentName" required placeholder="Nom complet" class="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-royal">
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Email de l'élève *</label>
              <input type="email" id="studentEmail" required placeholder="email@example.com" class="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-royal">
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Téléphone de l'élève</label>
              <input type="tel" id="studentPhone" placeholder="+243..." class="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-royal">
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Nom du parent/tuteur</label>
              <input type="text" id="parentName" placeholder="Nom du parent" class="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-royal">
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Téléphone du parent</label>
              <input type="tel" id="parentPhone" placeholder="+243..." class="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-royal">
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Date de naissance</label>
              <input type="date" id="dob" class="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-royal">
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Adresse</label>
              <input type="text" id="address" placeholder="Adresse complète" class="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-royal">
            </div>
          </div>
          <div class="flex gap-4 pt-4">
            <button type="submit" id="submitBtn" class="flex-1 bg-royal text-white py-3 rounded-xl font-bold hover:bg-blue-900 transition flex items-center justify-center gap-2">
              <i class="fas fa-paper-plane"></i>Soumettre la demande
            </button>
            <button type="reset" class="px-8 border-2 border-gray-200 text-gray-600 py-3 rounded-xl font-medium hover:bg-gray-50 transition">
              Réinitialiser
            </button>
          </div>
        </form>
      </div>
    </div>
  </section>

  <script>
    async function loadSchools() {
      try {
        const res = await axios.get('/api/schools');
        const schools = res.data.data || [];
        const container = document.getElementById('schools-container');
        const colors = ['from-green-700 to-green-900','from-blue-700 to-blue-900','from-purple-700 to-purple-900'];
        const icons = ['fa-child','fa-user-graduate','fa-university'];
        if (schools.length === 0) {
          container.innerHTML = '<div class="col-span-3 text-center py-8 text-gray-400">Aucune école disponible</div>';
          return;
        }
        container.innerHTML = schools.map((s, i) => \`
          <div class="bg-white rounded-2xl overflow-hidden shadow-lg card-hover border border-gray-100">
            <div class="bg-gradient-to-r \${colors[i % colors.length]} p-8 text-white text-center">
              <div class="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <i class="fas \${icons[i % icons.length]} text-3xl"></i>
              </div>
              <h3 class="text-xl font-bold">\${s.name}</h3>
              <div class="text-white/70 text-sm mt-1">\${s.level}</div>
            </div>
            <div class="p-6">
              <p class="text-gray-600 text-sm mb-4">\${s.description || ''}</p>
              \${s.director_name ? \`<div class="text-sm text-gray-500 mb-2"><i class="fas fa-user-tie mr-2 text-royal"></i>\${s.director_name}</div>\` : ''}
              \${s.phone ? \`<div class="text-sm text-gray-500 mb-2"><i class="fas fa-phone mr-2 text-green-600"></i>\${s.phone}</div>\` : ''}
              <div class="text-sm text-gray-500 mb-4"><i class="fas fa-map-marker-alt mr-2 text-gold"></i>\${s.address || 'Limete, Kinshasa'}</div>
              \${s.programs_count ? \`<div class="bg-blue-50 rounded-lg p-2 text-center text-sm text-blue-700 font-medium mb-4">\${s.programs_count} programmes académiques</div>\` : ''}
              <a href="#inscription" class="block text-center bg-royal text-white py-2 rounded-lg text-sm font-medium hover:bg-blue-900 transition">
                <i class="fas fa-edit mr-1"></i>S'inscrire
              </a>
            </div>
          </div>
        \`).join('');
      } catch (e) {
        document.getElementById('schools-container').innerHTML = '<div class="col-span-3 text-center py-8 text-red-400">Erreur de chargement</div>';
      }
    }

    async function submitEnrollment(e) {
      e.preventDefault();
      const btn = document.getElementById('submitBtn');
      btn.innerHTML = '<div class="loading-spinner"></div>Envoi...';
      btn.disabled = true;
      const schoolId = document.getElementById('schoolSelect').value;
      const data = {
        student_name: document.getElementById('studentName').value,
        student_email: document.getElementById('studentEmail').value,
        student_phone: document.getElementById('studentPhone').value,
        parent_name: document.getElementById('parentName').value,
        parent_phone: document.getElementById('parentPhone').value,
        date_of_birth: document.getElementById('dob').value,
        address: document.getElementById('address').value,
      };
      try {
        const res = await axios.post(\`/api/schools/\${schoolId}/apply\`, data);
        window.showToast(res.data.message || 'Inscription soumise avec succès !', 'success');
        document.getElementById('enrollForm').reset();
      } catch (error) {
        window.showToast('Erreur lors de la soumission. Veuillez réessayer.', 'error');
      } finally {
        btn.innerHTML = '<i class="fas fa-paper-plane"></i>Soumettre la demande';
        btn.disabled = false;
      }
    }

    loadSchools();
  </script>
  `
  return getLayout('Mission Éducation', content, 'education')
}
