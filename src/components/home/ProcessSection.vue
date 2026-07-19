<script setup>
import ContainerLayout from "../base/ContainerLayout.vue";
import SectionHeading from "../base/SectionHeading.vue";
import ProcessStep from "./ProcessStep.vue";
import { processSteps } from "../../data/processSteps";
</script>

<template>
  <section
    id="proceso"
    class="section-space relative overflow-hidden bg-forest-950"
    aria-labelledby="process-title"
  >
    <div
      class="absolute -right-40 -top-40 size-[34rem] rounded-full bg-forest-800/60 blur-3xl"
      aria-hidden="true"
    />
    <ContainerLayout class="relative">
      <div v-reveal class="grid gap-8 lg:grid-cols-[1fr_.8fr] lg:items-end">
        <SectionHeading
          eyebrow="Cómo trabajamos"
          title="Una orientación clara desde el comienzo"
          description="Nuestro proceso de admisión nos ayuda a orientarte con responsabilidad."
          heading-id="process-title"
          light
        />
        <p
          class="border-l border-lime/50 pl-6 leading-7 text-white/55 lg:justify-self-end lg:max-w-md"
        >
          Cada recorrido es único. Estos pasos nos permiten escuchar primero y
          definir juntos el camino más apropiado.
        </p>
      </div>
      <ol v-reveal class="mt-16 grid lg:grid-cols-4 lg:gap-5">
        <ProcessStep
          v-for="(step, index) in processSteps"
          :key="step.id"
          :step="step"
          :is-last="index === processSteps.length - 1"
        />
      </ol>
    </ContainerLayout>
  </section>
</template>
