<script setup lang="ts">
const { addBreadcrumbSchema, addServiceSchema } = useStructuredData()
const description =
  'Oční vyšetření dětí a dospělých, předpis brýlí a čoček, zelený a šedý zákal, sítnice. OCT, perimetr a pachymetr. Ordinace v Praze 4 a Praze 8.'


useSeoMeta({
  title: 'Oční vyšetření a diagnostika v Praze | Oční klinika Videre',
  description,
  ogTitle: 'Oční vyšetření a diagnostika v Praze',
  ogDescription: description,
  ogImage: 'https://www.videre.cz/poliklinika_zarubova.jpg',
  ogLocale: 'cs_CZ',
  twitterCard: 'summary_large_image',
})

addBreadcrumbSchema([
  { name: 'Úvod', url: 'https://www.videre.cz/' },
  { name: 'Služby', url: 'https://www.videre.cz/sluzby/' },
])

addServiceSchema({
  name: 'Oční vyšetření',
  description:
    'Oční vyšetření dětí a dospělých: zraková ostrost, přední segment oka, nitrooční tlak, oční pozadí, předpis brýlí a kontaktních čoček.',
  provider: 'Oční klinika Videre',
  serviceType: 'Diagnostic',
  url: 'https://www.videre.cz/sluzby/',
})

const services = [
  'Komplexní oční vyšetření dětí a dospělých a předpis brýlové korekce',
  'Zhotovení brýlí v naší oční optice',
  'Vyšetření a diagnostika chorob předního a zadního očního segmentu: onemocnění slzných cest, onemocnění rohovky, šedý zákal, makulární degenerace, glaukom, oční projevy diabetu, hypertenze a cévních patologií',
  'Vyšetření, předoperační příprava a objednání k operaci katarakty (šedého zákalu), glaukomu (zeleného zákalu) a sítnice, péče o pacienty po operaci',
  'Preventivní a vstupní prohlídky, vyšetření na řidičský a zbrojní průkaz',
  'Vyšetření na kontaktní čočky, jejich aplikace a pravidelné kontroly',
  'Nadstandardní diagnostika: počítačový perimetr, OCT, pachymetr',
  'Léčebné programy očních onemocnění ve spolupráci s očními klinikami',
]

const technologies = [
  {
    name: 'Bezkontaktní tonometr',
    text: 'Měří nitrooční tlak. To je základ péče o pacienty se zeleným zákalem (glaukomem) a patří to k preventivní prohlídce. Každý, kdo dovršil 40 let, by měl toto vyšetření podstoupit.',
  },
  {
    name: 'Autokeratorefraktometr',
    text: 'Zjistí oční vadu (krátkozrakost, dalekozrakost, astigmatismus) a změří parametry rohovky, které jsou potřeba pro správný výběr kontaktních čoček.',
  },
  {
    name: 'Perimetr',
    text: 'Vyšetřuje zorné pole. Mapuje funkci sítnice, zrakového nervu a zrakové dráhy až k centru vidění v mozku. Vyšetření se provádí také u řidičů, když je potřeba ověřit periferní vidění.',
  },
  {
    name: 'OCT',
    text: 'Infračerveným světlem zobrazí tkáně oka v příčném řezu. Pomáhá stanovit diagnózu, porovnat výsledky v čase, naplánovat léčbu a ověřit, jestli zabírá.',
  },
  {
    name: 'Pachymetr',
    text: 'Ultrazvukem měří tloušťku rohovky. Bez této hodnoty nejde správně vyhodnotit nitrooční tlak u glaukomu a v refrakční chirurgii podle ní lékař volí způsob operace.',
  },
]
</script>

<template>
  <div>
    <PageIntro title="Oční vyšetření a diagnostika" :crumbs="[{ label: 'Úvod', href: '/' }]">
      <p>
        Vyšetření pro pojištěnce hradí zdravotní pojišťovna. Placené služby, například vyšetření na řidičský průkaz, najdete v
        <NuxtLink to="/cenik" class="link">ceníku</NuxtLink>.
      </p>
    </PageIntro>

    <div class="wrap grid gap-12 lg:grid-cols-[1fr_20rem]">
      <div class="space-y-14">
        <section aria-labelledby="provadime">
          <h2 id="provadime" class="text-[1.6rem] font-bold">Co provádíme</h2>
          <ul class="mt-4 divide-y divide-line border-y border-line">
            <li v-for="item in services" :key="item" class="py-3">{{ item }}</li>
          </ul>
        </section>

        <section aria-labelledby="prohlidky">
          <h2 id="prohlidky" class="text-[1.6rem] font-bold">Jak často na prohlídku</h2>
          <div class="prose-clinic mt-3 max-w-[40rem]">
            <p>
              Doporučujeme oční vyšetření jednou ročně. Děti, senioři, diabetici a pacienti s očním onemocněním chodí častěji,
              podle doporučení lékaře.
            </p>
            <p>
              Vyšetření zahrnuje měření zrakové ostrosti, vyšetření předního segmentu oka, měření nitroočního tlaku a vyšetření
              očního pozadí.
            </p>
          </div>
        </section>

        <section aria-labelledby="pristroje">
          <h2 id="pristroje" class="text-[1.6rem] font-bold">Přístroje, se kterými pracujeme</h2>
          <dl class="mt-4 divide-y divide-line border-y border-line">
            <div v-for="tech in technologies" :key="tech.name" class="grid gap-1 py-4 sm:grid-cols-[14rem_1fr] sm:gap-6">
              <dt class="font-medium">{{ tech.name }}</dt>
              <dd class="text-muted">{{ tech.text }}</dd>
            </div>
          </dl>
        </section>
      </div>

      <aside aria-label="Další služby">
        <div class="panel space-y-4 p-5 lg:sticky lg:top-24">
          <p class="font-medium">Další služby</p>
          <p>
            <NuxtLink to="/sluzby/optika" class="link inline-flex min-h-[44px] items-center">Optika</NuxtLink><br>
            <span class="text-[0.95rem] text-muted">Brýle si vyberete v čekárně ordinace v Poliklinice Zárubova.</span>
          </p>
          <p>
            <NuxtLink to="/sluzby/esteticka-medicina" class="link inline-flex min-h-[44px] items-center">Estetická medicína</NuxtLink><br>
            <span class="text-[0.95rem] text-muted">Plastika víček, Botox, výplně, mezoterapie.</span>
          </p>
          <NuxtLink to="/#ordinace" class="btn-secondary w-full">Telefony a ordinační hodiny</NuxtLink>
        </div>
      </aside>
    </div>
  </div>
</template>
