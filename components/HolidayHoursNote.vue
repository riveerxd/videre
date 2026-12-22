<script setup lang="ts">
const { holidayActive } = useHolidayClosure()
</script>

<template>
  <div v-if="holidayActive">
    <div class="rounded-xl border border-primary/30 bg-primary/10 px-4 py-3">
      <p class="font-bold text-foreground">{{ HOLIDAY_FROM }} až {{ HOLIDAY_TO }} zavřeno</p>
      <p class="mt-0.5 text-sm text-muted-foreground">Otevíráme v pondělí {{ HOLIDAY_REOPENS }}</p>
    </div>
    <p class="mt-4 text-sm text-muted-foreground">Mimo tyto dny platí běžné hodiny:</p>
  </div>
</template>
