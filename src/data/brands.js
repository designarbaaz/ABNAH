export const BRANDS = [
  {
    id: 'cincin',
    name: 'CinCin',
    logoBlack: './assets/logos/black/Black-02.png',
    logoWhite: './assets/logos/white/White-02.png',
    type: 'Italian Kitchen & Wine Bar',
    cities: ['Mumbai'],
    primaryLocation: 'Bandra Kurla Complex, Mumbai',
    shortDesc: 'Convivial Italian cicchetti, handmade pasta, and coastal aperitivi rooted in shared table warmth.',
    overview:
      'Born from the spirit of an Italian toast, CinCin brings regional Italian dining to Mumbai with sunlit terraces, artisanal wood-fired sourdough pizzas, and an expressive cellar of low-intervention Italian wines.',
    heroImage: './assets/media/brand-cincin.png',
    website: 'https://cincin.in',
    eatAppId: 'cincin-bkc',
    zomatoUrl: 'https://www.zomato.com',
    chef: {
      name: 'Chef Matteo Ferretti',
      role: 'Culinary Director — Italian Concepts',
      photo: './assets/media/chef-portrait.png',
      quote: 'Great Italian cooking is restraint: flour, heritage tomatoes, olive oil, and the patience to let each speak.'
    },
    dishes: [
      { title: 'Burrata & Heirloom Fig', desc: 'Pugliese burrata, charred figs, wildflower honey, and aged Modena balsamic.', img: './assets/media/edit-ube.png' },
      { title: 'Truffle Tagliolini', desc: 'Hand-cut 36-yolk egg pasta emulsified with aged Parmigiano and shaved Umbrian truffle.', img: './assets/media/life-at-abnah.png' },
      { title: 'Tiramisu al Tavolo', desc: 'Tableside espresso-soaked savoiardi layered with whipped mascarpone.', img: './assets/media/hero-interior.png' }
    ],
    testimonials: [
      { quote: 'The most effortless BKC terrace for long lunches and late-evening negronis.', source: 'Condé Nast Traveller India' },
      { quote: 'Handmade pasta with genuine regional soul—never overcomplicated.', source: 'Vogue India Dining Guide' }
    ],
    menuSections: [
      { title: 'Cicchetti & Antipasti', items: ['Burrata & Fig — ₹1,150', 'Arancini al Tartufo — ₹890', 'Carpaccio di Manzo — ₹1,250'] },
      { title: 'Pasta Fresca', items: ['Truffle Tagliolini — ₹1,650', 'Cacio e Pepe — ₹1,290', 'Prawn Spaghetti — ₹1,550'] }
    ]
  },
  {
    id: 'hakkasan',
    name: 'Hakkasan',
    logoBlack: './assets/logos/black/Black-04.png',
    logoWhite: './assets/logos/white/White-04.png',
    type: 'Modern Cantonese Fine Dining',
    cities: ['Mumbai'],
    primaryLocation: 'Bandra West, Mumbai',
    shortDesc: 'Michelin-pedigree modern Cantonese cuisine, hand-pleated dim sum, and architectural latticework.',
    overview:
      'Hakkasan Mumbai pairs centuries-old Cantonese technique with modern culinary precision inside a serene, timber-latticed sanctuary in Bandra. Every dish balances smoky wok hei, seasonal Indian produce, and iconic house signatures.',
    heroVideo: './assets/media/hero-walkthrough.mp4',
    heroImage: './assets/media/hero-interior.png',
    website: 'https://hakkasan.com/mumbai',
    eatAppId: 'hakkasan-mumbai',
    zomatoUrl: 'https://www.zomato.com',
    chef: {
      name: 'Chef Lim Wei',
      role: 'Head Chef — Hakkasan Mumbai',
      photo: './assets/media/chef-portrait.png',
      quote: 'Dim sum is geometry and heat—one millimeter of wrapper thickness changes the entire experience.'
    },
    dishes: [
      { title: 'Crispy Duck Salad', desc: 'Shredded roasted duck, pomelo, pine nuts, and fragrant shallot plum dressing.', img: './assets/media/hero-interior.png' },
      { title: 'Supreme Dim Sum Platter', desc: 'Hand-pleated har gau, truffle edamame, and wild mushroom dumplings.', img: './assets/media/edit-izakaya.png' },
      { title: 'Stir-Fry Black Pepper Rib-Eye', desc: 'Seared tenderloin with Merlot reduction and Sarawak black pepper.', img: './assets/media/life-at-abnah.png' }
    ],
    testimonials: [
      { quote: 'An enduring benchmark for modern Cantonese craft in Mumbai.', source: 'Monocle City Survey' },
      { quote: 'Dim sum artistry paired with impeccable floor choreography.', source: 'The Nod Mag' }
    ],
    menuSections: [
      { title: 'Dim Sum', items: ['Har Gau — ₹950', 'Truffle Edamame Dumpling — ₹850', 'Crispy Duck Roll — ₹1,100'] },
      { title: 'Wok & Grill', items: ['Sanpei Chicken — ₹1,450', 'Chilean Sea Bass in Honey — ₹3,600', 'Truffle Fried Rice — ₹1,350'] }
    ]
  },
  {
    id: 'jolies',
    name: "Jolie's",
    logoBlack: './assets/logos/black/Black-05.png',
    logoWhite: './assets/logos/white/White-05.png',
    type: 'Private Members Club & Dining',
    cities: ['Mumbai'],
    primaryLocation: 'Worli, Mumbai',
    shortDesc: 'Aditya Birla Experiences flagship private club for art, culture, conversation, and contemporary dining.',
    overview:
      "Spanning expansive rooms overlooking Worli, Jolie's is ABNAH's cultural salon and members-only house—uniting curated art programming, intimate acoustic evenings, and bespoke chef-led dining.",
    heroImage: './assets/media/brand-jolies.png',
    website: 'https://jolies.in',
    eatAppId: 'jolies-worli',
    zomatoUrl: null,
    chef: {
      name: 'Chef Rhea Deshmukh',
      role: 'Executive Club Chef',
      photo: './assets/media/chef-portrait.png',
      quote: 'Cooking for a members house means honoring daily rituals as deeply as milestone celebrations.'
    },
    dishes: [
      { title: 'Heirloom Tomato & Stracciatella Tart', desc: 'Caramelized puff pastry with confit heirloom tomatoes and basil oil.', img: './assets/media/edit-ube.png' },
      { title: 'Miso Glazed Black Cod', desc: '48-hour white miso marinade with charred bok choy and yuzu dashi.', img: './assets/media/edit-izakaya.png' }
    ],
    testimonials: [
      { quote: 'A rare sanctuary where Mumbai’s creative, business, and culinary circles intersect.', source: 'Architectural Digest India' }
    ],
    menuSections: [
      { title: 'Club Classics', items: ['Wild Mushroom Risotto — ₹1,450', 'Miso Black Cod — ₹3,200'] }
    ]
  },
  {
    id: 'nara-thai',
    name: 'Nara Thai',
    logoBlack: './assets/logos/black/Black-07.png',
    logoWhite: './assets/logos/white/White-07.png',
    type: 'Authentic Thai Kitchen',
    cities: ['Mumbai', 'Delhi NCR'],
    primaryLocation: 'BKC & Worli, Mumbai | New Delhi',
    shortDesc: 'Award-winning Bangkok heritage recipes crafted with fresh Thai herbs, mortar-pounded pastes, and warm hospitality.',
    overview:
      'Founded in Bangkok and stewarded in India by ABNAH, Nara Thai celebrates the vibrancy of regional Thai kitchens—from boat noodles and green curries to crisp pomelo salads and coconut desserts.',
    heroImage: './assets/media/life-at-abnah.png',
    website: 'https://narathai.in',
    eatAppId: 'nara-thai',
    zomatoUrl: 'https://www.zomato.com',
    chef: {
      name: 'Chef Somchai Boonma',
      role: 'Master Thai Chef',
      photo: './assets/media/chef-portrait.png',
      quote: 'Every curry paste begins in granite mortar—never a shortcut.'
    },
    dishes: [
      { title: 'Yum Som O (Pomelo Salad)', desc: 'Sweet pink pomelo tossed with toasted coconut, peanuts, and tamarind chili.', img: './assets/media/edit-ube.png' },
      { title: 'Massaman Lamb Curry', desc: 'Slow-braised lamb shank simmered with roasted spices and baby potatoes.', img: './assets/media/life-at-abnah.png' }
    ],
    testimonials: [
      { quote: 'Unapologetically vibrant flavours balanced with quiet dining polish.', source: 'Times Food Guide' }
    ],
    menuSections: [
      { title: 'Appetisers & Salads', items: ['Pomelo Salad — ₹825', 'Thai Herb Chicken Satay — ₹790'] },
      { title: 'Curries & Wok', items: ['Green Curry — ₹1,050', 'Pad Kra Pao — ₹980'] }
    ]
  },
  {
    id: 'ode',
    name: 'Ode',
    logoBlack: './assets/logos/black/Black-08.png',
    logoWhite: './assets/logos/white/White-08.png',
    type: 'Modern Regional Dining & Bar',
    cities: ['Mumbai'],
    primaryLocation: 'Worli, Mumbai',
    shortDesc: 'An atmospheric tribute to heritage produce, open-fire cooking, and contemporary Indian storytelling.',
    overview:
      'Ode brings together Chef Rahul Akerkar’s ingredient-first philosophy with ABNAH’s hospitality craft—highlighting heirloom grains, wood-fired seafood, and thoughtful cocktails in a warmly lit industrial space.',
    heroImage: './assets/media/brand-ode.png',
    website: 'https://ode.in',
    eatAppId: 'ode-worli',
    zomatoUrl: 'https://www.zomato.com',
    chef: {
      name: 'Chef Vikramaditya Nair',
      role: 'Chef Patron — Ode',
      photo: './assets/media/chef-portrait.png',
      quote: 'Every plate at Ode begins with a conversation with a farmer, forager, or fisherman.'
    },
    dishes: [
      { title: 'Charred Jackfruit & Smoked Bone Broth', desc: 'Wood-roasted coastal spice glaze with fermented rice flatbread.', img: './assets/media/edit-izakaya.png' },
      { title: 'Caramelized Ube & Buckwheat Mille-Feuille', desc: 'Crisp buckwheat layers with whipped ube cream and roasted jaggery.', img: './assets/media/edit-ube.png' }
    ],
    testimonials: [
      { quote: 'Quietly confident, deeply personal cooking that lingers long after the final course.', source: 'The Nod Mag' }
    ],
    menuSections: [
      { title: 'Small Plates', items: ['Heirloom Beet Tartare — ₹780', 'Smoked Duck Samosa — ₹940'] },
      { title: 'Hearth & Fire', items: ['Wood-Fired Snapper — ₹1,850', 'Black Garlic Short Rib — ₹2,250'] }
    ]
  },
  {
    id: 'yauatcha',
    name: 'Yauatcha',
    logoBlack: './assets/logos/black/Black-11.png',
    logoWhite: './assets/logos/white/White-11.png',
    type: 'Dim Sum Teahouse & Patisserie',
    cities: ['Mumbai', 'Bengaluru', 'Kolkata'],
    primaryLocation: 'Mumbai · Bengaluru · Kolkata',
    shortDesc: 'Contemporary Cantonese dim sum teahouse paired with European-inspired patisserie and rare loose-leaf teas.',
    overview:
      'Yauatcha reimagines the traditional Chinese teahouse as a vibrant all-day social space across Mumbai, Bengaluru, and Kolkata—where steamed dumplings meet delicate macaron and petit gâteau craft.',
    heroImage: './assets/media/hero-interior.png',
    website: 'https://yauatcha.com',
    eatAppId: 'yauatcha-india',
    zomatoUrl: 'https://www.zomato.com',
    chef: {
      name: 'Chef Tan Wei Ming',
      role: 'Group Executive Dim Sum Chef',
      photo: './assets/media/chef-portrait.png',
      quote: 'Tea, steam, and patisserie share the same discipline: temperature and timing.'
    },
    dishes: [
      { title: 'Venison Puff', desc: 'Flaky pastry filled with slow-braised spiced filling and toasted sesame.', img: './assets/media/edit-izakaya.png' },
      { title: 'Raspberry Delice', desc: 'Dark chocolate mousse, raspberry compote, and hazelnut crunch.', img: './assets/media/edit-ube.png' }
    ],
    testimonials: [
      { quote: 'Still the gold standard for weekend dim sum and afternoon patisserie across three metros.', source: 'Harper’s Bazaar India' }
    ],
    menuSections: [
      { title: 'Steamed & Baked', items: ['Prawn & Chive Dumpling — ₹780', 'Crispy Prawn Cheung Fun — ₹990'] },
      { title: 'Patisserie', items: ['Raspberry Delice — ₹620', 'Pecan Coffee Gateau — ₹640'] }
    ]
  },
  {
    id: 'supa-san',
    name: 'Supa San',
    logoBlack: './assets/logos/black/Black-09.png',
    logoWhite: './assets/logos/white/White-09.png',
    type: 'Japanese Izakaya & Cocktail Bar',
    cities: ['Mumbai'],
    primaryLocation: 'Bandra Kurla Complex, Mumbai',
    shortDesc: 'High-energy Japanese izakaya celebrating binchotan yakitori, crisp tempura, and Tokyo street culture.',
    overview:
      'Supa San distills the late-night buzz of Shibuya and Shinjuku alleys into a graphic, bold Mumbai izakaya—anchored by charcoal-kissed robata skewers, house-fermented ramen broths, and highball culture.',
    heroImage: './assets/media/edit-izakaya.png',
    website: 'https://supasan.in',
    eatAppId: 'supa-san-bkc',
    zomatoUrl: 'https://www.zomato.com',
    chef: {
      name: 'Chef Kenji Takahashi',
      role: 'Izakaya Culinary Lead',
      photo: './assets/media/chef-portrait.png',
      quote: 'An izakaya is equal parts smoke, salt, laughter, and the clink of cold highballs.'
    },
    dishes: [
      { title: 'Binchotan Tsukune Skewers', desc: 'Charcoal-grilled minced chicken skewers glazed in aged tare and cured yolk.', img: './assets/media/edit-izakaya.png' },
      { title: 'Shokupan Katsu Sando', desc: 'Crisp heritage katsu tucked in house-baked milk bread with yuzu mustard.', img: './assets/media/life-at-abnah.png' }
    ],
    testimonials: [
      { quote: 'Playful, loud in the right ways, and seriously precise at the robata grill.', source: 'GQ India' }
    ],
    menuSections: [
      { title: 'Robata & Skewers', items: ['Chicken Tsukune — ₹720', 'Shiitake & Sansho — ₹650'] },
      { title: 'Ramen & Sando', items: ['Spicy Miso Ramen — ₹1,050', 'Katsu Sando — ₹980'] }
    ]
  },
  {
    id: 'bay-21',
    name: 'Bay 21',
    logoBlack: './assets/logos/black/Black-01.png',
    logoWhite: './assets/logos/white/White-01.png',
    type: 'Coastal Waterfront Kitchen',
    cities: ['Mumbai'],
    primaryLocation: 'Worli Sea Face, Mumbai',
    shortDesc: 'Breezy coastal dining inspired by Indian shoreline kitchens, fresh catch grills, and sunset cocktails.',
    overview:
      'Bay 21 honors coastal craft—pairing day-boat seafood, cold-pressed coconut curries, and crisp botanical drinks with sweeping Arabian Sea light.',
    heroImage: './assets/media/hero-interior.png',
    website: 'https://bay21.in',
    eatAppId: 'bay21-worli',
    zomatoUrl: 'https://www.zomato.com',
    chef: {
      name: 'Chef Devika Kamat',
      role: 'Coastal Kitchen Head',
      photo: './assets/media/chef-portrait.png',
      quote: 'Coastal food is alive when spices are ground fresh the morning the boats land.'
    },
    dishes: [
      { title: 'Malabar Lobster Roast', desc: 'Roasted curry leaf butter, tellicherry pepper, and flaky appam.', img: './assets/media/life-at-abnah.png' }
    ],
    testimonials: [
      { quote: 'Breezy elegance with real coastal authenticity.', source: 'Conde Nast India' }
    ],
    menuSections: [
      { title: 'Coastal Plates', items: ['Prawn Ghee Roast — ₹1,350', 'Appam & Stew — ₹880'] }
    ]
  },
  {
    id: 'waarsa',
    name: 'Waarsa',
    logoBlack: './assets/logos/black/Black-10.png',
    logoWhite: './assets/logos/white/White-10.png',
    type: 'Awadhi & Royal Heritage Dining',
    cities: ['Mumbai'],
    primaryLocation: 'Nariman Point (NCPA), Mumbai',
    shortDesc: 'Heirloom Awadhi and royal Lucknowi cuisine reinterpreted with scholarly grace at NCPA.',
    overview:
      'Meaning heritage, Waarsa preserves slow-cooked dum pukht traditions, fragrant saffron biryanis, and delicate kebabs in collaboration with master khansamas inside Mumbai’s cultural landmark.',
    heroImage: './assets/media/hero-interior.png',
    website: 'https://waarsa.in',
    eatAppId: 'waarsa-ncpa',
    zomatoUrl: 'https://www.zomato.com',
    chef: {
      name: 'Chef Mukhtar Qureshi',
      role: 'Master Khansama — Waarsa',
      photo: './assets/media/chef-portrait.png',
      quote: 'Dum cooking teaches silence: seal the vessel, trust the embers, and wait.'
    },
    dishes: [
      { title: 'Kakori Kebab & Ulta Tawa Paratha', desc: 'Melt-in-mouth spiced skewers perfumed with kewra and rosewater.', img: './assets/media/life-at-abnah.png' },
      { title: 'Awadhi Subz & Dum Biryani', desc: 'Aged basmati steamed with saffron milk and whole potli spices.', img: './assets/media/hero-interior.png' }
    ],
    testimonials: [
      { quote: 'An unforgettable cultural dining room where history feels immediate.', source: 'Mint Lounge' }
    ],
    menuSections: [
      { title: 'Kebabs & Shorba', items: ['Galouti Kebab — ₹1,150', 'Badam Shorba — ₹580'] },
      { title: 'Dum Pukht', items: ['Lucknowi Mutton Biryani — ₹1,550', 'Dal Waarsa — ₹920'] }
    ]
  },
  {
    id: 'flint',
    name: 'Flint',
    logoBlack: './assets/logos/black/Black-03.png',
    logoWhite: './assets/logos/white/White-03.png',
    type: 'Open-Fire Grill & Spirits',
    cities: ['Mumbai', 'Pune'],
    primaryLocation: 'Lower Parel, Mumbai | Koregaon Park, Pune',
    shortDesc: 'Primal live-fire cooking, aged cuts, charred vegetables, and smoked craft spirits.',
    overview:
      'Built around an open hearth of tamarind and applewood embers, Flint celebrates elemental cooking—dry-aged cuts, blistered heirloom vegetables, and bold fermented glazes.',
    heroImage: './assets/media/edit-izakaya.png',
    website: 'https://flintgrill.in',
    eatAppId: 'flint-lp',
    zomatoUrl: 'https://www.zomato.com',
    chef: {
      name: 'Chef Kabir Malhotra',
      role: 'Grillmaster — Flint',
      photo: './assets/media/chef-portrait.png',
      quote: 'Fire is an ingredient—every wood species leaves its own signature on the plate.'
    },
    dishes: [
      { title: 'Ember-Roasted Cauliflower & Tahini', desc: 'Whole smoked cauliflower with black garlic miso and toasted dukkah.', img: './assets/media/edit-izakaya.png' }
    ],
    testimonials: [
      { quote: 'Visceral, refined, and built for spirited late dinners.', source: 'Esquire India' }
    ],
    menuSections: [
      { title: 'From the Hearth', items: ['Charred Cabbage & Truffle Jus — ₹890', 'Wood-Fired Ribeye — ₹3,400'] }
    ]
  },
  {
    id: 'ingoodco',
    name: 'ingoodco',
    logoBlack: './assets/logos/black/Black-12.png',
    logoWhite: './assets/logos/white/White-12.png',
    type: 'All-Day Café, Bakery & Community Space',
    cities: ['Mumbai', 'Bengaluru'],
    primaryLocation: 'Bandra, Mumbai | Indiranagar, Bengaluru',
    shortDesc: 'Neighborhood café, specialty coffee roastery, and creative gathering table featuring seasonal Ube and artisanal bakes.',
    overview:
      'ingoodco is ABNAH’s everyday community living room—serving single-origin espresso, vibrant seasonal creations like our signature purple Ube lattes and viennoiserie, and nourishing all-day plates.',
    heroImage: './assets/media/brand-ingoodco.png',
    website: 'https://ingoodco.in',
    eatAppId: 'ingoodco-bandra',
    zomatoUrl: 'https://www.zomato.com',
    chef: {
      name: 'Chef Tara Singhania',
      role: 'Head of Coffee & Bakery — ingoodco',
      photo: './assets/media/chef-portrait.png',
      quote: 'A neighborhood café succeeds when someone feels equally welcome at 8 AM with a laptop or 8 PM with friends.'
    },
    dishes: [
      { title: 'Velvet Ube Swiss Roll & Matcha', desc: 'House-whipped purple yam cream rolled in featherlight sponge alongside ceremonial Uji matcha.', img: './assets/media/edit-ube.png' },
      { title: 'Sourdough Tartine & Avocado Dukkah', desc: '36-hour naturally leavened country loaf with whipped feta and toasted seeds.', img: './assets/media/life-at-abnah.png' }
    ],
    testimonials: [
      { quote: 'The Ube pastry drop alone turned Bandra mornings into a weekly ritual.', source: 'The Nod Mag' }
    ],
    menuSections: [
      { title: 'Coffee & Ube Bar', items: ['Iced Ube Velvet Latte — ₹420', 'Pour-Over Chikmagalur — ₹340'] },
      { title: 'Bakery & Tartines', items: ['Ube Mille-Crepe Slice — ₹540', 'Truffle Scrambled Brioche — ₹690'] }
    ]
  },
  {
    id: 'nami',
    name: 'Nami',
    logoBlack: null,
    logoWhite: null,
    isStreamlined: true,
    type: 'Analog Vinyl Listening Bar',
    cities: ['Mumbai'],
    primaryLocation: 'Kala Ghoda, Mumbai',
    shortDesc: 'Mumbai’s path-breaking intimate vinyl listening bar pairing Japanese-inspired acoustic craft with precision cocktails.',
    overview:
      'Tucked within Kala Ghoda, Nami is a streamlined acoustic sanctuary dedicated to deep listening—centered around a bespoke rotary mixer, curated Japanese & global vinyl archives, and low-intervention highballs.',
    heroImage: './assets/media/edit-listening-bar.png',
    website: 'https://namimumbai.in',
    eatAppId: 'nami-listening-bar',
    zomatoUrl: null,
    chef: {
      name: 'Sora & Arjun Mehta',
      role: 'Acoustic Director & Bar Lead',
      photo: './assets/media/edit-listening-bar.png',
      quote: 'At Nami, sound is the primary ingredient; everything in the room—wood, ice, glass—tunes to the music.'
    },
    dishes: [
      { title: 'Yuzu & Hinoki Clear Highball', desc: 'Hand-carved crystal ice, Japanese grain spirit, and aromatic yuzu distillate.', img: './assets/media/edit-listening-bar.png' },
      { title: 'Togarashi Lotus Crisps & Edamame', desc: 'Clean bar bites engineered for zero acoustic distraction.', img: './assets/media/edit-izakaya.png' }
    ],
    testimonials: [
      { quote: 'A clutter-breaking listening room bringing Tokyo kissa culture to South Mumbai.', source: 'Rolling Stone India' }
    ],
    menuSections: [
      { title: 'Listening Bar Pourings', items: ['Hinoki Highball — ₹1,100', 'Black Sesame Old Fashioned — ₹1,250'] }
    ]
  }
];
