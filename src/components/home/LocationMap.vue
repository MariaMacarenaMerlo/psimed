<script setup>
import { ArrowUpRight, MapPin } from '@lucide/vue'
import { siteConfig } from '../../config/site'
</script>

<template>
  <div class="relative min-h-80 overflow-hidden rounded-[2rem] bg-sage-100">
    <div class="absolute inset-0 opacity-50" aria-hidden="true" style="background-image: linear-gradient(#143b3212 1px, transparent 1px), linear-gradient(90deg, #143b3212 1px, transparent 1px); background-size: 38px 38px; transform: rotate(-8deg) scale(1.2);" />
    <div class="absolute left-[20%] top-[48%] h-1 w-[70%] -rotate-12 rounded-full bg-forest-900/10" aria-hidden="true" />
    <div class="absolute left-[48%] top-[12%] h-[76%] w-1 rotate-[22deg] rounded-full bg-forest-900/10" aria-hidden="true" />
    <div class="absolute inset-0 grid place-items-center">
      <div class="text-center">
        <span class="mx-auto grid size-16 place-items-center rounded-full bg-forest-900 text-lime shadow-xl"><MapPin :size="28" aria-hidden="true" /></span>
        <p class="mt-4 font-display text-2xl font-semibold text-forest-950">{{ siteConfig.address }}</p>
        <p class="mt-1 text-sm text-muted">Buenos Aires, Argentina</p>
      </div>
    </div>
    <a :href="siteConfig.mapsHref" target="_blank" rel="noopener noreferrer" class="absolute bottom-5 right-5 inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-4 text-sm font-semibold text-forest-900 shadow-sm transition hover:-translate-y-0.5">
      Abrir mapa <ArrowUpRight :size="16" aria-hidden="true" />
    </a>
  </div>
</template>
