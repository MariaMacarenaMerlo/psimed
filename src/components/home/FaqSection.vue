<script setup>
import { ref } from 'vue'
import ContainerLayout from '../base/ContainerLayout.vue'
import SectionHeading from '../base/SectionHeading.vue'
import FaqItem from './FaqItem.vue'
import { faqs } from '../../data/faqs'

const openItem = ref(faqs[0]?.id ?? null)
const toggle = (id) => { openItem.value = openItem.value === id ? null : id }
</script>

<template>
  <section id="preguntas" class="section-space bg-sage-50" aria-labelledby="faq-title">
    <ContainerLayout>
      <div class="grid gap-12 lg:grid-cols-[.68fr_1fr] lg:gap-20">
        <div v-reveal>
          <SectionHeading eyebrow="Preguntas frecuentes" title="Información clara antes de comenzar" description="Si tenés otra consulta, nuestro equipo está disponible para orientarte." heading-id="faq-title" />
        </div>
        <div v-reveal class="rounded-[1.75rem] border border-forest-900/10 bg-white px-6 sm:px-8">
          <FaqItem v-for="item in faqs" :key="item.id" :item="item" :open="openItem === item.id" @toggle="toggle(item.id)" />
        </div>
      </div>
    </ContainerLayout>
  </section>
</template>
