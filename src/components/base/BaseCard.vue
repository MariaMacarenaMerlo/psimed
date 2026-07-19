<script setup>
defineProps({
  interactive: { type: Boolean, default: false },
  tone: { type: String, default: 'white' },
})
</script>

<template>
  <article
    class="rounded-[1.75rem] border p-7 transition duration-500 sm:p-8"
    :class="[
      tone === 'white' ? 'border-forest-900/8 bg-white' : 'border-white/12 bg-white/6',
      interactive && 'hover:-translate-y-1 hover:border-forest-900/20 hover:shadow-[0_24px_60px_rgba(20,59,50,0.09)]',
    ]"
  >
    <slot />
  </article>
</template>
