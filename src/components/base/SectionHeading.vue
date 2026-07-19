<script setup>
defineProps({
  eyebrow: { type: String, default: '' },
  title: { type: String, required: true },
  description: { type: String, default: '' },
  align: { type: String, default: 'left' },
  light: { type: Boolean, default: false },
  headingTag: { type: String, default: 'h2' },
  headingId: { type: String, default: '' },
})
</script>

<template>
  <div :class="['max-w-3xl', align === 'center' && 'mx-auto text-center']">
    <p v-if="eyebrow" :class="['mb-4 text-xs font-semibold uppercase tracking-[0.24em]', light ? 'text-lime' : 'text-forest-800']">
      {{ eyebrow }}
    </p>
    <component :is="headingTag" :id="headingId || undefined" :class="['font-display text-4xl font-semibold leading-[1.02] tracking-[-0.02em] sm:text-5xl lg:text-6xl', light ? 'text-white' : 'text-forest-950']">
      {{ title }}
    </component>
    <p v-if="description" :class="['mt-6 text-base leading-8 sm:text-lg', light ? 'text-white/70' : 'text-muted']">
      {{ description }}
    </p>
  </div>
</template>
