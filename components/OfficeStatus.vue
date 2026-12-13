<script setup lang="ts">
import type { Office } from '~/lib/clinic'
import { officeStatus } from '~/lib/status'

const props = defineProps<{ office: Office }>()
const now = usePragueNow()
const status = computed(() => (now.value ? officeStatus(props.office.hours, now.value) : null))
</script>

<template>
  <p class="flex min-h-[1.6em] items-center gap-2 text-[0.95rem]" aria-live="polite">
    <template v-if="status">
      <span
        class="inline-block h-2.5 w-2.5 shrink-0 rounded-full"
        :class="status.open ? 'bg-accent' : 'border-2 border-muted'"
        aria-hidden="true"
      />
      <span :class="status.open ? 'font-medium text-accent' : 'text-muted'">{{ status.text }}</span>
    </template>
  </p>
</template>
