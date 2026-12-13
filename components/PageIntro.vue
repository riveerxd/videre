<script setup lang="ts">
defineProps<{ title: string; crumbs?: { label: string; href: string }[] }>()
</script>

<template>
  <header class="wrap pb-8 pt-10 sm:pt-14">
    <nav v-if="crumbs?.length" aria-label="Drobečková navigace" class="mb-1 text-[0.9rem] text-muted">
      <ol class="flex flex-wrap items-center gap-1">
        <li v-for="crumb in crumbs" :key="crumb.href" class="flex items-center gap-1">
          <NuxtLink :to="crumb.href" class="inline-flex min-h-[44px] items-center hover:text-accent hover:underline">{{ crumb.label }}</NuxtLink>
          <span aria-hidden="true">/</span>
        </li>
      </ol>
    </nav>
    <h1 class="text-[2rem] font-semibold leading-tight sm:text-[2.6rem]">{{ title }}</h1>
    <div v-if="$slots.default" class="mt-4 max-w-[42rem] text-[1.05rem] text-muted">
      <slot />
    </div>
  </header>
</template>
