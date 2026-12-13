<script setup lang="ts">
import { company, offices, telHref } from '~/lib/clinic'
import { Car, ChevronRight, Eye, Glasses, Phone, ScanEye, Syringe } from 'lucide-vue-next'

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
    icon: Eye,
    href: '/sluzby',
    text: 'Děti i dospělí, předpis brýlí a kontaktních čoček, zelený a šedý zákal, sítnice. Vyšetření pro pojištěnce hradí pojišťovna.',
  },
  {
    title: 'Vyšetření na řidičský a zbrojní průkaz',
    icon: Car,
    href: '/cenik',
    text: 'Vyšetření na řidičský průkaz 800 Kč, na zbrojní průkaz 1 500 Kč.',
  },
  {
    title: 'OCT vyšetření sítnice',
    icon: ScanEye,
    href: '/cenik',
    text: '700 Kč za obě oči. Pojištěnci VZP (111) a RBP (213) ho mají v Poliklinice Zárubova zdarma.',
  },
  {
    title: 'Optika',
    icon: Glasses,
    href: '/sluzby/optika',
    text: 'Přímo v čekárně naší ordinace v Poliklinice Zárubova. Kompletní brýle od 218 Kč po odečtení příspěvku pojišťovny.',
  },
  {
    title: 'Estetická medicína',
    icon: Syringe,
    href: '/sluzby/esteticka-medicina',
    text: 'Plastická operace víček (blefaroplastika) 17 000 Kč, Botox od 3 000 Kč, výplně kyselinou hyaluronovou a mezoterapie.',
  },
]
</script>

<template>
  <div>
    <section class="bg-tint" aria-labelledby="titulek">
      <div class="wrap grid items-center gap-8 py-10 sm:py-14 lg:grid-cols-[1fr_1.25fr] lg:gap-12">
        <div>
          <h1 id="titulek" class="text-[2.5rem] font-bold leading-[1.05] tracking-[-0.01em] sm:text-[3.6rem]">Oční klinika Videre</h1>
          <p class="mt-5 max-w-[34rem] text-[1.15rem] text-muted">
            Oční lékaři pro děti i dospělé v Praze 4 (Krč) a v Praze 8 (Kobylisy). Vyšetření, brýle a estetické zákroky na víčkách. Objednáváme po telefonu.
          </p>
          <ul class="mt-7 grid gap-3 sm:max-w-[30rem]">
            <li v-for="office in offices" :key="office.slug">
              <a
                :href="telHref(office.phone)"
                class="group flex min-h-[64px] items-center gap-4 rounded-control bg-surface px-4 py-3 ring-1 ring-line transition-colors duration-150 hover:ring-accent active:bg-tint-strong"
              >
                <span class="grid h-10 w-10 flex-none place-items-center rounded-full bg-accent text-white"><Phone class="h-5 w-5" aria-hidden="true" /></span>
                <span class="min-w-0 flex-1">
                  <span class="block text-[0.9rem] text-muted">{{ office.name }}, {{ office.district }}</span>
                  <span class="num block text-[1.2rem] font-semibold text-ink group-hover:text-accent">{{ office.phone }}</span>
                </span>
              </a>
            </li>
          </ul>
        </div>
        <NuxtImg
          src="/heroimage.webp"
          alt="Detail lidského oka s modrou duhovkou"
          width="1200"
          height="800"
          sizes="100vw lg:560px"
          format="webp"
          :preload="{ fetchPriority: 'high' }"
          fetchpriority="high"
          class="aspect-[3/2] w-full rounded-panel object-cover"
        />
      </div>
    </section>

    <section id="ordinace" class="wrap scroll-mt-20 pt-12 sm:pt-16" aria-labelledby="ordinace-nadpis">
      <h2 id="ordinace-nadpis" class="text-[1.8rem] font-bold">Ordinace a ordinační hodiny</h2>
      <div class="mt-5">
        <NewsList />
      </div>
      <div class="mt-5 grid gap-6 md:grid-cols-2">
        <OfficePlate v-for="office in offices" :key="office.slug" :office="office" heading-level="h3" />
      </div>
    </section>

    <section class="wrap mt-16 sm:mt-20" aria-labelledby="co-resime">
      <h2 id="co-resime" class="text-[1.8rem] font-bold">S čím k nám můžete přijít</h2>
      <ul class="mt-5 divide-y divide-line border-y border-line">
        <li v-for="item in routes" :key="item.title">
          <NuxtLink
            :to="item.href"
            class="group flex items-start gap-4 py-5 transition-colors duration-150 sm:items-center"
          >
            <span class="icon-chip"><component :is="item.icon" class="h-5 w-5" aria-hidden="true" /></span>
            <span class="grid min-w-0 flex-1 gap-1 sm:grid-cols-[18rem_1fr] sm:items-baseline sm:gap-6">
              <span class="text-[1.1rem] font-semibold group-hover:text-accent">{{ item.title }}</span>
              <span class="text-muted">{{ item.text }}</span>
            </span>
            <ChevronRight class="mt-2 h-5 w-5 flex-none text-accent transition-transform duration-150 group-hover:translate-x-0.5 sm:mt-0" aria-hidden="true" />
          </NuxtLink>
        </li>
      </ul>
    </section>

    <div class="wrap mt-16 sm:mt-20">
      <FaqList :ids="['novi-pacienti', 'ridicsky-prukaz', 'oct', 'blefaroplastika', 'al-marei', 'jazyky']" />
    </div>
  </div>
</template>
