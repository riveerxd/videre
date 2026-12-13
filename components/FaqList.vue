<script setup lang="ts">
import { ChevronRight } from 'lucide-vue-next'
import { faqById } from '~/lib/faq'

const props = defineProps<{ ids: string[]; title?: string }>()
const items = faqById(props.ids)

useHead({
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: items.map(f => ({
          '@type': 'Question',
          name: f.question,
          acceptedAnswer: { '@type': 'Answer', text: f.answer },
        })),
      }),
    },
  ],
})
</script>

<template>
  <section aria-labelledby="dotazy">
    <h2 id="dotazy" class="text-[1.8rem] font-bold">{{ title ?? 'Časté dotazy' }}</h2>
    <div class="mt-5 grid gap-5 md:grid-cols-2">
      <article v-for="faq in items" :id="faq.id" :key="faq.id" class="panel flex flex-col p-5 sm:p-6">
        <h3 class="text-[1.15rem] font-bold leading-snug">{{ faq.question }}</h3>
        <p class="mt-2 text-muted">{{ faq.answer }}</p>
        <NuxtLink
          v-if="faq.href"
          :to="faq.href"
          class="mt-auto inline-flex min-h-[44px] items-center gap-1 pt-2 font-medium text-accent hover:underline"
        >
          {{ faq.linkLabel }}<ChevronRight class="h-4 w-4" aria-hidden="true" />
        </NuxtLink>
      </article>
    </div>
  </section>
</template>
