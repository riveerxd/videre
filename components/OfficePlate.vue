<script setup lang="ts">
import { Mail, MapPin, Phone } from 'lucide-vue-next'
import { telHref, type Office } from '~/lib/clinic'

defineProps<{ office: Office; headingLevel?: 'h2' | 'h3' }>()
</script>

<template>
  <article class="panel flex flex-col overflow-hidden">
    <NuxtImg
      :src="`/poliklinika_${office.slug}.jpg`"
      :alt="`Vchod do ${office.name.replace('Poliklinika', 'Polikliniky')}`"
      width="680"
      height="340"
      sizes="100vw md:560px"
      format="webp"
      loading="lazy"
      class="aspect-[2/1] w-full object-cover"
    />
    <div class="px-5 pb-4 pt-5 sm:px-6">
      <p class="text-[0.9rem] font-medium text-accent">{{ office.district }}</p>
      <component :is="headingLevel ?? 'h2'" class="text-[1.5rem] font-bold leading-tight">
        <NuxtLink :to="`/ordinace/${office.slug}`" class="inline-flex min-h-[44px] items-center hover:text-accent hover:underline">
          {{ office.name }}
        </NuxtLink>
      </component>
      <p class="mt-1 flex items-start gap-2 text-muted">
        <MapPin class="mt-[0.3em] h-4 w-4 flex-none text-accent" aria-hidden="true" />
        <span>{{ office.street }}, {{ office.zip }} {{ office.city }}</span>
      </p>
    </div>

    <div class="flex flex-1 flex-col gap-4 border-t border-line px-5 py-4 sm:px-6">
      <OfficeStatus :office="office" />
      <OfficeHours :office="office" compact />

      <div class="mt-auto pt-2">
        <a :href="telHref(office.phone)" class="btn num w-full border-2 border-accent bg-surface text-[1.1rem] font-semibold text-accent hover:bg-tint active:bg-tint-strong">
          <Phone class="h-5 w-5" aria-hidden="true" />
          {{ office.phone }}
        </a>
        <p class="mt-3 flex items-center gap-2 text-[0.9rem] text-muted">
          <Mail class="h-4 w-4 flex-none text-accent" aria-hidden="true" />
          <a :href="`mailto:${office.email}`" class="link inline-flex min-h-[44px] items-center break-all">{{ office.email }}</a>
        </p>
      </div>
    </div>
  </article>
</template>
