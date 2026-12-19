<script setup lang="ts">
import { officeBySlug, telHref } from '~/lib/clinic'

const office = officeBySlug('zarubova')
const { addBreadcrumbSchema, addLocalBusinessSchema } = useStructuredData()
const description =
  'Oční optika v čekárně ordinace v Poliklinice Zárubova (Praha 4). Přes 130 obrub, příspěvek pojišťovny na dětské brýle, doživotní záruka a dodání do týdne.'


useSeoMeta({
  title: 'Oční optika Praha 4, Poliklinika Zárubova | Oční klinika Videre',
  description,
  ogTitle: 'Oční optika Praha 4, Poliklinika Zárubova',
  ogDescription: description,
  ogImage: 'https://www.videre.cz/poliklinika_zarubova.jpg',
  ogLocale: 'cs_CZ',
  twitterCard: 'summary_large_image',
})

addBreadcrumbSchema([
  { name: 'Úvod', url: 'https://www.videre.cz/' },
  { name: 'Služby', url: 'https://www.videre.cz/sluzby/' },
  { name: 'Optika', url: 'https://www.videre.cz/sluzby/optika/' },
])

addLocalBusinessSchema({
  name: 'Oční optika Optiscont, Videre',
  description,
  url: 'https://www.videre.cz/sluzby/optika/',
  telephone: office.phone.replace(/\s/g, ''),
  email: office.email,
  image: 'https://www.videre.cz/poliklinika_zarubova.jpg',
  address: {
    streetAddress: office.street,
    addressLocality: office.city,
    postalCode: office.zip,
    addressCountry: 'CZ',
  },
  geo: { latitude: office.geo.lat, longitude: office.geo.lng },
  priceRange: '$',
  medicalSpecialty: 'Optometry',
})

const facts = [
  { title: 'Doživotní záruka', text: 'Na všechny brýle.' },
  { title: 'Přes 130 obrub', text: 'Vyzkoušíte si je přímo v čekárně, klidně ještě před vyšetřením.' },
  { title: 'Poradíme s výběrem', text: 'Optici vám pomohou vybrat brýle podle typu obličeje a oční vady.' },
  { title: 'Dodání do týdne', text: 'Hotové brýle s pouzdrem vám přijdou domů na dobírku.' },
  { title: 'Servis', text: 'Drobné opravy, úpravy a čištění brýlí ultrazvukem.' },
]

const steps = [
  { title: 'Vyšetření zraku', text: 'Oční lékař vás vyšetří a stanoví parametry brýlí.' },
  { title: 'Výběr obrub', text: 'V čekárně si v klidu vyzkoušíte obruby a vyberete ty, které vám sedí.' },
  { title: 'Objednávka', text: 'Optici podle předpisu připraví objednávku dioptrických brýlí.' },
  { title: 'Výroba a dodání', text: 'Skla vybrousí podle předpisu, zasadí do obrub a do týdne vám brýle doručí domů.' },
]
</script>

<template>
  <div>
    <PageIntro
      title="Oční optika"
      :crumbs="[{ label: 'Úvod', href: '/' }, { label: 'Služby', href: '/sluzby' }]"
    >
      <p>
        V čekárně naší ordinace v Poliklinice Zárubova najdete optiku Optiscont s.r.o. Brýle si vyberete a objednáte na jednom místě, ještě než
        odejdete z ordinace.
      </p>
    </PageIntro>

    <div class="wrap grid gap-12 lg:grid-cols-[1fr_22rem]">
      <div class="space-y-14">
        <section aria-labelledby="cena" class="panel p-5 sm:p-6">
          <h2 id="cena" class="text-[1.05rem] font-medium text-muted">Příspěvek pojišťovny</h2>
          <p class="mt-1 text-[1.4rem] font-semibold leading-tight">Na dětské brýle přispívá zdravotní pojišťovna</p>
          <p class="mt-2 text-muted">
            Dětem do 17 let hradí pojišťovna část ceny brýlí na poukaz od očního lékaře. Dospělým přispívá jen při dioptriích nad ±10.
            Kolik vám pojišťovna uhradí, spočítáme v optice.
          </p>
        </section>

        <section aria-labelledby="postup">
          <h2 id="postup" class="text-[1.6rem] font-bold">Jak to probíhá</h2>
          <ol class="mt-4 divide-y divide-line border-y border-line">
            <li v-for="(step, index) in steps" :key="step.title" class="grid grid-cols-[2.5rem_1fr] gap-2 py-4">
              <span class="num text-[1.2rem] font-semibold text-accent" aria-hidden="true">{{ index + 1 }}.</span>
              <div>
                <p class="font-medium">{{ step.title }}</p>
                <p class="text-muted">{{ step.text }}</p>
              </div>
            </li>
          </ol>
        </section>

        <section aria-labelledby="co-nabizime">
          <h2 id="co-nabizime" class="text-[1.6rem] font-bold">Co nabízíme</h2>
          <dl class="mt-4 divide-y divide-line border-y border-line">
            <div v-for="fact in facts" :key="fact.title" class="grid gap-1 py-4 sm:grid-cols-[14rem_1fr] sm:gap-6">
              <dt class="font-medium">{{ fact.title }}</dt>
              <dd class="text-muted">{{ fact.text }}</dd>
            </div>
          </dl>
        </section>
      </div>

      <aside aria-label="Kde optiku najdete">
        <div class="panel p-5 sm:p-6 lg:sticky lg:top-24">
          <h2 class="text-[1.15rem] font-semibold">Kde optiku najdete</h2>
          <p class="mt-2">
            <NuxtLink :to="`/ordinace/${office.slug}`" class="link inline-flex min-h-[44px] items-center">{{ office.name }}</NuxtLink><br>
            {{ office.street }}, {{ office.zip }} {{ office.city }}
          </p>
          <a :href="telHref(office.phone)" class="btn-primary num mt-4 w-full">Zavolat {{ office.phone }}</a>
        </div>
      </aside>
    </div>
  </div>
</template>
