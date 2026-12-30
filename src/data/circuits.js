export const circuits = [
  {
    slug: 'decouverte-sud-benin',
    name: {
      fr: 'Découverte du Sud du Bénin',
      en: 'Southern Benin Discovery',
    },
    theme: 'culture',
    themeLabel: { fr: 'Essentiel & Lagunes', en: 'Essentials & Lagoons' },
    regions: ['Sud'],
    durationDays: 4,
    priceEur: 390,
    priceFcfa: 255000,
    groupSize: { fr: '2 à 12 pers.', en: '2–12 travelers' },
    bestSeason: { fr: 'Novembre – Mars', en: 'November – March' },
    image: '/images/destinations/ganvie.jpg',
    shortDesc: {
      fr: 'Un concentré captivant du Sud : Cotonou, la cité lacustre de Ganvié, la mémoire de Ouidah et les plages paisibles de Grand-Popo.',
      en: 'A captivating taste of the South: Cotonou, the stilt village of Ganvié, Ouidah’s living memory and Grand-Popo’s tranquil beaches.',
    },
    cities: {
      fr: ['Cotonou', 'Ganvié', 'Ouidah', 'Grand-Popo', 'La Bouche du Roy'],
      en: ['Cotonou', 'Ganvié', 'Ouidah', 'Grand-Popo', 'La Bouche du Roy'],
    },
    program: [
      {
        day: 1,
        title: { fr: 'Cotonou moderne & Esplanade de l’Amazone', en: 'Vibrant Cotonou & Amazone Monument' },
        desc: {
          fr: 'Accueil à l’aéroport, installation à l’hôtel, visite du monument de l’Amazone, du Mur Graffé et du marché international Dantokpa.',
          en: 'Airport pickup, hotel check-in, guided tour of the Amazone Monument, Mur Graffé mural and Dantokpa international market.',
        },
      },
      {
        day: 2,
        title: { fr: 'Ganvié, la Venise de l’Afrique', en: 'Ganvié, the Venice of Africa' },
        desc: {
          fr: 'Embarquement en pirogue sur le lac Nokoué, découverte des maisons sur pilotis, du marché flottant et déjeuner local au bord de l’eau.',
          en: 'Pirogue excursion across Lake Nokoué to explore stilt houses, the floating market and lakeside local lunch.',
        },
      },
      {
        day: 3,
        title: { fr: 'Ouidah, histoire & spiritualité Vodun', en: 'Ouidah, History & Vodun Heritage' },
        desc: {
          fr: 'Visite du Musée d’histoire (Fort portugais), du Temple des Pythons, de la Forêt sacrée de Kpassè et marche sur la Route des Captifs jusqu’à la Porte du Non-Retour.',
          en: 'History Museum (Portuguese Fort), Temple of Pythons, Kpassè Sacred Forest and walk along the Slave Route to the Door of No Return.',
        },
      },
      {
        day: 4,
        title: { fr: 'Grand-Popo & La Bouche du Roy', en: 'Grand-Popo & La Bouche du Roy' },
        desc: {
          fr: 'Navigation paisible dans les mangroves jusqu’à l’estuaire où le fleuve Mono rejoint l’Atlantique, détente sur la plage et retour à Cotonou.',
          en: 'Serene boat trip through the mangroves where the Mono River meets the Atlantic, beach relaxation and transfer back to Cotonou.',
        },
      },
    ],
    included: {
      fr: [
        'Transport privé climatisé avec chauffeur',
        'Guide local agréé francophone / anglophone',
        '3 nuits en hôtel de charme (petit-déjeuner inclus)',
        'Excursions en pirogue (Ganvié & Bouche du Roy)',
        'Droits d’entrée sur tous les sites mentionnés',
      ],
      en: [
        'Private air-conditioned vehicle with driver',
        'Certified French / English-speaking local guide',
        '3 nights in boutique hotels (breakfast included)',
        'Boat & pirogue excursions (Ganvié & Bouche du Roy)',
        'All entrance fees listed in the itinerary',
      ],
    },
    excluded: {
      fr: ['Vols internationaux & e-Visa', 'Déjeuners, dîners et boissons', 'Assurance voyage & pourboires'],
      en: ['International flights & e-Visa', 'Lunches, dinners and drinks', 'Travel insurance & tips'],
    },
  },
  {
    slug: 'circuit-historique-culturel',
    name: {
      fr: 'Circuit Historique & Culturel',
      en: 'History & Royal Culture Tour',
    },
    theme: 'patrimoine',
    themeLabel: { fr: 'Patrimoine & UNESCO', en: 'Heritage & UNESCO' },
    regions: ['Sud', 'Centre'],
    durationDays: 6,
    priceEur: 580,
    priceFcfa: 380000,
    groupSize: { fr: '2 à 10 pers.', en: '2–10 travelers' },
    bestSeason: { fr: 'Toute l’année (idéal Nov–Mar)', en: 'Year-round (best Nov–Mar)' },
    image: '/images/destinations/abomey.jpg',
    shortDesc: {
      fr: 'Sur les traces des rois du Danxomè, de l’architecture afro-brésilienne de Porto-Novo et des hauts lieux de mémoire d’Allada et Ouidah.',
      en: 'Follow the legacy of the kings of Dahomey, Porto-Novo’s Afro-Brazilian architecture and the sacred heritage of Allada and Ouidah.',
    },
    cities: {
      fr: ['Cotonou', 'Porto-Novo', 'Allada', 'Abomey', 'Agongointo', 'Ouidah'],
      en: ['Cotonou', 'Porto-Novo', 'Allada', 'Abomey', 'Agongointo', 'Ouidah'],
    },
    program: [
      {
        day: 1,
        title: { fr: 'Arrivée à Cotonou', en: 'Arrival in Cotonou' },
        desc: {
          fr: 'Transfert privé, dîner de bienvenue autour de spécialités béninoises (Amiwo au poulet braisé).',
          en: 'Private transfer and welcome dinner featuring Beninese specialties (red Amiwo with grilled chicken).',
        },
      },
      {
        day: 2,
        title: { fr: 'Porto-Novo, capitale culturelle', en: 'Porto-Novo, Cultural Capital' },
        desc: {
          fr: 'Découverte de la Grande Mosquée afro-brésilienne, du Musée Honmè et du Musée ethnographique.',
          en: 'Visit the Afro-Brazilian Great Mosque, Honmè Royal Palace Museum and the Ethnographic Museum.',
        },
      },
      {
        day: 3,
        title: { fr: 'Allada, berceau royal', en: 'Allada, Royal Cradle' },
        desc: {
          fr: 'Visite de la cour royale d’Allada, découverte de la filière de l’ananas Pain de Sucre et route vers Abomey.',
          en: 'Tour of Allada’s royal court, tasting of Pain de Sucre pineapple and drive north to Abomey.',
        },
      },
      {
        day: 4,
        title: { fr: 'Palais royaux d’Abomey (UNESCO) & Agongointo', en: 'Royal Palaces of Abomey (UNESCO) & Agongointo' },
        desc: {
          fr: 'Visite guidée des salles royales et bas-reliefs, rencontre avec les artisans d’appliqués et village souterrain d’Agongointo.',
          en: 'Guided tour of the royal halls and bas-reliefs, appliqué tapestry workshop and Agongointo underground site.',
        },
      },
      {
        day: 5,
        title: { fr: 'Route vers Ouidah & ateliers d’artisanat', en: 'Drive to Ouidah & Artisan Visits' },
        desc: {
          fr: 'Arrêt chez les potières de Sè puis visite de la Forêt sacrée de Kpassè et de la Place Chacha à Ouidah.',
          en: 'Stop to meet the potters of Sè, then explore Kpassè Sacred Forest and Place Chacha in Ouidah.',
        },
      },
      {
        day: 6,
        title: { fr: 'Route des Captifs & départ', en: 'Slave Route & Departure' },
        desc: {
          fr: 'Parcours mémoriel jusqu’à la Porte du Non-Retour, déjeuner face à l’océan et transfert aéroport.',
          en: 'Memorial walk to the Door of No Return, oceanfront lunch and transfer to Cotonou airport.',
        },
      },
    ],
    included: {
      fr: [
        'Véhicule climatisé privé et carburant',
        'Guide historien certifié sur tout le séjour',
        '5 nuits en hôtels sélectionnés + petits-déjeuners',
        'Entrées musées, palais royaux et ateliers',
        'Eau minérale à bord du véhicule',
      ],
      en: [
        'Private air-conditioned vehicle and fuel',
        'Certified historian guide throughout',
        '5 nights in selected hotels + breakfasts',
        'Museum, royal palace and workshop entries',
        'Bottled water in the vehicle',
      ],
    },
    excluded: {
      fr: ['Vols & e-Visa', 'Repas hors petits-déjeuners', 'Dépenses personnelles & pourboires'],
      en: ['Flights & e-Visa', 'Meals other than breakfast', 'Personal expenses & tips'],
    },
  },
  {
    slug: 'exploration-nord-benin',
    name: {
      fr: 'Exploration du Nord & Atacora',
      en: 'Northern Benin & Atacora Explorer',
    },
    theme: 'aventure',
    themeLabel: { fr: 'Montagnes & Traditions', en: 'Mountains & Traditions' },
    regions: ['Centre', 'Nord'],
    durationDays: 7,
    priceEur: 760,
    priceFcfa: 498000,
    groupSize: { fr: '2 à 8 pers.', en: '2–8 travelers' },
    bestSeason: { fr: 'Novembre – Mars', en: 'November – March' },
    image: '/images/destinations/natitingou.jpg',
    shortDesc: {
      fr: 'Une épopée vers les collines granitiques de Dassa-Zoumè, les châteaux de terre Tata Somba, les cascades de Kota et la culture Baatonou.',
      en: 'Journey across the granite hills of Dassa-Zoumè, earthen Tata Somba fortresses, Kota waterfalls and Baatonou royal heritage.',
    },
    cities: {
      fr: ['Dassa-Zoumè', 'Parakou', 'Nikki', 'Natitingou', 'Boukoumbé', 'Chutes de Kota'],
      en: ['Dassa-Zoumè', 'Parakou', 'Nikki', 'Natitingou', 'Boukoumbé', 'Kota Falls'],
    },
    program: [
      {
        day: 1,
        title: { fr: 'Route vers Dassa-Zoumè', en: 'Drive to Dassa-Zoumè' },
        desc: {
          fr: 'Départ matinal vers les Collines, randonnée douce autour des rochers granitiques et coucher de soleil panoramique.',
          en: 'Morning drive into the Collines region, gentle granite-hill hike and panoramic sunset.',
        },
      },
      {
        day: 2,
        title: { fr: 'Parakou & dégustation de Wagassi', en: 'Parakou & Wagassi Tasting' },
        desc: {
          fr: 'Immersion au marché de Parakou, découverte du savoir-faire peul autour du fromage traditionnel Wagassi et musée en plein air.',
          en: 'Explore Parakou market, learn about Fulani Wagassi cheese making and visit the open-air museum.',
        },
      },
      {
        day: 3,
        title: { fr: 'Nikki, cité impériale de la Gaani', en: 'Nikki, Imperial City of Gaani' },
        desc: {
          fr: 'Visite des environs du palais royal Baatonou et récit des traditions équestres de la fête annuelle de la Gaani.',
          en: 'Visit the Baatonou royal palace precincts and discover the equestrian legacy of the Gaani festival.',
        },
      },
      {
        day: 4,
        title: { fr: 'Arrivée à Natitingou (Atacora)', en: 'Arrival in Natitingou (Atacora)' },
        desc: {
          fr: 'Traversée des paysages montagneux de l’Atacora, visite du Musée régional de Natitingou.',
          en: 'Scenic drive into the Atacora mountains and visit to the Natitingou Regional Museum.',
        },
      },
      {
        day: 5,
        title: { fr: 'Pays des Tata Somba', en: 'Land of the Tata Somba' },
        desc: {
          fr: 'Rencontre avec les familles Betammaribè autour de Boukoumbé, visite intérieure d’un Tata Somba traditionnel.',
          en: 'Meet Betammaribè families near Boukoumbé and step inside an authentic Tata Somba earthen dwelling.',
        },
      },
      {
        day: 6,
        title: { fr: 'Cascades de Kota & artisanat', en: 'Kota Waterfalls & Crafts' },
        desc: {
          fr: 'Journée nature aux chutes de Kota, baignade rafraîchissante et temps libre dans les villages environnants.',
          en: 'Nature day at Kota waterfalls with refreshing swimming pools and relaxed village exploration.',
        },
      },
      {
        day: 7,
        title: { fr: 'Retour vers le Sud / Cotonou', en: 'Return Journey to Cotonou' },
        desc: {
          fr: 'Descente panoramique vers Cotonou (ou option vol intérieur depuis Parakou selon disponibilité).',
          en: 'Scenic return drive to Cotonou (or optional domestic transfer via Parakou subject to availability).',
        },
      },
    ],
    included: {
      fr: [
        '4x4 climatisé robuste avec chauffeur expérimenté',
        'Guide spécialiste du Nord et de l’Atacora',
        '6 nuits en hôtels et écolodges de charme',
        'Petits-déjeuners et droits d’entrée des sites',
      ],
      en: [
        'Comfortable air-conditioned 4x4 with experienced driver',
        'Northern Benin & Atacora specialist guide',
        '6 nights in hotels and boutique ecolodges',
        'Daily breakfasts and site entrance fees',
      ],
    },
    excluded: {
      fr: ['Vols internationaux & e-Visa', 'Déjeuners, dîners et boissons', 'Accès zone frontalière restreinte'],
      en: ['International flights & e-Visa', 'Lunches, dinners and drinks', 'Restricted border-zone permits'],
    },
  },
  {
    slug: 'circuit-nature-safari',
    name: {
      fr: 'Circuit Nature & Safari',
      en: 'Nature & Safari Circuit',
    },
    theme: 'nature',
    themeLabel: { fr: 'Écotourisme & Faune', en: 'Ecotourism & Wildlife' },
    regions: ['Nord', 'Centre'],
    durationDays: 5,
    priceEur: 690,
    priceFcfa: 452000,
    groupSize: { fr: '2 à 6 pers.', en: '2–6 travelers' },
    bestSeason: { fr: 'Selon avis sécuritaire officiel', en: 'Subject to official advisory' },
    image: '/images/destinations/pendjari.jpg',
    shortDesc: {
      fr: 'Itinéraire nature axé sur la savane soudanienne, les chutes de Tanougou/Kota et — dès réouverture officielle — le Parc National de la Pendjari.',
      en: 'Nature itinerary highlighting Sudanian savanna, Tanougou/Kota waterfalls and — upon official reopening — Pendjari National Park.',
    },
    cities: {
      fr: ['Natitingou', 'Chutes de Kota', 'Chutes de Tanougou', 'Parc de la Pendjari (si ouvert)'],
      en: ['Natitingou', 'Kota Falls', 'Tanougou Falls', 'Pendjari Park (if open)'],
    },
    program: [
      {
        day: 1,
        title: { fr: 'Briefing écotourisme & Atacora', en: 'Ecotourism Briefing & Atacora' },
        desc: {
          fr: 'Accueil à Natitingou, point sécurité actualisé avec notre guide nature et coucher de soleil sur la chaîne de l’Atacora.',
          en: 'Welcome in Natitingou, live safety briefing with our nature guide and sunset over the Atacora ridge.',
        },
      },
      {
        day: 2,
        title: { fr: 'Cascades de Kota & biodiversité locale', en: 'Kota Falls & Local Biodiversity' },
        desc: {
          fr: 'Randonnée guidée le long de la rivière, observation d’oiseaux et flore tropicale.',
          en: 'Guided hike along the river valley, birding and tropical flora discovery.',
        },
      },
      {
        day: 3,
        title: { fr: 'Immersion savane / Alternative Tanougou', en: 'Savanna Immersion / Tanougou Alternative' },
        desc: {
          fr: 'Safari en 4x4 dans la Pendjari si l’accès civil est autorisé ; sinon journée aux chutes de Tanougou et villages de piémont.',
          en: '4x4 safari in Pendjari if civilian access is permitted; otherwise full day at Tanougou Falls and foothill villages.',
        },
      },
      {
        day: 4,
        title: { fr: 'Rencontres communautaires & Tata Somba', en: 'Community Visits & Tata Somba' },
        desc: {
          fr: 'Découverte des savoir-faire agricoles durables et visite guidée de concessions Tata Somba.',
          en: 'Discover sustainable local farming and enjoy a guided visit of Tata Somba compounds.',
        },
      },
      {
        day: 5,
        title: { fr: 'Matinée panoramique & transfert retour', en: 'Scenic Morning & Return Transfer' },
        desc: {
          fr: 'Derniers achats artisanaux et transfert vers votre prochaine étape.',
          en: 'Last artisan stops and transfer to your onward destination.',
        },
      },
    ],
    included: {
      fr: ['Véhicule 4x4 safari', 'Guide naturaliste agréé', '4 nuits en écolodge', 'Petits-déjeuners'],
      en: ['Safari 4x4 vehicle', 'Certified naturalist guide', '4 nights in ecolodge', 'Daily breakfasts'],
    },
    excluded: {
      fr: ['Permis parc si applicable', 'Repas du midi et soir', 'Assurance & vols'],
      en: ['Park permits where applicable', 'Lunches & dinners', 'Insurance & flights'],
    },
  },
  {
    slug: 'decouverte-plages-beninoises',
    name: {
      fr: 'Découverte des Plages Béninoises',
      en: 'Benin Beaches & Lagoons Escape',
    },
    theme: 'detente',
    themeLabel: { fr: 'Balnéaire & Détente', en: 'Coast & Relaxation' },
    regions: ['Sud'],
    durationDays: 4,
    priceEur: 340,
    priceFcfa: 223000,
    groupSize: { fr: '2 à 15 pers.', en: '2–15 travelers' },
    bestSeason: { fr: 'Octobre – Avril', en: 'October – April' },
    image: '/images/destinations/grand-popo.jpg',
    shortDesc: {
      fr: 'Cocoteraies sauvages, lagunes paisibles, coucher de soleil à Fidjrossè, Ouidah Plage et escapade fluviale à La Bouche du Roy.',
      en: 'Palm-fringed shores, serene lagoons, Fidjrossè sunsets, Ouidah Beach and a boat escape to La Bouche du Roy.',
    },
    cities: {
      fr: ['Cotonou (Fidjrossè)', 'Ouidah Plage', 'Grand-Popo', 'Avlékété', 'La Bouche du Roy'],
      en: ['Cotonou (Fidjrossè)', 'Ouidah Beach', 'Grand-Popo', 'Avlékété', 'La Bouche du Roy'],
    },
    program: [
      {
        day: 1,
        title: { fr: 'Route des Pêches & coucher de soleil', en: 'Route des Pêches & Sunset' },
        desc: {
          fr: 'Installation en bord de mer à Fidjrossè, promenade sur la Route des Pêches et poisson braisé les pieds dans le sable.',
          en: 'Beachfront check-in at Fidjrossè, stroll along the coastal Route des Pêches and grilled fish dinner.',
        },
      },
      {
        day: 2,
        title: { fr: 'Ouidah Plage & route côtière', en: 'Ouidah Beach & Coastal Drive' },
        desc: {
          fr: 'Visite de la Porte du Non-Retour, détente sur les longues plages de sable doré et route panoramique vers Grand-Popo.',
          en: 'Door of No Return visit, beach downtime and scenic coastal transfer to Grand-Popo.',
        },
      },
      {
        day: 3,
        title: { fr: 'Excursion à La Bouche du Roy', en: 'La Bouche du Roy Excursion' },
        desc: {
          fr: 'Navigation en pirogue dans la réserve de mangroves, baignade calme et observation de la ponte des tortues (selon saison).',
          en: 'Pirogue cruise through the mangrove reserve, calm swimming and seasonal sea turtle observation.',
        },
      },
      {
        day: 4,
        title: { fr: 'Matinée libre & retour à Cotonou', en: 'Leisure Morning & Return to Cotonou' },
        desc: {
          fr: 'Petit-déjeuner face à l’océan, temps libre sous les cocotiers et transfert retour.',
          en: 'Oceanfront breakfast, leisure time under the palms and return transfer.',
        },
      },
    ],
    included: {
      fr: ['Transferts côtiers climatisés', '3 nuits en hôtel bord de mer', 'Petits-déjeuners', 'Balade en bateau à La Bouche du Roy'],
      en: ['Air-conditioned coastal transfers', '3 nights in beachfront hotel', 'Daily breakfasts', 'La Bouche du Roy boat trip'],
    },
    excluded: {
      fr: ['Repas midi & soir', 'Activités nautiques optionnelles', 'Pourboires'],
      en: ['Lunches & dinners', 'Optional water sports', 'Tips'],
    },
  },
  {
    slug: 'grand-tour-du-benin',
    name: {
      fr: 'Grand Tour du Bénin',
      en: 'Grand Tour of Benin',
    },
    theme: 'complet',
    themeLabel: { fr: 'Expérience Complète', en: 'Complete Experience' },
    regions: ['Sud', 'Centre', 'Nord'],
    durationDays: 12,
    priceEur: 1290,
    priceFcfa: 846000,
    groupSize: { fr: '2 à 10 pers.', en: '2–10 travelers' },
    bestSeason: { fr: 'Novembre – Mars', en: 'November – March' },
    image: '/images/destinations/nikki.jpg',
    shortDesc: {
      fr: 'L’itinéraire signature pour embrasser tout le Bénin : océan, cités lacustres, royaumes royaux UNESCO, collines sacrées et montagnes Tata Somba.',
      en: 'Our signature journey spanning all of Benin: Atlantic coast, stilt villages, UNESCO royal capitals, sacred hills and Tata Somba highlands.',
    },
    cities: {
      fr: ['Cotonou', 'Porto-Novo', 'Ganvié', 'Ouidah', 'Grand-Popo', 'Abomey', 'Dassa-Zoumè', 'Parakou', 'Nikki', 'Natitingou', 'Kota'],
      en: ['Cotonou', 'Porto-Novo', 'Ganvié', 'Ouidah', 'Grand-Popo', 'Abomey', 'Dassa-Zoumè', 'Parakou', 'Nikki', 'Natitingou', 'Kota'],
    },
    program: [
      { day: 1, title: { fr: 'Cotonou — accueil & découverte urbaine', en: 'Cotonou — Welcome & Urban Discovery' }, desc: { fr: 'Arrivée, transfert, Esplanade de l’Amazone et marché Dantokpa.', en: 'Arrival, transfer, Amazone Monument and Dantokpa market.' } },
      { day: 2, title: { fr: 'Porto-Novo & architecture afro-brésilienne', en: 'Porto-Novo & Afro-Brazilian Heritage' }, desc: { fr: 'Grande Mosquée, Musée Honmè et jardins historiques.', en: 'Great Mosque, Honmè Palace Museum and historic gardens.' } },
      { day: 3, title: { fr: 'Ganvié en pirogue', en: 'Ganvié by Pirogue' }, desc: { fr: 'Traversée matinale du lac Nokoué et immersion lacustre.', en: 'Morning crossing of Lake Nokoué and stilt-village immersion.' } },
      { day: 4, title: { fr: 'Ouidah, mémoire & spiritualité', en: 'Ouidah, Memory & Spirituality' }, desc: { fr: 'Fort portugais, Temple des Pythons, Route des Captifs et Porte du Non-Retour.', en: 'Portuguese Fort, Temple of Pythons, Slave Route and Door of No Return.' } },
      { day: 5, title: { fr: 'Grand-Popo & Bouche du Roy', en: 'Grand-Popo & Bouche du Roy' }, desc: { fr: 'Estuaire du Mono, mangroves et détente atlantique.', en: 'Mono River estuary, mangroves and coastal relaxation.' } },
      { day: 6, title: { fr: 'Allada & route vers Abomey', en: 'Allada & Drive to Abomey' }, desc: { fr: 'Berceau royal d’Allada et ateliers de poterie de Sè.', en: 'Royal cradle of Allada and Sè pottery workshops.' } },
      { day: 7, title: { fr: 'Abomey (UNESCO) & Agongointo', en: 'Abomey (UNESCO) & Agongointo' }, desc: { fr: 'Palais royaux, bas-reliefs polychromes et site souterrain.', en: 'Royal palaces, polychrome bas-reliefs and underground site.' } },
      { day: 8, title: { fr: 'Les 41 collines de Dassa-Zoumè', en: 'The 41 Hills of Dassa-Zoumè' }, desc: { fr: 'Randonnée panoramique et grottes sacrées.', en: 'Panoramic hiking and sacred rock formations.' } },
      { day: 9, title: { fr: 'Parakou & Nikki (culture Baatonou)', en: 'Parakou & Nikki (Baatonou Culture)' }, desc: { fr: 'Gastronomie Wagassi et histoire impériale de la Gaani.', en: 'Wagassi cheese tasting and imperial legacy of Gaani.' } },
      { day: 10, title: { fr: 'Natitingou & Tata Somba', en: 'Natitingou & Tata Somba' }, desc: { fr: 'Villages Betammaribè et architecture fortifiée en terre.', en: 'Betammaribè villages and earthen fortified homes.' } },
      { day: 11, title: { fr: 'Chutes de Kota & retour par le Centre', en: 'Kota Falls & Southbound Drive' }, desc: { fr: 'Baignade aux cascades et nuit étape dans le Centre.', en: 'Refreshing waterfall swim and overnight stop in Central Benin.' } },
      { day: 12, title: { fr: 'Cotonou — artisanat & vol retour', en: 'Cotonou — Crafts & Departure' }, desc: { fr: 'Derniers souvenirs au centre artisanal et transfert aéroport.', en: 'Final souvenir shopping at the craft center and airport transfer.' } },
    ],
    included: {
      fr: [
        '4x4 climatisé privé avec chauffeur-expert',
        'Guide national bilingue dédié (12 jours)',
        '11 nuits en hôtels et lodges sélectionnés',
        'Petits-déjeuners quotidiens et 2 dîners traditionnels',
        'Toutes les excursions en pirogue et entrées de sites',
      ],
      en: [
        'Private air-conditioned 4x4 with expert driver',
        'Dedicated bilingual national guide (12 days)',
        '11 nights in curated hotels and lodges',
        'Daily breakfasts and 2 traditional dinners',
        'All boat excursions and site entrance fees',
      ],
    },
    excluded: {
      fr: ['Vols internationaux & e-Visa', 'Repas non mentionnés & boissons', 'Assurance voyage & pourboires'],
      en: ['International flights & e-Visa', 'Meals not listed & beverages', 'Travel insurance & tips'],
    },
  },
]
