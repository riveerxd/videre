<script setup lang="ts">
import { Sheet, SheetContent, SheetTitle, SheetTrigger, SheetDescription } from '~/components/ui/sheet'
import { ChevronDown, Menu, Phone } from 'lucide-vue-next'

interface NavLink {
  label: string
  href: string
}
interface NavGroup {
  label: string
  links: NavLink[]
}
type NavItem = NavLink | NavGroup

const nav: NavItem[] = [
  {
    label: 'Ordinace',
    links: [
      { label: 'Zárubova, Praha 4', href: '/ordinace/zarubova' },
      { label: 'Čumpelíkova, Praha 8', href: '/ordinace/cumpelikova' },
    ],
  },
  {
    label: 'Služby',
    links: [
      { label: 'Oční vyšetření a diagnostika', href: '/sluzby' },
      { label: 'Optika', href: '/sluzby/optika' },
      { label: 'Estetická medicína', href: '/sluzby/esteticka-medicina' },
    ],
  },
  { label: 'Ceník', href: '/cenik' },
  { label: 'Lékaři', href: '/nas-tym' },
  { label: 'Partneři', href: '/partneri' },
]

const isGroup = (item: NavItem): item is NavGroup => 'links' in item

const route = useRoute()
const openGroup = ref<string | null>(null)
const mobileOpen = ref(false)
const navRoot = ref<HTMLElement | null>(null)

const groupActive = (group: NavGroup) => group.links.some(l => route.path === l.href)

const toggle = (label: string) => {
  openGroup.value = openGroup.value === label ? null : label
}

const onKeydown = (e: KeyboardEvent) => {
  if (e.key === 'Escape' && openGroup.value) {
    const label = openGroup.value
    openGroup.value = null
    navRoot.value?.querySelector<HTMLButtonElement>(`[data-group="${label}"]`)?.focus()
  }
}

const onPointerDown = (e: PointerEvent) => {
  if (openGroup.value && navRoot.value && !navRoot.value.contains(e.target as Node)) openGroup.value = null
}

const onFocusOut = (e: FocusEvent) => {
  if (navRoot.value && !navRoot.value.contains(e.relatedTarget as Node)) openGroup.value = null
}

watch(() => route.fullPath, () => {
  openGroup.value = null
  mobileOpen.value = false
})

onMounted(() => {
  document.addEventListener('keydown', onKeydown)
  document.addEventListener('pointerdown', onPointerDown)
})
onBeforeUnmount(() => {
  document.removeEventListener('keydown', onKeydown)
  document.removeEventListener('pointerdown', onPointerDown)
})
</script>

<template>
  <header class="sticky top-0 z-40 border-b border-line bg-surface">
    <a
      href="#obsah"
      class="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-control focus:bg-ink focus:px-4 focus:py-3 focus:text-white"
    >Přejít na obsah</a>

    <div class="wrap flex h-[4.5rem] items-center justify-between gap-4">
      <NuxtLink to="/" class="flex min-h-[48px] items-center gap-3" aria-label="Oční klinika Videre, úvodní stránka">
        <NuxtImg src="/logo.png" alt="" width="80" height="54" class="h-9 w-auto" format="webp" loading="eager" />
        <span class="leading-tight">
          <span class="block text-[1.15rem] font-semibold">Videre</span>
          <span class="block text-[0.75rem] text-muted">oční a estetické centrum</span>
        </span>
      </NuxtLink>

      <nav ref="navRoot" aria-label="Hlavní navigace" class="hidden lg:block" @focusout="onFocusOut">
        <ul class="flex items-center gap-1">
          <li v-for="item in nav" :key="item.label" class="relative">
            <template v-if="isGroup(item)">
              <button
                type="button"
                :data-group="item.label"
                class="flex min-h-[48px] items-center gap-1 rounded-control px-3 transition-colors duration-150 hover:text-accent"
                :class="groupActive(item) ? 'font-medium text-accent' : ''"
                :aria-expanded="openGroup === item.label"
                :aria-controls="`menu-${item.label}`"
                @click="toggle(item.label)"
              >
                {{ item.label }}
                <ChevronDown
                  class="h-4 w-4 transition-transform duration-200"
                  :class="openGroup === item.label ? 'rotate-180' : ''"
                  aria-hidden="true"
                />
              </button>
              <Transition
                enter-active-class="transition duration-200 [transition-timing-function:var(--ease-out)]"
                enter-from-class="opacity-0 -translate-y-1"
                leave-active-class="transition duration-150 [transition-timing-function:var(--ease-in)]"
                leave-to-class="opacity-0 -translate-y-1"
              >
                <ul
                  v-show="openGroup === item.label"
                  :id="`menu-${item.label}`"
                  class="panel absolute left-0 top-full mt-1 min-w-[17rem] p-2 shadow-[0_2px_4px_rgb(16_29_33/0.08),0_12px_32px_rgb(16_29_33/0.10)]"
                >
                  <li v-for="link in item.links" :key="link.href">
                    <NuxtLink
                      :to="link.href"
                      class="flex min-h-[44px] items-center rounded-control px-3 transition-colors duration-150 hover:bg-tint"
                      active-class="font-medium text-accent"
                    >
                      {{ link.label }}
                    </NuxtLink>
                  </li>
                </ul>
              </Transition>
            </template>
            <NuxtLink
              v-else
              :to="item.href"
              class="flex min-h-[48px] items-center rounded-control px-3 transition-colors duration-150 hover:text-accent"
              active-class="font-medium text-accent"
            >
              {{ item.label }}
            </NuxtLink>
          </li>
        </ul>
      </nav>

      <div class="flex items-center gap-2">
        <NuxtLink to="/#ordinace" class="btn-primary hidden sm:inline-flex"><Phone class="h-4 w-4" aria-hidden="true" />Objednat se</NuxtLink>

        <Sheet v-model:open="mobileOpen">
          <SheetTrigger as-child>
            <button
              type="button"
              class="flex h-12 w-12 items-center justify-center rounded-control border border-line lg:hidden"
              aria-label="Otevřít menu"
            >
              <Menu class="h-6 w-6" aria-hidden="true" />
            </button>
          </SheetTrigger>
          <SheetContent side="right" class="w-[min(22rem,90vw)] overflow-y-auto bg-surface p-6">
            <SheetTitle class="text-[1.1rem] font-semibold">Menu</SheetTitle>
            <SheetDescription class="sr-only">Odkazy na stránky webu Videre</SheetDescription>
            <nav aria-label="Mobilní navigace" class="mt-4">
              <ul class="space-y-4">
                <li v-for="item in nav" :key="item.label">
                  <template v-if="isGroup(item)">
                    <p class="px-3 text-[0.85rem] text-muted">{{ item.label }}</p>
                    <ul>
                      <li v-for="link in item.links" :key="link.href">
                        <NuxtLink
                          :to="link.href"
                          class="flex min-h-[48px] items-center rounded-control px-3 hover:bg-tint"
                          active-class="font-medium text-accent"
                        >{{ link.label }}</NuxtLink>
                      </li>
                    </ul>
                  </template>
                  <NuxtLink
                    v-else
                    :to="item.href"
                    class="flex min-h-[48px] items-center rounded-control px-3 hover:bg-tint"
                    active-class="font-medium text-accent"
                  >{{ item.label }}</NuxtLink>
                </li>
              </ul>
              <NuxtLink to="/#ordinace" class="btn-primary mt-6 w-full"><Phone class="h-4 w-4" aria-hidden="true" />Objednat se</NuxtLink>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </div>
  </header>
</template>
