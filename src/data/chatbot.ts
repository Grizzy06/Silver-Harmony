
import type { InquiryInterest } from '../components/InquiryAndFooter';
import type { Language, MessageKey } from '../i18n';
import { getClubDay, type DayKey } from './clubData';

type ChatAction =
  | { type: 'calendar' }
  | { type: 'inquiry'; interest: InquiryInterest; label: MessageKey };

type Topic = {
  answer: MessageKey;
  action?: ChatAction;
};

const visit = { type: 'inquiry', interest: 'Private Club Tour', label: 'Request a callback' } as const;
const membership = { type: 'inquiry', interest: 'Membership Plans', label: 'Ask about membership' } as const;
const transport = { type: 'inquiry', interest: 'Door-to-Door Transport', label: 'Ask about transport' } as const;

export const membershipPrices = { 1: 200_000, 3: 540_000, 6: 1_020_000 } as const;
type MembershipMonths = keyof typeof membershipPrices;

const topics = {
  greeting: {
    answer: 'Hello! Type your own question about Silver Harmony in English or Vietnamese, or choose one of the suggestions.',
  },
  pricing: {
    answer: 'Membership is {one} VND for 1 month, {three} VND for 3 months, or {six} VND for 6 months. The first 200 new members may qualify for a first-month offer. Leave your name and phone number so our team can confirm eligibility and advise you.',
    action: membership,
  },
  plan: {
    answer: 'The {months}-month membership costs {price} VND. Ask our team to check whether the first-month offer for the first 200 new members applies to you.',
    action: membership,
  },
  promotion: {
    answer: 'A first-month offer is available for the first 200 new members. Leave your name and phone number so our team can check availability and explain the offer.',
    action: membership,
  },
  sunday: {
    answer: 'The club is open on Sundays for self-directed activities. Members choose what to do together, and one staff member is on duty. Organized sessions run Monday to Saturday.',
    action: { type: 'calendar' },
  },
  schedule: {
    answer: 'Organized activities run Monday to Saturday. Sundays are for self-directed activities with one staff member on duty. You can check the weekly schedule for individual sessions.',
    action: { type: 'calendar' },
  },
  dailySchedule: {
    answer: 'Planned activities for {day}. The club can confirm availability before your visit.',
    action: { type: 'calendar' },
  },
  activities: {
    answer: 'Members can join tea and conversation, chess, book circles, gentle yoga, Tai Chi, walks, and relaxation sessions. Check the calendar for the organized sessions or come on Sunday for self-directed activities.',
    action: { type: 'calendar' },
  },
  park: {
    answer: 'The club lists gentle yoga, Tai Chi, and walks at Thong Nhat Park, Hanoi. Check the calendar for the time and location of each session.',
    action: { type: 'calendar' },
  },
  hours: {
    answer: 'Open daily, 7:30 AM – 8:00 PM',
  },
  location: {
    answer: '89 Kim Ma Street, Ba Dinh District, Hanoi',
  },
  transport: {
    answer: 'Door-to-door transport is optional and quoted separately. Leave your name and phone number so our team can confirm your pickup area and the cost.',
    action: transport,
  },
  trial: {
    answer: 'You can request a visit through our form. Our team can explain the trial terms and confirm a suitable time.',
    action: visit,
  },
  booking: {
    answer: 'A submitted form is a request. The club team checks availability and confirms your place. You can leave your name and phone number to ask about a request you’ve already sent.',
    action: visit,
  },
  change: {
    answer: 'Leave the name and phone number you used to book. Our team can check your booking and explain how to change or cancel it.',
    action: visit,
  },
  contact: {
    answer: 'Call Silver Harmony at {phone}, or leave your name and phone number for a callback.',
    action: visit,
  },
  about: {
    answer: 'Silver Harmony is a community club in Hanoi for adults aged 60 and over. Members can enjoy tea, conversation, reading, games, and gentle movement together.',
    action: { type: 'calendar' },
  },
  benefits: {
    answer: 'The 1-, 3-, and 6-month plans give access to the same regular activities. Basic materials and refreshments are included. Meals and transport are separate.',
    action: membership,
  },
  visitLimit: {
    answer: 'Membership has no fixed monthly visit limit. For an organized session, ask the club to confirm a place based on availability.',
    action: membership,
  },
  family: {
    answer: 'You can help a parent plan a visit and accompany them on their first visit. They can choose the activities they would like to try. The club team can help arrange a suitable time.',
    action: visit,
  },
  accessibility: {
    answer: 'Contact the club before your visit to discuss mobility support, step-free entry, seating, rest breaks, or seated versions of an activity.',
    action: visit,
  },
  serviceScope: {
    answer: 'Silver Harmony is a daytime community club. Members live at home and visit for social activities and gentle movement. Our team can explain what support is available during a visit.',
    action: visit,
  },
  payment: {
    answer: 'Our team can explain payment and membership voucher details. Leave your name and phone number to talk through your options before paying.',
    action: membership,
  },
  weather: {
    answer: 'Open the weekly schedule to see current weather and air quality. Choose a city in the weather panel to check conditions before your visit.',
    action: { type: 'calendar' },
  },
  fallback: {
    answer: 'The club team can help confirm that information. Please leave your name and phone number and we’ll get in touch to discuss your question.',
    action: visit,
  },
} as const satisfies Record<string, Topic>;

type ChatTopic = keyof typeof topics;
export interface ChatReply {
  topic: ChatTopic;
  language: Language;
  day?: DayKey;
  months?: MembershipMonths;
}

export const suggestions: { topic: ChatTopic; question: MessageKey }[] = [
  { topic: 'pricing', question: 'How much is membership?' },
  { topic: 'sunday', question: 'What happens on Sundays?' },
  { topic: 'transport', question: 'Is transport available?' },
  { topic: 'trial', question: 'How do I plan a visit?' },
];


const rules: { topic: ChatTopic; vi: RegExp; en: RegExp }[] = [
  {
    topic: 'fallback',
    vi: /\b(chan doan|thuoc gi|tu van suc khoe|benh ly|cap cuu|huyet ap|tieu duong|dot quy)\b/,
    en: /\b(diagnos\w*|prescription|medication|medical advice|emergency|blood pressure|diabetes|stroke|how (do i|to) treat)\b/,
  },
  {
    topic: 'change',
    vi: /\b((doi|huy|hoan|thay doi|chuyen|dieu chinh) (lich|gio|buoi|ngay)|xin huy|huy cho|hoan tien)\b/,
    en: /\b(reschedul\w*|cancel\w*|refund\w*|change (my |a |the )?(book\w*|reservation|visit|appointment|date|time))\b/,
  },
  {
    topic: 'promotion',
    vi: /\b(uu dai|khuyen mai|giam gia|200 hoi vien|200 nguoi|gia thang dau|ma giam)\b/,
    en: /\b(discount\w*|promotion\w*|first 200|introductory|first month offer|offer still|qualify for|special offer)\b/,
  },
  {
    topic: 'transport',
    vi: /\b(dua don|don tra|xe don|don xe|don (me|bo|ba|ong|toi|khach|nguoi|o|tai)|den don|co xe|phi xe|xe dua)\b/,
    en: /\b(transport\w*|pick up|pick me up|pick (my|up my)|pickup|drop off|shuttle\w*|car service|ride to|ride from|door to door)\b/,
  },
  {
    topic: 'weather',
    vi: /\b(thoi tiet|nhiet do|co mua|troi mua|chat luong khong khi|chi so aqi)\b/,
    en: /\b(weather|rain\w*|temperature|air quality|aqi|forecast)\b/,
  },
  {
    topic: 'hours',
    vi: /\b(gio mo cua|mo cua|dong cua|may gio mo|mo may gio|may gio dong|dong may gio|gio lam viec|gio hoat dong|co nghi chu nhat|chu nhat co nghi|chu nhat co lam viec)\b/,
    en: /\b(opening hours|opening time|closing time|business hours|club hours|what time.*(open|close)|when.*(open|close)|open daily|open every day|are you open)\b/,
  },
  {
    topic: 'park',
    vi: /\b(cong vien thong nhat|tap (yoga|thai cuc).*o dau|dia diem tap (yoga|thai cuc))\b/,
    en: /\b(thong nhat park|where.*(yoga|tai chi)|(?:yoga|tai chi).*(location|held))\b/,
  },
  {
    topic: 'location',
    vi: /\b(dia chi|o dau|o cho nao|o quan nao|nam dau|duong di|vi tri)\b/,
    en: /\b(address|located|where (is|are) (the club|you|silver harmony)|directions|location)\b/,
  },
  {
    topic: 'accessibility',
    vi: /\b(xe lan|loi vao|di lai kho|kho di lai|di lai cham|tap khi ngoi|cho ngoi|bac thang|cau thang|ho tro di chuyen|nghi giai lao)\b/,
    en: /\b(wheelchair|step free|accessible|accessibility|mobility|trouble walking|walks? slowly|seated|rest breaks?|stairs)\b/,
  },
  {
    topic: 'serviceScope',
    vi: /\b(o lai qua dem|luu tru|noi tru|vien duong lao|kham benh|cham soc y te|dich vu dieu tri)\b/,
    en: /\b(residential|overnight|nursing home|medical care|medical treatment|live at the club|stay overnight)\b/,
  },
  {
    topic: 'payment',
    vi: /\b(thanh toan|chuyen khoan|tra tien|kich hoat|voucher|ma phieu|mua the)\b/,
    en: /\b(payment|pay for|how.*pay|bank transfer|cash payment|vouchers?|activate)\b/,
  },
  {
    topic: 'booking',
    vi: /\b(xac nhan (lich|cho|dat lich|dang ky)|da gui (bieu mau|don|yeu cau)|gui (form|bieu mau|don|yeu cau).*(xong|xac nhan|chac chan)|con (cho|suat)|co duoc giu cho)\b/,
    en: /\b(book\w*.*confirm\w*|confirm\w*.*book\w*|submitted (a |the |my )?(form|request)|is my (place|spot) reserved|spots? (available|left)|availability)\b/,
  },
  {
    topic: 'visitLimit',
    vi: /\b(bao nhieu (lan|buoi)|gioi han (so lan|so buoi|luot)|may buoi|moi thang.*(so lan|so buoi|luot)|so lan (den|tham gia))\b/,
    en: /\b(how many (visits|sessions|times)|visit limit|limit.*visits|visits per month)\b/,
  },
  {
    topic: 'benefits',
    vi: /\b(quyen loi|bao gom|kem theo|khac nhau|goi.*(co gi|duoc gi)|do an|bua an|vat lieu|phu phi|phi them)\b/,
    en: /\b(benefits?|includ\w*|difference between|meals?|refreshments?|materials|what (do i|does a member) get)\b/,
  },
  {
    topic: 'family',
    vi: /\b(nguoi than|con cai|di cung|di kem|dua (me|bo|ba|ong|phu huynh).*tham|dang ky (ho|cho) (me|bo|ba|ong))\b/,
    en: /\b(accompany|bring (my|a) (parent|relative|family member)|on behalf of|with my (mom|mum|mother|dad|father|parent)|family member|book for my)\b/,
  },
  {
    topic: 'about',
    vi: /\b(bao nhieu tuoi|may tuoi|do tuoi|tuoi tro len|cho ai|doi tuong|silver harmony la gi|cau lac bo la gi|gioi thieu)\b/,
    en: /\b(age limit|minimum age|how old|who (can|is eligible to) (join|participate)|what is silver harmony|about silver harmony|can (i|he|she|my (mother|father|mom|dad|parent)) join)\b/,
  },
  {
    topic: 'pricing',
    vi: /\b(gia goi|goi hoi vien|(gia|phi|tien|dang ky|the) hoi vien|hoi phi|hoi vien|goi (1|3|6|mot|ba|sau) thang|(1|3|6) thang bao nhieu|gia thanh vien|chi phi tham gia)\b|^(gia|bang gia|gia bao nhieu|bao nhieu tien|chi phi bao nhieu)$/,
    en: /\b(membership\w*|monthly fee\w*|price list|(?:1|3|6|one|three|six) months? (plan|package|cost))\b|^(price|prices|pricing|how much|how much does it cost|how much is it)$/,
  },
  {
    topic: 'trial',
    vi: /\b(thu nghiem|dung thu|trai nghiem|tham quan|ghe tham|dat lich|dang ky tham|dat cho|dang ky hoat dong|dieu kien tham gia|thu hoat dong)\b/,
    en: /\b(trial\w*|tour|visit|registration|register|book (a|an|my)|reserve a|sign up)\b/,
  },
  {
    topic: 'activities',
    vi: /\b((co|gom) (nhung )?(hoat dong|tro choi) (gi|nao)|co gi de lam|co gi vui|choi gi|hoat dong nao)\b/,
    en: /\b(what (activities|can .* do)|what do (you|members) (do|offer)|types of activities|things to do)\b/,
  },
  {
    topic: 'schedule',
    vi: /\b(lich|hoat dong|sinh hoat|thai cuc|yoga|doc sach|cuoi tuan|tu phuc vu)\b/,
    en: /\b(schedul\w*|calendar|timetable|activities|events|sessions|tai chi|yoga|reading club|weekend|self service|self directed)\b/,
  },
  {
    topic: 'contact',
    vi: /\b(lien he|so dien thoai|goi dien|hotline|tu van)\b/,
    en: /\b(contact|phone number|call you|reach you|hotline|callback|call back)\b/,
  },
  {
    topic: 'greeting',
    vi: /^(chao|xin chao|chao ban|chao shop)$/,
    en: /^(hi|hello|hey|good morning|good afternoon)$/,
  },
];

const vietnameseWords = /\b(toi|minh|ben minh|ban|sao|vay|khong|nao|nhu the nao|xin hoi|cho hoi|cho me|cho ba|thang|hom nay|ngay mai)\b/;
const englishWords = /\b(what|when|where|who|can|could|would|how|is|are|does|do|you|your|my|the|please|month|months|today|tomorrow)\b/;

const dayRules: { day: DayKey; vi: RegExp; en: RegExp }[] = [
  { day: 'Mon', vi: /\b(thu (hai|2)|t2)\b/, en: /\bmonday\b|\bon mon\b|^mon$/ },
  { day: 'Tue', vi: /\b(thu (ba|3)|t3)\b/, en: /\btuesday\b|\bon tue\b|^tue$/ },
  { day: 'Wed', vi: /\b(thu (tu|4)|t4)\b/, en: /\bwednesday\b|\bon wed\b|^wed$/ },
  { day: 'Thu', vi: /\b(thu (nam|5)|t5)\b/, en: /\bthursday\b|\bon thu\b|^thu$/ },
  { day: 'Fri', vi: /\b(thu (sau|6)|t6)\b/, en: /\bfriday\b|\bon fri\b|^fri$/ },
  { day: 'Sat', vi: /\b(thu (bay|7)|t7)\b/, en: /\bsaturday\b|\bon sat\b|^sat$/ },
  { day: 'Sun', vi: /\b(chu nhat|cn)\b/, en: /\bsundays?\b|\bon sun\b|^sun$/ },
];

function requestedDay(plain: string, now: Date): { day: DayKey; language: Language } | undefined {
  if (/\b(hom nay|today)\b/.test(plain)) {
    return { day: getClubDay(now), language: plain.includes('hom nay') ? 'vi' : 'en' };
  }
  if (/\b(ngay mai|tomorrow)\b|^(con )?mai(?: co gi)?$/.test(plain)) {
    const tomorrow = new Date(now);
    tomorrow.setUTCDate(tomorrow.getUTCDate() + 1);
    return { day: getClubDay(tomorrow), language: plain.includes('tomorrow') ? 'en' : 'vi' };
  }

  const vietnameseDay = dayRules.find(({ vi }) => vi.test(plain));
  if (vietnameseDay) return { day: vietnameseDay.day, language: 'vi' };
  const englishDay = dayRules.find(({ en }) => en.test(plain));
  if (englishDay) return { day: englishDay.day, language: 'en' };
}

const planTerms = {
  '1': 1, mot: 1, one: 1, '3': 3, ba: 3, three: 3, '6': 6, sau: 6, six: 6,
} as const;

function requestedPlan(plain: string): MembershipMonths | undefined {
  const terms = new Set([...plain.matchAll(/\b(1|3|6|mot|ba|sau|one|three|six) (thang|months?)\b/g)].map((match) => (
    planTerms[match[1] as keyof typeof planTerms]
  )));
  return terms.size === 1 ? [...terms][0] : undefined;
}

const shortPlanQuestion = /^(?:(?:con|vay con|the con|and|and the|what about|how about|how much for) )?(?:goi |the )?(?:1|3|6|mot|ba|sau|one|three|six) (?:thang|months?)(?: (?:goi|thi sao|bao nhieu|gia bao nhieu|one|plan|package))?$/;
const shortDayQuestion = /^(?:(?:con|vay con|the con|and|what about|how about) )?(?:thu [2-7]|thu (?:hai|ba|tu|nam|sau|bay)|t[2-7]|chu nhat|cn|hom nay|ngay mai|mai|today|tomorrow|mon|tue|wed|thu|fri|sat|sun|monday|tuesday|wednesday|thursday|friday|saturday|sunday)(?: (?:thi sao|co gi|co nhung gi|the nao|sao))?$/;
const asksForActivities = /\b(co (?:gi|nhung gi|buoi|lop|lich|nhan vien|nguoi truc)|nhan vien truc|what s on|whats on|anything (on|today|tomorrow)|what (happens|do you have|can i do|is happening|is there|activities|events)|staff (on duty|there|available)|anyone on duty)\b/;

export function classifyQuestion(question: string, siteLanguage: Language, now = new Date()): ChatReply {
  const plain = question.toLowerCase().normalize('NFD')
    .replace(/\p{M}/gu, '').replaceAll('đ', 'd').replace(/[^a-z0-9]+/g, ' ').trim();
  const hasVietnamese = /[àáâãèéêìíòóôõùúýăđĩũơưạ-ỹ]/i.test(question);
  const languageHint = hasVietnamese || vietnameseWords.test(plain)
    ? 'vi'
    : englishWords.test(plain) ? 'en' : undefined;

  const rule = rules.find(({ vi, en }) => vi.test(plain) || en.test(plain));
  const ruleLanguage = rule && (rule.vi.test(plain) ? 'vi' : 'en');
  const language = languageHint ?? ruleLanguage ?? siteLanguage;

  const day = requestedDay(plain, now);
  const scheduleQuestion = rule
    ? rule.topic === 'hours' || rule.topic === 'schedule' || rule.topic === 'activities'
    : shortDayQuestion.test(plain) || asksForActivities.test(plain);
  if (day && scheduleQuestion) {
    const dayLanguage = languageHint ?? day.language;
    if (day.day === 'Sun') {
      return { topic: 'sunday', day: day.day, language: dayLanguage };
    }
    if (rule?.topic !== 'hours') {
      return { topic: 'dailySchedule', day: day.day, language: dayLanguage };
    }
  }

  if (rule?.topic === 'pricing' || (!rule && shortPlanQuestion.test(plain))) {
    const months = requestedPlan(plain);
    if (months) return { topic: 'plan', months, language };
  }

  return { topic: rule?.topic ?? 'fallback', language };
}

export function getChatTopic(topic: ChatTopic): Topic {
  return topics[topic];
}
