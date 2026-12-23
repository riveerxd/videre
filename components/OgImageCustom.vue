<script setup lang="ts">
defineProps<{
  title?: string
  description?: string
}>()
</script>

<template>
  <div
    :style="{
      width: '1200px',
      height: '630px',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      padding: '64px 72px',
      fontFamily: 'Lexend',
      background: '#ffffff',
      borderBottom: '16px solid #00677e',
    }"
  >
    <div :style="{ display: 'flex', alignItems: 'center', gap: '20px' }">
      <img src="/logo.png" width="104" height="70" :style="{ width: '104px', height: '70px' }" />
      <div :style="{ display: 'flex', flexDirection: 'column' }">
        <div :style="{ fontSize: '34px', fontWeight: '600', color: '#101d21' }">Videre</div>
        <div :style="{ fontSize: '22px', color: '#49585d' }">oční a estetické centrum</div>
      </div>
    </div>

    <div :style="{ display: 'flex', flexDirection: 'column' }">
      <div :style="{ fontSize: '68px', fontWeight: '600', color: '#101d21', lineHeight: '1.1' }">
        {{ title || 'Oční klinika Videre' }}
      </div>
      <div :style="{ fontSize: '30px', color: '#49585d', lineHeight: '1.4', marginTop: '20px', maxWidth: '900px' }">
        {{ description || 'Ordinace Zárubova, Praha 4 a Čumpelíkova, Praha 8' }}
      </div>
    </div>

    <div :style="{ fontSize: '24px', color: '#101d21' }">videre.cz</div>
  </div>
</template>
