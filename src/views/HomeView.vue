<script setup>
import { onMounted } from 'vue'
import HeroSection from '../components/home/HeroSection.vue'
import SectionNavigation from '../components/home/SectionNavigation.vue'
import ServicesSection from '../components/home/ServicesSection.vue'
import ProcessSection from '../components/home/ProcessSection.vue'
import MinorsSection from '../components/home/MinorsSection.vue'
import InsuranceSection from '../components/home/InsuranceSection.vue'
import FaqSection from '../components/home/FaqSection.vue'
import ContactSection from '../components/home/ContactSection.vue'

onMounted(() => {
  document.title = 'PSIMED | Centro de Salud Mental en Mar del Plata'
})
</script>

<template>
  <main id="contenido">
    <HeroSection />
    <SectionNavigation />
    <ServicesSection />
    <ProcessSection />
    <MinorsSection />
    <InsuranceSection />
    <FaqSection />
    <ContactSection />
  </main>
</template>
