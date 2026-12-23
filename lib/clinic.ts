export type Range = [string, string]

export interface Office {
  slug: 'zarubova' | 'cumpelikova'
  name: string
  // locative form for headings: v Poliklinice ...
  nameIn: string
  district: string
  street: string
  zip: string
  city: string
  phone: string
  email: string
  image: string
  imageAlt: string
  geo: { lat: number; lng: number }
  mapQuery: string
  // index 0 is Sunday, as in Date.getDay()
  hours: Range[][]
  note?: string
  doctors: string[]
}

export const dayNames = ['Neděle', 'Pondělí', 'Úterý', 'Středa', 'Čtvrtek', 'Pátek', 'Sobota']
export const dayNamesShort = ['ne', 'po', 'út', 'st', 'čt', 'pá', 'so']

export const offices: Office[] = [
  {
    slug: 'zarubova',
    name: 'Poliklinika Zárubova',
    nameIn: 'v Poliklinice Zárubova',
    district: 'Praha 4, Kamýk',
    street: 'Zárubova 498/31',
    zip: '142 00',
    city: 'Praha 4',
    phone: '+420 776 471 040',
    email: 'videresestra@email.cz',
    image: '/poliklinika_zarubova.jpg',
    imageAlt: 'Vchod do Polikliniky Zárubova v Praze 4',
    geo: { lat: 50.035267, lng: 14.444947 },
    mapQuery: 'Zárubova 498/31, 142 00 Praha 4',
    hours: [
      [],
      [['13:00', '19:00']],
      [['8:00', '12:30'], ['13:00', '17:00']],
      [['8:00', '12:30'], ['13:00', '15:00']],
      [['8:00', '12:30'], ['13:00', '18:00']],
      [['8:00', '13:00']],
      [],
    ],
    note: 'V čekárně je oční optika. OCT sítnice zde mají pojištěnci VZP (111) a RBP (213) zdarma.',
    doctors: ['MUDr. Irena Svobodová', 'MUDr. Samer Al Marei'],
  },
  {
    slug: 'cumpelikova',
    name: 'Poliklinika Čumpelíkova',
    nameIn: 'v Poliklinice Čumpelíkova',
    district: 'Praha 8, Kobylisy',
    street: 'Čumpelíkova 1764/2',
    zip: '182 00',
    city: 'Praha 8',
    phone: '+420 603 141 490',
    email: 'ocnicumpelikova@email.cz',
    image: '/poliklinika_cumpelikova.jpg',
    imageAlt: 'Budova Polikliniky Čumpelíkova v Praze 8',
    geo: { lat: 50.115, lng: 14.445 },
    mapQuery: 'Čumpelíkova 1764/2, 182 00 Praha 8',
    hours: [
      [],
      [['8:00', '12:30'], ['13:00', '16:00']],
      [['8:00', '12:30'], ['13:00', '16:00']],
      [['8:00', '12:30'], ['13:00', '16:00']],
      [['8:00', '12:30'], ['13:00', '17:00']],
      [['8:00', '13:00']],
      [],
    ],
    note: 'V Poliklinice Čumpelíkova sídlí i další ambulance, které nejsou součástí oční ordinace Videre. Jejich ordinační hodiny zjistíte přímo u nich.',
    doctors: [],
  },
]

export const officeBySlug = (slug: Office['slug']) => offices.find(o => o.slug === slug)!

export const telHref = (phone: string) => `tel:${phone.replace(/\s/g, '')}`

export const mapyCzUrl = (office: Office) =>
  `https://mapy.cz/zakladni?q=${encodeURIComponent(office.mapQuery)}`

export const formatRanges = (ranges: Range[]) =>
  ranges.length ? ranges.map(([a, b]) => `${a}-${b}`).join(', ') : 'zavřeno'

// holiday closure of both offices, first and last closed day
export const closure = { from: '2026-12-23', to: '2027-01-03' }

export interface NewsItem {
  title: string
  text: string
  date: string
  // last day the item is shown, inclusive
  until?: string
}

export const news: NewsItem[] = [
  {
    title: 'Dovolená v ordinacích',
    text: 'Od 23. 12. do 3. 1. máme v obou ordinacích zavřeno, otevíráme v pondělí 4. 1. 2027. Děkujeme za pochopení a přejeme krásné svátky.',
    date: '2026-12-22',
    until: '2027-01-03',
  },
  {
    title: 'Přijímáme nové pacienty',
    text: 'Objednejte se telefonicky.',
    date: '2025-11-15',
  },
]

export const company = {
  name: 'Videre s.r.o.',
  ico: '24318779',
  instagram: 'https://www.instagram.com/videre_s.r.o',
  facebook: 'https://www.facebook.com/videre.cz/',
}

export const insurers = [
  { src: '/VZP.png', alt: 'Všeobecná zdravotní pojišťovna (111)' },
  { src: '/vozp.png', alt: 'Vojenská zdravotní pojišťovna (201)' },
  { src: '/czpz.png', alt: 'Česká průmyslová zdravotní pojišťovna (205)' },
  { src: '/ozp.png', alt: 'Oborová zdravotní pojišťovna (207)' },
  { src: '/zpmv.png', alt: 'Zdravotní pojišťovna ministerstva vnitra (211)' },
  { src: '/rbp.png', alt: 'RBP, zdravotní pojišťovna (213)' },
  { src: '/pvzp.webp', alt: 'Pojišťovna VZP' },
]

export const doctorAnchor = (name: string) =>
  name
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/^mudr\.\s*/, '')
    .replace(/[^a-z]+/g, '-')
