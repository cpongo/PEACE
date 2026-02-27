import { getLayout } from './layout'

export function getDonsPage(): string {
  const content = `
  <section class="hero-gradient text-white py-20">
    <div class="max-w-4xl mx-auto px-4 text-center">
      <div class="w-20 h-20 gold-gradient rounded-full flex items-center justify-center mx-auto mb-6">
        <i class="fas fa-hand-holding-heart text-white text-3xl"></i>
      </div>
      <h1 class="text-5xl font-bold mb-4">Dons & Offrandes</h1>
      <p class="text-xl text-gray-300">Soutenir l'expansion du Royaume de Dieu</p>
    </div>
  </section>

  <!-- POURQUOI DONNER -->
  <section class="py-16 bg-white">
    <div class="max-w-6xl mx-auto px-4">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div>
          <div class="text-gold font-semibold text-sm uppercase tracking-wider mb-2">Partenariat</div>
          <h2 class="text-3xl font-bold text-gray-800 mb-6">Donner, c'est Investir dans l'Éternel</h2>
          <div class="space-y-4 text-gray-600 leading-relaxed">
            <p>La Bible enseigne clairement que la générosité est un principe spirituel qui libère la bénédiction de Dieu dans la vie du donateur. En donnant, vous participez directement à l'accomplissement du mandat de libérer les hommes de toutes formes d'oppression.</p>
            <p>Vos dons permettent de financer les programmes spirituels, éducatifs et sociaux de notre église, d'étendre le ministère et de former la prochaine génération de leaders.</p>
          </div>
          <div class="mt-6 space-y-3">
            <div class="flex items-center gap-3 text-gray-600">
              <i class="fas fa-check-circle text-green-600 text-xl flex-shrink-0"></i>
              <span>Soutenir les cultes et programmes spirituels</span>
            </div>
            <div class="flex items-center gap-3 text-gray-600">
              <i class="fas fa-check-circle text-green-600 text-xl flex-shrink-0"></i>
              <span>Financer les bourses d'études dans nos écoles</span>
            </div>
            <div class="flex items-center gap-3 text-gray-600">
              <i class="fas fa-check-circle text-green-600 text-xl flex-shrink-0"></i>
              <span>Développer l'Institut Biblique Parole de Foi</span>
            </div>
            <div class="flex items-center gap-3 text-gray-600">
              <i class="fas fa-check-circle text-green-600 text-xl flex-shrink-0"></i>
              <span>Soutenir les projets d'action sociale à Limete</span>
            </div>
          </div>
        </div>
        <div class="bg-royal text-white rounded-2xl p-8">
          <h3 class="text-xl font-bold text-gold mb-6 text-center"><i class="fas fa-quote-left mr-2"></i>Parole de Foi</h3>
          <div class="space-y-4">
            <blockquote class="bg-white/10 rounded-xl p-4 text-sm italic">
              "Donnez, et il vous sera donné : on versera dans votre sein une bonne mesure, pressée, secouée et qui déborde..."
              <footer class="text-gold mt-2 text-xs font-semibold">— Luc 6:38</footer>
            </blockquote>
            <blockquote class="bg-white/10 rounded-xl p-4 text-sm italic">
              "Celui qui sème peu moissonnera peu, et celui qui sème abondamment moissonnera abondamment."
              <footer class="text-gold mt-2 text-xs font-semibold">— 2 Corinthiens 9:6</footer>
            </blockquote>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- FORMULAIRE DE DON -->
  <section class="py-16 bg-gray-50">
    <div class="max-w-2xl mx-auto px-4">
      <div class="text-center mb-10">
        <h2 class="text-3xl font-bold text-gray-800 mb-2">Faire un Don</h2>
        <p class="text-gray-500">Choisissez votre montant et méthode de paiement</p>
      </div>

      <div class="bg-white rounded-2xl shadow-xl p-8">
        <!-- Montants rapides -->
        <div class="mb-6">
          <label class="block text-sm font-medium text-gray-700 mb-3">Montant rapide</label>
          <div class="grid grid-cols-4 gap-3">
            <button onclick="setAmount(5)" class="amount-btn border-2 border-gray-200 rounded-xl py-3 text-center font-bold hover:border-gold hover:bg-gold/5 transition">$5</button>
            <button onclick="setAmount(10)" class="amount-btn border-2 border-gray-200 rounded-xl py-3 text-center font-bold hover:border-gold hover:bg-gold/5 transition">$10</button>
            <button onclick="setAmount(25)" class="amount-btn border-2 border-gray-200 rounded-xl py-3 text-center font-bold hover:border-gold hover:bg-gold/5 transition">$25</button>
            <button onclick="setAmount(50)" class="amount-btn border-2 border-gray-200 rounded-xl py-3 text-center font-bold hover:border-gold hover:bg-gold/5 transition">$50</button>
            <button onclick="setAmount(100)" class="amount-btn border-2 border-gray-200 rounded-xl py-3 text-center font-bold hover:border-gold hover:bg-gold/5 transition">$100</button>
            <button onclick="setAmount(200)" class="amount-btn border-2 border-gray-200 rounded-xl py-3 text-center font-bold hover:border-gold hover:bg-gold/5 transition">$200</button>
            <button onclick="setAmount(500)" class="amount-btn border-2 border-gray-200 rounded-xl py-3 text-center font-bold hover:border-gold hover:bg-gold/5 transition">$500</button>
            <div class="border-2 border-gray-200 rounded-xl overflow-hidden">
              <input type="number" id="customAmount" placeholder="Autre" min="1" class="w-full h-full px-2 py-2 text-center text-sm focus:outline-none" oninput="setCustomAmount(this.value)">
            </div>
          </div>
        </div>

        <form id="donationForm" onsubmit="submitDonation(event)" class="space-y-5">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Montant sélectionné</label>
            <div class="relative">
              <span class="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 font-bold">$</span>
              <input type="number" id="donationAmount" required placeholder="0.00" min="1" class="w-full border-2 border-gold rounded-xl pl-8 pr-4 py-3 font-bold text-xl focus:outline-none focus:ring-2 focus:ring-gold">
            </div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Votre nom (optionnel)</label>
              <input type="text" id="donorName" placeholder="Anonyme" class="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gold">
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Email (optionnel)</label>
              <input type="email" id="donorEmail" placeholder="votre@email.com" class="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gold">
            </div>
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Destination du don</label>
            <select id="donationPurpose" class="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gold">
              <option value="general">Fonds Général du Ministère</option>
              <option value="education">Mission Éducation</option>
              <option value="institut">Institut Biblique Parole de Foi</option>
              <option value="construction">Projet de Construction</option>
              <option value="mission">Œuvres Missionnaires</option>
              <option value="social">Action Sociale</option>
            </select>
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-3">Méthode de paiement</label>
            <div class="grid grid-cols-2 gap-3">
              <label class="flex items-center gap-3 p-3 border-2 border-gray-200 rounded-xl cursor-pointer hover:border-gold transition">
                <input type="radio" name="paymentMethod" value="mobile_money" checked class="text-gold"> 
                <div><div class="font-medium text-sm">Mobile Money</div><div class="text-xs text-gray-500">M-Pesa, Orange Money</div></div>
              </label>
              <label class="flex items-center gap-3 p-3 border-2 border-gray-200 rounded-xl cursor-pointer hover:border-gold transition">
                <input type="radio" name="paymentMethod" value="bank_transfer" class="text-gold">
                <div><div class="font-medium text-sm">Virement Bancaire</div><div class="text-xs text-gray-500">Transfert bancaire</div></div>
              </label>
              <label class="flex items-center gap-3 p-3 border-2 border-gray-200 rounded-xl cursor-pointer hover:border-gold transition">
                <input type="radio" name="paymentMethod" value="cash" class="text-gold">
                <div><div class="font-medium text-sm">Espèces</div><div class="text-xs text-gray-500">En personne à l'église</div></div>
              </label>
              <label class="flex items-center gap-3 p-3 border-2 border-gray-200 rounded-xl cursor-pointer hover:border-gold transition">
                <input type="radio" name="paymentMethod" value="western_union" class="text-gold">
                <div><div class="font-medium text-sm">Western Union</div><div class="text-xs text-gray-500">Transfert international</div></div>
              </label>
            </div>
          </div>

          <button type="submit" id="donateBtn" class="w-full bg-gradient-to-r from-yellow-600 to-yellow-700 text-white py-4 rounded-xl font-bold text-lg hover:opacity-90 transition flex items-center justify-center gap-2 shadow-lg">
            <i class="fas fa-heart"></i>Donner maintenant — Que Dieu vous bénisse !
          </button>
        </form>
      </div>
    </div>
  </section>

  <!-- CONFIRMATION DON -->
  <div id="donationSuccess" class="fixed inset-0 modal-bg z-50 hidden items-center justify-center p-4">
    <div class="bg-white rounded-2xl max-w-md w-full p-8 text-center shadow-2xl">
      <div class="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
        <i class="fas fa-check-circle text-green-600 text-4xl"></i>
      </div>
      <h2 class="text-2xl font-bold text-gray-800 mb-3">Don Enregistré !</h2>
      <p class="text-gray-600 mb-2">Référence : <strong id="donationRef" class="text-royal"></strong></p>
      <p class="text-gray-500 text-sm mb-6">Que le Seigneur vous rende au centuple ce que vous avez donné. Nous vous contacterons pour les instructions de paiement.</p>
      <blockquote class="bg-gold/10 rounded-xl p-4 text-sm italic text-gray-600 mb-6">
        "Donnez, et il vous sera donné : on versera dans votre sein une bonne mesure, pressée, secouée et qui déborde"
        <footer class="text-gold font-semibold mt-1">— Luc 6:38</footer>
      </blockquote>
      <button onclick="closeDonationModal()" class="bg-royal text-white px-8 py-3 rounded-xl font-medium hover:bg-blue-900 transition">
        Fermer
      </button>
    </div>
  </div>

  <script>
    function setAmount(amount) {
      document.getElementById('donationAmount').value = amount;
      document.getElementById('customAmount').value = '';
      document.querySelectorAll('.amount-btn').forEach(b => b.classList.remove('border-gold','bg-gold/5'));
    }

    function setCustomAmount(val) {
      document.getElementById('donationAmount').value = val;
      document.querySelectorAll('.amount-btn').forEach(b => b.classList.remove('border-gold','bg-gold/5'));
    }

    async function submitDonation(e) {
      e.preventDefault();
      const btn = document.getElementById('donateBtn');
      btn.innerHTML = '<div class="loading-spinner"></div>Traitement...';
      btn.disabled = true;
      const paymentMethod = document.querySelector('input[name="paymentMethod"]:checked')?.value;
      const data = {
        donor_name: document.getElementById('donorName').value || 'Anonyme',
        donor_email: document.getElementById('donorEmail').value,
        amount: parseFloat(document.getElementById('donationAmount').value),
        currency: 'USD',
        payment_method: paymentMethod,
        purpose: document.getElementById('donationPurpose').value,
      };
      try {
        const res = await axios.post('/api/donations', data);
        document.getElementById('donationRef').textContent = res.data.transaction_id;
        document.getElementById('donationSuccess').classList.remove('hidden');
        document.getElementById('donationSuccess').classList.add('flex');
        document.getElementById('donationForm').reset();
      } catch (error) {
        window.showToast('Erreur lors de l\'enregistrement. Réessayez.', 'error');
      } finally {
        btn.innerHTML = '<i class="fas fa-heart"></i>Donner maintenant — Que Dieu vous bénisse !';
        btn.disabled = false;
      }
    }

    function closeDonationModal() {
      document.getElementById('donationSuccess').classList.add('hidden');
      document.getElementById('donationSuccess').classList.remove('flex');
    }
  </script>
  `
  return getLayout('Dons & Offrandes', content, 'dons')
}
