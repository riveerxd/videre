<script setup lang="ts">
defineProps<{ title: string; crumbs?: { label: string; href: string }[] }>()
</script>

<template>
  <header class="mb-10 bg-tint">
    <div class="wrap pb-10 pt-8 sm:pb-12 sm:pt-10">
    <nav v-if="crumbs?.length" aria-label="Drobečková navigace" class="mb-1 text-[0.9rem] text-muted">
      <ol class="flex flex-wrap items-center gap-1">
        <li v-for="crumb in crumbs" :key="crumb.href" class="flex items-center gap-1">
          <NuxtLink :to="crumb.href" class="inline-flex min-h-[44px] min-w-[44px] items-center hover:text-accent hover:underline">{{ crumb.label }}</NuxtLink>
          <span aria-hidden="true">/</span>
        </li>
      </ol>
    </nav>
    <h1 class="text-[2.2rem] font-bold leading-[1.1] tracking-[-0.01em] sm:text-[3rem]">{{ title }}</h1>
    <div v-if="$slots.default" class="mt-4 max-w-[42rem] text-[1.05rem] text-muted">
      <slot />
    </div>
    </div>
  </header>
</template>
