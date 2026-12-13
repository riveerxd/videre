<script setup lang="ts">
import { Clock } from 'lucide-vue-next'
import type { Office } from '~/lib/clinic'
import { officeStatus } from '~/lib/status'

const props = defineProps<{ office: Office }>()
const now = usePragueNow()
const status = computed(() => (now.value ? officeStatus(props.office.hours, now.value) : null))
</script>

<template>
  <p class="flex min-h-[1.6em] items-center gap-2 text-[0.95rem]" aria-live="polite">
    <template v-if="status">
      <Clock class="h-4 w-4 shrink-0" :class="status.open ? 'text-accent' : 'text-muted'" aria-hidden="true" />
      <span :class="status.open ? 'font-medium text-accent' : 'text-muted'">{{ status.text }}</span>
    </template>
  </p>
</template>
