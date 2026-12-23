<script setup lang="ts">
import { X } from 'lucide-vue-next'
import { closure } from '~/lib/clinic'
import { formatDay, pragueNow, reopening, showClosure } from '~/lib/status'

const DISMISS_KEY = 'vanoce-2026-zavreno'
const visible = ref(false)
const back = reopening()

onMounted(() => {
  let dismissed = false
  try { dismissed = localStorage.getItem(DISMISS_KEY) === '1' } catch {}
  visible.value = !dismissed && showClosure(pragueNow().isoDate)
})

const dismiss = () => {
  visible.value = false
  try { localStorage.setItem(DISMISS_KEY, '1') } catch {}
}
</script>

<template>
  <Transition
    enter-active-class="transition duration-200 [transition-timing-function:var(--ease-out)]"
    enter-from-class="opacity-0 -translate-y-2"
    leave-active-class="transition duration-150 [transition-timing-function:var(--ease-in)]"
    leave-to-class="opacity-0 -translate-y-2"
  >
    <section
      v-if="visible"
      aria-label="Vánoční provoz"
      class="panel fixed left-4 right-4 top-20 z-30 flex items-start gap-2 py-3 pl-5 pr-2 shadow-[0_2px_4px_rgb(16_29_33/0.08),0_12px_32px_rgb(16_29_33/0.14)] sm:left-auto sm:right-4 sm:w-72"
    >
      <div class="min-w-0 flex-1 py-1">
        <p class="text-[1.1rem] font-semibold">Vánoční provoz</p>
        <p class="num mt-1 text-[0.95rem] text-muted">
          Od <strong class="font-semibold text-ink">{{ formatDay(closure.from) }}</strong> do <strong class="font-semibold text-ink">{{ formatDay(closure.to) }}</strong> máme zavřeno.
          Otevíráme v pondělí <strong class="font-semibold text-ink">{{ formatDay(back.isoDate) }}&nbsp;{{ back.isoDate.slice(0, 4) }}</strong>. Přejeme Vám krásné svátky.
        </p>
      </div>
      <button type="button" class="press flex h-12 w-12 flex-none items-center justify-center rounded-control text-muted hover:text-accent active:bg-tint" aria-label="Zavřít oznámení" @click="dismiss">
        <X class="h-5 w-5" aria-hidden="true" />
      </button>
    </section>
  </Transition>
</template>
