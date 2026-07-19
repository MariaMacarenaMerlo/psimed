<script setup>
import { ArrowUpRight } from '@lucide/vue'
import BaseCard from '../base/BaseCard.vue'

defineProps({ service: { type: Object, required: true } })
</script>

<template>
  <BaseCard interactive class="group h-full">
    <div class="mb-8 flex items-start justify-between">
      <span class="grid size-14 place-items-center rounded-2xl bg-sage-100 text-forest-800 transition duration-300 group-hover:bg-forest-900 group-hover:text-lime">
        <component :is="service.icon" :size="25" :stroke-width="1.7" aria-hidden="true" />
      </span>
      <ArrowUpRight :size="20" class="text-forest-900/25 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-forest-900" aria-hidden="true" />
    </div>
    <h3 class="font-display text-3xl font-semibold text-forest-950">{{ service.title }}</h3>
    <p class="mt-4 leading-7 text-muted">{{ service.description }}</p>
  </BaseCard>
</template>
