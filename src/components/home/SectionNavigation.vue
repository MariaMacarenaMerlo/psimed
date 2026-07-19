<script setup>
import { ArrowDownRight } from '@lucide/vue'
import ContainerLayout from '../base/ContainerLayout.vue'
import { navigationItems } from '../../config/navigation'
</script>

<template>
  <nav class="border-b border-forest-900/10 bg-sage-50 py-5 sm:py-7" aria-label="Accesos a las secciones">
    <ContainerLayout>
      <ul class="grid gap-3 lg:grid-cols-5">
        <li v-for="item in navigationItems" :key="item.href">
          <a
            :href="item.href"
            class="group flex min-h-16 w-full items-center justify-between gap-4 rounded-2xl border border-forest-900/10 bg-white px-5 py-4 text-sm font-semibold text-forest-900 transition duration-300 hover:-translate-y-0.5 hover:border-forest-900/20 hover:shadow-[0_16px_40px_rgba(20,59,50,0.08)] lg:min-h-24 lg:flex-col lg:items-start"
          >
            <span>{{ item.label }}</span>
            <ArrowDownRight
              :size="18"
              class="shrink-0 text-forest-800/55 transition duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5 group-hover:text-forest-800"
              aria-hidden="true"
            />
          </a>
        </li>
      </ul>
    </ContainerLayout>
  </nav>
</template>
