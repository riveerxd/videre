<script setup lang="ts">
import { company, offices, telHref } from '~/lib/clinic'
import { exam } from '~/lib/faq'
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

const services = {
  exam: { title: 'Oční vyšetření a diagnostika', href: '/sluzby', text: 'Děti i dospělí, předpis brýlí a kontaktních čoček, zelený a šedý zákal, sítnice. Vyšetření pro pojištěnce hradí pojišťovna.' },
  licence: { title: 'Vyšetření na řidičský a zbrojní průkaz', href: '/cenik', text: `Na zbrojní průkaz ${exam('Vyšetření na zbrojní průkaz')}. Platí se přímo v ordinaci.` },
  oct: { title: 'OCT vyšetření sítnice', href: '/cenik', text: '700 Kč za obě oči. Pojištěnci VZP (111) a RBP (213) ho mají v Poliklinice Zárubova zdarma.' },
  optics: { title: 'Optika', href: '/sluzby/optika', text: 'Přímo v čekárně naší ordinace v Poliklinice Zárubova. Kompletní brýle od 218 Kč po odečtení příspěvku pojišťovny.' },
  aesthetic: { title: 'Estetická medicína', href: '/sluzby/esteticka-medicina', text: 'Plastická operace víček (blefaroplastika) 17 000 Kč, Botox od 3 000 Kč, výplně kyselinou hyaluronovou a mezoterapie.' },
}
</script>

<template>
  <div>
    <section class="bg-tint" aria-labelledby="titulek">
      <div class="wrap grid items-center gap-8 pb-10 pt-10 sm:pt-14 lg:grid-cols-[1fr_1.3fr] lg:gap-14 lg:pb-0">
        <div class="lg:pb-20">
          <h1 id="titulek" class="rise text-[2.5rem] font-bold leading-[1.05] tracking-[-0.01em] sm:text-[3.6rem]">Oční klinika Videre</h1>
          <p class="rise mt-5 max-w-[30rem] text-[1.15rem] text-muted" style="--i: 1">
            Oční lékaři pro děti i dospělé v Praze 4 (Krč) a v Praze 8 (Kobylisy). Objednáváme po telefonu.
          </p>
          <ul class="mt-7 grid gap-3 sm:max-w-[30rem]">
            <li v-for="(office, n) in offices" :key="office.slug" class="rise" :style="{ '--i': n + 2 }">
              <a
                :href="telHref(office.phone)"
                class="lift group flex min-h-[64px] items-center gap-4 rounded-control bg-surface px-4 py-3 ring-1 ring-line hover:ring-accent active:bg-tint-strong"
              >
                <span class="grid h-10 w-10 flex-none place-items-center rounded-full bg-accent text-white transition-transform duration-200 group-hover:scale-110"><Phone class="h-5 w-5" aria-hidden="true" /></span>
                <span class="min-w-0 flex-1">
                  <span class="block text-[0.9rem] text-muted">{{ office.name }}, {{ office.district }}</span>
                  <span class="num block text-[1.2rem] font-semibold text-ink group-hover:text-accent">{{ office.phone }}</span>
                </span>
              </a>
            </li>
          </ul>
        </div>
        <div class="overflow-hidden rounded-panel lg:-mb-16 lg:shadow-[0_30px_60px_-30px_rgb(0_81_100_/_0.45)]">
          <NuxtImg
            src="/heroimage.webp"
            alt="Detail lidského oka s modrou duhovkou"
            width="1200"
            height="800"
            sizes="100vw lg:620px"
            format="webp"
            :preload="{ fetchPriority: 'high' }"
            fetchpriority="high"
            class="settle aspect-[3/2] w-full object-cover"
          />
        </div>
      </div>
    </section>

    <section id="ordinace" class="wrap scroll-mt-20 pt-12 sm:pt-16 lg:pt-24" aria-labelledby="ordinace-nadpis">
      <h2 id="ordinace-nadpis" class="text-[1.8rem] font-bold">Ordinace a ordinační hodiny</h2>
      <div class="mt-5">
        <NewsList />
      </div>
      <div class="mt-5 grid gap-6 md:grid-cols-2">
        <OfficePlate v-for="office in offices" :key="office.slug" :office="office" heading-level="h3" class="reveal" />
      </div>
    </section>

    <section class="wrap mt-16 sm:mt-24" aria-labelledby="co-resime">
      <h2 id="co-resime" class="text-[1.8rem] font-bold">S čím k nám můžete přijít</h2>
      <div class="mt-6 grid gap-5 lg:grid-cols-6">
        <NuxtLink :to="services.exam.href" class="tile reveal group lg:col-span-3 lg:row-span-2">
          <div class="overflow-hidden">
            <NuxtImg src="/gallery/zarubova/diagnostika.webp" alt="Přístroj na měření dioptrií v ordinaci v Poliklinice Zárubova" width="750" height="1000" sizes="100vw lg:560px" format="webp" loading="lazy" class="tile-img aspect-[4/3] w-full object-cover lg:aspect-auto lg:h-[26rem]" />
          </div>
          <div class="flex flex-1 items-start gap-3 p-5 sm:p-6">
            <span class="icon-chip"><Eye class="h-5 w-5" aria-hidden="true" /></span>
            <span class="flex-1">
              <span class="tile-title">{{ services.exam.title }}</span>
              <span class="mt-1 block text-muted">{{ services.exam.text }}</span>
            </span>
            <ChevronRight class="tile-arrow" aria-hidden="true" />
          </div>
        </NuxtLink>

        <NuxtLink :to="services.licence.href" class="tile reveal group border-accent-strong bg-accent-strong p-5 text-white sm:p-6 lg:col-span-3">
          <Car class="h-7 w-7 text-brand" aria-hidden="true" />
          <span class="mt-4 block text-[1.25rem] font-bold leading-snug text-white">{{ services.licence.title }}</span>
          <span class="num mt-3 block text-[2.6rem] font-bold leading-none text-white">{{ exam('Vyšetření na řidičský průkaz') }}</span>
          <span class="mt-1 block text-[0.95rem] text-white/85">na řidičský průkaz, pojišťovna ho nehradí</span>
          <span class="mt-4 flex items-end justify-between gap-3">
            <span class="text-white/85">{{ services.licence.text }}</span>
            <ChevronRight class="tile-arrow text-white" aria-hidden="true" />
          </span>
        </NuxtLink>

        <NuxtLink :to="services.oct.href" class="tile reveal group sm:flex-row lg:col-span-3">
          <div class="overflow-hidden sm:w-[42%] sm:flex-none">
            <NuxtImg src="/gallery/zarubova/pristrojove-vysetreni.webp" alt="Přístroj OCT v ordinaci v Poliklinice Zárubova" width="750" height="1000" sizes="100vw sm:300px" format="webp" loading="lazy" class="tile-img aspect-[4/3] h-full w-full object-cover sm:aspect-auto" />
          </div>
          <div class="flex flex-1 items-start gap-3 p-5 sm:p-6">
            <span class="flex-1">
              <ScanEye class="mb-3 h-6 w-6 text-accent" aria-hidden="true" />
              <span class="tile-title">{{ services.oct.title }}</span>
              <span class="mt-1 block text-muted">{{ services.oct.text }}</span>
            </span>
            <ChevronRight class="tile-arrow" aria-hidden="true" />
          </div>
        </NuxtLink>

        <NuxtLink :to="services.optics.href" class="tile reveal group border-tint-strong bg-tint p-5 sm:p-6 lg:col-span-3">
          <Glasses class="h-7 w-7 text-accent" aria-hidden="true" />
          <span class="mt-4 flex items-start gap-3">
            <span class="flex-1">
              <span class="tile-title">{{ services.optics.title }}</span>
              <span class="mt-1 block text-muted">{{ services.optics.text }}</span>
            </span>
            <ChevronRight class="tile-arrow" aria-hidden="true" />
          </span>
        </NuxtLink>

        <NuxtLink :to="services.aesthetic.href" class="tile reveal group sm:flex-row-reverse lg:col-span-3">
          <div class="overflow-hidden sm:w-[42%] sm:flex-none">
            <NuxtImg src="/vicka.jpg" alt="Oční víčka před plastickou operací a po ní" width="800" height="432" sizes="100vw sm:300px" format="webp" loading="lazy" class="tile-img aspect-[2/1] h-full w-full object-cover object-left sm:aspect-auto" />
          </div>
          <div class="flex flex-1 items-start gap-3 p-5 sm:p-6">
            <span class="flex-1">
              <Syringe class="mb-3 h-6 w-6 text-accent" aria-hidden="true" />
              <span class="tile-title">{{ services.aesthetic.title }}</span>
              <span class="mt-1 block text-muted">{{ services.aesthetic.text }}</span>
            </span>
            <ChevronRight class="tile-arrow" aria-hidden="true" />
          </div>
        </NuxtLink>
      </div>
    </section>

    <div class="wrap mt-16 sm:mt-24">
      <FaqList :ids="['novi-pacienti', 'ridicsky-prukaz', 'oct', 'blefaroplastika', 'al-marei', 'jazyky']" />
    </div>
  </div>
</template>
