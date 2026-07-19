<script setup>
import { ArrowRight, UsersRound } from '@lucide/vue'
import BaseButton from '../base/BaseButton.vue'
import ContainerLayout from '../base/ContainerLayout.vue'
import { siteConfig } from '../../config/site'
</script>

<template>
  <section class="bg-sage-100 py-16 sm:py-24" aria-labelledby="minors-title">
    <ContainerLayout>
      <div v-reveal class="grid gap-9 rounded-[2rem] border border-forest-900/10 bg-cream p-7 sm:p-10 lg:grid-cols-[auto_1fr_auto] lg:items-center lg:p-12">
        <div class="grid size-16 place-items-center rounded-2xl bg-forest-900 text-lime">
          <UsersRound :size="29" :stroke-width="1.6" aria-hidden="true" />
        </div>
        <div>
          <p class="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-forest-800">Atención para menores</p>
          <h2 id="minors-title" class="font-display text-3xl font-semibold text-forest-950 sm:text-4xl">El primer encuentro es con los adultos responsables</h2>
          <p class="mt-4 max-w-3xl leading-7 text-muted">Cuando el paciente es menor de edad, la entrevista de admisión será realizada inicialmente con sus padres o adultos responsables.</p>
        </div>
        <BaseButton :href="siteConfig.whatsappHref" external variant="outline" class="w-fit">Consultar <ArrowRight :size="17" aria-hidden="true" /></BaseButton>
      </div>
    </ContainerLayout>
  </section>
</template>
