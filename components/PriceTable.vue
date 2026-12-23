<script setup lang="ts">
import type { PriceGroup } from '~/lib/prices'

defineProps<{ group: PriceGroup; level?: 'h2' | 'h3' }>()
</script>

<template>
  <section :aria-labelledby="`cenik-${group.id}`">
    <component :is="level ?? 'h2'" :id="`cenik-${group.id}`" class="text-[1.3rem] font-semibold">{{ group.title }}</component>
    <p v-if="group.lead" class="mt-1 max-w-[40rem] text-muted">{{ group.lead }}</p>
    <div class="mt-3 overflow-x-auto">
      <table class="num w-full border-collapse">
        <caption class="sr-only">{{ group.title }}, ceny včetně DPH</caption>
        <thead class="sr-only">
          <tr><th scope="col">Služba</th><th scope="col">Cena</th></tr>
        </thead>
        <tbody>
          <tr v-for="item in group.items" :key="item.name" class="border-t border-line last:border-b">
            <th scope="row" class="py-3 pr-4 text-left align-top font-normal">
              {{ item.name }}
              <span v-if="item.note" class="block text-[0.9rem] text-muted">{{ item.note }}</span>
            </th>
            <td class="whitespace-nowrap py-3 text-right align-top font-semibold">{{ item.price }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>
