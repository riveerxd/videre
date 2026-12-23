<script setup lang="ts">
import type { NuxtError } from '#app'
import { offices, telHref } from '~/lib/clinic'

const props = defineProps<{ error: NuxtError }>()
const notFound = computed(() => props.error?.statusCode === 404)

useHead({
  title: notFound.value ? 'Stránka nenalezena | Oční klinika Videre' : 'Chyba stránky | Oční klinika Videre',
  meta: [{ name: 'robots', content: 'noindex' }],
})

const retry = () => clearError({ redirect: useRoute().fullPath })
</script>

<template>
  <NuxtLayout>
    <div class="wrap py-16 sm:py-24">
      <p class="num text-[0.95rem] text-muted">Chyba {{ error?.statusCode ?? 500 }}</p>
      <h1 class="mt-2 text-[2rem] font-semibold leading-tight sm:text-[2.6rem]">
        {{ notFound ? 'Tahle stránka neexistuje' : 'Stránku se nepodařilo načíst' }}
      </h1>
      <p class="mt-4 max-w-[38rem] text-[1.05rem] text-muted">
        <template v-if="notFound">Odkaz je asi starý nebo v adrese chybí písmeno. Telefony a ordinační hodiny najdete na úvodní stránce.</template>
        <template v-else>Chyba je na naší straně. Zkuste stránku načíst znovu. Když to nepomůže, zavolejte nám.</template>
      </p>
      <div class="mt-8 flex flex-wrap gap-3">
        <NuxtLink v-if="notFound" to="/" class="btn-primary" @click="clearError()">Na úvodní stránku</NuxtLink>
        <button v-else type="button" class="btn-primary" @click="retry">Načíst znovu</button>
        <a v-for="office in offices" :key="office.slug" :href="telHref(office.phone)" class="btn-secondary num">
          {{ office.city }}: {{ office.phone }}
        </a>
      </div>
    </div>
  </NuxtLayout>
</template>
