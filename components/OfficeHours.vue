<script setup lang="ts">
import { closure, dayNames, formatRanges, type Office } from '~/lib/clinic'
import { formatDay, isClosure, pragueNow, showClosure } from '~/lib/status'

const props = defineProps<{ office: Office; compact?: boolean }>()
const now = usePragueNow()
const buildDay = pragueNow().isoDate
const notice = computed(() => showClosure(now.value?.isoDate ?? buildDay))
const today = computed(() => (now.value && !isClosure(now.value.isoDate) ? now.value.day : null))

const rows = computed(() =>
  [1, 2, 3, 4, 5].map(day => ({ day, label: dayNames[day], ranges: props.office.hours[day].map(r => formatRanges([r])) })),
)
</script>

<template>
  <div class="overflow-x-auto">
    <div v-if="notice" class="mb-3">
      <p class="num rounded-control bg-tint px-4 py-3 font-semibold text-accent-strong">{{ formatDay(closure.from) }} až {{ formatDay(closure.to) }} zavřeno</p>
      <p class="mt-3 text-[0.9rem] text-muted">Mimo tyto dny platí běžné hodiny:</p>
    </div>
    <table class="num w-full border-collapse text-left" :class="compact ? 'text-[0.9rem]' : ''">
      <caption class="sr-only">Ordinační hodiny, {{ office.name }}</caption>
      <tbody>
        <tr
          v-for="row in rows"
          :key="row.day"
          class="border-t border-line first:border-t-0"
          :class="today === row.day ? 'bg-tint font-medium' : ''"
          :aria-current="today === row.day ? 'date' : undefined"
        >
          <th scope="row" class="py-2 pl-2 pr-4 font-normal" :class="today === row.day ? 'font-medium' : 'text-muted'">
            {{ row.label }}
            <span v-if="today === row.day" class="sr-only">(dnes)</span>
          </th>
          <td class="whitespace-nowrap py-2 pr-2 text-right">
            <template v-for="(range, i) in row.ranges" :key="range"><span class="whitespace-nowrap">{{ range }}{{ i < row.ranges.length - 1 ? ',' : '' }}</span>{{ ' ' }}</template>
          </td>
        </tr>
        <tr class="border-t border-line" :class="today === 0 || today === 6 ? 'bg-tint font-medium' : ''">
          <th scope="row" class="py-2 pl-2 pr-4 font-normal text-muted">Sobota, neděle</th>
          <td class="whitespace-nowrap py-2 pr-2 text-right">zavřeno</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
