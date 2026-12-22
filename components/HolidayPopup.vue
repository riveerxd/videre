<script setup lang="ts">
const { visible, dismiss } = useHolidayPopup()
</script>

<template>
  <Transition
    enter-active-class="transition duration-300 ease-out"
    enter-from-class="opacity-0 -translate-y-3"
    leave-active-class="transition duration-200 ease-in"
    leave-to-class="opacity-0 -translate-y-3"
  >
    <section v-if="visible" aria-label="Vánoční provoz" class="fixed left-4 right-4 z-40 flex items-start gap-3 sm:left-auto sm:w-80 top-24 rounded-2xl border border-primary/30 bg-background p-4 shadow-xl sm:right-8">
      <div class="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
        <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true">
          <path stroke-linecap="round" stroke-linejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      </div>
      <div class="min-w-0 flex-1">
        <p class="text-lg font-bold leading-snug text-foreground">Vánoční provoz</p>
        <p class="mt-1 leading-relaxed text-muted-foreground [&>strong]:text-foreground">
          Od <strong>{{ HOLIDAY_FROM }}</strong> do <strong>{{ HOLIDAY_TO }}</strong> máme zavřeno. Otevíráme v pondělí <strong class="whitespace-nowrap">{{ HOLIDAY_REOPENS }}</strong>. Přejeme Vám krásné svátky.
        </p>
      </div>
      <button type="button" aria-label="Zavřít oznámení" class="flex h-11 w-11 flex-shrink-0 items-center justify-center -mr-1 -mt-1 rounded-full text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" @click="dismiss">
        <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true">
          <path stroke-linecap="round" d="M6 6l12 12M18 6L6 18" />
        </svg>
      </button>
    </section>
  </Transition>
</template>
