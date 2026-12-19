<script setup lang="ts">
import { officeBySlug } from '~/lib/clinic'

const office = officeBySlug('zarubova')
const { addBreadcrumbSchema } = useStructuredData()
const description =
  'Oční lékař v Poliklinice Zárubova, Praha 4, Kamýk. Vyšetření dětí i dospělých, optika v čekárně, OCT sítnice. Ordinační hodiny a telefon na objednání.'


useSeoMeta({
  title: 'Oční lékař Praha 4, Kamýk, Poliklinika Zárubova | Videre',
  description,
  ogTitle: 'Oční lékař Praha 4, Kamýk, Poliklinika Zárubova',
  ogDescription: description,
  ogImage: 'https://www.videre.cz/poliklinika_zarubova.jpg',
  ogLocale: 'cs_CZ',
  twitterCard: 'summary_large_image',
})

addBreadcrumbSchema([
  { name: 'Úvod', url: 'https://www.videre.cz/' },
  { name: 'Poliklinika Zárubova', url: 'https://www.videre.cz/ordinace/zarubova/' },
])
</script>

<template>
  <OfficePage :office="office" />
</template>
