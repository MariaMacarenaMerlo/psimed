<script setup>
import { ArrowUpRight } from '@lucide/vue'
import ContainerLayout from '../base/ContainerLayout.vue'
import { navigationItems } from '../../config/navigation'
import { siteConfig } from '../../config/site'
</script>

<template>
  <footer class="bg-forest-950 py-14 text-white sm:py-20">
    <ContainerLayout>
      <div class="grid gap-12 border-b border-white/10 pb-12 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <a href="#inicio" class="font-display text-4xl font-semibold tracking-[0.08em]">PSIMED</a>
          <p class="mt-5 max-w-sm leading-7 text-white/60">Centro de psicología, psiquiatría y psicopedagogía en Mar del Plata.</p>
        </div>
        <div>
          <p class="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-lime">Explorar</p>
          <nav class="flex flex-col gap-3" aria-label="Navegación secundaria">
            <a v-for="item in navigationItems" :key="item.href" :href="item.href" class="w-fit text-sm text-white/65 transition hover:text-white">{{ item.label }}</a>
          </nav>
        </div>
        <div>
          <p class="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-lime">Contacto</p>
          <address class="flex flex-col gap-3 text-sm not-italic text-white/65">
            <span>{{ siteConfig.address }}</span>
            <span>{{ siteConfig.schedule }}</span>
            <a :href="`mailto:${siteConfig.email}`" class="w-fit hover:text-white">{{ siteConfig.email }}</a>
            <a :href="siteConfig.whatsappHref" target="_blank" rel="noopener noreferrer" class="w-fit hover:text-white">Solicitar turno por WhatsApp</a>
          </address>
        </div>
      </div>
      <div class="flex flex-col gap-5 pt-8 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between">
        <p>© {{ new Date().getFullYear() }} PSIMED. Todos los derechos reservados.</p>
        <div class="flex items-center gap-5">
          <span>Privacidad</span>
          <a href="#inicio" class="inline-flex items-center gap-1 hover:text-white">Volver arriba <ArrowUpRight :size="14" aria-hidden="true" /></a>
        </div>
      </div>
    </ContainerLayout>
  </footer>
</template>
