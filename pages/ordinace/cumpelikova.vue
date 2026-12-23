<script setup lang="ts">
import { officeBySlug } from '~/lib/clinic'

const office = officeBySlug('cumpelikova')
const { addBreadcrumbSchema } = useStructuredData()
const description =
  'Oční lékař v Poliklinice Čumpelíkova, Praha 8, Kobylisy. Vyšetření dětí i dospělých, brýle, OCT. Ordinační hodiny, telefon na objednání a mapa.'


useSeoMeta({
  title: 'Oční lékař Praha 8, Kobylisy, Poliklinika Čumpelíkova | Videre',
  description,
  ogTitle: 'Oční lékař Praha 8, Kobylisy, Poliklinika Čumpelíkova',
  ogDescription: description,
  ogImage: 'https://www.videre.cz/poliklinika_cumpelikova.jpg',
  ogLocale: 'cs_CZ',
  twitterCard: 'summary_large_image',
})

addBreadcrumbSchema([
  { name: 'Úvod', url: 'https://www.videre.cz/' },
  { name: 'Poliklinika Čumpelíkova', url: 'https://www.videre.cz/ordinace/cumpelikova/' },
])
</script>

<template>
  <OfficePage :office="office" />
</template>
