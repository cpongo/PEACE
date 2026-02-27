import { getLayout } from './layout'

export function getProgrammesPage(): string {
  const content = `
  <!-- HERO -->
  <section class="hero-gradient text-white py-20">
    <div class="max-w-4xl mx-auto px-4 text-center">
      <div class="w-20 h-20 gold-gradient rounded-full flex items-center justify-center mx-auto mb-6">
        <i class="fas fa-calendar-alt text-white text-3xl"></i>
      </div>
      <h1 class="text-5xl font-bold mb-4">Nos Programmes</h1>
      <p class="text-xl text-gray-300">Rejoignez-nous pour nos cultes et activités</p>
    </div>
  </section>

  <!-- DIMANCHE -->
  <section class="py-16 bg-white">
    <div class="max-w-6xl mx-auto px-4">
      <div class="flex items-center gap-4 mb-8">
        <div class="w-12 h-12 bg-royal text-white rounded-xl flex items-center justify-center">
          <i class="fas fa-sun text-xl"></i>
        </div>
        <div>
          <h2 class="text-3xl font-bold text-gray-800">Dimanche</h2>
          <p class="text-gray-500">Trois cultes pour vous accueillir</p>
        </div>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div class="rounded-2xl overflow-hidden shadow-lg border-2 border-gray-100 card-hover">
          <div class="bg-gradient-to-br from-blue-900 to-blue-700 p-8 text-white text-center">
            <div class="text-6xl font-bold text-gold/80 mb-2">1<sup>er</sup></div>
            <div class="text-3xl font-bold">06h30</div>
            <div class="text-gray-300 text-sm mt-1">à 08h00</div>
          </div>
          <div class="p-6 bg-white">
            <div class="flex items-center gap-2 mb-3">
              <i class="fas fa-language text-royal"></i>
              <span class="font-medium text-gray-700">Anglais & Français</span>
            </div>
            <p class="text-gray-500 text-sm">Premier culte matinal de louange, d'adoration et d'enseignement de la Parole.</p>
            <div class="mt-4 pt-4 border-t border-gray-100">
              <div class="flex items-center gap-2 text-sm text-gray-500">
                <i class="fas fa-map-marker-alt text-gold"></i>
                <span>Limete, Kinshasa</span>
              </div>
            </div>
          </div>
        </div>

        <div class="rounded-2xl overflow-hidden shadow-xl border-2 border-gold card-hover transform scale-105">
          <div class="bg-gradient-to-br from-yellow-600 to-yellow-800 p-8 text-white text-center relative">
            <div class="absolute top-3 right-3 bg-white text-yellow-600 text-xs font-bold px-2 py-1 rounded-full">PRINCIPAL</div>
            <div class="text-6xl font-bold text-white/80 mb-2">2<sup>e</sup></div>
            <div class="text-3xl font-bold">08h30</div>
            <div class="text-yellow-100 text-sm mt-1">à 10h00</div>
          </div>
          <div class="p-6 bg-white">
            <div class="flex items-center gap-2 mb-3">
              <i class="fas fa-language text-yellow-600"></i>
              <span class="font-medium text-gray-700">Anglais & Lingala</span>
            </div>
            <p class="text-gray-500 text-sm">Culte principal avec message fort, louange puissante et temps de ministère.</p>
            <div class="mt-4 pt-4 border-t border-gray-100">
              <div class="flex items-center gap-2 text-sm text-gray-500">
                <i class="fas fa-map-marker-alt text-gold"></i>
                <span>Limete, Kinshasa</span>
              </div>
            </div>
          </div>
        </div>

        <div class="rounded-2xl overflow-hidden shadow-lg border-2 border-gray-100 card-hover">
          <div class="bg-gradient-to-br from-blue-900 to-blue-700 p-8 text-white text-center">
            <div class="text-6xl font-bold text-gold/80 mb-2">3<sup>e</sup></div>
            <div class="text-3xl font-bold">10h30</div>
            <div class="text-gray-300 text-sm mt-1">à 12h30</div>
          </div>
          <div class="p-6 bg-white">
            <div class="flex items-center gap-2 mb-3">
              <i class="fas fa-language text-royal"></i>
              <span class="font-medium text-gray-700">Anglais & Lingala</span>
            </div>
            <p class="text-gray-500 text-sm">Troisième culte du matin pour accueillir encore plus de fidèles et visiteurs.</p>
            <div class="mt-4 pt-4 border-t border-gray-100">
              <div class="flex items-center gap-2 text-sm text-gray-500">
                <i class="fas fa-map-marker-alt text-gold"></i>
                <span>Limete, Kinshasa</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- SEMAINE -->
  <section class="py-16 bg-gray-50">
    <div class="max-w-6xl mx-auto px-4">
      <h2 class="text-3xl font-bold text-gray-800 mb-8">Activités de la Semaine</h2>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <!-- Heure Alliance -->
        <div class="bg-white rounded-2xl overflow-hidden shadow card-hover">
          <div class="bg-gradient-to-r from-teal-700 to-teal-900 p-6 text-white">
            <div class="flex items-center gap-4">
              <div class="w-16 h-16 bg-white/20 rounded-xl flex items-center justify-center">
                <i class="fas fa-pray text-3xl"></i>
              </div>
              <div>
                <h3 class="text-2xl font-bold">Heure d'Alliance de Prière</h3>
                <div class="text-teal-200 text-sm">Lundi au Samedi</div>
              </div>
            </div>
          </div>
          <div class="p-6">
            <div class="flex items-center gap-3 mb-4">
              <div class="w-10 h-10 bg-teal-100 text-teal-700 rounded-full flex items-center justify-center">
                <i class="fas fa-clock"></i>
              </div>
              <div>
                <div class="font-bold text-gray-800 text-xl">06h00 – 07h00</div>
                <div class="text-gray-500 text-sm">Chaque matin du lundi au samedi</div>
              </div>
            </div>
            <div class="flex items-center gap-2 mb-4 text-gray-600 text-sm">
              <i class="fas fa-language text-teal-600"></i>
              <span>Français & Lingala</span>
            </div>
            <p class="text-gray-500 text-sm leading-relaxed">Moment de communion avec Dieu, d'intercession et de déclarations de foi pour commencer chaque journée dans la victoire.</p>
            <div class="mt-4 grid grid-cols-2 gap-3 text-sm">
              <div class="bg-teal-50 rounded-lg p-3 text-center">
                <div class="text-teal-700 font-bold">6 jours</div>
                <div class="text-gray-500 text-xs">par semaine</div>
              </div>
              <div class="bg-teal-50 rounded-lg p-3 text-center">
                <div class="text-teal-700 font-bold">60 min</div>
                <div class="text-gray-500 text-xs">de prière</div>
              </div>
            </div>
          </div>
        </div>

        <!-- Culte Mi-Semaine -->
        <div class="bg-white rounded-2xl overflow-hidden shadow card-hover">
          <div class="bg-gradient-to-r from-orange-600 to-red-700 p-6 text-white">
            <div class="flex items-center gap-4">
              <div class="w-16 h-16 bg-white/20 rounded-xl flex items-center justify-center">
                <i class="fas fa-fire text-3xl"></i>
              </div>
              <div>
                <h3 class="text-2xl font-bold">Culte de Mi-Semaine</h3>
                <div class="text-orange-200 text-sm">Chaque Mercredi</div>
              </div>
            </div>
          </div>
          <div class="p-6">
            <div class="flex items-center gap-3 mb-4">
              <div class="w-10 h-10 bg-orange-100 text-orange-700 rounded-full flex items-center justify-center">
                <i class="fas fa-clock"></i>
              </div>
              <div>
                <div class="font-bold text-gray-800 text-xl">17h00 – 19h00</div>
                <div class="text-gray-500 text-sm">Tous les mercredis soir</div>
              </div>
            </div>
            <div class="flex items-center gap-2 mb-4 text-gray-600 text-sm">
              <i class="fas fa-language text-orange-600"></i>
              <span>Français & Lingala</span>
            </div>
            <p class="text-gray-500 text-sm leading-relaxed">Culte puissant en milieu de semaine pour recharger votre foi, recevoir un enseignement profond et maintenir votre ferveur spirituelle.</p>
            <div class="mt-4 grid grid-cols-2 gap-3 text-sm">
              <div class="bg-orange-50 rounded-lg p-3 text-center">
                <div class="text-orange-700 font-bold">Mercredi</div>
                <div class="text-gray-500 text-xs">chaque semaine</div>
              </div>
              <div class="bg-orange-50 rounded-lg p-3 text-center">
                <div class="text-orange-700 font-bold">120 min</div>
                <div class="text-gray-500 text-xs">d'enseignement</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- CALENDRIER HEBDOMADAIRE -->
  <section class="py-16 bg-white">
    <div class="max-w-4xl mx-auto px-4">
      <h2 class="text-3xl font-bold text-gray-800 mb-8 text-center">Calendrier Hebdomadaire</h2>
      <div class="space-y-2">
        ${[
          { day: 'Dimanche', events: [
            { time: '06h30–08h00', label: '1er Culte', lang: 'Anglais & Français', color: 'bg-blue-100 text-blue-800' },
            { time: '08h30–10h00', label: '2e Culte', lang: 'Anglais & Lingala', color: 'bg-yellow-100 text-yellow-800' },
            { time: '10h30–12h30', label: '3e Culte', lang: 'Anglais & Lingala', color: 'bg-blue-100 text-blue-800' },
          ]},
          { day: 'Lundi', events: [{ time: '06h00–07h00', label: "Heure d'Alliance", lang: 'Français & Lingala', color: 'bg-teal-100 text-teal-800' }]},
          { day: 'Mardi', events: [{ time: '06h00–07h00', label: "Heure d'Alliance", lang: 'Français & Lingala', color: 'bg-teal-100 text-teal-800' }]},
          { day: 'Mercredi', events: [
            { time: '06h00–07h00', label: "Heure d'Alliance", lang: 'Français & Lingala', color: 'bg-teal-100 text-teal-800' },
            { time: '17h00–19h00', label: 'Culte de Mi-Semaine', lang: 'Français & Lingala', color: 'bg-orange-100 text-orange-800' },
          ]},
          { day: 'Jeudi', events: [{ time: '06h00–07h00', label: "Heure d'Alliance", lang: 'Français & Lingala', color: 'bg-teal-100 text-teal-800' }]},
          { day: 'Vendredi', events: [{ time: '06h00–07h00', label: "Heure d'Alliance", lang: 'Français & Lingala', color: 'bg-teal-100 text-teal-800' }]},
          { day: 'Samedi', events: [{ time: '06h00–07h00', label: "Heure d'Alliance", lang: 'Français & Lingala', color: 'bg-teal-100 text-teal-800' }]},
        ].map(d => `
          <div class="flex gap-4 p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition">
            <div class="w-28 flex-shrink-0 font-bold text-gray-700 flex items-center">${d.day}</div>
            <div class="flex flex-wrap gap-2">
              ${d.events.map(e => `
                <div class="flex items-center gap-2 ${e.color} rounded-lg px-3 py-2 text-sm">
                  <span class="font-medium">${e.time}</span>
                  <span class="font-bold">${e.label}</span>
                  <span class="text-xs opacity-70">(${e.lang})</span>
                </div>
              `).join('')}
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  </section>

  <!-- CTA -->
  <section class="py-16 bg-royal text-white">
    <div class="max-w-4xl mx-auto px-4 text-center">
      <h2 class="text-3xl font-bold mb-4">Rejoignez-nous !</h2>
      <p class="text-gray-300 mb-8">Venez vivre une expérience spirituelle transformatrice. Vous êtes les bienvenus dans notre famille.</p>
      <div class="flex flex-wrap justify-center gap-4">
        <a href="/actualites" class="bg-gold text-white px-8 py-3 rounded-full font-bold hover:opacity-90 transition">
          <i class="fas fa-calendar-check mr-2"></i>Événements à venir
        </a>
        <a href="/dons" class="border-2 border-white text-white px-8 py-3 rounded-full font-bold hover:bg-white hover:text-royal transition">
          <i class="fas fa-heart mr-2"></i>Soutenir le ministère
        </a>
      </div>
    </div>
  </section>
  `
  return getLayout('Programmes', content, 'programmes')
}
