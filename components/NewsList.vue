<script setup lang="ts">
import { news } from '~/lib/clinic'
import { activeNews, pragueNow } from '~/lib/status'

const buildDay = pragueNow().isoDate
const now = usePragueNow()
const items = computed(() => activeNews(news, now.value?.isoDate ?? buildDay))

const formatDate = (iso: string) => {
  const [y, m, d] = iso.split('-').map(Number)
  return `${d}. ${m}. ${y}`
}
</script>

<template>
  <section v-if="items.length" aria-labelledby="aktualne" class="panel px-5 py-4 sm:px-6">
    <h2 id="aktualne" class="text-[0.9rem] font-medium text-muted">Aktuálně</h2>
    <ul class="mt-1 divide-y divide-line">
      <li v-for="item in items" :key="item.title" class="py-2">
        <p>
          <strong class="font-semibold">{{ item.title }}.</strong>
          {{ item.text }}
          <time :datetime="item.date" class="num whitespace-nowrap text-[0.85rem] text-muted">{{ formatDate(item.date) }}</time>
        </p>
      </li>
    </ul>
  </section>
</template>
