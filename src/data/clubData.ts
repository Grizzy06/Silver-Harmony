export const CLUB_IMAGES = {
  hero: '/assets/aistudio/Hero_image_c7c4666b.png',
  socialSalon: '/src/assets/images/pillar_social_salon_1795273179932.jpg',
  taiChi: '/src/assets/images/pillar_tai_chi_1795273179423.jpg',
  restoration: '/src/assets/images/pillar_restoration_1795273178922.jpg',
  transport: '/src/assets/images/luxury_transport_1795273179889.jpg',
  celebration: '/src/assets/images/logbook_celebration_1795273179342.jpg',
  herbalTea: '/src/assets/images/blog_herbal_tea_1795273179522.jpg',
} as const;

export interface ActivityPillar {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  summary: string;
  image: string;
  imageAlt: string;
  highlights: string[];
  sessions: {
    day: string;
    time: string;
    name: string;
    effort: 'Very Gentle' | 'Light';
  }[];
  instructor: {
    name: string;
    role: string;
    note: string;
  };
  amenities: string[];
}

export const ACTIVITY_PILLARS: ActivityPillar[] = [
  {
    id: 'social-salon',
    number: '01',
    title: 'Conversations & Social Salon',
    subtitle: 'Afternoon Tea · Chess & Literature · Acoustic Evenings',
    summary:
      'Afternoon tea ceremonies, chess & board games, book circles, storytelling afternoons, and acoustic music socials in our sunlit oak salon.',
    image: CLUB_IMAGES.socialSalon,
    imageAlt:
      'Older adults sharing warm conversation and herbal tea around a sunlit natural oak table',
    highlights: [
      'Artisanal lotus, chrysanthemum, and oolong tea service',
      'Friendly chess, Mahjong, and bridge tables with unhurried pacing',
      'Curated book circles & personal memoir storytelling afternoons',
      'Intimate live acoustic guitar and chamber piano gatherings',
    ],
    sessions: [
      { day: 'Daily', time: '10:00 AM – 11:30 AM', name: 'Morning Tea & Newspaper Salon', effort: 'Very Gentle' },
      { day: 'Tue & Thu', time: '2:30 PM – 4:00 PM', name: 'Classic Chess & Strategy Circle', effort: 'Very Gentle' },
      { day: 'Wed & Sat', time: '3:30 PM – 5:00 PM', name: 'Storytelling & Book Club', effort: 'Very Gentle' },
      { day: 'Fri & Sun', time: '4:30 PM – 6:00 PM', name: 'Sunset Acoustic Music Social', effort: 'Very Gentle' },
    ],
    instructor: {
      name: 'Ms. Minh Chau Nguyen',
      role: 'Salon Host & Cultural Curator',
      note: '“We design every gathering so new members feel like lifelong friends within ten minutes. No one is ever rushed, and every voice has a warm seat at the table.”',
    },
    amenities: [
      'Acoustically cushioned ceilings for crystal-clear conversation',
      'Ergonomic solid-oak armchairs with gentle lumbar support',
      'Sugar-free and heart-healthy seasonal pastries prepared daily',
    ],
  },
  {
    id: 'light-activity',
    number: '02',
    title: 'Light Physical Activity',
    subtitle: 'Thong Nhat Park Tai Chi · Chair Yoga · Posture & Balance',
    summary:
      'Guided Tai Chi, yoga, low-impact lakeside walks, and posture & balance sessions at Thong Nhat Park, Hanoi, led by certified senior-fitness specialists.',
    image: CLUB_IMAGES.taiChi,
    imageAlt:
      'Small group of seniors practicing graceful morning Tai Chi and yoga in sunlit greenery at Thong Nhat Park, Hanoi',
    highlights: [
      'Morning Yang-style Tai Chi under the shaded trees of Thong Nhat Park',
      'Gentle outdoor & chair yoga at Thong Nhat Park for shoulder, hip, and spine comfort',
      'Guided low-impact lakeside strolls along level paths in Thong Nhat Park',
      'Evidence-based balance and joint mobility coaching',
    ],
    sessions: [
      { day: 'Mon – Sat', time: '8:30 AM – 9:20 AM', name: 'Light Activity at Thong Nhat Park', effort: 'Light' },
      { day: 'Mon, Wed, Fri', time: '10:30 AM – 11:15 AM', name: 'Gentle Yoga & Mobility at Thong Nhat Park', effort: 'Very Gentle' },
      { day: 'Tue & Thu', time: '9:45 AM – 10:30 AM', name: 'Posture & Balance at Thong Nhat Park', effort: 'Light' },
      { day: 'Daily', time: '4:15 PM – 4:50 PM', name: 'Thong Nhat Park Lakeside Stroll', effort: 'Light' },
    ],
    instructor: {
      name: 'Coach Hoang Nam Tran, PT',
      role: 'Lead Senior Mobility & Tai Chi Specialist',
      note: '“Movement in our golden years should feel fluid, steady, and joyful—never strenuous. Every posture has seated and standing variations tailored to your joints.”',
    },
    amenities: [
      'Optional pre-session blood pressure & pulse check with our nurse',
      'Cushioned, slip-resistant natural cork studio flooring',
      'Chilled herbal electrolyte infusions and warm towels after every class',
    ],
  },
  {
    id: 'relaxation-restoration',
    number: '03',
    title: 'Relaxation & Restoration',
    subtitle: 'Herbal Foot Soaks · Breathwork · Sunlit Reading Nooks',
    summary:
      'Herbal foot soaks, guided breathwork, quiet sunlit reading nooks, and gentle sound therapy for deep nervous-system calm.',
    image: CLUB_IMAGES.restoration,
    imageAlt:
      'Sunlit reading nook with cream linen armchairs and a handcrafted wooden herbal foot soak basin',
    highlights: [
      'Warm cedarwood foot soaks infused with ginger, mugwort, and chamomile',
      'Guided diaphragmatic breathwork to support restful evening sleep',
      'Quiet library conservatory with large-print editions and audiobooks',
      'Gentle Tibetan singing-bowl acoustic relaxation sessions',
    ],
    sessions: [
      { day: 'Daily', time: '11:30 AM – 12:15 PM', name: 'Guided Breathwork & Calm', effort: 'Very Gentle' },
      { day: 'Daily', time: '1:30 PM – 4:30 PM', name: 'Warm Herbal Foot Soak Ritual', effort: 'Very Gentle' },
      { day: 'Tue, Thu, Sun', time: '3:00 PM – 3:45 PM', name: 'Gentle Sound Bath Therapy', effort: 'Very Gentle' },
      { day: 'All Day', time: '7:30 AM – 8:00 PM', name: 'Sunlit Conservatory Reading Nooks', effort: 'Very Gentle' },
    ],
    instructor: {
      name: 'Dr. Lan Anh Pham',
      role: 'Restorative Wellness Director',
      note: '“True vitality balances gentle activity with unhurried stillness. Our afternoon herbal rituals lower tension naturally so members return home refreshed.”',
    },
    amenities: [
      'Circadian warm lighting designed to eliminate visual glare',
      'Individually temperature-checked herbal foot basins (38°C – 40°C)',
      'Weighted cashmere throws and large-print curated literary library',
    ],
  },
];

export type DayKey = 'Mon' | 'Tue' | 'Wed' | 'Thu' | 'Fri' | 'Sat' | 'Sun';

export interface CalendarActivity {
  id: string;
  time: string;
  title: string;
  location: string;
  host: string;
  effort: 'Very Gentle' | 'Light';
  spotsLeft: number;
}

export const DAYS_OF_WEEK: DayKey[] = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export const WEEKLY_SCHEDULE: Record<DayKey, CalendarActivity[]> = {
  Mon: [
    { id: 'mon-1', time: '08:30 AM', title: 'Morning Tai Chi & Light Activity at Thong Nhat Park', location: 'Thong Nhat Park, Hanoi', host: 'Coach Hoang Nam', effort: 'Light', spotsLeft: 4 },
    { id: 'mon-2', time: '10:30 AM', title: 'Gentle Yoga & Mobility at Thong Nhat Park', location: 'Thong Nhat Park, Hanoi', host: 'Coach Hoang Nam', effort: 'Very Gentle', spotsLeft: 5 },
    { id: 'mon-3', time: '02:00 PM', title: 'Lotus Tea Ceremony & Welcome Salon', location: 'Oak Lounge, Hanoi', host: 'Ms. Minh Chau', effort: 'Very Gentle', spotsLeft: 6 },
    { id: 'mon-4', time: '04:00 PM', title: 'Warm Ginger & Chamomile Foot Soak', location: 'Restoration Suite', host: 'Dr. Lan Anh', effort: 'Very Gentle', spotsLeft: 3 },
  ],
  Tue: [
    { id: 'tue-1', time: '08:30 AM', title: 'Morning Tai Chi & Light Activity at Thong Nhat Park', location: 'Thong Nhat Park, Hanoi', host: 'Coach Hoang Nam', effort: 'Light', spotsLeft: 5 },
    { id: 'tue-2', time: '09:45 AM', title: 'Posture & Balance Yoga at Thong Nhat Park', location: 'Thong Nhat Park, Hanoi', host: 'Coach Hoang Nam', effort: 'Light', spotsLeft: 4 },
    { id: 'tue-3', time: '02:30 PM', title: 'Classic Chess & Strategy Circle', location: 'Oak Lounge, Hanoi', host: 'Mr. Duc Thinh', effort: 'Very Gentle', spotsLeft: 6 },
    { id: 'tue-4', time: '04:15 PM', title: 'Gentle Sound Bath Therapy', location: 'Conservatory', host: 'Dr. Lan Anh', effort: 'Very Gentle', spotsLeft: 4 },
  ],
  Wed: [
    { id: 'wed-1', time: '08:30 AM', title: 'Morning Tai Chi & Light Activity at Thong Nhat Park', location: 'Thong Nhat Park, Hanoi', host: 'Coach Hoang Nam', effort: 'Light', spotsLeft: 3 },
    { id: 'wed-2', time: '10:30 AM', title: 'Gentle Yoga & Mobility at Thong Nhat Park', location: 'Thong Nhat Park, Hanoi', host: 'Coach Hoang Nam', effort: 'Very Gentle', spotsLeft: 5 },
    { id: 'wed-3', time: '02:30 PM', title: 'Botanical Watercolor & Calligraphy', location: 'Atelier Room', host: 'Ms. Thu Ha', effort: 'Very Gentle', spotsLeft: 5 },
    { id: 'wed-4', time: '03:30 PM', title: 'Storytelling & Book Club', location: 'Oak Lounge, Hanoi', host: 'Ms. Minh Chau', effort: 'Very Gentle', spotsLeft: 7 },
  ],
  Thu: [
    { id: 'thu-1', time: '08:30 AM', title: 'Morning Tai Chi & Light Activity at Thong Nhat Park', location: 'Thong Nhat Park, Hanoi', host: 'Coach Hoang Nam', effort: 'Light', spotsLeft: 4 },
    { id: 'thu-2', time: '09:45 AM', title: 'Posture & Balance Yoga at Thong Nhat Park', location: 'Thong Nhat Park, Hanoi', host: 'Coach Hoang Nam', effort: 'Light', spotsLeft: 4 },
    { id: 'thu-3', time: '02:30 PM', title: 'Classic Chess & Bridge Afternoon', location: 'Oak Lounge, Hanoi', host: 'Mr. Duc Thinh', effort: 'Very Gentle', spotsLeft: 5 },
    { id: 'thu-4', time: '04:00 PM', title: 'Guided Breathwork & Herbal Foot Soak', location: 'Restoration Suite', host: 'Dr. Lan Anh', effort: 'Very Gentle', spotsLeft: 3 },
  ],
  Fri: [
    { id: 'fri-1', time: '08:30 AM', title: 'Morning Tai Chi & Light Activity at Thong Nhat Park', location: 'Thong Nhat Park, Hanoi', host: 'Coach Hoang Nam', effort: 'Light', spotsLeft: 6 },
    { id: 'fri-2', time: '10:30 AM', title: 'Gentle Yoga & Joint Flow at Thong Nhat Park', location: 'Thong Nhat Park, Hanoi', host: 'Coach Hoang Nam', effort: 'Very Gentle', spotsLeft: 5 },
    { id: 'fri-3', time: '02:00 PM', title: 'Artisanal Tea Tasting & Pastries', location: 'Oak Lounge, Hanoi', host: 'Ms. Minh Chau', effort: 'Very Gentle', spotsLeft: 4 },
    { id: 'fri-4', time: '04:30 PM', title: 'Sunset Acoustic Guitar Social', location: 'Conservatory', host: 'Artist Quang Huy', effort: 'Very Gentle', spotsLeft: 8 },
  ],
  Sat: [
    { id: 'sat-1', time: '08:30 AM', title: 'Weekend Tai Chi & Yoga at Thong Nhat Park', location: 'Thong Nhat Park, Hanoi', host: 'Coach Hoang Nam', effort: 'Light', spotsLeft: 5 },
    { id: 'sat-2', time: '10:15 AM', title: 'Family & Grandchildren Tea Brunch', location: 'Oak Lounge, Hanoi', host: 'Ms. Minh Chau', effort: 'Very Gentle', spotsLeft: 6 },
    { id: 'sat-3', time: '03:00 PM', title: 'Memoir & Heritage Storytelling', location: 'Library Nook', host: 'Ms. Minh Chau', effort: 'Very Gentle', spotsLeft: 5 },
    { id: 'sat-4', time: '04:30 PM', title: 'Thong Nhat Park Lakeside Stroll', location: 'Thong Nhat Park, Hanoi', host: 'Wellness Team', effort: 'Light', spotsLeft: 6 },
  ],
  Sun: [
    { id: 'sun-1', time: '08:30 AM', title: 'Sunday Morning Yoga & Light Walk at Thong Nhat Park', location: 'Thong Nhat Park, Hanoi', host: 'Coach Hoang Nam', effort: 'Very Gentle', spotsLeft: 8 },
    { id: 'sun-2', time: '11:00 AM', title: 'Restorative Breathwork & Stretching', location: 'Sunlit Studio, Hanoi', host: 'Dr. Lan Anh', effort: 'Very Gentle', spotsLeft: 5 },
    { id: 'sun-3', time: '03:00 PM', title: 'Gentle Sound Bath & Herbal Soak', location: 'Restoration Suite', host: 'Dr. Lan Anh', effort: 'Very Gentle', spotsLeft: 4 },
    { id: 'sun-4', time: '04:30 PM', title: 'Sunday Chamber Music Gathering', location: 'Conservatory', host: 'Resident Trio', effort: 'Very Gentle', spotsLeft: 7 },
  ],
};

export interface SafetyStandard {
  id: string;
  title: string;
  metric: string;
  description: string;
  iconName: 'shield' | 'heart' | 'users' | 'wind';
}

export const SAFETY_STANDARDS: SafetyStandard[] = [
  {
    id: 'architectural',
    title: 'Architectural Safety',
    metric: '100% Zero-Step · Slip-Resistant Natural Flooring',
    description:
      'Continuous ergonomic oak handrails, glare-free warm circadian lighting, wide doorways, and flush thresholds across every room and garden pathway.',
    iconName: 'shield',
  },
  {
    id: 'medical',
    title: 'On-Site Medical Readiness',
    metric: 'Registered Nurses Present 7:30 AM – 8:00 PM',
    description:
      'Optional pre-activity blood pressure and pulse checks, with certified nurses, automated emergency response protocols, and first-aid staff on site at all hours.',
    iconName: 'heart',
  },
  {
    id: 'ratio',
    title: 'Low Member-to-Staff Ratio',
    metric: '4:1 Maximum Member-to-Host Ratio',
    description:
      'Intimate activity groups and attentive hospitality hosts ensure unhurried personal assistance, warm companionship, and zero crowded rooms.',
    iconName: 'users',
  },
  {
    id: 'hygiene',
    title: 'Hygiene & Air Quality',
    metric: 'Hospital-Grade H13 HEPA · Continuous Monitoring',
    description:
      'Medical-grade air purification with fresh outdoor exchange and thorough botanical-safe sanitization of all tea lounges, studios, and transport vehicles daily.',
    iconName: 'wind',
  },
];

export type LogBookCategory =
  | 'All Moments'
  | 'Tea & Conversation'
  | 'Morning Movement'
  | 'Seasonal Celebrations';

export interface LogBookEntry {
  id: string;
  title: string;
  date: string;
  category: Exclude<LogBookCategory, 'All Moments'>;
  caption: string;
  location: string;
  image: string;
  aspect: 'landscape' | 'tall';
}

export const LOGBOOK_ENTRIES: LogBookEntry[] = [
  {
    id: 'lb-1',
    title: 'Golden Hour Chess & Lotus Tea',
    date: 'November 14, 2026',
    category: 'Tea & Conversation',
    caption:
      'Mr. Hung, Mr. Arthur, and Mrs. Eleanor gathered by the sunlit windows for our Thursday chess match and freshly steeped oolong tea.',
    location: 'Main Oak Salon',
    image: CLUB_IMAGES.hero,
    aspect: 'landscape',
  },
  {
    id: 'lb-2',
    title: 'Morning Tai Chi & Yoga at Thong Nhat Park',
    date: 'November 11, 2026',
    category: 'Morning Movement',
    caption:
      'A crisp 23°C Hanoi morning beside Bay Mau Lake in Thong Nhat Park as Coach Hoang Nam guided eight members through slow, restorative balance flows.',
    location: 'Thong Nhat Park, Hanoi',
    image: CLUB_IMAGES.taiChi,
    aspect: 'tall',
  },
  {
    id: 'lb-3',
    title: 'Autumn Acoustic Guitar Afternoon',
    date: 'November 6, 2026',
    category: 'Seasonal Celebrations',
    caption:
      'Warm laughter filled the glass conservatory during our Friday acoustic salon, accompanied by spiced ginger biscuits and chamomile tea.',
    location: 'Garden Conservatory',
    image: CLUB_IMAGES.celebration,
    aspect: 'landscape',
  },
  {
    id: 'lb-4',
    title: 'Afternoon Tea Ceremony & Book Circle',
    date: 'October 29, 2026',
    category: 'Tea & Conversation',
    caption:
      'Sharing treasured family recipes and classic poetry over handmade stoneware teapots as late-afternoon sunlight crossed the linen table.',
    location: 'Hearthside Tea Table',
    image: CLUB_IMAGES.socialSalon,
    aspect: 'tall',
  },
  {
    id: 'lb-5',
    title: 'Quiet Sanctuary: Chamomile Foot Soak & Reading',
    date: 'October 22, 2026',
    category: 'Morning Movement',
    caption:
      'After gentle chair yoga, members unwound in our arched-window reading nook with warm botanical foot baths and soft linen throws.',
    location: 'Restoration Suite',
    image: CLUB_IMAGES.restoration,
    aspect: 'landscape',
  },
  {
    id: 'lb-6',
    title: 'Chrysanthemum Harvest Tasting Table',
    date: 'October 15, 2026',
    category: 'Seasonal Celebrations',
    caption:
      'Celebrating the autumn harvest with newly arrived golden chrysanthemum blossoms steeped tableside in warm stoneware.',
    location: 'Tea Atelier',
    image: CLUB_IMAGES.herbalTea,
    aspect: 'landscape',
  },
];

export type BlogCategory =
  | 'All Articles'
  | 'Healthy Aging'
  | 'Nutrition & Tea'
  | 'Member Stories'
  | 'Family Guides';

export interface BlogArticle {
  id: string;
  title: string;
  category: Exclude<BlogCategory, 'All Articles'>;
  date: string;
  readTime: string;
  excerpt: string;
  image: string;
  author: {
    name: string;
    role: string;
    bio: string;
  };
  body: string[];
}

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    id: 'gentle-morning-movement',
    title: 'Why Fifteen Minutes of Morning Tai Chi Transforms Balance and Sleep',
    category: 'Healthy Aging',
    date: 'November 12, 2026',
    readTime: '4 min read',
    excerpt:
      'Slow, mindful weight-shifting strengthens stabilizing muscles around the ankles and hips while calming the evening nervous system.',
    image: CLUB_IMAGES.taiChi,
    author: {
      name: 'Coach Hoang Nam Tran, PT',
      role: 'Lead Senior Mobility Specialist',
      bio: 'Hoang Nam holds a Master’s in Geriatric Physiotherapy and has guided senior movement programs across Asia for 14 years.',
    },
    body: [
      'When families think about staying physically strong past sixty-five, they often picture brisk workouts or intimidating gym equipment. Yet clinical geriatric research points consistently toward something far gentler and far more sustainable: slow, deliberate weight-shifting practiced in calm company.',
      'In our morning courtyard Tai Chi sessions at Silver Harmony, every movement takes place at an unhurried breath rhythm. As you shift weight gradually from one foot to the other, the deep stabilizing muscles around your ankles, knees, and hips awaken without placing impact on sensitive joints.',
      'Just as remarkable is what happens hours later at bedtime. Members frequently share that within three weeks of attending two morning garden sessions per week, they fall asleep faster and wake feeling noticeably steadier on their feet. Combining natural morning daylight with rhythmic breathing gently resets the body’s circadian clock.',
      'Best of all, no prior experience is needed. Whether practiced standing beside a supportive railing or seated comfortably in an ergonomic chair, fifteen minutes of mindful morning motion is one of the kindest gifts you can offer your future self.',
    ],
  },
  {
    id: 'botanical-teas-for-vitality',
    title: 'The Art of Afternoon Tea: Five Caffeine-Free Botanicals for Calm & Digestion',
    category: 'Nutrition & Tea',
    date: 'November 5, 2026',
    readTime: '5 min read',
    excerpt:
      'From golden chrysanthemum and roasted ginger to lotus heart, discover the gentle herbal infusions brewed daily in our oak salon.',
    image: CLUB_IMAGES.herbalTea,
    author: {
      name: 'Dr. Lan Anh Pham',
      role: 'Restorative Wellness Director',
      bio: 'Dr. Lan Anh specializes in integrative lifestyle medicine, botanical nutrition, and restorative rest for older adults.',
    },
    body: [
      'Hydration becomes quietly more important with every decade, yet plain cold water rarely feels inviting during a peaceful afternoon. That is why the tea table sits at the heart of Silver Harmony—turning healthy hydration into a warm, sensory ritual shared with friends.',
      'Golden chrysanthemum blossoms are a timeless favorite in our salon. Naturally caffeine-free and rich in soothing antioxidants, a fragrant cup eases visual fatigue after an afternoon of reading or chess while gently cooling the body.',
      'For members who enjoy a comforting warmth after lunch, our kitchen pairs freshly sliced ginger with a touch of roasted barley or cinnamon bark. This mild infusion supports effortless digestion without upsetting sensitive stomachs or interfering with evening rest.',
      'And when dusk approaches, a light brew of dried lotus stamen and chamomile signals to the mind that the day can slow down gracefully. Served at a comfortable sipping temperature in warm stoneware, each cup invites conversation to linger.',
    ],
  },
  {
    id: 'conversations-that-brighten-the-week',
    title: '“I Came for One Cup of Tea—and Found My Favorite Tuesday Tradition”',
    category: 'Member Stories',
    date: 'October 27, 2026',
    readTime: '4 min read',
    excerpt:
      'Retired architect Mr. Duc Minh shares how joining the Tuesday Chess & Storytelling Salon brought renewed rhythm and friendship to his week.',
    image: CLUB_IMAGES.socialSalon,
    author: {
      name: 'Ms. Minh Chau Nguyen',
      role: 'Salon Host & Cultural Curator',
      bio: 'Minh Chau curates Silver Harmony’s literature circles, acoustic salons, and seasonal member celebrations.',
    },
    body: [
      'After forty years designing civic libraries, retirement initially felt wonderfully quiet to Mr. Duc Minh. Yet by his second year at home, his daughter noticed that the quiet had begun to stretch a little too long between family Sunday dinners.',
      '“I told my daughter I did not want a noisy senior center,” Mr. Minh recalls with a smile over his stoneware cup. “When Silver Harmony’s chauffeur greeted me at my front gate and escorted me into this sunlit room smelling of cedar and oolong tea, it felt like stepping into a cherished friend’s living room.”',
      'On his very first visit, he sat down for an unhurried chess game with a retired maritime captain and stayed for the afternoon acoustic guitar gathering. Today, eight months later, Mr. Minh hosts our Thursday architectural history corner and rarely misses morning courtyard Tai Chi.',
      '“My family tells me I have a sparkle in my voice again when they call in the evening,” he says. “Having a warm place to belong—where you are greeted by name and never hurried—changes the entire texture of the week.”',
    ],
  },
  {
    id: 'choosing-a-club-family-guide',
    title: 'A Family’s Guide to Introducing Your Parents to a Social Wellness Club',
    category: 'Family Guides',
    date: 'October 18, 2026',
    readTime: '6 min read',
    excerpt:
      'Thoughtful, respectful ways adult children can invite parents to visit a sanctuary club without making them feel managed or pressured.',
    image: CLUB_IMAGES.celebration,
    author: {
      name: 'Dr. Lan Anh Pham',
      role: 'Restorative Wellness Director',
      bio: 'Dr. Lan Anh advises families on preserving independence, dignity, and social joy across every stage of aging.',
    },
    body: [
      'Many caring adult children want their parents to enjoy richer daytime companionship, gentle movement, and peace of mind—yet hesitate to bring up the idea out of respect for their parents’ cherished independence.',
      'The single most helpful shift is framing a visit around hospitality and personal enjoyment rather than “care.” Invite your mother or father to join you for an afternoon tea tasting, a live acoustic performance, or a quiet garden tour as a shared outing.',
      'During your first visit together at Silver Harmony, there are no clinical clipboards or hurried sales pitches. Instead, our salon host welcomes your family with warm herbal tea, introduces a few friendly members, and lets your parent set the pace entirely.',
      'When older adults experience an environment built with genuine architectural dignity—beautiful wood, natural light, courteous chauffeurs, and peer conversations—the choice to return becomes entirely their own, filled with anticipation rather than hesitation.',
    ],
  },
];

export interface TourChapter {
  id: string;
  durationSec: number;
  title: string;
  caption: string;
  image: string;
}

export const CLUB_TOUR_CHAPTERS: TourChapter[] = [
  {
    id: 'tour-1',
    durationSec: 15,
    title: '01. The Sunlit Oak Salon',
    caption:
      'Morning light filters through garden-facing windows as members gather for unhurried tea, friendly chess, and warm conversation.',
    image: CLUB_IMAGES.hero,
  },
  {
    id: 'tour-2',
    durationSec: 15,
    title: '02. Morning Movement at Thong Nhat Park',
    caption:
      'Shaded lakeside paths in Hanoi’s Thong Nhat Park frame our certified senior-specialist Tai Chi, yoga, and gentle balance sessions.',
    image: CLUB_IMAGES.taiChi,
  },
  {
    id: 'tour-3',
    durationSec: 15,
    title: '03. The Restoration Sanctuary',
    caption:
      'Arched windows, linen armchairs, and warm chamomile-ginger foot soaks invite deep afternoon calm.',
    image: CLUB_IMAGES.restoration,
  },
  {
    id: 'tour-4',
    durationSec: 15,
    title: '04. Door-to-Door Concierge Arrival',
    caption:
      'Our uniformed hospitality chauffeurs escort every member from doorstep to lounge and notify family upon safe return.',
    image: CLUB_IMAGES.transport,
  },
];
