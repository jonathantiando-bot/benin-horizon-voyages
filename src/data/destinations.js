export const destinations = [
  {
    slug: 'ganvie',
    name: { fr: 'Ganvié', en: 'Ganvié' },
    region: 'Sud',
    category: 'Plages & Lagunes',
    unesco: false,
    coords: [6.4667, 2.4167],
    image: '/images/destinations/ganvie.jpg',
    shortDesc: {
      fr: 'La célèbre cité lacustre sur pilotis bâtie sur le lac Nokoué, surnommée « la Venise de l’Afrique ».',
      en: 'The famed stilt village rising from Lake Nokoué, affectionately nicknamed “the Venice of Africa”.',
    },
    overview: {
      fr: 'Accessible uniquement en pirogue depuis l’embarcadère d’Abomey-Calavi, Ganvié abrite plus de 30 000 habitants vivant au rythme du lac Nokoué. Maisons en bois sur pilotis, écoles, lieux de culte et marché flottant composent un tableau unique en Afrique de l’Ouest.',
      en: 'Reachable exclusively by pirogue from the Abomey-Calavi pier, Ganvié is home to more than 30,000 residents living in harmony with Lake Nokoué. Wooden stilt homes, schools, places of worship and a lively floating market create a one-of-a-kind West African landscape.',
    },
    history: {
      fr: 'Fondée aux XVIIe–XVIIIe siècles par le peuple Tofinu qui fuyait les razzias esclavagistes des guerriers du Dahomey, Ganvié signifie littéralement « la collectivité qui a survécu » en langue fon. La tradition voulait que les assaillants refusent d’affronter les esprits protecteurs de l’eau.',
      en: 'Founded in the 17th–18th centuries by the Tofinu people fleeing slave raids from the Kingdom of Dahomey, Ganvié literally means “we survived” in Fon. Water spirits were believed to protect the lagoon settlement from invading armies.',
    },
    highlights: {
      fr: ['Marché flottant matinal', 'Architecture sur pilotis', 'Techniques de pêche acadja', 'Lever de soleil sur le lac Nokoué'],
      en: ['Morning floating market', 'Stilt architecture', 'Traditional acadja fishing', 'Sunrise over Lake Nokoué'],
    },
    activities: {
      fr: [
        'Excursion guidée en pirogue traditionnelle ou motorisée',
        'Découverte du marché flottant et des échanges lagunaires',
        'Observation des enclos de pêche traditionnels acadja',
        'Déjeuner de poisson frais braisé dans un restaurant sur pilotis',
      ],
      en: [
        'Guided excursion in a traditional or motorized pirogue',
        'Floating market discovery and lagoon trading scenes',
        'Observation of traditional acadja fish enclosures',
        'Fresh grilled fish lunch at a stilt restaurant',
      ],
    },
    bestTime: {
      fr: 'De novembre à mars (saison sèche), idéalement tôt le matin entre 7h00 et 10h00 pour le marché flottant et la lumière dorée.',
      en: 'November to March (dry season), ideally early morning between 7:00 AM and 10:00 AM for the floating market and soft golden light.',
    },
    practical: {
      distance: { fr: '~20 km (45 min jusqu’à l’embarcadère + 20 min de pirogue)', en: '~20 km (45 min to pier + 20 min boat)' },
      access: { fr: 'Route goudronnée vers Abomey-Calavi puis pirogue officielle', en: 'Paved road to Abomey-Calavi then official pirogue' },
      fees: { fr: 'Droit d’embarquement + guide communautaire local', en: 'Boat ticket + certified community guide' },
      tips: { fr: 'Demandez toujours l’accord avant de photographier les habitants.', en: 'Always ask permission before photographing residents.' },
    },
    gallery: [
      { src: '/images/destinations/ganvie.jpg', caption: { fr: 'Architecture lacustre et mosquée sur le lac Nokoué', en: 'Stilt architecture and mosque on Lake Nokoué' } },
      { src: '/images/hero/benin-hero.jpg', caption: { fr: 'Pirogues au départ de l’embarcadère vers Ganvié', en: 'Pirogues leaving the pier toward Ganvié' } },
      { src: '/images/destinations/ganvie-3.jpg', caption: { fr: 'Enclos de pêche traditionnels acadja sur le lac', en: 'Traditional acadja fishing pens on the lake' } },
    ],
    relatedCircuitIds: ['decouverte-sud-benin', 'grand-tour-du-benin'],
  },
  {
    slug: 'ouidah',
    name: { fr: 'Ouidah', en: 'Ouidah' },
    region: 'Sud',
    category: 'Patrimoine & Histoire',
    unesco: false,
    coords: [6.3631, 2.0851],
    image: '/images/destinations/ouidah.jpg',
    shortDesc: {
      fr: 'Capitale spirituelle du Vodun et haut lieu de mémoire internationale de la traite transatlantique.',
      en: 'Spiritual heart of Vodun traditions and a profoundly moving memorial site of transatlantic history.',
    },
    overview: {
      fr: 'Située sur la côte atlantique à une quarantaine de kilomètres de Cotonou, Ouidah conjugue mémoire, spiritualité et vitalité culturelle. La ville accueille chaque année en janvier les célèbres Vodun Days à l’Arène de Ouidah et le long de sa grande plage.',
      en: 'Located along the Atlantic coast about 40 km from Cotonou, Ouidah blends historical memory, spirituality and vibrant contemporary culture. Every January it hosts the internationally acclaimed Vodun Days festival.',
    },
    history: {
      fr: 'Ancien grand port du royaume de Xwéda puis du Danxomè, Ouidah fut au XVIIIe siècle l’un des principaux points d’embarquement de la traite négrière. Aujourd’hui, la Route des Captifs (4 km) relie la place Chacha à la monumentale Porte du Non-Retour érigée sur la plage en mémoire des déportés.',
      en: 'Once a major port of the Kingdom of Whydah and later Dahomey, Ouidah was a pivotal hub of the 18th-century slave trade. Today, the 4 km Slave Route links Place Chacha to the monumental Door of No Return overlooking the Atlantic Ocean.',
    },
    highlights: {
      fr: ['Porte du Non-Retour & Route des Captifs', 'Musée d’histoire (Fort portugais)', 'Temple des Pythons', 'Forêt sacrée de Kpassè'],
      en: ['Door of No Return & Slave Route', 'History Museum (Portuguese Fort)', 'Temple of Pythons', 'Kpassè Sacred Forest'],
    },
    activities: {
      fr: [
        'Marche mémorielle guidée sur la Route des Captifs',
        'Visite du Musée d’histoire de Ouidah (ancien Fort portugais)',
        'Découverte du Temple des Pythons face à la cathédrale',
        'Immersion lors des Vodun Days en janvier',
      ],
      en: [
        'Guided memorial walk along the Slave Route',
        'Visit to the Ouidah History Museum (Portuguese Fort)',
        'Temple of Pythons facing the historic basilica',
        'Cultural immersion during Vodun Days in January',
      ],
    },
    bestTime: {
      fr: 'De novembre à mars. En janvier, ne manquez pas la semaine des Vodun Days pour une immersion culturelle exceptionnelle.',
      en: 'November to March. In January, experience the week-long Vodun Days festival for an unforgettable cultural immersion.',
    },
    practical: {
      distance: { fr: '~42 km à l’ouest de Cotonou (1h)', en: '~42 km west of Cotonou (1 hr)' },
      access: { fr: 'Route côtière moderne (Route des Pêches) ou RNIE 1', en: 'Scenic coastal Route des Pêches or RNIE 1' },
      fees: { fr: 'Billets d’entrée modiques pour les musées et temples', en: 'Modest entry tickets for museums and temples' },
      tips: { fr: 'Tenue respectueuse recommandée dans les temples et lieux de mémoire.', en: 'Modest attire is appreciated inside temples and memorial sites.' },
    },
    gallery: [
      { src: '/images/destinations/ouidah.jpg', caption: { fr: 'Arche d’entrée de la Cité historique de Ouidah', en: 'Welcome arch of the historic city of Ouidah' } },
      { src: '/images/destinations/ouidah-2.jpg', caption: { fr: 'Place Chacha, point de départ de la Route des Captifs', en: 'Place Chacha, starting point of the Slave Route' } },
      { src: '/images/destinations/ouidah-3.jpg', caption: { fr: 'Ancien Fort portugais — Musée d’histoire de Ouidah', en: 'Former Portuguese Fort — Ouidah History Museum' } },
    ],
    relatedCircuitIds: ['decouverte-sud-benin', 'circuit-historique-culturel', 'grand-tour-du-benin'],
  },
  {
    slug: 'abomey',
    name: { fr: 'Abomey', en: 'Abomey' },
    region: 'Centre',
    category: 'Patrimoine & Histoire',
    unesco: true,
    coords: [7.1829, 1.9912],
    image: '/images/destinations/abomey.jpg',
    shortDesc: {
      fr: 'Ancienne capitale du puissant royaume du Danxomè et ses Palais royaux classés au patrimoine mondial de l’UNESCO.',
      en: 'Historic capital of the mighty Kingdom of Dahomey and its UNESCO World Heritage Royal Palaces.',
    },
    overview: {
      fr: 'Abomey conserve le témoignage architectural le plus prestigieux du royaume du Danxomè : douze palais successifs construits en terre ocre, entourés d’une vaste enceinte et ornés de bas-reliefs polychromes relatant les hauts faits des rois.',
      en: 'Abomey preserves the grandest architectural legacy of the Kingdom of Dahomey: twelve royal palaces built of rammed ochre earth, decorated with polychrome bas-reliefs chronicling the reigns of successive kings.',
    },
    history: {
      fr: 'De 1625 à 1900, douze rois bâtirent tour à tour leur propre palais à Abomey. Classés à l’UNESCO depuis 1985, les palais de Ghézo et Glèlè abritent le Musée historique d’Abomey, les trônes royaux, les récade (sceptres) et les récits des célèbres guerrières Mino (Amazones du Dahomey).',
      en: 'Between 1625 and 1900, twelve kings each built their palace within the royal compound. Inscribed by UNESCO in 1985, the palaces of Ghézo and Glèlè house the Historical Museum, royal thrones and the heritage of the famed Dahomey Amazons.',
    },
    highlights: {
      fr: ['Palais royaux classés UNESCO', 'Bas-reliefs muraux polychromes', 'Tapisseries d’appliqués royaux', 'Site souterrain d’Agongointo'],
      en: ['UNESCO Royal Palaces', 'Polychrome clay bas-reliefs', 'Royal appliqué tapestries', 'Agongointo underground village'],
    },
    activities: {
      fr: [
        'Visite guidée des palais de Ghézo et Glèlè (Musée historique)',
        'Rencontre avec la guilde des artisans d’appliqués et sculpteurs',
        'Exploration du site archéologique souterrain d’Agongointo',
        'Dégustation de plats royaux traditionnels du plateau d’Abomey',
      ],
      en: [
        'Guided tour of the Ghézo and Glèlè palaces (Historical Museum)',
        'Meet master appliqué tapestry makers and woodcarvers',
        'Explore the underground archaeological site of Agongointo',
        'Savor traditional royal dishes of the Abomey plateau',
      ],
    },
    bestTime: {
      fr: 'Visitable toute l’année ; saison sèche (novembre–mars) recommandée pour le confort thermique.',
      en: 'Open year-round; dry season (November–March) offers the most comfortable weather.',
    },
    practical: {
      distance: { fr: '~145 km au nord de Cotonou (2h30)', en: '~145 km north of Cotonou (2.5 hrs)' },
      access: { fr: 'Route nationale bitumée RNIE 2 via Bohicon', en: 'Paved RNIE 2 highway via Bohicon' },
      fees: { fr: 'Billet officiel du musée + guide obligatoire sur site', en: 'Official museum ticket + licensed site guide' },
      tips: { fr: 'Photos parfois interdites dans certaines salles sacrées du musée.', en: 'Photography may be restricted inside certain sacred museum rooms.' },
    },
    gallery: [
      { src: '/images/destinations/abomey.jpg', caption: { fr: 'Cour royale d’Abomey et bas-reliefs en terre ocre', en: 'Royal courtyard of Abomey and ochre bas-reliefs' } },
      { src: '/images/destinations/abomey-2.jpg', caption: { fr: 'Architecture traditionnelle des Palais royaux (UNESCO)', en: 'Traditional architecture of the Royal Palaces (UNESCO)' } },
      { src: '/images/destinations/abomey-3.jpg', caption: { fr: 'Palais de Simbodji, mémoire du royaume du Danxomè', en: 'Simbodji Palace, memory of the Kingdom of Dahomey' } },
    ],
    relatedCircuitIds: ['circuit-historique-culturel', 'grand-tour-du-benin'],
  },
  {
    slug: 'pendjari',
    name: { fr: 'Parc National de la Pendjari', en: 'Pendjari National Park' },
    region: 'Nord',
    category: 'Nature & Safari',
    unesco: true,
    coords: [11.0833, 1.5167],
    image: '/images/destinations/pendjari.jpg',
    shortDesc: {
      fr: 'Joyau sauvage de la savane ouest-africaine et réserve de biosphère transfrontalière classée UNESCO.',
      en: 'Crown jewel of West African savanna wildlife and a UNESCO transboundary biosphere reserve.',
    },
    overview: {
      fr: 'Intégré au complexe W-Arly-Pendjari, le Parc National de la Pendjari est l’un des derniers grands sanctuaires fauniques d’Afrique de l’Ouest. Il abrite éléphants, lions, guépards, buffles, hippopotames, antilopes et plus de 300 espèces d’oiseaux.',
      en: 'Part of the W-Arly-Pendjari complex, Pendjari National Park is one of West Africa’s last great wildlife strongholds, home to elephants, lions, cheetahs, buffalos, hippos, antelopes and over 300 bird species.',
    },
    history: {
      fr: 'Créée en 1954 et reconnue réserve de biosphère UNESCO en 1986, la Pendjari bénéficie depuis plusieurs années de programmes ambitieux de conservation et de lutte anti-braconnage portés par les autorités béninoises et African Parks.',
      en: 'Established in 1954 and designated a UNESCO Biosphere Reserve in 1986, Pendjari benefits from major conservation and anti-poaching efforts led by Beninese authorities and African Parks.',
    },
    advisory: {
      fr: 'Information transparente : l’accès touristique civil à l’extrême nord (Parc de la Pendjari et Parc du W) peut faire l’objet de suspensions sécuritaires. Avant toute réservation ferme, notre équipe vérifie les avis officiels en vigueur et propose des alternatives sûres dans l’Atacora (chutes de Kota, Tata Somba), le Centre et le Sud.',
      en: 'Transparency notice: civilian tourist access to the far north (Pendjari and W National Parks) may be suspended due to regional security advisories. Prior to any firm booking, our team verifies current official guidance and suggests safe Atacora, Central and Southern alternatives.',
    },
    highlights: {
      fr: ['Éléphants & lions d’Afrique de l’Ouest', 'Réserve de biosphère UNESCO', 'Plaines inondables & mares', 'Piémont de l’Atacora'],
      en: ['West African elephants & lions', 'UNESCO Biosphere Reserve', 'Seasonal floodplains & waterholes', 'Atacora foothills backdrop'],
    },
    activities: {
      fr: [
        'Observation animalière (lorsque l’accès civil est autorisé)',
        'Découverte alternative des chutes de Tanougou & Kota',
        'Randonnée ornithologique en bordure sud de l’Atacora',
        'Sensibilisation aux enjeux de conservation de la savane',
      ],
      en: [
        'Guided wildlife viewing (when civilian access is officially open)',
        'Alternative discovery of Tanougou & Kota waterfalls',
        'Birdwatching hikes along the southern Atacora ridge',
        'Conservation education and savanna landscape photography',
      ],
    },
    bestTime: {
      fr: 'Habituellement de décembre à avril (saison sèche), sous réserve de confirmation officielle d’ouverture au public.',
      en: 'Historically December to April (dry season), strictly subject to official public-access confirmation.',
    },
    practical: {
      distance: { fr: '~620 km au nord de Cotonou (via Natitingou / Tanguiéta)', en: '~620 km north of Cotonou (via Natitingou / Tanguiéta)' },
      access: { fr: '4x4 indispensable depuis Natitingou / Tanguiéta', en: '4x4 vehicle required from Natitingou / Tanguiéta' },
      fees: { fr: 'Permis parc & éco-garde obligatoires si ouvert', en: 'Park permit & eco-guard mandatory when open' },
      tips: { fr: 'Consultez systématiquement votre conseiller avant de planifier cette étape.', en: 'Always consult our advisors for live status before planning this stop.' },
    },
    gallery: [
      { src: '/images/destinations/pendjari.jpg', caption: { fr: 'Éléphants au point d’eau face à l’Atacora (illustration)', en: 'Elephants at a watering hole facing the Atacora ridge (illustration)' } },
      { src: '/images/circuits/safari-4x4.jpg', caption: { fr: 'Porte d’entrée du Parc National de la Pendjari', en: 'Entrance gate of Pendjari National Park' } },
      { src: '/images/destinations/pendjari-extra-2.jpg', caption: { fr: 'Paysages protégés de la réserve de biosphère', en: 'Protected landscapes of the biosphere reserve' } },
    ],
    relatedCircuitIds: ['circuit-nature-safari'],
  },
  {
    slug: 'grand-popo',
    name: { fr: 'Grand-Popo', en: 'Grand-Popo' },
    region: 'Sud',
    category: 'Plages & Lagunes',
    unesco: false,
    coords: [6.2804, 1.8225],
    image: '/images/destinations/grand-popo.jpg',
    shortDesc: {
      fr: 'Douceur balnéaire atlantique, patrimoine colonial, mangroves paisibles et estuaire mythique de La Bouche du Roy.',
      en: 'Relaxed Atlantic beaches, colonial heritage, peaceful mangroves and the mythic La Bouche du Roy estuary.',
    },
    overview: {
      fr: 'À l’ouest de la côte béninoise près de la frontière togolaise, Grand-Popo séduit par ses plages bordées de cocotiers, sa vie locale authentique et le site naturel protégé de La Bouche du Roy, là où le fleuve Mono rejoint l’océan Atlantique.',
      en: 'Along Benin’s western coast near the Togolese border, Grand-Popo charms travelers with palm-lined beaches, lively village culture and the protected estuary of La Bouche du Roy where the Mono River meets the Atlantic.',
    },
    history: {
      fr: 'Ancien comptoir côtier au passé maritime riche, Grand-Popo conserve plusieurs bâtiments d’architecture coloniale et une profonde tradition liée aux divinités de l’eau, dont Mami Wata.',
      en: 'A former coastal trading post with rich maritime roots, Grand-Popo preserves colonial-era facades and deep spiritual ties to water deities such as Mami Wata.',
    },
    highlights: {
      fr: ['La Bouche du Roy', 'Plages de sable doré', 'Observation des tortues marines', 'Architecture coloniale côtière'],
      en: ['La Bouche du Roy estuary', 'Golden sandy beaches', 'Seasonal sea turtle nesting', 'Coastal colonial heritage'],
    },
    activities: {
      fr: [
        'Excursion en pirogue dans les mangroves de La Bouche du Roy',
        'Détente sous les cocotiers et coucher de soleil atlantique',
        'Balade patrimoniale dans le vieux quartier colonial',
        'Observation nocturne respectueuse des tortues (en saison)',
      ],
      en: [
        'Boat trip through the mangroves of La Bouche du Roy',
        'Relaxation beneath coconut palms and Atlantic sunsets',
        'Heritage stroll past old colonial buildings',
        'Guided seasonal sea turtle conservation walks',
      ],
    },
    bestTime: {
      fr: 'D’octobre à avril pour un ensoleillement agréable et une mer plus clémente.',
      en: 'October to April for bright sunshine and calmer coastal breezes.',
    },
    practical: {
      distance: { fr: '~85 km à l’ouest de Cotonou (2h)', en: '~85 km west of Cotonou (2 hrs)' },
      access: { fr: 'Route côtière bitumée via Ouidah', en: 'Paved coastal highway via Ouidah' },
      fees: { fr: 'Accès libre aux plages ; excursion bateau en supplément', en: 'Free beach access; boat excursion booked locally' },
      tips: { fr: 'Les vagues atlantiques peuvent être fortes : privilégiez les zones indiquées et la lagune pour la baignade.', en: 'Atlantic currents can be strong; stick to calm estuary spots for swimming.' },
    },
    gallery: [
      { src: '/images/destinations/grand-popo.jpg', caption: { fr: 'Scène de vie et marché côtier à Grand-Popo', en: 'Daily life and coastal market in Grand-Popo' } },
      { src: '/images/destinations/grand-popo-2.jpg', caption: { fr: 'Patrimoine architectural ancien de Grand-Popo', en: 'Historic colonial architecture in Grand-Popo' } },
      { src: '/images/destinations/grand-popo-3.jpg', caption: { fr: 'Façade historique au bord de la lagune côtière', en: 'Historic facade along the coastal lagoon' } },
    ],
    relatedCircuitIds: ['decouverte-sud-benin', 'decouverte-plages-beninoises', 'grand-tour-du-benin'],
  },
  {
    slug: 'natitingou',
    name: { fr: 'Natitingou & Tata Somba', en: 'Natitingou & Tata Somba' },
    region: 'Nord',
    category: 'Culture & Traditions',
    unesco: true,
    coords: [10.3042, 1.3796],
    image: '/images/destinations/natitingou.jpg',
    shortDesc: {
      fr: 'Porte de la chaîne de l’Atacora et célèbre terre des habitations fortifiées Tata Somba des peuples Betammaribè.',
      en: 'Gateway to the Atacora mountains and home of the iconic fortified Tata Somba earthen dwellings.',
    },
    overview: {
      fr: 'Nichée entre les collines verdoyantes du nord-ouest, Natitingou est le point de départ privilégié pour découvrir le pays Somba (prolongement du paysage Koutammakou classé UNESCO), ses greniers coniques et ses traditions séculaires.',
      en: 'Cradled by rolling hills in northwestern Benin, Natitingou is the gateway to the Betammaribè homeland (part of the UNESCO Koutammakou cultural landscape), famed for sculpted mud castles and enduring traditions.',
    },
    history: {
      fr: 'Érigés en argile, bois et paille, les Tata Somba (ou Takienta) sont de véritables châteaux familiaux à étage : le rez-de-chaussée abritait autrefois les animaux et le foyer, tandis que la terrasse supérieure servait à sécher les récoltes et à surveiller les vallées.',
      en: 'Built from clay, timber and thatch, Tata Somba (Takienta) houses act as fortified family dwellings: livestock stayed on the lower floor while the upper terrace served for drying crops, sleeping and watching the valley.',
    },
    highlights: {
      fr: ['Architecture Tata Somba (UNESCO)', 'Musée régional de Natitingou', 'Villages de Boukoumbé & Koussoukoingou', 'Paysages de l’Atacora'],
      en: ['Tata Somba architecture (UNESCO)', 'Natitingou Regional Museum', 'Boukoumbé & Koussoukoingou villages', 'Atacora mountain vistas'],
    },
    activities: {
      fr: [
        'Visite guidée à l’intérieur d’un Tata Somba traditionnel',
        'Randonnée panoramique dans les villages de Koussoukoingou',
        'Découverte du Musée régional ethnographique de Natitingou',
        'Excursion couplée aux cascades de Kota',
      ],
      en: [
        'Guided interior visit of a traditional Tata Somba home',
        'Panoramic village walk around Koussoukoingou',
        'Tour of the Natitingou Regional Ethnographic Museum',
        'Combined excursion to the nearby Kota waterfalls',
      ],
    },
    bestTime: {
      fr: 'De novembre à mars pour une visibilité nette sur les montagnes, ou fin de saison des pluies (octobre) pour des collines émeraude.',
      en: 'November to March for crisp mountain views, or October for lush emerald-green landscapes.',
    },
    practical: {
      distance: { fr: '~545 km au nord-ouest de Cotonou', en: '~545 km northwest of Cotonou' },
      access: { fr: 'Route bitumée RNIE 3 via Djougou', en: 'Paved RNIE 3 highway via Djougou' },
      fees: { fr: 'Contribution communautaire pour les visites de Tata', en: 'Community contribution for Tata home visits' },
      tips: { fr: 'Prévoyez de bonnes chaussures de marche et un chapeau.', en: 'Pack sturdy walking shoes and sun protection.' },
    },
    gallery: [
      { src: '/images/destinations/natitingou.jpg', caption: { fr: 'Tata Somba traditionnel à Koussoukoingou', en: 'Traditional Tata Somba dwelling in Koussoukoingou' } },
      { src: '/images/destinations/natitingou-2.jpg', caption: { fr: 'Architecture vernaculaire du paysage Koutammakou', en: 'Vernacular architecture of the Koutammakou landscape' } },
      { src: '/images/destinations/natitingou-3.jpg', caption: { fr: 'Savoir-faire ancestral de construction en terre crue', en: 'Ancestral earthen construction craftsmanship' } },
    ],
    relatedCircuitIds: ['exploration-nord-benin', 'circuit-nature-safari', 'grand-tour-du-benin'],
  },
  {
    slug: 'cotonou',
    name: { fr: 'Cotonou', en: 'Cotonou' },
    region: 'Sud',
    category: 'Urbain & Art',
    unesco: false,
    coords: [6.3703, 2.3912],
    image: '/images/destinations/cotonou.jpg',
    shortDesc: {
      fr: 'Cœur économique vibrant du Bénin : Esplanade de l’Amazone, street-art, marché Dantokpa et plages de Fidjrossè.',
      en: 'Benin’s vibrant economic heart: Amazone Monument, street art, Dantokpa Market and Fidjrossè beach.',
    },
    overview: {
      fr: 'Métropole dynamique et cosmopolite ouverte sur l’Atlantique, Cotonou conjugue monuments contemporains audacieux, scène artistique bouillonnante, gastronomie variée et effervescence marchande.',
      en: 'A dynamic coastal metropolis opening onto the Atlantic, Cotonou pairs bold contemporary monuments with thriving street art, lively nightlife, great dining and bustling West African trade.',
    },
    history: {
      fr: 'Son nom viendrait du fon « Kútɔ́nû » (« l’embouchure du fleuve de la mort »). De simple village de pêcheurs au XIXe siècle, Cotonou est devenue le poumon portuaire, aérien et culturel du Bénin.',
      en: 'Its name derives from Fon “Kútɔ́nû” (“mouth of the river of death”). Growing from a 19th-century fishing village, Cotonou is now Benin’s gateway port and creative hub.',
    },
    highlights: {
      fr: ['Statue monumentale de l’Amazone (30 m)', 'Marché international Dantokpa', 'Mur Graffé & galeries d’art', 'Plage de Fidjrossè'],
      en: ['30 m Amazone Monument', 'Dantokpa International Market', 'Mur Graffé street-art wall', 'Fidjrossè sunset beach'],
    },
    activities: {
      fr: [
        'Balade au coucher du soleil sur l’Esplanade de l’Amazone',
        'Visite guidée du marché Dantokpa et du centre artisanal',
        'Circuit street-art autour du Mur Graffé',
        'Dîner de poisson braisé face à l’océan sur la Route des Pêches',
      ],
      en: [
        'Sunset walk along the Amazone Monument esplanade',
        'Guided visit of Dantokpa market and artisan center',
        'Street-art stroll along the Mur Graffé mural',
        'Grilled fish dinner by the Atlantic along Route des Pêches',
      ],
    },
    bestTime: {
      fr: 'Agréable toute l’année, avec des soirées particulièrement douces de novembre à mars.',
      en: 'Vibrant year-round, with especially pleasant breezy evenings from November to March.',
    },
    practical: {
      distance: { fr: 'Point d’arrivée principal (Aéroport Cardinal Bernardin Gantin)', en: 'Main international arrival hub (Cotonou Airport)' },
      access: { fr: 'Vols internationaux, taxis urbains et chauffeurs privés', en: 'International flights, taxis and private drivers' },
      fees: { fr: 'Accès libre à l’Esplanade de l’Amazone et à Fidjrossè', en: 'Free public access to Amazone Esplanade and Fidjrossè' },
      tips: { fr: 'Pour Dantokpa, privilégiez la compagnie d’un guide local le matin.', en: 'Visit Dantokpa in the morning with a local guide for ease and insight.' },
    },
    gallery: [
      { src: '/images/destinations/cotonou.jpg', caption: { fr: 'Monument de l’Amazone rendant hommage aux Agoodjié', en: 'Amazone Monument honoring the Dahomey Agoodjié warriors' } },
      { src: '/images/destinations/cotonou-2.jpg', caption: { fr: 'Vue panoramique du quartier de Cadjehoun à Cotonou', en: 'Panoramic view of Cadjehoun district in Cotonou' } },
      { src: '/images/destinations/cotonou-3.jpg', caption: { fr: 'Lagune de Cotonou', en: 'Cotonou Lagoon' } },
    ],
    relatedCircuitIds: ['decouverte-sud-benin', 'circuit-historique-culturel', 'grand-tour-du-benin'],
  },
  {
    slug: 'porto-novo',
    name: { fr: 'Porto-Novo', en: 'Porto-Novo' },
    region: 'Sud',
    category: 'Patrimoine & Histoire',
    unesco: false,
    coords: [6.4969, 2.6289],
    image: '/images/destinations/porto-novo.jpg',
    shortDesc: {
      fr: 'Capitale politique et culturelle du Bénin, réputée pour son architecture afro-brésilienne et ses musées.',
      en: 'Benin’s official political capital, celebrated for its colorful Afro-Brazilian architecture and museums.',
    },
    overview: {
      fr: 'Paisible, verdoyante et élégante, Porto-Novo séduit les amateurs d’architecture et d’histoire grâce à ses demeures afro-brésiliennes, sa célèbre Grande Mosquée de style baroque, ses jardins botaniques et ses palais royaux.',
      en: 'Peaceful, leafy and refined, Porto-Novo delights architecture and history lovers with its Afro-Brazilian residences, baroque-styled Great Mosque, botanical gardens and royal palace museums.',
    },
    history: {
      fr: 'Ancienne capitale du royaume de Hogbonou (ou Adjacè), Porto-Novo fut fortement marquée par les Agudas, anciens esclaves affranchis revenus du Brésil au XIXe siècle, qui introduisirent un style architectural baroque coloré unique en Afrique.',
      en: 'Formerly the capital of the Kingdom of Hogbonou, Porto-Novo was deeply shaped by the Agudas — formerly enslaved returnees from Brazil in the 19th century — who created its distinctive baroque architecture.',
    },
    highlights: {
      fr: ['Grande Mosquée afro-brésilienne', 'Musée Honmè (palais royal)', 'Musée ethnographique', 'Jardin des Plantes et de la Nature'],
      en: ['Afro-Brazilian Great Mosque', 'Honmè Royal Palace Museum', 'Ethnographic Museum', 'Botanical Garden'],
    },
    activities: {
      fr: [
        'Découverte de la Grande Mosquée et des vieux quartiers Agudas',
        'Visite du Musée Honmè et du Musée ethnographique Alexandre Sènou Adandé',
        'Balade apaisante au Jardin des Plantes et de la Nature',
        'Découverte du centre Songhaï (agriculture durable)',
      ],
      en: [
        'Walking tour of the Great Mosque and historic Aguda quarters',
        'Honmè Palace Museum and Ethnographic Museum visits',
        'Peaceful stroll in the botanical garden',
        'Tour of the renowned Songhaï sustainable farming center',
      ],
    },
    bestTime: {
      fr: 'Toute l’année ; saison sèche (novembre–mars) idéale pour la marche en ville.',
      en: 'Year-round; dry season (November–March) is ideal for walking tours.',
    },
    practical: {
      distance: { fr: '~32 km à l’est de Cotonou (45–60 min)', en: '~32 km east of Cotonou (45–60 min)' },
      access: { fr: 'Route express rénovée depuis Cotonou via Sèmè', en: 'Modern highway from Cotonou via Sèmè' },
      fees: { fr: 'Entrées musées très accessibles', en: 'Affordable museum entrance tickets' },
      tips: { fr: 'Prenez le temps de discuter avec les guides locaux des quartiers anciens.', en: 'Take time to explore the old neighborhoods with a local storyteller.' },
    },
    gallery: [
      { src: '/images/destinations/porto-novo.jpg', caption: { fr: 'La célèbre Grande Mosquée afro-brésilienne de Porto-Novo', en: 'The iconic Afro-Brazilian Great Mosque of Porto-Novo' } },
      { src: '/images/destinations/porto-novo-2.jpg', caption: { fr: 'Détails architecturaux baroques hérités des Agudas', en: 'Baroque architectural details shaped by Aguda heritage' } },
      { src: '/images/destinations/porto-novo-3.jpg', caption: { fr: 'Façade restaurée de la Grande Mosquée', en: 'Facade view of the Great Mosque' } },
    ],
    relatedCircuitIds: ['circuit-historique-culturel', 'grand-tour-du-benin'],
  },
  {
    slug: 'dassa-zoume',
    name: { fr: 'Dassa-Zoumè', en: 'Dassa-Zoumè' },
    region: 'Centre',
    category: 'Nature & Safari',
    unesco: false,
    coords: [7.75, 2.1833],
    image: '/images/destinations/dassa-zoume.jpg',
    shortDesc: {
      fr: 'La cité légendaire des 41 collines granitiques, sanctuaire de randonnée, de nature et de pèlerinage.',
      en: 'The legendary city of 41 granite hills, offering scenic hiking, panoramic vistas and sacred grottos.',
    },
    overview: {
      fr: 'À mi-chemin entre le Sud et le Nord du Bénin, Dassa-Zoumè se distingue par son relief spectaculaire de dômes granitiques surgissant de la savane boisée. C’est une étape parfaite pour la randonnée douce et la contemplation.',
      en: 'Halfway between southern and northern Benin, Dassa-Zoumè stands out for dramatic monolithic granite hills rising above lush savanna woodland — ideal for gentle hiking and scenic sunsets.',
    },
    history: {
      fr: 'Cœur historique de l’ancien royaume d’Idatcha, Dassa-Zoumè est aussi connue pour ses grottes mariales (Notre-Dame d’Arigbo) et les légendes royales attachées à chacune des 41 collines.',
      en: 'Historic center of the ancient Idatcha kingdom, Dassa-Zoumè is also famed for the Marian grotto of Notre-Dame d’Arigbo and royal legends linked to its 41 hills.',
    },
    highlights: {
      fr: ['Les 41 collines granitiques', 'Colline de Kamaté & panoramas', 'Grotte Notre-Dame d’Arigbo', 'Randonnées au lever du soleil'],
      en: ['The 41 granite hills', 'Kamaté Hill viewpoints', 'Notre-Dame d’Arigbo grotto', 'Sunrise ridge hikes'],
    },
    activities: {
      fr: [
        'Randonnée guidée sur la colline de Kamaté et les chaos granitiques',
        'Visite de la grotte mariale d’Arigbo',
        'Dégustation de fruits locaux et cuisine des Collines',
        'Coucher de soleil panoramique sur la vallée',
      ],
      en: [
        'Guided hike up Kamaté Hill and granite formations',
        'Visit to the Arigbo sacred grotto',
        'Tasting regional fruits and Collines specialties',
        'Panoramic valley sunset photography',
      ],
    },
    bestTime: {
      fr: 'D’octobre à mars pour profiter de sentiers secs et d’un air matinal plus frais.',
      en: 'October to March for dry trails and crisp morning air.',
    },
    practical: {
      distance: { fr: '~205 km au nord de Cotonou (3h30)', en: '~205 km north of Cotonou (3.5 hrs)' },
      access: { fr: 'Route nationale bitumée RNIE 2', en: 'Paved RNIE 2 highway' },
      fees: { fr: 'Accès libre aux points de vue ; guide local recommandé pour la randonnée', en: 'Free viewpoints; local guide recommended for hikes' },
      tips: { fr: 'Emportez de l’eau et des baskets antidérapantes pour gravir le granit.', en: 'Carry plenty of water and grippy shoes for granite trails.' },
    },
    gallery: [
      { src: '/images/destinations/dassa-zoume.jpg', caption: { fr: 'Panorama sur la région depuis la colline de Kamaté', en: 'Panoramic view from Kamaté Hill' } },
      { src: '/images/destinations/dassa-zoume-2.jpg', caption: { fr: 'Chaos granitique emblématique de Dassa-Zoumè', en: 'Iconic granite boulder landscape of Dassa-Zoumè' } },
    ],
    relatedCircuitIds: ['exploration-nord-benin', 'grand-tour-du-benin'],
  },
  {
    slug: 'chutes-kota-tanougou',
    name: { fr: 'Chutes de Kota & Tanougou', en: 'Kota & Tanougou Waterfalls' },
    region: 'Nord',
    category: 'Nature & Safari',
    unesco: false,
    coords: [10.2117, 1.4486],
    image: '/images/destinations/chutes-kota.jpg',
    shortDesc: {
      fr: 'Cascades naturelles nichées dans la chaîne de l’Atacora, offrant bassins d’eau claire et forêts luxuriantes.',
      en: 'Natural waterfalls tucked inside the Atacora range, with crystal-clear pools and lush rock canyons.',
    },
    overview: {
      fr: 'À proximité de Natitingou, les chutes de Kota et de Tanougou comptent parmi les plus beaux sites écotouristiques du Bénin. Entourées de rochers stratifiés et de palmiers sauvages, elles invitent à la baignade et au dépaysement total.',
      en: 'Near Natitingou, the Kota and Tanougou waterfalls rank among Benin’s most enchanting ecotourism sites. Framed by layered rock cliffs and tropical vegetation, they offer refreshing pools and serene nature.',
    },
    history: {
      fr: 'Ces cours d’eau descendus de la chaîne de l’Atacora jouent depuis toujours un rôle vital pour l’irrigation et la vie des villages environnants qui préservent collectivement la propreté des sites.',
      en: 'Fed by the Atacora highlands, these streams have long sustained neighboring communities that work together to preserve the waterfalls’ natural beauty.',
    },
    highlights: {
      fr: ['Bassin naturel de Kota', 'Falaises rocheuses verdoyantes', 'Chutes de Tanougou', 'Sentiers de randonnée'],
      en: ['Kota natural swimming pool', 'Verdant rock cliffs', 'Tanougou cascades', 'Shaded hiking trails'],
    },
    activities: {
      fr: [
        'Baignade rafraîchissante dans la piscine naturelle de Kota',
        'Randonnée le long de la rivière et observation botanique',
        'Pique-nique écotouristique au pied des rochers',
        'Excursion couplée avec les Tata Somba de Natitingou',
      ],
      en: [
        'Refreshing swim in Kota’s natural basin',
        'Riverside hike and tropical flora observation',
        'Scenic picnic beneath the cliffs',
        'Combined day trip with Natitingou Tata Somba villages',
      ],
    },
    bestTime: {
      fr: 'De septembre à décembre pour un débit d’eau spectaculaire et une végétation luxuriante.',
      en: 'September to December for peak waterfall flow and lush green scenery.',
    },
    practical: {
      distance: { fr: '~20 km de Natitingou (~565 km de Cotonou)', en: '~20 km from Natitingou (~565 km from Cotonou)' },
      access: { fr: 'Piste praticable depuis Natitingou (4x4 conseillé en saison des pluies)', en: 'Good track from Natitingou (4x4 advised in rainy season)' },
      fees: { fr: 'Droit d’entrée communautaire modique', en: 'Small community conservation entry fee' },
      tips: { fr: 'Prévoyez maillot de bain, serviette et sandales d’eau.', en: 'Bring swimwear, towel and water sandals.' },
    },
    gallery: [
      { src: '/images/destinations/chutes-kota.jpg', caption: { fr: 'Bassin paisible et parois rocheuses des chutes de Kota', en: 'Tranquil pool and rock cliffs at Kota Falls' } },
      { src: '/images/destinations/chutes-kota-2.jpg', caption: { fr: 'Cascades naturelles de l’Atacora', en: 'Natural cascades of the Atacora mountains' } },
    ],
    relatedCircuitIds: ['exploration-nord-benin', 'circuit-nature-safari', 'grand-tour-du-benin'],
  },
  {
    slug: 'allada',
    name: { fr: 'Allada', en: 'Allada' },
    region: 'Sud',
    category: 'Patrimoine & Histoire',
    unesco: false,
    coords: [6.6655, 2.1514],
    image: '/images/destinations/allada.jpg',
    shortDesc: {
      fr: 'Berceau ancestral des royaumes d’Abomey et de Porto-Novo, terre de Toussaint Louverture et de l’ananas Pain de Sucre.',
      en: 'Ancestral cradle of the Dahomey and Porto-Novo kingdoms, birthplace of Toussaint Louverture’s heritage.',
    },
    overview: {
      fr: 'Entourée de plantations tropicales verdoyantes à une cinquantaine de kilomètres de Cotonou, Allada occupe une place fondatrice dans l’histoire royale du Bénin et de la diaspora caribéenne.',
      en: 'Surrounded by lush tropical plantations roughly 50 km from Cotonou, Allada holds a foundational place in Benin’s royal history and its historic link to the Caribbean diaspora.',
    },
    history: {
      fr: 'Fondé au XVIe siècle, le royaume d’Allada est la matrice historique d’où partirent les lignées royales d’Abomey et de Porto-Novo. La ville rend également hommage à Toussaint Louverture, héros de l’indépendance haïtienne dont le père était originaire d’Allada.',
      en: 'Founded in the 16th century, the Kingdom of Allada gave rise to both the Abomey and Porto-Novo dynasties. The town also honors Toussaint Louverture, leader of the Haitian Revolution whose ancestral roots trace back here.',
    },
    highlights: {
      fr: ['Place & monument Toussaint Louverture', 'Cour royale d’Allada', 'Plantations d’ananas Pain de Sucre', 'Traditions Vodun'],
      en: ['Toussaint Louverture monument', 'Allada Royal Court', 'Pain de Sucre pineapple farms', 'Living Vodun traditions'],
    },
    activities: {
      fr: [
        'Visite du monument et de l’esplanade Toussaint Louverture',
        'Découverte de l’histoire royale avec un guide local',
        'Dégustation d’ananas Pain de Sucre directement chez les producteurs',
        'Halte culturelle sur la route d’Abomey',
      ],
      en: [
        'Visit to the Toussaint Louverture monument',
        'Royal dynasty storytelling with a local guide',
        'Fresh Pain de Sucre pineapple tasting at local farms',
        'Cultural stopover en route to Abomey',
      ],
    },
    bestTime: {
      fr: 'Visitable toute l’année (temps agréable de novembre à mars).',
      en: 'Great year-round (especially pleasant November to March).',
    },
    practical: {
      distance: { fr: '~55 km au nord de Cotonou (1h15)', en: '~55 km north of Cotonou (1.25 hrs)' },
      access: { fr: 'Route nationale bitumée RNIE 2', en: 'Paved RNIE 2 highway' },
      fees: { fr: 'Accès libre au monument ; guide conseillé', en: 'Free monument access; guide recommended' },
      tips: { fr: 'Ne repartez pas sans goûter le célèbre ananas Pain de Sucre d’Allada.', en: 'Be sure to taste Allada’s famous sweet Pain de Sucre pineapple.' },
    },
    gallery: [
      { src: '/images/destinations/allada.jpg', caption: { fr: 'Monument dédié au général Toussaint Louverture à Allada', en: 'Monument honoring Toussaint Louverture in Allada' } },
      { src: '/images/destinations/allada-2.jpg', caption: { fr: 'Esplanade commémorative de Toussaint Louverture', en: 'Commemorative square of Toussaint Louverture' } },
    ],
    relatedCircuitIds: ['circuit-historique-culturel', 'grand-tour-du-benin'],
  },
  {
    slug: 'nikki-parakou',
    name: { fr: 'Nikki & Parakou', en: 'Nikki & Parakou' },
    region: 'Nord',
    category: 'Culture & Traditions',
    unesco: false,
    coords: [9.9401, 3.2108],
    image: '/images/destinations/nikki.jpg',
    shortDesc: {
      fr: 'Cœur du peuple Baatonou, célèbre pour la somptueuse fête équestre de la Gaani et les saveurs du Nord.',
      en: 'Heartland of the Baatonou people, famed for the dazzling Gaani equestrian festival and northern hospitality.',
    },
    overview: {
      fr: 'Entre le carrefour dynamique de Parakou et la cité impériale de Nikki, le Borgou révèle une facette majestueuse du Bénin : cavaliers d’apparat, trompettes sacrées Kakaki, fromage Wagassi et hospitalité chaleureuse.',
      en: 'Between bustling Parakou and the imperial city of Nikki, the Borgou region reveals a regal side of Benin: ceremonial horsemen, sacred Kakaki trumpets, Wagassi cheese and warm hospitality.',
    },
    history: {
      fr: 'Nikki est le siège historique de l’empereur des Baatonou (le Sinaboko). Chaque année, la fête de la Gaani célèbre l’unité et la bravoure de l’ancien empire à travers des parades de chevaux richement harnachés et des rituels ancestraux.',
      en: 'Nikki is the historic seat of the Baatonou emperor (Sinaboko). Every year, the Gaani festival celebrates the unity and heritage of the kingdom with ornate cavalry parades and royal rituals.',
    },
    highlights: {
      fr: ['Fête équestre de la Gaani', 'Cavaliers royaux Baatonou', 'Fromage traditionnel Wagassi', 'Grand marché de Parakou'],
      en: ['Gaani equestrian festival', 'Baatonou royal horsemen', 'Traditional Wagassi cheese', 'Parakou central market'],
    },
    activities: {
      fr: [
        'Assister aux parades royales de la Gaani (selon calendrier lunaire)',
        'Découvrir la fabrication traditionnelle du fromage Wagassi',
        'Explorer le musée en plein air et les marchés de Parakou',
        'Rencontre culturelle autour des musiques et récits Baatonou',
      ],
      en: [
        'Attend the royal Gaani parades (lunar calendar)',
        'Learn how traditional Fulani Wagassi cheese is crafted',
        'Explore Parakou’s open-air museum and vibrant markets',
        'Cultural exchange centered on Baatonou music and lore',
      ],
    },
    bestTime: {
      fr: 'Période sèche (novembre–mars) ou période de la Gaani (souvent août–septembre selon le calendrier lunaire).',
      en: 'Dry season (November–March) or during Gaani (typically August–September on the lunar calendar).',
    },
    practical: {
      distance: { fr: '~415 km (Parakou) à 520 km (Nikki) de Cotonou', en: '~415 km (Parakou) to 520 km (Nikki) from Cotonou' },
      access: { fr: 'Route bitumée RNIE 2 / liaison vers Nikki', en: 'Paved RNIE 2 highway / road link to Nikki' },
      fees: { fr: 'Accès culturel selon événement et site', en: 'Event and site fees vary by program' },
      tips: { fr: 'Réservez tôt si vous souhaitez vivre les festivités de la Gaani.', en: 'Book well in advance if traveling for the Gaani festival.' },
    },
    gallery: [
      { src: '/images/destinations/nikki.jpg', caption: { fr: 'Cavaliers Baatonou en tenues d’apparat lors de la Gaani', en: 'Baatonou horsemen in ceremonial robes during Gaani' } },
      { src: '/images/destinations/nikki-2.jpg', caption: { fr: 'Célébrations équestres traditionnelles à Nikki', en: 'Traditional equestrian celebrations in Nikki' } },
    ],
    relatedCircuitIds: ['exploration-nord-benin', 'grand-tour-du-benin'],
  },
]
