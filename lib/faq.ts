import { officeBySlug, offices } from './clinic'
import { aestheticPrices, examPrices, eyelidPrices, type PriceGroup } from './prices'

export interface Faq {
  id: string
  question: string
  answer: string
  href?: string
  linkLabel?: string
}

const priceOf = (groups: PriceGroup[], name: string) => {
  const item = groups.flatMap(g => g.items).find(i => i.name === name)
  if (!item) throw new Error(`Missing price: ${name}`)
  return item.price
}

export const exam = (name: string) => priceOf([examPrices], name)
const aesthetic = (name: string) => priceOf([...aestheticPrices, eyelidPrices], name)
const zarubova = officeBySlug('zarubova')
const sameOr = (a: string, b: string, same: string, prefix: string) => (a === b ? same : `${prefix}${b}`)
const phones = offices.map(o => `${o.name} ${o.phone}`).join(', ')

export const faqs: Faq[] = [
  {
    id: 'novi-pacienti',
    question: 'Přijímáte nové pacienty?',
    answer: `Ano, do obou ordinací přijímáme nové pacienty, děti i dospělé. Objednat se můžete telefonicky v ordinačních hodinách: ${phones}.`,
    href: '/#ordinace',
    linkLabel: 'Ordinační hodiny',
  },
  {
    id: 'ridicsky-prukaz',
    question: 'Kolik stojí oční vyšetření na řidičský průkaz?',
    answer: `Vyšetření na řidičský průkaz stojí ${exam('Vyšetření na řidičský průkaz')}${sameOr(exam('Vyšetření na řidičský průkaz'), exam('Vyšetření na řidičský průkaz, senioři'), ', stejná cena platí i pro seniory', ', pro seniory ')}. Vyšetření na zbrojní průkaz stojí ${exam('Vyšetření na zbrojní průkaz')}. Zdravotní pojišťovny tato vyšetření nehradí a platí se přímo v ordinaci.`,
    href: '/cenik/',
    linkLabel: 'Celý ceník',
  },
  {
    id: 'oct',
    question: 'Co je OCT vyšetření a kolik stojí?',
    answer: `OCT (optická koherentní tomografie) je bezkontaktní vyšetření, které zobrazí sítnici a zrakový nerv v řezu. Pomáhá odhalit onemocnění sítnice a zelený zákal. Vyšetření obou očí stojí ${exam('Vyšetření OCT sítnice, obě oči')}. Pojištěnci VZP (111) a RBP (213) ho mají ${zarubova.nameIn} zdarma.`,
    href: '/sluzby/',
    linkLabel: 'Vyšetření a přístroje',
  },
  {
    id: 'blefaroplastika',
    question: 'Kolik stojí operace očních víček (blefaroplastika)?',
    answer: `Plastická operace horních víček stojí ${aesthetic('Plastická operace horních víček')}${sameOr(aesthetic('Plastická operace horních víček'), aesthetic('Plastická operace dolních víček'), ', stejně jako operace dolních víček', ', operace dolních víček ')}. Cena zahrnuje předoperační konzultaci, samotný zákrok i pooperační kontrolu.`,
    href: '/sluzby/esteticka-medicina/',
    linkLabel: 'Estetická medicína',
  },
  {
    id: 'botox',
    question: 'Kolik stojí Botox?',
    answer: `Používáme přípravek Dysport. Ošetření jedné oblasti, například čela nebo vrásek u očí, stojí ${aesthetic('Oblast čela')} (25 jednotek Dysportu). Pokud stačí menší dávka, platíte ${aesthetic('Individuální dávka')} za jednotku.`,
    href: '/cenik/',
    linkLabel: 'Ceník estetické medicíny',
  },
  {
    id: 'al-marei',
    question: 'Kde ordinuje MUDr. Samer Al Marei?',
    answer: `MUDr. Samer Al Marei ordinuje spolu s MUDr. Irenou Svobodovou ${zarubova.nameIn}, ${zarubova.street}, ${zarubova.city}. Objednat se můžete na čísle ${zarubova.phone}.`,
    href: '/ordinace/zarubova/',
    linkLabel: 'Ordinační hodiny Zárubova',
  },
  {
    id: 'jazyky',
    question: 'Domluvím se s lékařem anglicky?',
    answer: 'Ano. MUDr. Samer Al Marei mluví česky, anglicky a arabsky. MUDr. Ingrid Pavlová mluví česky, anglicky, německy a rusky.',
    href: '/nas-tym/',
    linkLabel: 'Naši lékaři',
  },
]

export const faqById = (ids: string[]) => ids.map(id => {
  const faq = faqs.find(f => f.id === id)
  if (!faq) throw new Error(`Missing FAQ: ${id}`)
  return faq
})
