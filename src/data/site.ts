/**
 * Site content — the one place to edit texts, prices, highlights, benefits, steps and images.
 * All copy is taken verbatim from the Figma design (file QCP5LJBy0sFjCRRoNsY20t),
 * except owner-approved corrections: «можна», «суглобами», «аромаолії», «Завітайте»,
 * «безкоштовно» (bath caps), and one unified address for contacts and footer.
 */
import type { ImageMetadata } from 'astro';
import { facts, openingHours } from './rules';

import heroSauna from '../assets/images/hero-sauna.png';
import birchBroom from '../assets/images/birch-broom.png';
import overviewLounge from '../assets/images/overview-lounge.png';
import benefitBucket from '../assets/images/benefit-bucket.png';
import benefitPool from '../assets/images/benefit-pool.png';
import benefitBbq from '../assets/images/benefit-bbq.png';
import galleryMassage from '../assets/images/gallery-massage.png';
import galleryPool from '../assets/images/gallery-pool.png';
import pricingBucket from '../assets/images/pricing-bucket.png';
import bookingLeaves from '../assets/images/booking-leaves.png';

/* ---------- Types ---------- */

export interface Photo {
  src: ImageMetadata;
  /** Ukrainian alt text. Empty string = decorative image. */
  alt: string;
}

export interface NavItem {
  label: string;
  /** In-page anchor, must match a section id below. */
  href: `#${string}`;
}

export type HighlightIcon = 'fire' | 'wallet' | 'users' | 'bonfire';

export interface Highlight {
  icon: HighlightIcon;
  /** Lines as broken in the design. */
  lines: string[];
}

export interface Benefit {
  title: string;
  text: string;
  image: Photo;
}

export interface PriceRow {
  service: string;
  price: string;
  /** Highlighted (green) row in the design: the steaming services. */
  featured?: boolean;
}

export interface SessionStep {
  title: string;
  /** Secondary detail shown after the title, e.g. duration. */
  meta?: string;
  text: string;
}

/* ---------- Key numbers and opening hours: see ./rules.ts (shared with the server) ---------- */

export { facts };

/* ---------- Section anchors ---------- */

export const sectionIds = {
  sauna: 'sauna',
  sessions: 'sessions',
  prices: 'prices',
  contacts: 'contacts',
  booking: 'booking',
} as const;

/* ---------- Business ---------- */

export const business = {
  name: 'Банька на Ветерані',
  logoText: 'банька',
  /** Used in contacts and footer (one source, so they never disagree). */
  city: 'м. Чорноморськ',
  organization: 'СОГ “Ветеран”',
  streetAddress: 'масив 1, лінія 6, ділянка 9',
  phone: {
    display: '+380 93 82 93 748',
    /** E.164, used for tel: links */
    tel: '+380938293748',
  },
} as const;

/* ---------- Navigation ---------- */

export const nav: NavItem[] = [
  { label: 'Баня', href: `#${sectionIds.sauna}` },
  { label: 'Паріння', href: `#${sectionIds.sessions}` },
  { label: 'Ціни', href: `#${sectionIds.prices}` },
  { label: 'Контакти', href: `#${sectionIds.contacts}` },
];

export const ctaLabels = {
  book: 'Забронювати',
  call: 'Подзвонити',
} as const;

/* ---------- 01 · Hero ---------- */

export const hero = {
  eyebrow: 'Місце, де вміють парити по-справжньому',
  /** One <h1> in two lines (Figma: 64px, then 48px). The lines are separate spans, so the
   *  heading reads «Баня на дровах у Чорноморську» to search engines and screen readers. */
  title: { main: 'Баня на дровах', sub: 'у Чорноморську' },
  /** The city is already in the H1, so the subtitle (as in Figma) leaves it out. */
  subtitle: 'Запрошуємо відпочити, підбадьоритись та оздоровитись',
  /** The subtitle as it read before the H1 named the city; kept for the meta description
   *  and /llms.txt, where the sentence stands on its own. */
  subtitleWithCity: 'Запрошуємо відпочити, підбадьоритись та оздоровитись у\u00A0Чорноморську',
  /** Background photo sits behind the text card, so it is decorative. */
  background: { src: heroSauna, alt: '' } satisfies Photo,
  /** Decorative birch broom overlapping into the next section (desktop only). */
  decoration: { src: birchBroom, alt: '' } satisfies Photo,
  highlights: [
    { icon: 'fire', lines: ['Парильня на\u00A0дровах'] },
    { icon: 'wallet', lines: [`${facts.hourlyRate} грн/год`] },
    { icon: 'users', lines: [`до ${facts.maxGuests} гостей`] },
    { icon: 'bonfire', lines: ['BBQ-зона'] },
  ] satisfies Highlight[],
};

/* ---------- 02 · Sauna overview ---------- */

export const overview = {
  eyebrow: 'Тепло по-сімейному',
  /** Figma copy. The city stays out: it is already in the hero H1. */
  title: 'Баня на дровах',
  features: [`${facts.hourlyRate} ₴/год`, 'від 3 годин', `до ${facts.maxGuests} людей`],
  /** Lines as broken in the design. */
  description: [
    'Невеличкий заміський будинок із традиційною парильнею на дровах',
    '- місце для спокійної релаксації у своєму колі.',
  ],
  amenitiesLabel: 'У зоні відпочинку є все необхідне:',
  amenities:
    'Стіл на 6 персон, телевізор, мікрохвильовка, посуд, душ, туалет, настільні ігри. На другому поверсі можна зручно перевдягнутись.',
  photo: {
    src: overviewLounge,
    alt: 'Зона відпочинку в будинку: дерев’яний стіл із лавами, обшиті деревом стіни та вікно',
  } satisfies Photo,
  /** Illustrations repeat the card titles, so they are decorative. */
  benefits: [
    {
      title: 'Відро-водоспад',
      text: 'для контрастного обливання, розташовано в будинку',
      image: { src: benefitBucket, alt: '' },
    },
    {
      title: 'Холодний басейн',
      text: 'для загартовування, розташовано на вулиці',
      image: { src: benefitPool, alt: '' },
    },
    {
      title: 'BBQ-зона',
      text: 'тут ви зможете приготувати частування на власний смак',
      image: { src: benefitBbq, alt: '' },
    },
  ] satisfies Benefit[],
};

/* ---------- 03 · Sessions & gallery ---------- */

export const sessions = {
  eyebrow: 'Класичне банне паріння з віниками та ароматами',
  title: 'Паріння віниками',
  options: ['в 1 захід', 'в 2 заходи', 'в 3 заходи'],
  paragraphs: [
    'Майстер запарює дубові віники й починає з легких рухів, орієнтуючись на ваше самопочуття. При бажанні під час процедури використовуються аромаолії.',
    'Тіло поступово прогрівається, дихання сповільнюється, м\'язи розслабляються.',
  ],
  steps: [
    { title: 'Прогрів', meta: '(10 хвилин)', text: 'Готуємо тіло' },
    { title: 'Паріння віниками', meta: '(10 хвилин)', text: 'Активна робота з мʼязами і суглобами' },
    {
      title: 'Контраст',
      meta: '(басейн / відро водоспад / душ)',
      text: 'Холод швидко звужує судини, активує і загартовує тіло',
    },
    { title: 'Відпочинок', text: 'Час на відновлення' },
  ] satisfies SessionStep[],
  gallery: [
    {
      src: heroSauna,
      alt: 'Парильня з дерев’яними полицями, кам’янкою в металевій сітці та дубовим віником',
    },
    { src: galleryMassage, alt: 'Майстер у банній шапці парить гостя дубовими віниками в парильні' },
    { src: galleryPool, alt: 'Холодний басейн із блакитною мозаїкою на подвір’ї серед зелені' },
  ] satisfies Photo[],
};

/* ---------- 04 · Pricing & booking terms ---------- */

/** Shown in the price summary card and above the booking form. */
/* Non-breaking spaces keep «за 3 години» and the bracketed part whole, so the line breaks before «(» */
export const leadTimeNote =
  'Запис не менше ніж за\u00A03\u00A0години (час\u00A0на\u00A0прогрів\u00A0печі)';

export const pricing = {
  eyebrow: 'Вартість без сюрпризів',
  title: 'Ціни та умови бронювання:',
  summary: {
    label: 'Мінімальне замовлення',
    duration: '3 години',
    total: `${facts.hourlyRate * facts.minHours} ₴`,
    capacity: `Будиночок вміщує до ${facts.maxGuests} гостей`,
  },
  /** Second card under the summary: one handwritten line */
  offer: 'Приходьте з легким серцем, решту ми вже підготували!',
  table: {
    /** Screen-reader caption (not visible in the design) */
    caption: 'Додаткові послуги та їх вартість',
    headers: ['Додатково', 'Вартість'] as const,
    rows: [
      { service: 'Вартість 1 години', price: `${facts.hourlyRate} ₴` },
      { service: 'Дубовий віник', price: '200 ₴' },
      { service: 'Паріння віниками в 1 захід (1\u00A0особа)', price: '600 ₴', featured: true },
      { service: 'Паріння віниками в 2 заходи (1\u00A0особа)', price: '800 ₴', featured: true },
      { service: 'Паріння віниками в 3 заходи (1\u00A0особа)', price: '1000 ₴', featured: true },
      { service: 'Мангал', price: '200 ₴' },
    ] satisfies PriceRow[],
  },
  /** Bulleted note under the table; `strong` parts are bold */
  note: [
    { text: 'Для кожного гостя є ' },
    { text: 'банна шапочка', strong: true },
    { text: ', а після парилки на вас чекає ' },
    { text: 'ароматний чай', strong: true },
    { text: '. Просто відпочивайте, а ми подбаємо про затишок.' },
  ],
  /** Decorative bucket illustration beside the cards (tablet and desktop). */
  decoration: { src: pricingBucket, alt: '' } satisfies Photo,
};

/* ---------- 05 · Contacts ---------- */

export const contacts = {
  eyebrow: 'Завітайте до нас',
  title: 'Контакти',
  hours: {
    label: 'Час роботи',
    display: `${openingHours.opens} - ${openingHours.closes}`,
    /** 24h HH:MM, used by structured data and the form's time limits */
    opens: openingHours.opens,
    closes: openingHours.closes,
  },
  address: {
    label: 'Адреса',
    /** Shown on its own first line in contacts */
    city: business.city,
    display: `${business.organization}, ${business.streetAddress}`,
  },
  phoneLabel: 'Телефон',
  map: {
    /** Google Maps embed of the business profile (Share → Embed a map), language set to Ukrainian. */
    embedSrc:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d13616.230391896943!2d30.645761578973996!3d46.28083524933513!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40c7c98ae4503231%3A0xa05e79777cce97e9!2z0JHQsNC90YzQutCwIMKr0J3QsCDQstC10YLQtdGA0LDQvdGWwrs!5e0!3m2!1suk!2sua!4v1797934479686!5m2!1suk!2sua',
    /** Accessible name of the map iframe. */
    title: 'Банька «На Ветерані» на Google Картах',
    /** Google Business Profile link (owner-provided); also used in structured data. */
    href: 'https://share.google/ORzwzdH9nYL820Ljo',
    /** Coordinates of the same place (from the link above), for structured data. */
    geo: { latitude: 46.281276, longitude: 30.636175 },
  },
};

/* ---------- 06 · Booking form ---------- */

export const bookingForm = {
  eyebrow: 'Запит на бронювання',
  title: 'Забронюйте зручний час вже зараз',
  note: leadTimeNote,
  submit: 'Надіслати запит',
  submitting: 'Надсилаємо…',
  confirmation: 'Ми передзвонимо для підтвердження',
  background: { src: bookingLeaves, alt: '' } satisfies Photo,
  fields: {
    name: { label: 'Ваше імʼя', placeholder: 'Імʼя' },
    phone: { label: 'Телефон', prefix: '+380', placeholder: '__ ___ __ __' },
    captcha: { label: 'Перевірка безпеки' },
    date: { label: 'Дата', placeholder: 'дд.мм.рррр' },
    time: { label: 'Бажаний час', placeholder: '--:--' },
    guests: { label: 'Кількість гостей (не обовʼязково)', placeholder: '' },
  },
  /** Validation and status texts (not in Figma; written for the form behaviour). */
  messages: {
    nameRequired: 'Вкажіть ваше імʼя',
    nameTooShort: 'Імʼя має містити щонайменше 2 літери',
    phoneRequired: 'Вкажіть номер телефону',
    phoneInvalid: 'Вкажіть 9 цифр номера після +380, наприклад 67 123 45 67',
    dateRequired: 'Оберіть дату',
    dateInPast: 'Дата не може бути в минулому',
    timeRequired: 'Оберіть бажаний час',
    timeOutsideHours: `Ми працюємо з ${contacts.hours.opens} до ${contacts.hours.closes}`,
    guestsRange: `Кількість гостей — від 1 до ${facts.maxGuests}`,
    success: 'Дякуємо! Запит надіслано. Ми передзвонимо для підтвердження.',
    error: 'Не вдалося надіслати запит. Спробуйте ще раз або зателефонуйте нам:',
    captchaRequired: 'Підтвердіть, що ви не робот, і надішліть запит ще раз',
  },
};

/* ---------- Footer ---------- */

export const footer = {
  locationName: 'Лазня',
  organization: business.organization,
  address: business.streetAddress,
};

/* ---------- SEO ---------- */

export const seo = {
  /** <title> and og:title: the H1 (search phrase + city), business name, hourly rate. */
  title: `${hero.title.main} ${hero.title.sub} — ${business.name} | ${facts.hourlyRate} ₴/год`,
  /** Built from on-page phrases (hero subtitle with the city, overview, highlights). */
  description: `${hero.subtitleWithCity}. Баня на дровах: ${overview.features.join(', ')}. ${contacts.address.display}.`,
  /** <meta name="keywords">. Google ignores it; Bing and some other engines may still read it. */
  keywords: [
    'баня Чорноморськ',
    'баня на дровах',
    'лазня Чорноморськ',
    'сауна Чорноморськ',
    'баня з басейном',
    'паріння віниками',
    'дубовий віник',
    'баня з мангалом',
    'BBQ-зона',
    'Банька на Ветерані',
    'СОГ Ветеран',
    'баня Одеська область',
  ],
  /** Social preview image (cropped to 1200×630 at build time). */
  shareImage: { src: heroSauna, alt: business.name } satisfies Photo,
  locale: 'uk_UA',
} as const;
