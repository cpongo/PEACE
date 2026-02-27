import { getLayout } from './layout'

export function getMandatPage(): string {
  const content = `
  <!-- HERO -->
  <section class="hero-gradient text-white py-20">
    <div class="max-w-4xl mx-auto px-4 text-center">
      <div class="w-20 h-20 gold-gradient rounded-full flex items-center justify-center mx-auto mb-6">
        <i class="fas fa-scroll text-white text-3xl"></i>
      </div>
      <h1 class="text-5xl font-bold mb-4">Le Mandat</h1>
      <p class="text-xl text-gray-300 mb-6">La commission prophétique confiée à David Oyedepo</p>
      <div class="w-24 h-1 gold-gradient mx-auto rounded"></div>
    </div>
  </section>

  <!-- LA COMMISSION -->
  <section class="py-16 bg-white">
    <div class="max-w-6xl mx-auto px-4">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div>
          <div class="text-gold font-semibold text-sm uppercase tracking-wider mb-2">La Commission Divine</div>
          <h2 class="text-3xl font-bold text-gray-800 mb-6">L'Histoire du Mandat</h2>
          <div class="space-y-4 text-gray-600 leading-relaxed">
            <p>Le 1er mai 1981, alors qu'il était en prière, David Oyedepo reçut un mandat divin qui allait changer le cours de sa vie et toucher des millions de personnes à travers le monde.</p>
            <p>Dans une vision claire, une voix lui dit : <em class="text-royal font-medium">"Je veux mettre fin à l'oppression satanique dans la vie des hommes par le biais de la foi. Tu travailleras avec moi pour accomplir cela."</em></p>
            <p>Ce mandat n'était pas seulement pour David Oyedepo, mais pour toute l'Église de la Foi Vivante — y compris la Chapelle de Vainqueur Internationale Limete — qui est appelée à être un instrument de libération dans la main de Dieu.</p>
          </div>
          <div class="mt-8 bg-royal text-white rounded-xl p-6">
            <h4 class="font-bold text-gold mb-3"><i class="fas fa-quote-left mr-2"></i>Le Mandat Fondateur</h4>
            <p class="italic text-gray-200 text-lg leading-relaxed">
              "Libérer les hommes de toutes formes d'oppression du diable à travers la prédication de la Parole de Foi."
            </p>
          </div>
        </div>
        <div class="space-y-4">
          <div class="bg-blue-50 rounded-xl p-6 border-l-4 border-royal">
            <div class="flex items-start gap-4">
              <div class="w-12 h-12 bg-royal text-white rounded-full flex items-center justify-center flex-shrink-0">
                <i class="fas fa-calendar-alt"></i>
              </div>
              <div>
                <h4 class="font-bold text-gray-800 mb-1">1er Mai 1981</h4>
                <p class="text-gray-600 text-sm">Reception de la vision et du mandat divin par David Oyedepo</p>
              </div>
            </div>
          </div>
          <div class="bg-yellow-50 rounded-xl p-6 border-l-4 border-gold">
            <div class="flex items-start gap-4">
              <div class="w-12 h-12 bg-gold text-white rounded-full flex items-center justify-center flex-shrink-0">
                <i class="fas fa-church"></i>
              </div>
              <div>
                <h4 class="font-bold text-gray-800 mb-1">Fondation de l'Église</h4>
                <p class="text-gray-600 text-sm">Création de Living Faith Church Worldwide — Winner's Chapel International</p>
              </div>
            </div>
          </div>
          <div class="bg-green-50 rounded-xl p-6 border-l-4 border-green-600">
            <div class="flex items-start gap-4">
              <div class="w-12 h-12 bg-green-700 text-white rounded-full flex items-center justify-center flex-shrink-0">
                <i class="fas fa-globe-africa"></i>
              </div>
              <div>
                <h4 class="font-bold text-gray-800 mb-1">Extension Mondiale</h4>
                <p class="text-gray-600 text-sm">Plus de 4500 assemblées dans le monde, dont la Chapelle de Vainqueur Internationale Limete</p>
              </div>
            </div>
          </div>
          <div class="bg-purple-50 rounded-xl p-6 border-l-4 border-purple-600">
            <div class="flex items-start gap-4">
              <div class="w-12 h-12 bg-purple-700 text-white rounded-full flex items-center justify-center flex-shrink-0">
                <i class="fas fa-map-marker-alt"></i>
              </div>
              <div>
                <h4 class="font-bold text-gray-800 mb-1">Limete, Kinshasa</h4>
                <p class="text-gray-600 text-sm">La Chapelle de Vainqueur Internationale Limete comme extension du mandat en RDC</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- DIMENSION INTERNATIONALE -->
  <section class="py-16 bg-gray-50">
    <div class="max-w-6xl mx-auto px-4">
      <div class="text-center mb-12">
        <div class="text-gold font-semibold text-sm uppercase tracking-wider mb-2">Impact Global</div>
        <h2 class="text-3xl font-bold text-gray-800">La Dimension Internationale</h2>
        <p class="text-gray-500 mt-2">Un mandat qui transcende les frontières</p>
      </div>
      <div class="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
        <div class="bg-white rounded-2xl p-6 text-center shadow card-hover">
          <div class="text-4xl font-bold text-royal mb-1">4500+</div>
          <div class="text-gray-500 text-sm">Assemblées mondiales</div>
        </div>
        <div class="bg-white rounded-2xl p-6 text-center shadow card-hover">
          <div class="text-4xl font-bold text-gold mb-1">100+</div>
          <div class="text-gray-500 text-sm">Pays représentés</div>
        </div>
        <div class="bg-white rounded-2xl p-6 text-center shadow card-hover">
          <div class="text-4xl font-bold text-royal mb-1">50000+</div>
          <div class="text-gray-500 text-sm">Élèves dans les écoles</div>
        </div>
        <div class="bg-white rounded-2xl p-6 text-center shadow card-hover">
          <div class="text-4xl font-bold text-gold mb-1">1981</div>
          <div class="text-gray-500 text-sm">Année du mandat</div>
        </div>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div class="bg-royal text-white rounded-2xl p-6 card-hover">
          <div class="w-12 h-12 bg-gold rounded-xl flex items-center justify-center mb-4">
            <i class="fas fa-dove text-white text-xl"></i>
          </div>
          <h3 class="font-bold text-lg mb-3">Liberté Spirituelle</h3>
          <p class="text-gray-300 text-sm leading-relaxed">Le mandat central est de libérer les captifs par la puissance de la Parole de Dieu. Chaque culte est un acte de libération.</p>
        </div>
        <div class="bg-gold text-white rounded-2xl p-6 card-hover">
          <div class="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mb-4">
            <i class="fas fa-users text-white text-xl"></i>
          </div>
          <h3 class="font-bold text-lg mb-3">Transformation Sociale</h3>
          <p class="text-yellow-100 text-sm leading-relaxed">À travers l'éducation, la formation et le service, le mandat transforme les communautés et les nations.</p>
        </div>
        <div class="bg-royal text-white rounded-2xl p-6 card-hover">
          <div class="w-12 h-12 bg-gold rounded-xl flex items-center justify-center mb-4">
            <i class="fas fa-book-open text-white text-xl"></i>
          </div>
          <h3 class="font-bold text-lg mb-3">Enseignement de la Foi</h3>
          <p class="text-gray-300 text-sm leading-relaxed">La Parole de Foi est le moyen principal du mandat. Elle nourrit, guide et équipe les croyants pour vivre victorieusement.</p>
        </div>
      </div>
    </div>
  </section>

  <!-- IMPACT LOCAL À LIMETE -->
  <section class="py-16 bg-white">
    <div class="max-w-6xl mx-auto px-4">
      <div class="text-center mb-12">
        <div class="text-gold font-semibold text-sm uppercase tracking-wider mb-2">Notre Emplacement</div>
        <h2 class="text-3xl font-bold text-gray-800">Impact Local à Limete</h2>
      </div>
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div class="space-y-4">
          <div class="flex gap-4 p-4 bg-blue-50 rounded-xl">
            <div class="w-10 h-10 bg-royal text-white rounded-lg flex items-center justify-center flex-shrink-0">
              <i class="fas fa-pray"></i>
            </div>
            <div>
              <h4 class="font-bold text-gray-800">Cultes Réguliers</h4>
              <p class="text-gray-500 text-sm">3 cultes chaque dimanche pour accueillir tous les membres et visiteurs de Limete et ses environs</p>
            </div>
          </div>
          <div class="flex gap-4 p-4 bg-green-50 rounded-xl">
            <div class="w-10 h-10 bg-green-700 text-white rounded-lg flex items-center justify-center flex-shrink-0">
              <i class="fas fa-school"></i>
            </div>
            <div>
              <h4 class="font-bold text-gray-800">Éducation Chrétienne</h4>
              <p class="text-gray-500 text-sm">Des établissements scolaires offrant une éducation d'excellence avec des valeurs bibliques</p>
            </div>
          </div>
          <div class="flex gap-4 p-4 bg-purple-50 rounded-xl">
            <div class="w-10 h-10 bg-purple-700 text-white rounded-lg flex items-center justify-center flex-shrink-0">
              <i class="fas fa-graduation-cap"></i>
            </div>
            <div>
              <h4 class="font-bold text-gray-800">Formation Biblique</h4>
              <p class="text-gray-500 text-sm">L'Institut Biblique Parole de Foi forme des leaders spirituels pour le Royaume de Dieu</p>
            </div>
          </div>
          <div class="flex gap-4 p-4 bg-yellow-50 rounded-xl">
            <div class="w-10 h-10 bg-gold text-white rounded-lg flex items-center justify-center flex-shrink-0">
              <i class="fas fa-hands-helping"></i>
            </div>
            <div>
              <h4 class="font-bold text-gray-800">Action Sociale</h4>
              <p class="text-gray-500 text-sm">Des projets communautaires pour transformer la société de Limete et valoriser la dignité humaine</p>
            </div>
          </div>
        </div>
        <div class="bg-gray-900 text-white rounded-2xl p-8">
          <h3 class="text-xl font-bold text-gold mb-6">Notre Engagement</h3>
          <div class="space-y-4 text-gray-300 text-sm leading-relaxed">
            <p>La Chapelle de Vainqueur Internationale Limete est l'extension du mandat divin dans la commune de Limete, à Kinshasa, en République Démocratique du Congo.</p>
            <p>Nous nous engageons à :</p>
            <ul class="space-y-2 ml-4">
              <li class="flex items-start gap-2"><i class="fas fa-check-circle text-gold mt-0.5 flex-shrink-0"></i><span>Être un centre de transformation spirituelle et sociale</span></li>
              <li class="flex items-start gap-2"><i class="fas fa-check-circle text-gold mt-0.5 flex-shrink-0"></i><span>Former des champions de la foi capables d'impacter leurs communautés</span></li>
              <li class="flex items-start gap-2"><i class="fas fa-check-circle text-gold mt-0.5 flex-shrink-0"></i><span>Offrir une éducation de qualité ancrée dans des valeurs bibliques</span></li>
              <li class="flex items-start gap-2"><i class="fas fa-check-circle text-gold mt-0.5 flex-shrink-0"></i><span>Être une lumière pour la communauté de Limete</span></li>
              <li class="flex items-start gap-2"><i class="fas fa-check-circle text-gold mt-0.5 flex-shrink-0"></i><span>Contribuer à la réalisation du mandat mondial de David Oyedepo</span></li>
            </ul>
          </div>
          <a href="/piliers" class="inline-block mt-6 bg-gold text-white px-6 py-3 rounded-lg font-medium hover:opacity-90 transition">
            <i class="fas fa-columns mr-2"></i>Découvrir les 12 Piliers
          </a>
        </div>
      </div>
    </div>
  </section>
  `
  return getLayout('Le Mandat', content, 'mandat')
}
