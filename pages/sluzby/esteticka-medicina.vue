<script setup lang="ts">
import { aestheticPrices, eyelidPrices } from '~/lib/prices'

const { addBreadcrumbSchema, addServiceSchema } = useStructuredData()
const description =
  'Blefaroplastika horních nebo dolních víček za 17 000 Kč včetně konzultace a kontroly. Botulotoxin (Dysport), výplně kyselinou hyaluronovou a mezoterapie v Praze.'


useSeoMeta({
  title: 'Blefaroplastika 17 000 Kč, Botox, výplně | Oční klinika Videre Praha',
  description,
  ogTitle: 'Blefaroplastika, Botox a výplně v Praze',
  ogDescription: description,
  ogImage: 'https://www.videre.cz/heroimage.webp',
  ogLocale: 'cs_CZ',
  twitterCard: 'summary_large_image',
})

addBreadcrumbSchema([
  { name: 'Úvod', url: 'https://www.videre.cz/' },
  { name: 'Služby', url: 'https://www.videre.cz/sluzby/' },
  { name: 'Estetická medicína', url: 'https://www.videre.cz/sluzby/esteticka-medicina/' },
])

addServiceSchema({
  name: 'Plastická operace očních víček',
  description: 'Plastická operace horních a dolních víček, odstranění patologických útvarů, kožních výrůstků a ječných zrn.',
  provider: 'Oční klinika Videre',
  serviceType: 'Cosmetic',
  url: 'https://www.videre.cz/sluzby/esteticka-medicina/',
})

const fromPrice = (groupId: string) => aestheticPrices.find(g => g.id === groupId)?.items[0]?.price

const treatments = [
  {
    id: 'vicka',
    title: 'Plastické operace víček (blefaroplastika)',
    price: eyelidPrices.items[0].price,
    text: 'Operuje zkušený oční chirurg s dlouholetou praxí. Cena zahrnuje předoperační konzultaci, zákrok a pooperační kontrolu.',
    items: [
      'Plastická operace horních a dolních víček',
      'Odstranění patologických útvarů v oblasti víček',
      'Odstranění kožních výrůstků',
      'Odstranění ječných zrn',
    ],
  },
  {
    id: 'botox',
    title: 'Botox',
    price: `od ${fromPrice('botox')}`,
    text: 'Odstranění vrásek a vyhlazení pleti. Aplikujeme Dysport. Cena je orientační, podle průměrné dávky pro danou oblast.',
    items: [],
  },
  {
    id: 'vypln',
    title: 'Výplně kyselinou hyaluronovou',
    price: `${fromPrice('vypln')} za 1 ml`,
    text: 'Ošetření provádí lékař.',
    items: [
      'Zvětšení objemu rtů',
      'Vyplnění nosoretních vrásek',
      'Korekce prohlubně pod bradou',
      'Vyplnění hlubokých vrásek v obličeji',
    ],
  },
  {
    id: 'mezoterapie',
    title: 'Mezoterapie',
    price: fromPrice('mezoterapie'),
    text: 'Injekční aplikace výživných látek pod kůži, aby se zlepšil celkový stav pleti. Ošetření provádí lékař.',
    items: [],
  },
  {
    id: 'rasy',
    title: 'Kapky k prodlužování řas',
    price: aestheticPrices.find(g => g.id === 'dalsi')?.items[1]?.price,
    text: 'Kapky prodlouží, zahustí a zvýrazní vlastní řasy. Máme s nimi dobré zkušenosti a chválí je i kosmetičky, které jim dávají přednost před lepením umělých řas.',
    items: [],
  },
]
</script>

<template>
  <div>
    <PageIntro
      title="Estetická medicína"
      :crumbs="[{ label: 'Úvod', href: '/' }, { label: 'Služby', href: '/sluzby' }]"
    >
      <p>
        Zákroky v oblasti očí a obličeje. Před každým doporučujeme konzultaci, na které vám lékař vysvětlí průběh i hojení.
        Všechny ceny jsou v <NuxtLink to="/cenik#estetika" class="link">ceníku</NuxtLink>.
      </p>
    </PageIntro>

    <div class="wrap grid gap-12 lg:grid-cols-[1fr_20rem]">
      <div>
        <section
          v-for="(item, index) in treatments"
          :key="item.id"
          :aria-labelledby="`zakrok-${item.id}`"
          class="grid gap-2 border-t border-line py-7 sm:grid-cols-[1fr_auto] sm:gap-x-8"
          :class="index === treatments.length - 1 ? 'border-b' : ''"
        >
          <h2 :id="`zakrok-${item.id}`" class="text-[1.35rem] font-semibold" :class="index === 0 ? 'sm:text-[1.6rem]' : ''">
            {{ item.title }}
          </h2>
          <p class="num font-semibold sm:row-start-1 sm:col-start-2 sm:text-right">{{ item.price }}</p>
          <div class="max-w-[38rem] sm:col-span-2">
            <p class="text-muted">{{ item.text }}</p>
            <ul v-if="item.items.length" class="mt-3 list-disc space-y-1 pl-5">
              <li v-for="line in item.items" :key="line">{{ line }}</li>
            </ul>
          </div>
        </section>
      </div>

      <aside aria-label="Objednání na konzultaci">
        <div class="panel p-5 lg:sticky lg:top-24">
          <h2 class="font-medium">Konzultace</h2>
          <p class="mt-2 text-[0.95rem] text-muted">Na konzultaci se objednáte telefonicky v kterékoli z našich dvou ordinací.</p>
          <NuxtLink to="/#ordinace" class="btn-primary mt-4 w-full">Telefony do ordinací</NuxtLink>
        </div>
      </aside>
    </div>
  </div>
</template>
