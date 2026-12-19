<script setup lang="ts">
import { aestheticPrices, examPrices, eyelidPrices, priceAmount, priceNotes } from '~/lib/prices'

const { addBreadcrumbSchema } = useStructuredData()
const description =
  'Ceník: vyšetření na řidičský průkaz 800 Kč, na zbrojní průkaz 1 500 Kč, OCT sítnice 700 Kč, botox od 3 000 Kč, blefaroplastika 17 000 Kč. Ceny včetně DPH.'


useSeoMeta({
  title: 'Ceník: řidičský průkaz 800 Kč, blefaroplastika, Botox | Videre',
  description,
  ogTitle: 'Ceník oční kliniky Videre',
  ogDescription: description,
  ogImage: 'https://www.videre.cz/heroimage.webp',
  ogLocale: 'cs_CZ',
  twitterCard: 'summary_large_image',
})

addBreadcrumbSchema([
  { name: 'Úvod', url: 'https://www.videre.cz/' },
  { name: 'Ceník', url: 'https://www.videre.cz/cenik/' },
])

const groups = [examPrices, ...aestheticPrices, eyelidPrices]

useHead({
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'OfferCatalog',
        name: 'Ceník, Oční klinika Videre',
        provider: { '@type': 'MedicalClinic', name: 'Oční klinika Videre', url: 'https://www.videre.cz/' },
        itemListElement: groups.flatMap(group =>
          group.items
            .filter(item => !item.price.startsWith('od '))
            .map(item => ({
              '@type': 'Offer',
              itemOffered: { '@type': 'MedicalProcedure', name: item.name },
              price: String(priceAmount(item.price)),
              priceCurrency: 'CZK',
            })),
        ),
      }),
    },
  ],
})
</script>

<template>
  <div>
    <PageIntro title="Ceník" :crumbs="[{ label: 'Úvod', href: '/' }]">
      <p>Ceny vyšetření a zákroků, které nehradí zdravotní pojišťovna. Vyšetření hrazená pojišťovnou neplatíte.</p>
    </PageIntro>

    <div class="wrap grid gap-12 lg:grid-cols-[1fr_20rem]">
      <div class="space-y-12">
        <PriceTable :group="examPrices" />

        <section aria-labelledby="estetika" class="space-y-8">
          <div>
            <h2 id="estetika" class="text-[1.6rem] font-bold">Estetická medicína</h2>
            <p class="mt-1 text-muted">
              Co který zákrok obnáší, popisujeme na stránce
              <NuxtLink to="/sluzby/esteticka-medicina" class="link">estetická medicína</NuxtLink>.
            </p>
          </div>
          <PriceTable v-for="group in aestheticPrices" :key="group.id" :group="group" level="h3" />
        </section>

        <PriceTable :group="eyelidPrices" />
      </div>

      <aside aria-label="Poznámky k cenám">
        <div class="panel p-5 lg:sticky lg:top-24">
          <h2 class="font-medium">Co je dobré vědět</h2>
          <ul class="mt-2 space-y-2 text-[0.95rem] text-muted">
            <li v-for="note in priceNotes" :key="note">{{ note }}</li>
          </ul>
          <p class="mt-4 text-[0.95rem]">Na cenu se můžete zeptat i po telefonu.</p>
          <NuxtLink to="/#ordinace" class="btn-secondary mt-3 w-full">Telefony do ordinací</NuxtLink>
        </div>
      </aside>
    </div>

    <div class="wrap mt-16">
      <FaqList :ids="['ridicsky-prukaz', 'oct', 'botox', 'blefaroplastika']" title="Dotazy k cenám" />
    </div>
  </div>
</template>
