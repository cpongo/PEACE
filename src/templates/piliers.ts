import { getLayout } from './layout'

const PILIERS = [
  { num: 1, icon: 'fa-cross', color: 'from-blue-700 to-blue-900', title: 'La Foi', verse: 'Hébreux 11:1', verseText: '"La foi est une ferme assurance des choses qu\'on espère, une démonstration de celles qu\'on ne voit pas."', desc: 'La foi est le fondement de toute vie chrétienne victorieuse. Elle nous connecte à la puissance de Dieu et nous permet de recevoir tout ce que Dieu a promis dans Sa Parole. Sans foi, il est impossible de plaire à Dieu.' },
  { num: 2, icon: 'fa-bible', color: 'from-purple-700 to-purple-900', title: 'La Parole', verse: 'Jean 1:1', verseText: '"Au commencement était la Parole, et la Parole était avec Dieu, et la Parole était Dieu."', desc: 'La Parole de Dieu est la révélation divine pour l\'humanité. Elle est vivante, efficace et plus tranchante qu\'une épée à double tranchant. Nourrie par la Parole, notre vie est transformée.' },
  { num: 3, icon: 'fa-star', color: 'from-yellow-600 to-yellow-800', title: 'Le Surnaturel', verse: 'Jean 14:12', verseText: '"Celui qui croit en moi fera aussi les œuvres que je fais, et il en fera de plus grandes."', desc: 'L\'Église de Dieu opère dans le surnaturel. Les miracles, les guérisons et les délivrances sont la démonstration de la puissance de Dieu qui s\'accomplit aujourd\'hui comme aux temps bibliques.' },
  { num: 4, icon: 'fa-pray', color: 'from-teal-600 to-teal-900', title: 'La Prière', verse: '1 Thessaloniciens 5:17', verseText: '"Priez sans cesse."', desc: 'La prière est la communion avec Dieu. C\'est par elle que nous recevons la direction divine, les victoires et les réponses à nos besoins. La prière est le souffle de l\'âme du chrétien.' },
  { num: 5, icon: 'fa-coins', color: 'from-green-600 to-green-900', title: 'La Prospérité', verse: '3 Jean 1:2', verseText: '"Bien-aimé, je souhaite que tu prospères à tous égards et que tu sois en bonne santé, comme ton âme prospère."', desc: 'Dieu désire la prospérité intégrale de ses enfants — spirituelle, physique et financière. La prospérité biblique est le fruit de l\'obéissance à la Parole de Dieu et du travail diligent.' },
  { num: 6, icon: 'fa-lightbulb', color: 'from-orange-600 to-orange-900', title: 'La Sagesse', verse: 'Proverbes 4:7', verseText: '"Voici le commencement de la sagesse : acquiers la sagesse, et au prix de tout ce que tu possèdes, acquiers l\'intelligence."', desc: 'La sagesse divine est supérieure à toute intelligence humaine. Elle guide nos décisions, résout nos problèmes et nous permet de naviguer victorieusement dans chaque situation de la vie.' },
  { num: 7, icon: 'fa-trophy', color: 'from-red-600 to-red-900', title: 'Le Succès', verse: 'Josué 1:8', verseText: '"Ce livre de la loi ne s\'éloignera point de ta bouche... alors tu auras du succès dans tes entreprises."', desc: 'Le succès n\'est pas un accident mais le résultat de principes bibliques appliqués. En méditant la Parole de Dieu et en l\'obéissant, chaque croyant peut atteindre le succès voulu par Dieu.' },
  { num: 8, icon: 'fa-eye', color: 'from-indigo-600 to-indigo-900', title: 'La Vision', verse: 'Proverbes 29:18', verseText: '"Quand il n\'y a pas de vision, le peuple est sans frein."', desc: 'La vision divine est essentielle pour avancer dans la vie chrétienne. Dieu a une vision spécifique pour chaque croyant et pour Son Église. Recevoir et accomplir cette vision est notre mandat.' },
  { num: 9, icon: 'fa-fire', color: 'from-rose-600 to-rose-900', title: 'La Consécration', verse: 'Romains 12:1', verseText: '"Offrez vos corps comme un sacrifice vivant, saint, agréable à Dieu : ce sera de votre part un culte raisonnable."', desc: 'La consécration est une vie entièrement dédiée à Dieu. C\'est la décision quotidienne de vivre pour Dieu, de Lui obéir et de Lui permettre de nous utiliser pour Sa gloire.' },
  { num: 10, icon: 'fa-heart', color: 'from-pink-600 to-pink-900', title: "L'Amour", verse: '1 Corinthiens 13:13', verseText: '"Maintenant donc ces trois choses demeurent : la foi, l\'espérance, l\'amour ; mais la plus grande, c\'est l\'amour."', desc: 'L\'amour divin — Agapé — est le fondement du ministère chrétien. Aimer Dieu de tout son cœur et aimer son prochain comme soi-même est le commandement suprême de Jésus-Christ.' },
  { num: 11, icon: 'fa-handshake', color: 'from-cyan-600 to-cyan-900', title: 'La Fidélité', verse: 'Matthieu 25:21', verseText: '"C\'est bien, bon et fidèle serviteur ; tu as été fidèle en peu de chose, je t\'établirai sur beaucoup."', desc: 'La fidélité est la marque du caractère chrétien mature. Être fidèle à Dieu, à sa famille, à son église et à ses engagements attire la bénédiction divine et fait avancer dans le plan de Dieu.' },
  { num: 12, icon: 'fa-chart-line', color: 'from-emerald-600 to-emerald-900', title: "La Croissance de l'Église", verse: 'Actes 2:47', verseText: '"Et le Seigneur ajoutait chaque jour à l\'Église ceux qui étaient sauvés."', desc: 'La croissance de l\'Église est l\'objectif ultime du mandat. Chaque croyant est appelé à participer à l\'expansion du Royaume de Dieu en gagnant des âmes, en formant des disciples et en construisant l\'Église.' },
]

export function getPiliersPage(): string {
  const pilierCards = PILIERS.map(p => `
    <div id="pilier-${p.num}" class="bg-white rounded-2xl overflow-hidden shadow-lg card-hover border border-gray-100">
      <div class="bg-gradient-to-r ${p.color} p-6 text-white">
        <div class="flex items-center gap-4">
          <div class="w-14 h-14 bg-white/20 rounded-xl flex items-center justify-center">
            <i class="fas ${p.icon} text-2xl"></i>
          </div>
          <div>
            <div class="text-white/60 text-sm">Pilier ${p.num}</div>
            <div class="text-2xl font-bold">${p.title}</div>
          </div>
        </div>
      </div>
      <div class="p-6">
        <div class="bg-blue-50 border-l-4 border-blue-700 rounded-r-lg p-4 mb-4">
          <div class="text-blue-700 font-semibold text-sm mb-1"><i class="fas fa-book mr-1"></i>${p.verse}</div>
          <p class="text-blue-800 text-sm italic">${p.verseText}</p>
        </div>
        <p class="text-gray-600 text-sm leading-relaxed">${p.desc}</p>
        <a href="/sermons?pilier=${encodeURIComponent(p.title)}" class="inline-block mt-4 text-sm font-medium text-blue-700 hover:text-gold transition">
          <i class="fas fa-video mr-1"></i>Enseignements sur ${p.title} →
        </a>
      </div>
    </div>
  `).join('')

  const content = `
  <!-- HERO -->
  <section class="hero-gradient text-white py-20">
    <div class="max-w-4xl mx-auto px-4 text-center">
      <div class="w-20 h-20 gold-gradient rounded-full flex items-center justify-center mx-auto mb-6">
        <i class="fas fa-columns text-white text-3xl"></i>
      </div>
      <h1 class="text-5xl font-bold mb-4">Les 12 Piliers</h1>
      <p class="text-xl text-gray-300 mb-6">Les fondements doctrinaux de la Chapelle de Vainqueur</p>
      <div class="w-24 h-1 gold-gradient mx-auto rounded"></div>
    </div>
  </section>

  <!-- INTRODUCTION -->
  <section class="py-12 bg-white">
    <div class="max-w-4xl mx-auto px-4 text-center">
      <p class="text-gray-600 text-lg leading-relaxed">
        Les 12 piliers doctrinaux constituent le fondement théologique et pratique de notre église. 
        Chaque pilier représente une vérité biblique fondamentale que nous enseignons, pratiquons et vivons au quotidien.
        Ensemble, ils forment le cadre complet d'une vie chrétienne victorieuse.
      </p>
    </div>
  </section>

  <!-- NAVIGATION RAPIDE -->
  <section class="py-6 bg-gray-50 sticky top-16 z-40 shadow">
    <div class="max-w-7xl mx-auto px-4">
      <div class="flex gap-2 overflow-x-auto scrollbar-hidden pb-1">
        ${PILIERS.map(p => `
          <a href="#pilier-${p.num}" class="flex-shrink-0 bg-white border border-gray-200 rounded-full px-4 py-2 text-sm font-medium text-gray-700 hover:bg-royal hover:text-white hover:border-royal transition whitespace-nowrap">
            ${p.num}. ${p.title}
          </a>
        `).join('')}
      </div>
    </div>
  </section>

  <!-- PILIERS GRID -->
  <section class="py-16 bg-gray-50">
    <div class="max-w-7xl mx-auto px-4">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        ${pilierCards}
      </div>
    </div>
  </section>

  <!-- APPEL À L'ACTION -->
  <section class="py-16 bg-royal text-white">
    <div class="max-w-4xl mx-auto px-4 text-center">
      <h2 class="text-3xl font-bold mb-4">Approfondissez votre Connaissance</h2>
      <p class="text-gray-300 mb-8">Inscrivez-vous à l'Institut Biblique Parole de Foi pour étudier en profondeur chacun des 12 piliers</p>
      <div class="flex flex-wrap justify-center gap-4">
        <a href="/institut-biblique" class="bg-gold text-white px-8 py-3 rounded-full font-bold hover:opacity-90 transition">
          <i class="fas fa-graduation-cap mr-2"></i>Institut Biblique
        </a>
        <a href="/sermons" class="border-2 border-white text-white px-8 py-3 rounded-full font-bold hover:bg-white hover:text-royal transition">
          <i class="fas fa-video mr-2"></i>Voir les Sermons
        </a>
      </div>
    </div>
  </section>
  `
  return getLayout('Les 12 Piliers', content, 'piliers')
}
