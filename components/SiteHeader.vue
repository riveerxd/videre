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

let openedByHover = false
let hoverTimer: ReturnType<typeof setTimeout> | undefined

const toggle = (label: string) => {
  if (openGroup.value === label && openedByHover) {
    openedByHover = false
    return
  }
  openedByHover = false
  openGroup.value = openGroup.value === label ? null : label
}

// desktop dropdowns open on hover intent
const onEnter = (label: string, e: PointerEvent) => {
  if (e.pointerType !== 'mouse') return
  clearTimeout(hoverTimer)
  hoverTimer = setTimeout(() => {
    if (openGroup.value !== label) openedByHover = true
    openGroup.value = label
  }, openGroup.value ? 0 : 90)
}

const onLeave = (e: PointerEvent) => {
  if (e.pointerType !== 'mouse') return
  clearTimeout(hoverTimer)
  hoverTimer = setTimeout(() => (openGroup.value = null), 220)
}

const menuLinks = (label: string) =>
  [...(navRoot.value?.querySelectorAll<HTMLAnchorElement>(`#menu-${label} a`) ?? [])]

const openAndFocus = async (label: string, last = false) => {
  openGroup.value = label
  await nextTick()
  const links = menuLinks(label)
  links[last ? links.length - 1 : 0]?.focus()
}

const onMenuKey = (label: string, e: KeyboardEvent) => {
  const links = menuLinks(label)
  const i = links.indexOf(document.activeElement as HTMLAnchorElement)
  const go = (n: number) => { e.preventDefault(); links[(n + links.length) % links.length]?.focus() }
  if (e.key === 'ArrowDown') go(i + 1)
  else if (e.key === 'ArrowUp') go(i - 1)
  else if (e.key === 'Home') go(0)
  else if (e.key === 'End') go(links.length - 1)
}

// swipe right closes the phone menu
const swipe = { x: 0, y: 0, dx: 0, t: 0, id: -1, state: 'idle' as 'idle' | 'pending' | 'drag' }

const onSheetDown = (e: PointerEvent) => {
  if (e.pointerType === 'mouse') return
  Object.assign(swipe, { x: e.clientX, y: e.clientY, dx: 0, t: e.timeStamp, id: e.pointerId, state: 'pending' })
}

const onSheetMove = (e: PointerEvent) => {
  if (swipe.state === 'idle' || e.pointerId !== swipe.id) return
  const el = e.currentTarget as HTMLElement
  const dx = e.clientX - swipe.x
  const dy = e.clientY - swipe.y
  if (swipe.state === 'pending') {
    if (Math.hypot(dx, dy) < 8) return
    if (Math.abs(dy) > Math.abs(dx) || dx < 0) { swipe.state = 'idle'; return }
    swipe.state = 'drag'
    try { el.setPointerCapture(e.pointerId) } catch {}
    el.style.transition = 'none'
  }
  swipe.dx = Math.max(0, dx)
  el.style.transform = `translateX(${swipe.dx}px)`
}

const onSheetUp = (e: PointerEvent) => {
  if (swipe.state !== 'drag' || e.pointerId !== swipe.id) { swipe.state = 'idle'; return }
  swipe.state = 'idle'
  const el = e.currentTarget as HTMLElement
  const speed = swipe.dx / Math.max(1, e.timeStamp - swipe.t)
  if (swipe.dx > el.offsetWidth * 0.3 || speed > 0.5) {
    mobileOpen.value = false
    return
  }
  el.style.transition = 'transform 250ms var(--ease-out)'
  el.style.transform = ''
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

    <div class="wrap flex h-16 items-center justify-between gap-4">
      <NuxtLink to="/" class="flex min-h-[48px] items-center gap-3">
        <NuxtImg src="/logo.png" alt="" width="80" height="54" class="h-8 w-auto" format="webp" loading="eager" />
        <span class="leading-tight">
          <span class="block text-[1.1rem] font-semibold">Videre</span>
          <span class="block whitespace-nowrap text-[0.75rem] text-muted">oční a estetické centrum</span>
        </span>
      </NuxtLink>

      <nav ref="navRoot" aria-label="Hlavní navigace" class="hidden lg:block" @focusout="onFocusOut">
        <ul class="flex items-center gap-1">
          <li
            v-for="item in nav"
            :key="item.label"
            class="relative"
            @pointerenter="isGroup(item) && onEnter(item.label, $event)"
            @pointerleave="isGroup(item) && onLeave($event)"
          >
            <template v-if="isGroup(item)">
              <button
                type="button"
                :data-group="item.label"
                class="press flex min-h-[48px] items-center gap-1 rounded-control px-3 hover:text-accent active:bg-tint"
                :class="groupActive(item) ? 'font-medium text-accent' : ''"
                :aria-expanded="openGroup === item.label"
                :aria-controls="`menu-${item.label}`"
                @click="toggle(item.label)"
                @keydown.down.prevent="openAndFocus(item.label)"
                @keydown.up.prevent="openAndFocus(item.label, true)"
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
                enter-from-class="opacity-0 -translate-y-1 scale-[0.97]"
                leave-active-class="transition duration-150 [transition-timing-function:var(--ease-in)]"
                leave-to-class="opacity-0 -translate-y-1 scale-[0.97]"
              >
                <ul
                  v-show="openGroup === item.label"
                  :id="`menu-${item.label}`"
                  class="panel absolute left-0 top-full mt-1 min-w-[17rem] origin-top-left p-2 shadow-[0_2px_4px_rgb(16_29_33/0.08),0_12px_32px_rgb(16_29_33/0.10)]"
                >
                  <li v-for="link in item.links" :key="link.href" @keydown="onMenuKey(item.label, $event)">
                    <NuxtLink
                      :to="link.href"
                      class="flex min-h-[44px] items-center rounded-control px-3 transition-colors duration-150 hover:bg-tint active:bg-tint-strong"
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
              class="press flex min-h-[48px] items-center rounded-control px-3 hover:text-accent active:bg-tint"
              active-class="font-medium text-accent"
            >
              {{ item.label }}
            </NuxtLink>
          </li>
        </ul>
      </nav>

      <div class="flex items-center gap-2">
        <NuxtLink to="/#ordinace" class="btn-primary hidden whitespace-nowrap sm:inline-flex"><Phone class="h-4 w-4" aria-hidden="true" />Objednat se</NuxtLink>

        <Sheet v-model:open="mobileOpen">
          <SheetTrigger as-child>
            <button
              type="button"
              class="press flex h-12 w-12 items-center justify-center rounded-control border border-line active:bg-tint lg:hidden"
              aria-label="Otevřít menu"
            >
              <Menu class="h-6 w-6" aria-hidden="true" />
            </button>
          </SheetTrigger>
          <SheetContent
            side="right"
            class="w-[min(22rem,90vw)] touch-pan-y overflow-y-auto bg-surface p-6"
            @pointerdown="onSheetDown"
            @pointermove="onSheetMove"
            @pointerup="onSheetUp"
            @pointercancel="onSheetUp"
          >
            <SheetTitle class="sr-only">Menu</SheetTitle>
            <SheetDescription class="sr-only">Odkazy na stránky webu Videre</SheetDescription>
            <div class="-mx-6 -mt-3 border-b border-line px-6 pb-3 pr-16">
              <NuxtLink to="/" class="press flex min-h-[48px] w-fit items-center gap-3" @click="mobileOpen = false">
                <NuxtImg src="/logo.png" alt="" width="80" height="54" class="h-8 w-auto" format="webp" loading="eager" />
                <span class="leading-tight">
                  <span class="block text-[1.1rem] font-semibold">Videre</span>
                  <span class="block whitespace-nowrap text-[0.75rem] text-muted">oční a estetické centrum</span>
                </span>
              </NuxtLink>
            </div>
            <nav aria-label="Mobilní navigace" class="mt-4">
              <ul class="space-y-4">
                <li v-for="item in nav" :key="item.label">
                  <template v-if="isGroup(item)">
                    <p class="px-3 text-[0.85rem] text-muted">{{ item.label }}</p>
                    <ul>
                      <li v-for="link in item.links" :key="link.href">
                        <NuxtLink
                          :to="link.href"
                          class="press flex min-h-[48px] items-center rounded-control px-3 hover:bg-tint active:bg-tint-strong"
                    @click="mobileOpen = false"
                          active-class="font-medium text-accent"
                        >{{ link.label }}</NuxtLink>
                      </li>
                    </ul>
                  </template>
                  <NuxtLink
                    v-else
                    :to="item.href"
                    class="press flex min-h-[48px] items-center rounded-control px-3 hover:bg-tint active:bg-tint-strong"
                    @click="mobileOpen = false"
                    active-class="font-medium text-accent"
                  >{{ item.label }}</NuxtLink>
                </li>
              </ul>
              <NuxtLink to="/#ordinace" class="btn-primary mt-6 w-full" @click="mobileOpen = false"><Phone class="h-4 w-4" aria-hidden="true" />Objednat se</NuxtLink>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </div>
  </header>
</template>
