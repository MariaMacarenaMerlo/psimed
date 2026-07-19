<script setup>
import { Check } from '@lucide/vue'

defineProps({ step: { type: Object, required: true }, isLast: { type: Boolean, default: false } })
</script>

<template>
  <li class="relative grid gap-5 pb-10 pl-16 last:pb-0 lg:block lg:pb-0 lg:pl-0">
    <div v-if="!isLast" class="absolute bottom-0 left-[1.35rem] top-11 w-px bg-white/15 lg:bottom-auto lg:left-[2.75rem] lg:right-[-1.25rem] lg:top-[2.75rem] lg:h-px lg:w-auto" aria-hidden="true" />
    <span class="absolute left-0 top-0 z-10 grid size-11 place-items-center rounded-full border border-lime/45 bg-forest-950 font-semibold text-lime lg:relative lg:size-14">
      {{ String(step.id).padStart(2, '0') }}
    </span>
    <div class="lg:mt-8 lg:pr-8">
      <h3 class="font-display text-2xl font-semibold text-white sm:text-3xl">{{ step.title }}</h3>
      <p class="mt-4 text-sm leading-7 text-white/62 sm:text-base">{{ step.description }}</p>
      <ul v-if="step.options" class="mt-5 flex flex-wrap gap-2">
        <li v-for="option in step.options" :key="option" class="inline-flex items-center gap-1.5 rounded-full bg-white/8 px-3 py-2 text-xs text-white/80">
          <Check :size="13" class="text-lime" aria-hidden="true" /> {{ option }}
        </li>
      </ul>
    </div>
  </li>
</template>
