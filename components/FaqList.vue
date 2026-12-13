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
  <section aria-labelledby="dotazy" class="grid gap-6 lg:grid-cols-[18rem_1fr] lg:gap-14">
    <div>
      <h2 id="dotazy" class="text-[1.8rem] font-bold lg:sticky lg:top-28">{{ title ?? 'Časté dotazy' }}</h2>
    </div>
    <dl class="border-t-2 border-accent">
      <div v-for="faq in items" :id="faq.id" :key="faq.id" class="reveal scroll-mt-28 border-b border-line py-6">
        <dt class="text-[1.2rem] font-bold leading-snug">{{ faq.question }}</dt>
        <dd class="mt-2 max-w-[65ch] text-muted">
          {{ faq.answer }}
          <NuxtLink
            v-if="faq.href"
            :to="faq.href"
            class="group mt-1 flex min-h-[44px] w-fit items-center gap-1 font-medium text-accent hover:underline"
          >
            {{ faq.linkLabel }}<ChevronRight class="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" aria-hidden="true" />
          </NuxtLink>
        </dd>
      </div>
    </dl>
  </section>
</template>
