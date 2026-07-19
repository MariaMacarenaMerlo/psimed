<script setup>
import ContainerLayout from "../base/ContainerLayout.vue";
import ContactDetails from "./ContactDetails.vue";
import LocationMap from "./LocationMap.vue";
</script>

<template>
  <section
    id="contacto"
    class="section-space bg-forest-900"
    aria-labelledby="contact-title"
  >
    <ContainerLayout>
      <div
        class="grid gap-12 lg:grid-cols-[.9fr_1.1fr] lg:items-center lg:gap-16"
      >
        <div v-reveal><ContactDetails /></div>
        <div v-reveal><LocationMap /></div>
      </div>
    </ContainerLayout>
  </section>
</template>
