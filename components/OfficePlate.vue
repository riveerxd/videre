<script setup lang="ts">
import { telHref, type Office } from '~/lib/clinic'

defineProps<{ office: Office; headingLevel?: 'h2' | 'h3' }>()
</script>

<template>
  <article class="panel flex flex-col overflow-hidden">
    <div class="border-b border-line px-5 pb-4 pt-5 sm:px-6">
      <p class="text-[0.9rem] text-muted">{{ office.district }}</p>
      <component :is="headingLevel ?? 'h2'" class="text-[1.4rem] font-semibold leading-tight">
        <NuxtLink :to="`/ordinace/${office.slug}`" class="inline-flex min-h-[44px] items-center hover:text-accent hover:underline">
          {{ office.name }}
        </NuxtLink>
      </component>
      <p class="mt-1">{{ office.street }}, {{ office.zip }} {{ office.city }}</p>
    </div>

    <div class="flex flex-1 flex-col gap-4 px-5 py-4 sm:px-6">
      <OfficeStatus :office="office" />
      <OfficeHours :office="office" compact />

      <div class="mt-auto pt-2">
        <a
          :href="telHref(office.phone)"
          class="num flex min-h-[52px] items-center justify-between gap-3 rounded-control border-2 border-accent bg-surface px-4 text-accent transition-colors duration-150 hover:bg-tint active:bg-tint-strong"
        >
          <span class="text-[0.9rem] text-ink">Objednání</span>
          <span class="whitespace-nowrap text-[1.05rem] font-semibold sm:text-[1.2rem]">{{ office.phone }}</span>
        </a>
        <p class="mt-3 text-[0.9rem] text-muted">
          E-mail <a :href="`mailto:${office.email}`" class="link break-all">{{ office.email }}</a>
        </p>
      </div>
    </div>
  </article>
</template>
