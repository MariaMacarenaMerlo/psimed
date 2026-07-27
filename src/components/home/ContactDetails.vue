<script setup>
import { Clock3, MapPin, MessageCircle, Mail } from "@lucide/vue";
import BaseButton from "../base/BaseButton.vue";
import { siteConfig } from "../../config/site";

const details = [
  { label: "Ubicación", value: siteConfig.address, icon: MapPin },
  { label: "Horarios", value: siteConfig.schedule, icon: Clock3 },
  { label: "Email", value: siteConfig.email, icon: Mail },
];
</script>

<template>
  <div>
    <p class="text-xs font-semibold uppercase tracking-[0.22em] text-lime">
      Contacto
    </p>
    <h2
      id="contact-title"
      class="mt-5 max-w-xl font-display text-5xl font-semibold leading-[1.02] tracking-[-0.02em] text-white sm:text-6xl"
    >
      Estamos para orientarte
    </h2>
    <p class="mt-6 max-w-xl text-base leading-8 text-white/65 sm:text-lg">
      Si buscás atención de salud mental en Mar del Plata, escribinos. Nuestro
      equipo te orientará para encontrar la especialidad y el profesional
      adecuados.
    </p>

    <dl class="mt-10 grid gap-5 sm:grid-cols-2">
      <div v-for="detail in details" :key="detail.label" class="flex gap-4">
        <span
          class="grid size-11 shrink-0 place-items-center rounded-full bg-white/8 text-lime"
          ><component :is="detail.icon" :size="19" aria-hidden="true"
        /></span>
        <div>
          <dt class="text-xs uppercase tracking-[0.13em] text-white/42">
            {{ detail.label }}
          </dt>
          <dd class="mt-1 text-sm leading-6 text-white/80">
            {{ detail.value }}
          </dd>
        </div>
      </div>
    </dl>

    <BaseButton :href="siteConfig.whatsappHref" external class="mt-10">
      <MessageCircle :size="18" aria-hidden="true" /> Solicitar turno
    </BaseButton>
  </div>
</template>
