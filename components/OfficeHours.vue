<script setup lang="ts">
import { dayNames, formatRanges, type Office } from '~/lib/clinic'

const props = defineProps<{ office: Office; compact?: boolean }>()
const now = usePragueNow()

const rows = computed(() =>
  [1, 2, 3, 4, 5].map(day => ({ day, label: dayNames[day], ranges: props.office.hours[day].map(r => formatRanges([r])) })),
)
</script>

<template>
  <div class="overflow-x-auto">
    <table class="num w-full border-collapse text-left" :class="compact ? 'text-[0.9rem]' : ''">
      <caption class="sr-only">Ordinační hodiny, {{ office.name }}</caption>
      <tbody>
        <tr
          v-for="row in rows"
          :key="row.day"
          class="border-t border-line first:border-t-0"
          :class="now?.day === row.day ? 'bg-tint font-medium' : ''"
          :aria-current="now?.day === row.day ? 'date' : undefined"
        >
          <th scope="row" class="py-2 pl-2 pr-4 font-normal" :class="now?.day === row.day ? 'font-medium' : 'text-muted'">
            {{ row.label }}
            <span v-if="now?.day === row.day" class="sr-only">(dnes)</span>
          </th>
          <td class="whitespace-nowrap py-2 pr-2 text-right">
            <template v-for="(range, i) in row.ranges" :key="range"><span class="whitespace-nowrap">{{ range }}{{ i < row.ranges.length - 1 ? ',' : '' }}</span>{{ ' ' }}</template>
          </td>
        </tr>
        <tr class="border-t border-line" :class="now && (now.day === 0 || now.day === 6) ? 'bg-tint font-medium' : ''">
          <th scope="row" class="py-2 pl-2 pr-4 font-normal text-muted">Sobota, neděle</th>
          <td class="whitespace-nowrap py-2 pr-2 text-right">zavřeno</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
