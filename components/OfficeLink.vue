<script setup lang="ts">
import { MapPin } from 'lucide-vue-next'
import { officeBySlug, type Office } from '~/lib/clinic'

const props = defineProps<{ slug: Office['slug'] }>()
const office = officeBySlug(props.slug)
</script>

<template>
  <NuxtLink :to="`/ordinace/${office.slug}/`" class="inline-flex min-h-[44px] items-center gap-1.5 font-medium text-accent hover:underline">
    <MapPin class="h-4 w-4 flex-none" aria-hidden="true" />
    Ordinuje {{ office.nameIn }}
  </NuxtLink>
</template>
