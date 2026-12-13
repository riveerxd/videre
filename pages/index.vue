<script setup lang="ts">
import { company, offices } from '~/lib/clinic'

const { addWebsiteSchema, addMedicalOrganizationSchema } = useStructuredData()

const description =
  'Oční lékaři pro děti i dospělé v poliklinikách Zárubova (Praha 4, Krč) a Čumpelíkova (Praha 8, Kobylisy). Vyšetření očí i na řidičský průkaz, brýle, OCT a blefaroplastika.'


useSeoMeta({
  title: 'Oční klinika Videre | Oční lékař Praha 4 a Praha 8',
  description,
  ogTitle: 'Oční klinika Videre | Oční lékař Praha 4 a Praha 8',
  ogDescription: description,
  ogImage: 'https://www.videre.cz/heroimage.webp',
  ogLocale: 'cs_CZ',
  twitterCard: 'summary_large_image',
})

addWebsiteSchema({
  name: 'Oční klinika Videre',
  url: 'https://www.videre.cz/',
  description,
})

addMedicalOrganizationSchema({
  name: 'Oční klinika Videre',
  url: 'https://www.videre.cz/',
  logo: 'https://www.videre.cz/logo.png',
  description,
  telephone: offices[1].phone.replace(/\s/g, ''),
  email: offices[1].email,
  sameAs: [company.instagram, company.facebook],
  locations: offices.map(o => ({
    url: `https://www.videre.cz/ordinace/${o.slug}/`,
    name: `Oční klinika Videre, ${o.name}`,
    address: o.street,
    locality: o.city,
    postalCode: o.zip,
  })),
})

const routes = [
  {
    title: 'Oční vyšetření a diagnostika',
    href: '/sluzby',
    text: 'Děti i dospělí, předpis brýlí a kontaktních čoček, zelený a šedý zákal, sítnice. Vyšetření pro pojištěnce hradí pojišťovna.',
  },
  {
    title: 'Vyšetření na řidičský a zbrojní průkaz',
    href: '/cenik',
    text: 'Vyšetření na řidičský průkaz 800 Kč, na zbrojní průkaz 1 500 Kč.',
  },
  {
    title: 'OCT vyšetření sítnice',
    href: '/cenik',
    text: '700 Kč za obě oči. Pojištěnci VZP (111) a RBP (213) ho mají v Poliklinice Zárubova zdarma.',
  },
  {
    title: 'Optika',
    href: '/sluzby/optika',
    text: 'Přímo v čekárně naší ordinace v Poliklinice Zárubova. Kompletní brýle od 218 Kč po odečtení příspěvku pojišťovny.',
  },
  {
    title: 'Estetická medicína',
    href: '/sluzby/esteticka-medicina',
    text: 'Plastická operace víček (blefaroplastika) 17 000 Kč, Botox od 3 000 Kč, výplně kyselinou hyaluronovou a mezoterapie.',
  },
]
</script>

<template>
  <div>
    <section id="ordinace" class="wrap pt-10 sm:pt-14" aria-labelledby="titulek">
      <h1 id="titulek" class="text-[2.1rem] font-semibold leading-tight sm:text-[2.8rem]">Oční klinika Videre</h1>
      <p class="mt-3 max-w-[40rem] text-[1.1rem] text-muted">
        Oční lékaři pro děti i dospělé v Praze 4 (Krč) a v Praze 8 (Kobylisy). Vyšetření, brýle a estetické zákroky na víčkách. Objednáváme po telefonu.
      </p>

      <div class="mt-6">
        <NewsList />
      </div>

      <div class="mt-6 grid gap-5 md:grid-cols-2">
        <OfficePlate v-for="office in offices" :key="office.slug" :office="office" />
      </div>
    </section>

    <section class="wrap mt-16 sm:mt-20" aria-labelledby="co-resime">
      <h2 id="co-resime" class="text-[1.6rem] font-semibold">S čím k nám můžete přijít</h2>
      <ul class="mt-5 divide-y divide-line border-y border-line">
        <li v-for="item in routes" :key="item.title">
          <NuxtLink
            :to="item.href"
            class="group grid gap-1 py-5 transition-colors duration-150 sm:grid-cols-[16rem_1fr_auto] sm:items-baseline sm:gap-6"
          >
            <span class="text-[1.1rem] font-medium group-hover:text-accent group-hover:underline">{{ item.title }}</span>
            <span class="text-muted">{{ item.text }}</span>
            <span class="hidden text-accent sm:inline" aria-hidden="true">Více</span>
          </NuxtLink>
        </li>
      </ul>
    </section>
  </div>
</template>
