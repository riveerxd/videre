<script setup lang="ts">
const { addBreadcrumbSchema } = useStructuredData()
const description = 'Kliniky, se kterými Oční klinika Videre spolupracuje: zubní klinika NClinic v Praze 4 a oční klinika Videre 2 v Praze 7.'


useSeoMeta({
  title: 'Partnerské kliniky | Oční klinika Videre',
  description,
  ogTitle: 'Partnerské kliniky Oční kliniky Videre',
  ogDescription: description,
  ogImage: 'https://www.videre.cz/heroimage.webp',
  ogLocale: 'cs_CZ',
  twitterCard: 'summary_large_image',
})

addBreadcrumbSchema([
  { name: 'Úvod', url: 'https://www.videre.cz/' },
  { name: 'Partneři', url: 'https://www.videre.cz/partneri/' },
])

const partners = [
  {
    name: 'NClinic',
    url: 'https://www.nclinic.cz',
    host: 'nclinic.cz',
    kind: 'Zubní klinika',
    specialty: 'Dentistry',
    where: 'Zárubova 498/31, Praha 4, ve stejné poliklinice jako naše ordinace',
    services: 'Zubní implantáty, estetická stomatologie, dentální hygiena',
  },
  {
    name: 'Videre 2',
    url: 'https://www.videre2.cz',
    host: 'videre2.cz',
    kind: 'Oční klinika',
    specialty: 'Ophthalmology',
    where: 'Strossmayerovo nám. 977/2, Praha 7',
    services: 'Oční vyšetření, OCT diagnostika, plastika víček',
  },
]

useHead({
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        name: 'Partnerské kliniky Oční kliniky Videre',
        itemListElement: partners.map((p, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          item: { '@type': 'MedicalClinic', name: p.name, url: p.url, medicalSpecialty: p.specialty },
        })),
      }),
    },
  ],
})
</script>

<template>
  <div>
    <PageIntro title="Partnerské kliniky" :crumbs="[{ label: 'Úvod', href: '/' }]">
      <p>Kliniky, se kterými spolupracujeme.</p>
    </PageIntro>

    <div class="wrap">
      <article
        v-for="partner in partners"
        :key="partner.name"
        class="grid gap-2 border-t border-line py-7 last:border-b sm:grid-cols-[14rem_1fr] sm:gap-8"
      >
        <div>
          <h2 class="text-[1.35rem] font-semibold">{{ partner.name }}</h2>
          <p class="text-muted">{{ partner.kind }}</p>
        </div>
        <div>
          <dl class="space-y-2">
            <div><dt class="text-[0.9rem] text-muted">Kde</dt><dd>{{ partner.where }}</dd></div>
            <div><dt class="text-[0.9rem] text-muted">Zaměření</dt><dd>{{ partner.services }}</dd></div>
          </dl>
          <a :href="partner.url" class="link mt-3 inline-flex min-h-[44px] items-center" rel="noopener noreferrer">
            Web {{ partner.host }}
          </a>
        </div>
      </article>
    </div>
  </div>
</template>
