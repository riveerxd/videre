<script setup lang="ts">
import { MapPin, Phone } from 'lucide-vue-next'
import { company, insurers, offices, telHref } from '~/lib/clinic'

const year = new Date().getFullYear()
</script>

<template>
  <footer class="mt-24 border-t border-line bg-surface">
    <div class="wrap py-10 text-center sm:text-left">
      <h2 class="text-[1rem] font-medium">Spolupracujeme s pojišťovnami</h2>
      <ul class="mt-5 flex flex-wrap items-center justify-center gap-x-8 gap-y-5 sm:justify-start">
        <li v-for="logo in insurers" :key="logo.src">
          <NuxtImg :src="logo.src" :alt="logo.alt" height="40" class="h-8 w-auto max-w-[9rem] object-contain" loading="lazy" />
        </li>
      </ul>
    </div>

    <div class="border-t border-line">
      <div class="wrap grid gap-10 py-10 text-center sm:grid-cols-2 sm:text-left lg:grid-cols-4">
        <div v-for="office in offices" :key="office.slug">
          <h2 class="font-medium">
            <NuxtLink :to="`/ordinace/${office.slug}`" class="inline-flex min-h-[44px] min-w-[44px] items-center hover:text-accent hover:underline">{{ office.name }}</NuxtLink>
          </h2>
          <p class="mt-1 flex items-start justify-center gap-2 text-[0.9rem] text-muted sm:justify-start">
            <MapPin class="mt-[0.2em] h-4 w-4 flex-none text-accent" aria-hidden="true" />
            <span class="text-left">{{ office.street }}<br>{{ office.zip }} {{ office.city }}</span>
          </p>
          <a :href="telHref(office.phone)" class="num link mt-2 inline-flex min-h-[44px] items-center gap-2">
            <Phone class="h-4 w-4 flex-none" aria-hidden="true" />{{ office.phone }}
          </a>
        </div>

        <div>
          <h2 class="font-medium">Stránky</h2>
          <ul class="mt-1 text-[0.95rem]">
            <li><NuxtLink to="/sluzby" class="inline-flex min-h-[44px] min-w-[44px] items-center hover:text-accent hover:underline">Oční vyšetření a diagnostika</NuxtLink></li>
            <li><NuxtLink to="/sluzby/optika" class="inline-flex min-h-[44px] min-w-[44px] items-center hover:text-accent hover:underline">Optika</NuxtLink></li>
            <li><NuxtLink to="/sluzby/esteticka-medicina" class="inline-flex min-h-[44px] min-w-[44px] items-center hover:text-accent hover:underline">Estetická medicína</NuxtLink></li>
            <li><NuxtLink to="/cenik" class="inline-flex min-h-[44px] min-w-[44px] items-center hover:text-accent hover:underline">Ceník</NuxtLink></li>
            <li><NuxtLink to="/nas-tym" class="inline-flex min-h-[44px] min-w-[44px] items-center hover:text-accent hover:underline">Lékaři</NuxtLink></li>
            <li><NuxtLink to="/partneri" class="inline-flex min-h-[44px] min-w-[44px] items-center hover:text-accent hover:underline">Partneři</NuxtLink></li>
          </ul>
        </div>

        <div>
          <h2 class="font-medium">{{ company.name }}</h2>
          <p class="mt-1 text-[0.9rem] text-muted">IČO {{ company.ico }}</p>
          <ul class="mt-2 text-[0.95rem]">
            <li><a :href="company.instagram" class="inline-flex min-h-[44px] min-w-[44px] items-center hover:text-accent hover:underline" rel="noopener noreferrer">Instagram</a></li>
            <li><a :href="company.facebook" class="inline-flex min-h-[44px] min-w-[44px] items-center hover:text-accent hover:underline" rel="noopener noreferrer">Facebook</a></li>
          </ul>
        </div>
      </div>
    </div>

    <div class="border-t border-line">
      <div class="wrap flex flex-col items-center gap-2 py-5 text-[0.85rem] text-muted sm:flex-row sm:justify-between">
        <p>© {{ year }} {{ company.name }}</p>
        <p>Web: <a href="https://riveer.cz/" class="link inline-flex min-h-[44px] min-w-[44px] items-center justify-center" rel="noopener">river</a></p>
      </div>
    </div>
  </footer>
</template>
