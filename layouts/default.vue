<template>
  <div class="flex min-h-screen flex-col">
    <SiteHeader />
    <HolidayPopup />
    <main id="obsah" tabindex="-1" class="flex-1 outline-none">
      <slot />
    </main>
    <SiteFooter />
  </div>
</template>
