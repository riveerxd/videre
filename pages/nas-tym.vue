<script setup lang="ts">
import { doctorAnchor, officeBySlug } from '~/lib/clinic'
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
  office?: 'zarubova' | 'cumpelikova'
}

const doctors: Doctor[] = [
  {
    name: 'MUDr. Samer Al Marei',
    office: 'zarubova',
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
    office: 'zarubova',
    image: '/svobodova.jpeg',
    education: [
      'Lékařská fakulta Univerzity Karlovy v Hradci Králové, všeobecné lékařství',
      'Předatestační příprava na očním oddělení Thomayerovy nemocnice v Praze-Krči',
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
      '1979: promoce na Masarykově univerzitě (tehdy Univerzita J. E. Purkyně v Brně)',
      '1982: atestace z oftalmologie v Českých Budějovicích',
    ],
    languages: null,
    experience: [
      'Přes 40 let praxe v oboru',
      'Od roku 1986 vlastní praxe',
      '2 roky na očním oddělení Vojenské nemocnice v Latákii, Sýrie',
      '1990 až 2012 na očním oddělení nemocnice lékařské fakulty v Latákii, Sýrie',
    ],
    memberships: ['Syrská oftalmologická společnost', 'Syrská lékařská komora'],
  },
  {
    name: 'MUDr. Ivana Divišová',
    image: null,
    education: ['Specializace druhého stupně v oboru oftalmologie'],
    languages: null,
    experience: [],
    memberships: [],
  },
]

const failed = ref<string[]>([])
const rows = (d: Doctor) =>
  [
    { label: 'Vzdělání', lines: d.education },
    { label: 'Praxe', lines: d.experience },
    { label: 'Členství', lines: d.memberships },
    { label: 'Jazyky', lines: d.languages ? [d.languages] : [] },
  ].filter(r => r.lines.length)
const yearOf = (line: string) => {
  const m = line.match(/^(\d{4}): (.+)$/)
  return m ? { year: m[1], text: m[2] } : null
}
const slug = doctorAnchor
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
          '@id': `https://www.videre.cz/nas-tym/#${slug(d.name)}`,
          name: d.name,
          url: `https://www.videre.cz/nas-tym/#${slug(d.name)}`,
          ...(d.image ? { image: `https://www.videre.cz${d.image}` } : {}),
          medicalSpecialty: 'Ophthalmology',
          ...(d.languageCodes ? { knowsLanguage: d.languageCodes } : {}),
          memberOf: { '@type': 'MedicalOrganization', name: 'Oční klinika Videre', url: 'https://www.videre.cz/' },
          ...(d.office ? { location: { '@type': 'MedicalClinic', '@id': `https://www.videre.cz/ordinace/${d.office}/`, name: officeBySlug(d.office).name } } : {}),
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

    <div class="wrap grid gap-6">
      <article
        v-for="doctor in doctors"
        :key="doctor.name"
        class="panel grid gap-6 p-5 sm:grid-cols-[11rem_1fr] sm:gap-8 sm:p-8"
        :id="slug(doctor.name)"
        :aria-labelledby="`lekar-${initials(doctor.name)}`"
      >
        <div class="flex items-center gap-4 sm:block">
          <NuxtImg
            v-if="doctor.image && !failed.includes(doctor.name)"
            :src="doctor.image"
            :alt="`Portrét: ${doctor.name}`"
            width="352"
            height="440"
            class="aspect-[4/5] w-24 flex-none rounded-control bg-tint object-cover sm:w-full"
            loading="lazy"
            @error="failed.push(doctor.name)"
          />
          <div
            v-else
            class="flex aspect-[4/5] w-24 flex-none items-center justify-center rounded-control bg-tint text-[2rem] font-bold text-accent sm:w-full"
            aria-hidden="true"
          >
            {{ initials(doctor.name) }}
          </div>
          <div class="sm:hidden">
            <h2 class="text-[1.4rem] font-bold leading-tight">{{ doctor.name }}</h2>
            <p class="text-muted">oční lékař</p>
            <OfficeLink v-if="doctor.office" :slug="doctor.office" />
          </div>
        </div>

        <div class="min-w-0">
          <h2 :id="`lekar-${initials(doctor.name)}`" class="hidden text-[1.7rem] font-bold leading-tight sm:block">{{ doctor.name }}</h2>
          <p class="hidden text-muted sm:block">oční lékař</p>
          <OfficeLink v-if="doctor.office" :slug="doctor.office" class="hidden sm:inline-flex" />

          <dl class="divide-y divide-line sm:mt-5">
            <div v-for="row in rows(doctor)" :key="row.label" class="grid gap-1 py-4 first:pt-0 last:pb-0 sm:grid-cols-[7rem_1fr] sm:gap-6">
              <dt class="font-semibold text-accent">{{ row.label }}</dt>
              <dd>
                <ul class="space-y-2">
                  <li v-for="line in row.lines" :key="line" class="leading-snug">
                    <template v-if="yearOf(line)">
                      <span class="num font-semibold">{{ yearOf(line)!.year }}</span>
                      <span class="text-muted"> · </span>{{ yearOf(line)!.text }}
                    </template>
                    <template v-else>{{ line }}</template>
                  </li>
                </ul>
              </dd>
            </div>
          </dl>
        </div>
      </article>
    </div>
  </div>
</template>
