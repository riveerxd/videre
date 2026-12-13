<script setup lang="ts">
const { addBreadcrumbSchema } = useStructuredData()
const description =
  'Oční lékaři kliniky Videre: MUDr. Samer Al Marei, MUDr. Irena Svobodová, MUDr. Ingrid Pavlová, MUDr. Ahmed Sayed Ahmed a MUDr. Ivana Divišová.'


useSeoMeta({
  title: 'Oční lékaři MUDr. Samer Al Marei, MUDr. Irena Svobodová a další | Videre',
  description,
  ogTitle: 'Oční lékaři kliniky Videre',
  ogDescription: description,
  ogImage: 'https://www.videre.cz/heroimage.webp',
  ogLocale: 'cs_CZ',
  twitterCard: 'summary_large_image',
})

addBreadcrumbSchema([
  { name: 'Úvod', url: 'https://www.videre.cz/' },
  { name: 'Lékaři', url: 'https://www.videre.cz/nas-tym/' },
])

interface Doctor {
  name: string
  image: string | null
  education: string[]
  languages: string | null
  languageCodes?: string[]
  experience: string[]
  memberships: string[]
}

const doctors: Doctor[] = [
  {
    name: 'MUDr. Samer Al Marei',
    image: '/almarei.jpeg',
    education: [
      '2008: promoce na Lékařské fakultě Masarykovy univerzity',
      '2016: atestace z oftalmologie',
      '2017: IPVZ, specializační kurz Aplikace botulotoxinu a výplňových materiálů v korektivní dermatologii',
    ],
    languages: 'čeština, angličtina, arabština',
    languageCodes: ['cs', 'en', 'ar'],
    experience: ['Nemocnice Na Bulovce v Praze', 'Fakultní nemocnice u sv. Anny v Brně', 'Nemocnice Kyjov', 'Hekma Hospital, Sýrie'],
    memberships: ['Česká oftalmologická společnost', 'Syrská oftalmologická společnost', 'Česká lékařská komora'],
  },
  {
    name: 'MUDr. Irena Svobodová',
    image: '/svobodova.jpeg',
    education: [
      'Lékařská fakulta Univerzity Karlovy v Hradci Králové, všeobecné lékařství',
      'Předatestační příprava na očním oddělení Thomayerovy nemocnice v Praze Krči',
    ],
    languages: null,
    experience: ['Přes 35 let praxe v oboru', 'Od roku 1992 soukromá praxe', 'Od roku 2011 souběžně 7 let na klinice Gemini'],
    memberships: ['Česká oftalmologická společnost', 'Česká lékařská komora'],
  },
  {
    name: 'MUDr. Ingrid Pavlová',
    image: '/pavlova.jpeg',
    education: [
      'Lékařská fakulta Univerzity Karlovy v Praze, všeobecné lékařství',
      'Předatestační příprava na II. oční klinice FN',
    ],
    languages: 'čeština, angličtina, němčina, ruština',
    languageCodes: ['cs', 'en', 'de', 'ru'],
    experience: ['Přes 40 let praxe v oboru', 'Od roku 1992 soukromá praxe', 'Oční oddělení Nemocnice Na Bulovce v Praze'],
    memberships: ['Česká oftalmologická společnost', 'Česká lékařská komora'],
  },
  {
    name: 'MUDr. Ahmed Sayed Ahmed',
    image: '/ahmed.jpeg',
    education: [
      '1979: promoce na Masarykově univerzitě (dříve Univerzita J. E. Purkyně)',
      '1982: atestace z oftalmologie v Českých Budějovicích',
    ],
    languages: null,
    experience: [
      'Přes 40 let praxe v oboru',
      'Od roku 1986 vlastní soukromá praxe',
      '2 roky oční oddělení Vojenské nemocnice v Lattakii, Sýrie',
      '1990 až 2012 oční oddělení nemocnice LF v Lattakii, Sýrie',
    ],
    memberships: ['Syrská oftalmologická společnost', 'Syrská lékařská komora'],
  },
  {
    name: 'MUDr. Ivana Divišová',
    image: null,
    education: ['Specializace v oboru oftalmologie druhého stupně'],
    languages: null,
    experience: [],
    memberships: [],
  },
]

const failed = ref<string[]>([])
const slug = (name: string) =>
  name
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/^mudr\.\s*/, '')
    .replace(/[^a-z]+/g, '-')
const initials = (name: string) =>
  name
    .replace(/^MUDr\.\s*/, '')
    .split(/\s+/)
    .filter(Boolean)
    .map(part => part[0])
    .filter((_, i, all) => i === 0 || i === all.length - 1)
    .join('')

useHead({
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'MedicalWebPage',
        name: 'Oční lékaři, Oční klinika Videre',
        mainEntity: doctors.map(d => ({
          '@type': 'Physician',
          name: d.name,
          ...(d.image ? { image: `https://www.videre.cz${d.image}` } : {}),
          medicalSpecialty: 'Ophthalmology',
          ...(d.languageCodes ? { knowsLanguage: d.languageCodes } : {}),
          memberOf: { '@type': 'MedicalOrganization', name: 'Oční klinika Videre', url: 'https://www.videre.cz/' },
        })),
      }),
    },
  ],
})
</script>

<template>
  <div>
    <PageIntro title="Oční lékaři" :crumbs="[{ label: 'Úvod', href: '/' }]">
      <p>Pět očních lékařů, jejich vzdělání, praxe a jazyky.</p>
    </PageIntro>

    <div class="wrap">
      <article
        v-for="doctor in doctors"
        :key="doctor.name"
        class="grid gap-5 border-t border-line py-8 last:border-b sm:grid-cols-[10rem_1fr] sm:gap-8"
        :id="slug(doctor.name)"
        :aria-labelledby="`lekar-${initials(doctor.name)}`"
      >
        <div class="w-32 sm:w-40">
          <NuxtImg
            v-if="doctor.image && !failed.includes(doctor.name)"
            :src="doctor.image"
            :alt="`Portrét: ${doctor.name}`"
            width="320"
            height="400"
            class="aspect-[4/5] w-full rounded-panel border border-line bg-tint object-cover"
            loading="lazy"
            @error="failed.push(doctor.name)"
          />
          <div
            v-else
            class="flex aspect-[4/5] w-full items-center justify-center rounded-panel border border-line bg-tint text-[2rem] font-semibold text-accent"
            aria-hidden="true"
          >
            {{ initials(doctor.name) }}
          </div>
        </div>

        <div>
          <h2 :id="`lekar-${initials(doctor.name)}`" class="text-[1.4rem] font-semibold">{{ doctor.name }}</h2>
          <p class="text-muted">oční lékař</p>

          <dl class="mt-4 grid gap-x-8 gap-y-4 md:grid-cols-2">
            <div v-if="doctor.education.length">
              <dt class="text-[0.9rem] font-medium text-muted">Vzdělání</dt>
              <dd><ul class="mt-1 space-y-1"><li v-for="line in doctor.education" :key="line">{{ line }}</li></ul></dd>
            </div>
            <div v-if="doctor.experience.length">
              <dt class="text-[0.9rem] font-medium text-muted">Praxe</dt>
              <dd><ul class="mt-1 space-y-1"><li v-for="line in doctor.experience" :key="line">{{ line }}</li></ul></dd>
            </div>
            <div v-if="doctor.memberships.length">
              <dt class="text-[0.9rem] font-medium text-muted">Členství</dt>
              <dd><ul class="mt-1 space-y-1"><li v-for="line in doctor.memberships" :key="line">{{ line }}</li></ul></dd>
            </div>
            <div v-if="doctor.languages">
              <dt class="text-[0.9rem] font-medium text-muted">Jazyky</dt>
              <dd class="mt-1">{{ doctor.languages }}</dd>
            </div>
          </dl>
        </div>
      </article>
    </div>
  </div>
</template>
