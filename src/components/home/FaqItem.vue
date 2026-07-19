<script setup>
import { Plus } from '@lucide/vue'

defineProps({ item: { type: Object, required: true }, open: { type: Boolean, default: false } })
defineEmits(['toggle'])
</script>

<template>
  <div class="border-b border-forest-900/12 last:border-b-0">
    <h3>
      <button class="flex w-full items-center justify-between gap-6 py-6 text-left font-display text-xl font-semibold text-forest-950 sm:text-2xl" type="button" :aria-expanded="open" :aria-controls="`faq-panel-${item.id}`" @click="$emit('toggle')">
        {{ item.question }}
        <span class="grid size-9 shrink-0 place-items-center rounded-full bg-sage-100 text-forest-900">
          <Plus :size="18" class="transition duration-300" :class="open && 'rotate-45'" aria-hidden="true" />
        </span>
      </button>
    </h3>
    <Transition name="accordion">
      <div v-show="open" :id="`faq-panel-${item.id}`" class="grid overflow-hidden" role="region">
        <p class="max-w-3xl pb-7 pr-12 leading-7 text-muted">{{ item.answer }}</p>
      </div>
    </Transition>
  </div>
</template>

<style scoped>
.accordion-enter-active, .accordion-leave-active { transition: opacity 220ms ease; }
.accordion-enter-from, .accordion-leave-to { opacity: 0; }
</style>
