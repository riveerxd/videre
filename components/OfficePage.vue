<script setup lang="ts">
import { Mail, MapPin, Phone } from 'lucide-vue-next'
import { doctorAnchor, mapyCzUrl, telHref, type Office } from '~/lib/clinic'
import { zarubovaGallery } from '~/lib/gallery'

const props = defineProps<{ office: Office }>()

const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
const pad = (t: string) => t.padStart(5, '0')

useHead({
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'MedicalClinic',
        '@id': `https://www.videre.cz/ordinace/${props.office.slug}/`,
        name: `Oční klinika Videre, ${props.office.name}`,
        image: `https://www.videre.cz${props.office.image}`,
        url: `https://www.videre.cz/ordinace/${props.office.slug}/`,
        telephone: props.office.phone.replace(/\s/g, ''),
        email: props.office.email,
        address: {
          '@type': 'PostalAddress',
          streetAddress: props.office.street,
          addressLocality: props.office.city,
          postalCode: props.office.zip,
          addressCountry: 'CZ',
        },
        geo: { '@type': 'GeoCoordinates', latitude: props.office.geo.lat, longitude: props.office.geo.lng },
        openingHoursSpecification: props.office.hours.flatMap((ranges, day) =>
          ranges.map(([opens, closes]) => ({
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: days[day],
            opens: pad(opens),
            closes: pad(closes),
          })),
        ),
        medicalSpecialty: 'Ophthalmology',
      }),
    },
  ],
})

const mapSrc = computed(
  () => `https://www.google.com/maps?q=${encodeURIComponent(props.office.mapQuery)}&output=embed`,
)
</script>

<template>
  <div>
    <PageIntro :title="`Oční ordinace ${office.nameIn}`" :crumbs="[{ label: 'Úvod', href: '/' }]">
      <p>Oční lékař pro děti i dospělé, {{ office.district }}. {{ office.street }}, {{ office.zip }} {{ office.city }}.</p>
    </PageIntro>

    <div class="wrap grid gap-8 lg:grid-cols-[1fr_24rem]">
      <div class="order-2 lg:order-1">
        <NuxtImg
          :src="office.image"
          :alt="office.imageAlt"
          width="680"
          height="510"
          class="aspect-[4/3] w-full rounded-panel border border-line object-cover"
          loading="eager"
          fetchpriority="high"
        />
        <p v-if="office.doctors.length" class="mt-4 max-w-[40rem]">
          Ordinují zde
          <template v-for="(name, i) in office.doctors" :key="name"><NuxtLink :to="`/nas-tym/#${doctorAnchor(name)}`" class="link">{{ name }}</NuxtLink>{{ i < office.doctors.length - 2 ? ', ' : i === office.doctors.length - 2 ? ' a ' : '.' }}</template>
        </p>
        <p v-if="office.note" class="mt-4 max-w-[40rem]">{{ office.note }}</p>
        <div class="mt-4 max-w-[40rem] space-y-3">
          <p>
            Objednáváme telefonicky v ordinačních hodinách nebo e-mailem. Termín si domluvte předem, ať na vás máme dost času.
            S akutními potížemi volejte.
          </p>
        </div>
      </div>

      <aside class="order-1 lg:order-2" aria-label="Kontakt a ordinační hodiny">
        <div class="panel px-5 py-5 sm:px-6">
          <h2 class="text-[1.15rem] font-semibold">Ordinační hodiny</h2>
          <div class="mt-2"><OfficeStatus :office="office" /></div>
          <div class="mt-3"><OfficeHours :office="office" /></div>

          <h2 class="mt-6 text-[1.15rem] font-semibold">Kontakt</h2>
          <a :href="telHref(office.phone)" class="btn-primary num mt-3 w-full text-[1.1rem]"><Phone class="h-5 w-5" aria-hidden="true" />Zavolat {{ office.phone }}</a>
          <p class="mt-4 flex items-center gap-3 text-[0.95rem]">
            <span class="icon-chip"><Mail class="h-5 w-5" aria-hidden="true" /></span>
            <a :href="`mailto:${office.email}`" class="link inline-flex min-h-[44px] items-center break-all">{{ office.email }}</a>
          </p>
          <div class="mt-3 flex items-start gap-3 text-[0.95rem]">
            <span class="icon-chip"><MapPin class="h-5 w-5" aria-hidden="true" /></span>
            <p>
              {{ office.street }}, {{ office.zip }} {{ office.city }}<br>
              <a :href="mapyCzUrl(office)" class="link inline-flex min-h-[44px] items-center" rel="noopener noreferrer">Otevřít na Mapy.cz</a>
            </p>
          </div>
        </div>
      </aside>
    </div>

    <div v-if="office.slug === 'zarubova'" class="wrap mt-14">
      <ClinicGallery
        :images="zarubovaGallery"
        heading="Jak to u nás vypadá"
        lead="Čekárna, vyšetřovny a přístroje v Poliklinice Zárubova."
        name="Fotografie oční ordinace v Poliklinice Zárubova"
      />
    </div>

    <section class="wrap mt-14" aria-labelledby="mapa">
      <h2 id="mapa" class="text-[1.6rem] font-bold">Kde nás najdete</h2>
      <p class="mt-1 text-muted">{{ office.street }}, {{ office.zip }} {{ office.city }}</p>
      <div class="relative mt-4 aspect-[16/10] w-full overflow-hidden rounded-panel border border-line bg-tint sm:aspect-[16/7]">
        <p class="absolute inset-0 flex items-center justify-center p-6 text-center text-muted">
          Mapa se načítá. Když se nenačte, použijte odkaz Otevřít na Mapy.cz.
        </p>
        <iframe
          :src="mapSrc"
          :title="`Mapa: ${office.name}, ${office.street}, ${office.city}`"
          loading="lazy"
          referrerpolicy="no-referrer-when-downgrade"
          class="absolute inset-0 h-full w-full border-0"
        />
      </div>
    </section>
  </div>
</template>
