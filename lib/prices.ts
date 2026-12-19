export interface PriceItem {
  name: string
  price: string
  note?: string
}

export interface PriceGroup {
  id: string
  title: string
  lead?: string
  items: PriceItem[]
}

export const examPrices: PriceGroup = {
  id: 'vysetreni',
  title: 'Vyšetření, která pojišťovna nehradí',
  items: [
    { name: 'Vyšetření na řidičský průkaz', price: '800 Kč' },
    { name: 'Vyšetření na řidičský průkaz, senioři', price: '800 Kč' },
    { name: 'Vyšetření na zbrojní průkaz', price: '1 500 Kč' },
    {
      name: 'Preventivní prohlídka pro zaměstnavatele',
      price: '1 000 Kč',
      note: 'Cílené vyšetření pro zaměstnavatele nebo jiné nezdravotnické instituce',
    },
    { name: 'Vyšetření OCT sítnice, obě oči', price: '700 Kč', note: 'Pojištěnci VZP (111) a RBP (213) v Poliklinice Zárubova zdarma' },
    { name: 'Preventivní vyšetření samoplátce, nepojištěný klient', price: '2 000 Kč' },
    { name: 'Výpis ze zdravotnické dokumentace', price: '300 Kč' },
    { name: 'Sepsání potvrzení', price: '800 Kč', note: 'Potvrzení, které nesouvisí s léčbou' },
  ],
}

export const aestheticPrices: PriceGroup[] = [
  {
    id: 'vypln',
    title: 'Výplně',
    items: [{ name: 'Aplikace intradermálních výplní s kyselinou hyaluronovou', price: '4 999 Kč', note: 'Cena za 1 ml' }],
  },
  {
    id: 'botox',
    title: 'Botox (Dysport)',
    items: [
      { name: 'Oblast čela', price: '3 000 Kč', note: '25 jednotek' },
      { name: 'Svislé vrásky mezi obočím', price: '3 000 Kč', note: '25 jednotek' },
      { name: 'Vrásky u vnějších koutků očí', price: '3 000 Kč', note: '25 jednotek' },
      { name: 'Proti pocení, obě podpaží', price: '7 000 Kč', note: '50 jednotek' },
      { name: 'Individuální dávka', price: '130 Kč', note: 'Cena za 1 jednotku při menší dávce' },
    ],
  },
  {
    id: 'mezoterapie',
    title: 'Mezoterapie',
    items: [{ name: 'Mezoterapie pleti', price: 'od 2 500 Kč', note: 'Podle spotřebovaného materiálu' }],
  },
  {
    id: 'dalsi',
    title: 'Další zákroky',
    items: [
      { name: 'Odstranění patologických útvarů v oblasti očních víček', price: 'od 1 000 Kč' },
      { name: 'Kapky na růst řas a vyšetření', price: '1 500 Kč', note: '1 lahvička' },
    ],
  },
]

export const eyelidPrices: PriceGroup = {
  id: 'vicka',
  title: 'Plastická operace očních víček (blefaroplastika)',
  lead: 'Cena zahrnuje předoperační konzultaci, samotný zákrok a pooperační kontrolu. Operuje zkušený oční chirurg.',
  items: [
    { name: 'Plastická operace horních víček', price: '17 000 Kč' },
    { name: 'Plastická operace dolních víček', price: '17 000 Kč' },
  ],
}

export const priceNotes = [
  'Všechny ceny jsou včetně DPH a platí v obou ordinacích.',
  'Některá vyšetření hradí zdravotní pojišťovna, pokud je doporučí lékař.',
  'Před estetickým zákrokem doporučujeme konzultaci se specialistou.',
]

export const priceAmount = (price: string) => Number(price.replace(/[^\d]/g, ''))
