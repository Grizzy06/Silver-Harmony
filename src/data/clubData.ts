import type { MessageKey } from '../i18n';

export const CLUB_PHONE = '+84 357921926';
export const CLUB_PHONE_LINK = `tel:${CLUB_PHONE.replaceAll(' ', '')}`;


export const CLUB_IMAGES = {
  hero: '/photos/gathering.jpg',
  socialSalon: '/photos/conversation.jpg',
  taiChi: '/photos/movement.jpg',
  restoration: '/photos/reading.jpg',
  transport: '/photos/transport.jpg',
  celebration: '/photos/community.jpg',
  herbalTea: '/photos/tea.jpg',
  logBookChess: '/photos/hanoi-chess.jpg',
  logBookLake: '/photos/hoan-kiem.jpg',
  teaDetails: '/photos/hue-tea.jpg',
} as const;

export const PHOTO_ALT: Record<string, MessageKey> = {
  [CLUB_IMAGES.hero]: 'Two older women laughing together outside a house in Vietnam',
  [CLUB_IMAGES.socialSalon]: 'Two older men playing Xiangqi outdoors in Ho Chi Minh City',
  [CLUB_IMAGES.taiChi]: 'A group practicing Tai Chi near Ngoc Son Temple in Hanoi',
  [CLUB_IMAGES.restoration]: 'An older man reading a newspaper in Hoi An',
  [CLUB_IMAGES.transport]: 'An older couple riding a scooter past flowers in Quy Nhon',
  [CLUB_IMAGES.celebration]: 'An older Vietnamese couple wearing traditional ao dai',
  [CLUB_IMAGES.herbalTea]: 'An older woman pouring tea beside lotus flowers',
  [CLUB_IMAGES.logBookChess]: 'Players gathered around a Xiangqi board in Hanoi',
  [CLUB_IMAGES.logBookLake]: 'Older adults resting on benches overlooking Hoan Kiem Lake',
  [CLUB_IMAGES.teaDetails]: 'Hands preparing tea during a tea ceremony in Hue',
};

export const PHOTO_CREDITS = {
  [CLUB_IMAGES.hero]: { author: 'Phẩm Bùi', source: 'Pexels', url: 'https://www.pexels.com/photo/39919148/' },
  [CLUB_IMAGES.socialSalon]: { author: 'Ai Quoc Nguyen', source: 'Pexels', url: 'https://www.pexels.com/photo/17880095/' },
  [CLUB_IMAGES.taiChi]: {
    author: 'Rudolph.A.Furtado',
    source: 'Wikimedia Commons · CC0 1.0',
    url: 'https://commons.wikimedia.org/wiki/File:Taichi_exercise_at_Ng%E1%BB%8Dc_S%C6%A1n_Temple_02-12-2013.jpg',
  },
  [CLUB_IMAGES.restoration]: { author: 'Võ Văn Tiến', source: 'Pexels', url: 'https://www.pexels.com/photo/29521714/' },
  [CLUB_IMAGES.transport]: { author: 'Vũ Bụi', source: 'Pexels', url: 'https://www.pexels.com/photo/30200976/' },
  [CLUB_IMAGES.celebration]: { author: 'Vy Van Bui', source: 'Pexels', url: 'https://www.pexels.com/photo/35774323/' },
  [CLUB_IMAGES.herbalTea]: { author: 'Nguyen Truong Khang', source: 'Pexels', url: 'https://www.pexels.com/photo/35869745/' },
  [CLUB_IMAGES.logBookChess]: { author: 'HONG SON', source: 'Pexels', url: 'https://www.pexels.com/photo/31543728/' },
  [CLUB_IMAGES.logBookLake]: { author: 'TUAN PHAN', source: 'Pexels', url: 'https://www.pexels.com/photo/35693805/' },
  [CLUB_IMAGES.teaDetails]: { author: 'Nhà văn', source: 'Pexels', url: 'https://www.pexels.com/photo/37478427/' },
};

export interface ActivityPillar {
  id: string;
  title: MessageKey;
  summary: MessageKey;
  image: string;
  imageAlt: MessageKey;
  note: MessageKey;
  amenities: MessageKey[];
  sessions: {
    day: MessageKey;
    time: string;
    name: MessageKey;
    effort: 'Very Gentle' | 'Light';
  }[];
}

export const ACTIVITY_PILLARS: ActivityPillar[] = [
  {
    id: 'social-salon',
    title: 'Tea & conversation',
    summary: 'Share a pot of tea, play a game of chess, or join a book circle or live music afternoon.',
    image: CLUB_IMAGES.socialSalon,
    imageAlt: PHOTO_ALT[CLUB_IMAGES.socialSalon],
    note: 'Come on your own or bring someone with you. You can join in or simply listen.',
    amenities: [
      'Tea and light refreshments',
      'Chess, mahjong, and other board games',
      'Book circles, storytelling, and live acoustic music',
    ],
    sessions: [
      { day: 'Mon – Sat', time: '10:00 AM – 11:30 AM', name: 'Morning tea and newspapers', effort: 'Very Gentle' },
      { day: 'Tue & Thu', time: '2:30 PM – 4:00 PM', name: 'Chess circle', effort: 'Very Gentle' },
      { day: 'Wed & Sat', time: '3:30 PM – 5:00 PM', name: 'Storytelling and book club', effort: 'Very Gentle' },
      { day: 'Fri', time: '4:30 PM – 6:00 PM', name: 'Acoustic music social', effort: 'Very Gentle' },
    ],
  },
  {
    id: 'light-activity',
    title: 'Gentle movement',
    summary: 'Take an easy walk, try Tai Chi, or move at your own pace in a yoga session at Thong Nhat Park.',
    image: CLUB_IMAGES.taiChi,
    imageAlt: PHOTO_ALT[CLUB_IMAGES.taiChi],
    note: 'Ask about seated options, rest breaks, and what to bring before your first session.',
    amenities: [
      'Low-impact walking',
      'Seated and standing options to discuss with your host',
      'Tai Chi, yoga, and balance sessions',
    ],
    sessions: [
      { day: 'Mon – Sat', time: '8:30 AM – 9:20 AM', name: 'Light activity at Thong Nhat Park', effort: 'Light' },
      { day: 'Mon, Wed, Fri', time: '10:30 AM – 11:15 AM', name: 'Gentle yoga and mobility', effort: 'Very Gentle' },
      { day: 'Tue & Thu', time: '9:45 AM – 10:30 AM', name: 'Posture and balance', effort: 'Light' },
      { day: 'Mon – Sat', time: '4:15 PM – 4:50 PM', name: 'Lakeside stroll', effort: 'Light' },
    ],
  },
  {
    id: 'relaxation-restoration',
    title: 'Time to unwind',
    summary: 'Find a quiet place to read, join a breathing session, or ask about a warm herbal foot soak.',
    image: CLUB_IMAGES.restoration,
    imageAlt: PHOTO_ALT[CLUB_IMAGES.restoration],
    note: 'You can take a break from the group at any time. Let us know if you would prefer a quieter seat.',
    amenities: [
      'Quiet reading spaces',
      'Large-print books and audiobooks',
      'Breathwork, herbal foot soaks, and gentle sound sessions',
    ],
    sessions: [
      { day: 'Mon – Sat', time: '11:30 AM – 12:15 PM', name: 'Guided breathwork', effort: 'Very Gentle' },
      { day: 'Mon – Sat', time: '1:30 PM – 4:30 PM', name: 'Herbal foot soak', effort: 'Very Gentle' },
      { day: 'Tue & Thu', time: '3:00 PM – 3:45 PM', name: 'Sound session', effort: 'Very Gentle' },
      { day: 'Daily', time: '7:30 AM – 8:00 PM', name: 'Self-guided reading', effort: 'Very Gentle' },
    ],
  },
];

export type DayKey = 'Mon' | 'Tue' | 'Wed' | 'Thu' | 'Fri' | 'Sat' | 'Sun';

interface CalendarActivity {
  id: string;
  time: string;
  title: MessageKey;
  location: MessageKey;
  host: MessageKey;
  effort: 'Very Gentle' | 'Light';
}

export const DAYS_OF_WEEK: DayKey[] = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export function getClubDay(date = new Date()): DayKey {
  const day = new Intl.DateTimeFormat('en', {
    weekday: 'short',
    timeZone: 'Asia/Ho_Chi_Minh',
  }).format(date);
  return DAYS_OF_WEEK.find((key) => key === day) ?? 'Mon';
}

export const WEEKLY_SCHEDULE: Record<Exclude<DayKey, 'Sun'>, CalendarActivity[]> = {
  Mon: [
    { id: 'mon-1', time: '08:30 AM', title: 'Morning Tai Chi & Light Activity at Thong Nhat Park', location: 'Thong Nhat Park, Hanoi', host: 'Movement host', effort: 'Light' },
    { id: 'mon-2', time: '10:30 AM', title: 'Gentle Yoga & Mobility at Thong Nhat Park', location: 'Thong Nhat Park, Hanoi', host: 'Movement host', effort: 'Very Gentle' },
    { id: 'mon-3', time: '02:00 PM', title: 'Lotus Tea Ceremony & Welcome Salon', location: 'Oak Lounge, Hanoi', host: 'Social host', effort: 'Very Gentle' },
    { id: 'mon-4', time: '04:00 PM', title: 'Warm Ginger & Chamomile Foot Soak', location: 'Restoration Suite', host: 'Activity host', effort: 'Very Gentle' },
  ],
  Tue: [
    { id: 'tue-1', time: '08:30 AM', title: 'Morning Tai Chi & Light Activity at Thong Nhat Park', location: 'Thong Nhat Park, Hanoi', host: 'Movement host', effort: 'Light' },
    { id: 'tue-2', time: '09:45 AM', title: 'Posture & Balance Yoga at Thong Nhat Park', location: 'Thong Nhat Park, Hanoi', host: 'Movement host', effort: 'Light' },
    { id: 'tue-3', time: '02:30 PM', title: 'Classic Chess & Strategy Circle', location: 'Oak Lounge, Hanoi', host: 'Games host', effort: 'Very Gentle' },
    { id: 'tue-4', time: '04:15 PM', title: 'Gentle Sound Bath Therapy', location: 'Conservatory', host: 'Activity host', effort: 'Very Gentle' },
  ],
  Wed: [
    { id: 'wed-1', time: '08:30 AM', title: 'Morning Tai Chi & Light Activity at Thong Nhat Park', location: 'Thong Nhat Park, Hanoi', host: 'Movement host', effort: 'Light' },
    { id: 'wed-2', time: '10:30 AM', title: 'Gentle Yoga & Mobility at Thong Nhat Park', location: 'Thong Nhat Park, Hanoi', host: 'Movement host', effort: 'Very Gentle' },
    { id: 'wed-3', time: '02:30 PM', title: 'Botanical Watercolor & Calligraphy', location: 'Atelier Room', host: 'Art host', effort: 'Very Gentle' },
    { id: 'wed-4', time: '03:30 PM', title: 'Storytelling & Book Club', location: 'Oak Lounge, Hanoi', host: 'Social host', effort: 'Very Gentle' },
  ],
  Thu: [
    { id: 'thu-1', time: '08:30 AM', title: 'Morning Tai Chi & Light Activity at Thong Nhat Park', location: 'Thong Nhat Park, Hanoi', host: 'Movement host', effort: 'Light' },
    { id: 'thu-2', time: '09:45 AM', title: 'Posture & Balance Yoga at Thong Nhat Park', location: 'Thong Nhat Park, Hanoi', host: 'Movement host', effort: 'Light' },
    { id: 'thu-3', time: '02:30 PM', title: 'Classic Chess & Bridge Afternoon', location: 'Oak Lounge, Hanoi', host: 'Games host', effort: 'Very Gentle' },
    { id: 'thu-4', time: '04:00 PM', title: 'Guided Breathwork & Herbal Foot Soak', location: 'Restoration Suite', host: 'Activity host', effort: 'Very Gentle' },
  ],
  Fri: [
    { id: 'fri-1', time: '08:30 AM', title: 'Morning Tai Chi & Light Activity at Thong Nhat Park', location: 'Thong Nhat Park, Hanoi', host: 'Movement host', effort: 'Light' },
    { id: 'fri-2', time: '10:30 AM', title: 'Gentle Yoga & Joint Flow at Thong Nhat Park', location: 'Thong Nhat Park, Hanoi', host: 'Movement host', effort: 'Very Gentle' },
    { id: 'fri-3', time: '02:00 PM', title: 'Artisanal Tea Tasting & Pastries', location: 'Oak Lounge, Hanoi', host: 'Social host', effort: 'Very Gentle' },
    { id: 'fri-4', time: '04:30 PM', title: 'Sunset Acoustic Guitar Social', location: 'Conservatory', host: 'Music host', effort: 'Very Gentle' },
  ],
  Sat: [
    { id: 'sat-1', time: '08:30 AM', title: 'Saturday Tai Chi & Yoga at Thong Nhat Park', location: 'Thong Nhat Park, Hanoi', host: 'Movement host', effort: 'Light' },
    { id: 'sat-2', time: '10:15 AM', title: 'Family & Grandchildren Tea Brunch', location: 'Oak Lounge, Hanoi', host: 'Social host', effort: 'Very Gentle' },
    { id: 'sat-3', time: '03:00 PM', title: 'Memoir & Heritage Storytelling', location: 'Library Nook', host: 'Social host', effort: 'Very Gentle' },
    { id: 'sat-4', time: '04:30 PM', title: 'Thong Nhat Park Lakeside Stroll', location: 'Thong Nhat Park, Hanoi', host: 'Wellness Team', effort: 'Light' },
  ],
};

export const SAFETY_STANDARDS = [
  { id: 'access', title: 'Getting around', description: 'Ask about step-free entry, seating, and access along the route you will take.' },
  { id: 'support', title: 'Help during activities', description: 'Tell your host about any assistance you would like and ask who to contact if you feel unwell.' },
  { id: 'pace', title: 'Activities at your pace', description: 'Ask about the group size, whether you can take breaks, and which activities have a seated option.' },
  { id: 'environment', title: 'Indoor and outdoor options', description: 'Check the weather and air quality before your visit and ask which activities can move indoors.' },
] as const;

export type LogBookCategory = 'All Moments' | 'Tea & Conversation' | 'Morning Movement' | 'Seasonal Celebrations';

interface LogBookEntry {
  id: string;
  title: MessageKey;
  category: Exclude<LogBookCategory, 'All Moments'>;
  caption: MessageKey;
  image: string;
}

export const LOGBOOK_ENTRIES: LogBookEntry[] = [
  {
    id: 'lb-1',
    title: 'A game of Xiangqi in Hanoi',
    category: 'Tea & Conversation',
    caption: 'Players gather around a Xiangqi board on a Hanoi street.',
    image: CLUB_IMAGES.logBookChess,
  },
  {
    id: 'lb-2',
    title: 'A pause by Hoan Kiem Lake',
    category: 'Morning Movement',
    caption: 'A group rests in the shade with a view of Turtle Tower.',
    image: CLUB_IMAGES.logBookLake,
  },
  {
    id: 'lb-3',
    title: 'A moment in traditional ao dai',
    category: 'Seasonal Celebrations',
    caption: 'An older couple shares a quiet moment outdoors in traditional Vietnamese dress.',
    image: CLUB_IMAGES.celebration,
  },
  {
    id: 'lb-4',
    title: 'Around the tea table',
    category: 'Tea & Conversation',
    caption: 'A woman pours tea beside a vase of lotus flowers.',
    image: CLUB_IMAGES.herbalTea,
  },
  {
    id: 'lb-5',
    title: 'A quiet moment to read',
    category: 'Morning Movement',
    caption: 'A man takes time to read the newspaper in a doorway in Hoi An.',
    image: CLUB_IMAGES.restoration,
  },
  {
    id: 'lb-6',
    title: 'A pot of tea to share',
    category: 'Seasonal Celebrations',
    caption: 'Ask about the next tea tasting if you would like to try something new together.',
    image: CLUB_IMAGES.teaDetails,
  },
];

export type BlogCategory = 'All Articles' | 'Healthy Aging' | 'Nutrition & Tea' | 'Club Life' | 'Family Guides';

export interface BlogArticle {
  id: string;
  title: MessageKey;
  category: Exclude<BlogCategory, 'All Articles'>;
  excerpt: MessageKey;
  image: string;
  body: MessageKey[];
}

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    id: 'gentle-morning-movement',
    title: 'Finding a comfortable pace for morning movement',
    category: 'Healthy Aging',
    excerpt: 'Questions to ask before joining a walk, a Tai Chi session, or a gentle yoga group.',
    image: CLUB_IMAGES.taiChi,
    body: [
      'Start by looking for an activity that you would enjoy. A short walk with a friend may suit your morning better than a class. If you would like to try Tai Chi or yoga, ask whether you can watch a session first.',
      'When you contact the host, ask about the meeting point, seating, and rest breaks. Mention any support you would like with getting around, and ask what happens if the weather changes.',
      'Give yourself permission to finish early or take a break. A first visit is a chance to see how the activity feels and whether you would like to come back.',
    ],
  },
  {
    id: 'botanical-teas-for-vitality',
    title: 'Making time for a shared pot of tea',
    category: 'Nutrition & Tea',
    excerpt: 'How a few simple choices can make the tea table more welcoming.',
    image: CLUB_IMAGES.herbalTea,
    body: [
      'Ask people what they like to drink and offer water alongside the tea. If you are serving a new blend, keep the label handy so guests can check the ingredients.',
      'Set cups within easy reach and leave room for guests to move around the table. A quiet seat can make it easier to hear the conversation.',
      'There is no need to plan a full afternoon. Sharing a small pot of tea can be the whole visit.',
    ],
  },
  {
    id: 'conversations-that-brighten-the-week',
    title: 'Joining a club conversation for the first time',
    category: 'Club Life',
    excerpt: 'A few ways to feel at ease when you are new to a group.',
    image: CLUB_IMAGES.socialSalon,
    body: [
      'If you are new to a group, ask the host to introduce you to one or two people first. A book, a chess game, or the daily newspaper can give everyone something to talk about.',
      'Take a seat where you can see and hear the people around you. Listening is a fine way to join in, and it is okay to step away for a moment.',
      'Before you leave, ask what is on next week and make a note of anything you would like to try.',
    ],
  },
  {
    id: 'choosing-a-club-family-guide',
    title: 'Planning a first visit together',
    category: 'Family Guides',
    excerpt: 'How to discuss a visit with someone you care about and let them lead the way.',
    image: CLUB_IMAGES.celebration,
    body: [
      'Ask what your parent or relative would like to do. For some people that might be a short walk, while others might want to meet the book group or find a quiet place to read.',
      'Plan the practical details together. Ask about access, transport, and where you can take a break. Agree on how long you would like to stay, and give yourselves room to change that plan.',
      'Afterwards, let them tell you what they enjoyed and whether they would like to return. You can help with the arrangements while leaving the decision with them.',
    ],
  },
];

export const CLUB_TOUR_CHAPTERS = [
  { id: 'tour-1', durationSec: 15, title: 'Tea and conversation', caption: 'A place to share tea, play chess, or catch up with friends.', image: CLUB_IMAGES.socialSalon },
  { id: 'tour-2', durationSec: 15, title: 'Gentle movement', caption: 'Try Tai Chi, a short walk, or yoga at your own pace.', image: CLUB_IMAGES.taiChi },
  { id: 'tour-3', durationSec: 15, title: 'Quiet time', caption: 'Take time out with a good book or join a breathing session.', image: CLUB_IMAGES.restoration },
  { id: 'tour-4', durationSec: 15, title: 'Getting to the club', caption: 'Ask about door-to-door transport when you plan your visit.', image: CLUB_IMAGES.transport },
] as const;
