<script setup>
import { onMounted } from 'vue'
import BaseButton from '../components/base/BaseButton.vue'

onMounted(() => {
  document.title = 'Página no encontrada | PSIMED'
  document.querySelector('meta[name="robots"]')?.setAttribute('content', 'noindex, follow')
})
</script>

<template>
  <main class="grid min-h-screen place-items-center bg-cream px-5 text-center">
    <div>
      <p class="text-xs font-semibold uppercase tracking-[0.2em] text-forest-800">Error 404</p>
      <h1 class="mt-4 font-display text-6xl font-semibold text-forest-950">Esta página no está disponible</h1>
      <p class="mx-auto mt-5 max-w-lg leading-7 text-muted">Puede que el enlace haya cambiado o que la página ya no exista.</p>
      <BaseButton href="/" class="mt-8">Volver al inicio</BaseButton>
    </div>
  </main>
</template>
