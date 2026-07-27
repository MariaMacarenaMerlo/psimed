<script setup>
import ContainerLayout from "../base/ContainerLayout.vue";
import SectionHeading from "../base/SectionHeading.vue";
import ServiceCard from "./ServiceCard.vue";
import { services } from "../../data/services";
</script>

<template>
  <section
    id="areas"
    class="section-space bg-cream"
    aria-labelledby="areas-title"
  >
    <ContainerLayout>
      <div v-reveal class="grid items-end gap-8 lg:grid-cols-[1fr_.72fr]">
        <SectionHeading
          eyebrow="Centro de salud mental en Mar del Plata"
          title="Psicología, psiquiatría y psicopedagogía"
          heading-id="areas-title"
        />
        <p class="max-w-xl text-base leading-8 text-muted lg:justify-self-end">
          En nuestro centro de Mar del Plata reunimos distintas especialidades
          para comprender cada consulta de forma integral y orientar el
          acompañamiento más adecuado.
        </p>
      </div>
      <div class="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <ServiceCard
          v-for="service in services"
          :key="service.id"
          v-reveal
          :service="service"
        />
      </div>
    </ContainerLayout>
  </section>
</template>
