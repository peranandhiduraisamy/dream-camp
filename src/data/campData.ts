export const ALLOWED_ACTIVITIES = [
  'Trekking',
  'Camping',
  'Rock Climbing',
  'Ziplining',
  'Kayaking',
  'Team Building',
  'Bonfire',
  'Nature Walk',
  'Outdoor Games',
  'Night Camping',
] as const;

export type ActivityName = (typeof ALLOWED_ACTIVITIES)[number];

export type ActivityCategory = 'High Adventure' | 'Wilderness & Camp' | 'Group & Night';

export type IllustrationType =
  | 'team-building'
  | 'bonfire'
  | 'nature-walk'
  | 'outdoor-games'
  | 'night-camping';

export interface ActivityItem {
  id: string;
  name: ActivityName;
  category: ActivityCategory;
  duration: string;
  difficulty: 'Beginner Friendly' | 'Moderate' | 'Challenging';
  minAge: string;
  shortDescription: string;
  fullDescription: string;
  safetyGear: string[];
  highlights: string[];
  imagePath?: string;
  illustrationType?: IllustrationType;
}

export const HERO_IMAGE_PATH = '/src/assets/images/hero_camp_tamilnadu_1797572770250.jpg';

export const ACTIVITIES: ActivityItem[] = [
  {
    id: 'trekking',
    name: 'Trekking',
    category: 'High Adventure',
    duration: '3.5 Hours',
    difficulty: 'Moderate',
    minAge: '10+ Years',
    shortDescription:
      'Guided ridge and shola forest trails ascending misty Tamil Nadu hilltops with panoramic valley vistas.',
    fullDescription:
      'Traverse shaded coffee estates, dense evergreen shola pockets, and windswept granite ridges led by local naturalist trek leaders. Routes are paced safely for families, college groups, and seasoned hikers.',
    safetyGear: ['Trekking poles', 'First-aid trail kit', 'Two-way VHF radios', 'Hydration checkpoints'],
    highlights: [
      'Sunrise ridge viewpoint overlooking the Eastern & Western spur valleys',
      'Natural spring rest stop with fresh mountain water',
      'Flora and native bird spotting with certified trail guides',
    ],
    imagePath: '/src/assets/images/activity_trekking_1797572769252.jpg',
  },
  {
    id: 'camping',
    name: 'Camping',
    category: 'Wilderness & Camp',
    duration: 'Full Day & Overnight',
    difficulty: 'Beginner Friendly',
    minAge: 'All Ages',
    shortDescription:
      'Weather-proof canvas and alpine dome tents pitched across terraced forest meadows surrounded by tall silver oaks.',
    fullDescription:
      'Settle into private, sanitized expedition tents spaced generously across our forested plateau. Enjoy fresh farm-to-camp South Indian meals, clean eco-washrooms, and solar-lit stone pathways.',
    safetyGear: ['All-weather dual-layer tents', 'Insulated sleeping mats', '24/7 perimeter wardens', 'Solar lanterns'],
    highlights: [
      'Dedicated tent zones for families, school groups, and solo explorers',
      'Zero single-use plastic camp kitchen with traditional millet & regional menu',
      'Morning mist tea served at the main timber deck',
    ],
    imagePath: '/src/assets/images/activity_camping_1797572768578.jpg',
  },
  {
    id: 'rock-climbing',
    name: 'Rock Climbing',
    category: 'High Adventure',
    duration: '2 Hours',
    difficulty: 'Challenging',
    minAge: '12+ Years',
    shortDescription:
      'Top-rope granite cliff ascents and rappelling routes rigged on natural rock faces with certified belayers.',
    fullDescription:
      'Test balance, grip, and focus on our natural 45-foot weathered granite crag. Every climb uses redundant top-rope anchors inspected daily, with beginner-friendly slabs and steeper technical lines.',
    safetyGear: ['UIAA-certified climbing harness', 'Impact helmet', 'Dynamic kernmantle ropes', 'Belay backup system'],
    highlights: [
      'Multiple graded routes from beginner slab to vertical crack',
      '1-on-1 belay supervision by certified mountaineering instructors',
      'Guided cliff-face rappelling descent option',
    ],
    imagePath: '/src/assets/images/activity_rock_climbing_1797572771000.jpg',
  },
  {
    id: 'ziplining',
    name: 'Ziplining',
    category: 'High Adventure',
    duration: '1.5 Hours',
    difficulty: 'Moderate',
    minAge: '10+ Years',
    shortDescription:
      'Glide 280 meters across a lush forest canopy valley on a dual-cable steel line suspended high above treetops.',
    fullDescription:
      'Launch from our elevated timber tree-deck and soar smoothly across the green valley floor. Dual redundant steel cables and automatic magnetic braking ensure a thrilling yet completely controlled ride.',
    safetyGear: ['Full-body adventure harness', 'Dual-trolley pulley', 'Safety helmet & leather gloves', 'Automated brake catch'],
    highlights: [
      '280-meter valley span with uninterrupted forest canopy views',
      'Redundant double-cable rigging checked before every session',
      'Briefing and ground test run included for first-timers',
    ],
    imagePath: '/src/assets/images/activity_ziplining_1797572770381.jpg',
  },
  {
    id: 'kayaking',
    name: 'Kayaking',
    category: 'Wilderness & Camp',
    duration: '2 Hours',
    difficulty: 'Beginner Friendly',
    minAge: '10+ Years',
    shortDescription:
      'Paddle calm emerald hill-lake waters ringed by dense woodland with trained water-safety instructors.',
    fullDescription:
      'Learn fundamental stroke techniques and glide across our sheltered mountain reservoir in tandem or single sit-on-top kayaks. Calm morning waters make this ideal for both beginners and experienced paddlers.',
    safetyGear: ['High-buoyancy PFD life vest', 'Rescue throw-bag boat', 'Waterproof dry pouch', 'Safety whistle'],
    highlights: [
      'Stroke and balance orientation on shallow shoreline',
      'Choice of solo or tandem expedition kayaks',
      'Quiet coves ideal for kingfisher and heron sightings',
    ],
    imagePath: '/src/assets/images/activity_kayaking_1797572771081.jpg',
  },
  {
    id: 'team-building',
    name: 'Team Building',
    category: 'Group & Night',
    duration: '2.5 Hours',
    difficulty: 'Beginner Friendly',
    minAge: '10+ Years',
    shortDescription:
      'Facilitated low-rope obstacles, blindfold navigation, and raft-building challenges designed for trust and leadership.',
    fullDescription:
      'Crafted for corporate teams, college batches, and youth clubs, our outdoor obstacle course uses natural timber bridges, cargo nets, and group problem-solving missions with structured facilitator debriefs.',
    safetyGear: ['Low-element spotter mats', 'Safety briefing & warm-up', 'Certified group facilitators', 'Hydration station'],
    highlights: [
      'Spider-web rope crossing, trust-fall plank, and bamboo bridge challenges',
      'Customizable objectives for corporate offsites or student leadership camps',
      'Measured time trials and collaborative reflection circles',
    ],
    illustrationType: 'team-building',
  },
  {
    id: 'bonfire',
    name: 'Bonfire',
    category: 'Group & Night',
    duration: '2 Hours (Evening)',
    difficulty: 'Beginner Friendly',
    minAge: 'All Ages',
    shortDescription:
      'Gather around a stone-ringed hearth for acoustic folk music, campfire stories, and roasted hill spices under crisp skies.',
    fullDescription:
      'As highland mist cools the valley after dusk, campers gather around our sunken stone fire-pit built with sustainable fallen timber. Share trail stories, acoustic songs, and warm herbal sukku kaapi.',
    safetyGear: ['Sunken stone fire ring', 'Dedicated fire steward', 'Sand & water suppression buckets', 'Safe seating perimeter'],
    highlights: [
      'Traditional Tamil Nadu millet snacks and hot sukku malli coffee',
      'Unplugged acoustic sing-along and storytelling session',
      'Strict eco-safe firewood policy using only fallen orchard branches',
    ],
    illustrationType: 'bonfire',
  },
  {
    id: 'nature-walk',
    name: 'Nature Walk',
    category: 'Wilderness & Camp',
    duration: '1.5 Hours (Dawn)',
    difficulty: 'Beginner Friendly',
    minAge: 'All Ages',
    shortDescription:
      'Unwind on a gentle botanical and birdwatching trail exploring native medicinal plants, orchids, and butterfly corridors.',
    fullDescription:
      'Led by a resident ecologist, this slow-paced dawn walk reveals the biodiversity of Tamil Nadu hill ecosystems—from Malabar whistling thrushes to pepper vines, wild ferns, and ancient banyan groves.',
    safetyGear: ['Trail binoculars (shared)', 'Field identification cards', 'First-aid kit', 'Snake-safe trail boots advice'],
    highlights: [
      'Identify 30+ endemic hill birds and medicinal forest flora',
      'Accessible gentle gradient suitable for children and seniors',
      'Photography stops at sunlit bamboo groves and stream crossings',
    ],
    illustrationType: 'nature-walk',
  },
  {
    id: 'outdoor-games',
    name: 'Outdoor Games',
    category: 'Group & Night',
    duration: '2 Hours',
    difficulty: 'Beginner Friendly',
    minAge: '8+ Years',
    shortDescription:
      'Archery target practice, tug-of-war, badminton, volleyball, and traditional Tamil village games on sunlit forest lawns.',
    fullDescription:
      'Enjoy high-energy recreation across our terraced turf arena. From recurve archery lanes to traditional kabaddi, pallanguzhi courtyard games, and forest volleyball, there is friendly competition for every group.',
    safetyGear: ['Arm guards & blunt-tip target arrows', 'Netted archery backstop', 'Soft turf playfield', 'Referee supervision'],
    highlights: [
      'Supervised beginner archery range with 10-meter targets',
      'Grass volleyball, badminton, and tug-of-war tournaments',
      'Traditional Tamil heritage games curated for family groups',
    ],
    illustrationType: 'outdoor-games',
  },
  {
    id: 'night-camping',
    name: 'Night Camping',
    category: 'Group & Night',
    duration: 'Overnight (7 PM – 6 AM)',
    difficulty: 'Moderate',
    minAge: '10+ Years',
    shortDescription:
      'Guided twilight lantern hike, constellation stargazing away from city glare, and sleeping beneath mountain skies.',
    fullDescription:
      'Experience the forest after sunset. Begin with a quiet red-light nocturnal walk to hear cicadas and spot fireflies, followed by telescope stargazing over the plateau before resting inside cozy thermal sleeping bags.',
    safetyGear: ['Thermal sleeping bags (-5°C rated)', 'Red-beam headlamps', 'Night-watch camp rangers', 'Emergency vehicle standby'],
    highlights: [
      'Bortle-class dark sky stargazing with camp telescope',
      'Nocturnal soundwalk guided by senior wilderness rangers',
      '24-hour guarded campsite perimeter and warm bedding included',
    ],
    illustrationType: 'night-camping',
  },
];

export const GENDER_OPTIONS = [
  'Male',
  'Female',
  'Non-binary',
  'Prefer not to say',
] as const;

export const FOOD_PREFERENCES = [
  'Vegetarian',
  'Non-Vegetarian',
  'Vegan',
  'Jain',
] as const;

export const TAMIL_NADU_DISTRICTS = [
  'Ariyalur',
  'Chengalpattu',
  'Chennai',
  'Coimbatore',
  'Cuddalore',
  'Dharmapuri',
  'Dindigul',
  'Erode',
  'Kallakurichi',
  'Kancheepuram',
  'Kanniyakumari',
  'Karur',
  'Krishnagiri',
  'Madurai',
  'Mayiladuthurai',
  'Nagapattinam',
  'Namakkal',
  'Nilgiris',
  'Perambalur',
  'Pudukkottai',
  'Ramanathapuram',
  'Ranipet',
  'Salem',
  'Sivaganga',
  'Tenkasi',
  'Thanjavur',
  'Theni',
  'Thoothukudi',
  'Tiruchirappalli',
  'Tirunelveli',
  'Tirupathur',
  'Tiruppur',
  'Tiruvallur',
  'Tiruvannamalai',
  'Tiruvarur',
  'Vellore',
  'Viluppuram',
  'Virudhunagar',
] as const;

// Synchronized verbatim with firebase-blueprint.json & firestore.rules
export const VALIDATION_RULES = {
  fullName: { min: 2, max: 100 },
  datePattern: /^\d{4}-\d{2}-\d{2}$/,
  phonePattern: /^[0-9+\-\s]{10,15}$/,
  emailPattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  emailMax: 150,
  address: { min: 5, max: 300 },
  district: { min: 2, max: 80 },
  state: { min: 2, max: 80 },
  participants: { min: 1, max: 50 },
  emergencyName: { min: 2, max: 100 },
  medicalMax: 500,
  messageMax: 600,
} as const;

export const ADMIN_EMAIL = 'jayasria44@gmail.com';
