<script setup>
import { ArrowDown, ArrowRight } from "@lucide/vue";
import BaseButton from "../base/BaseButton.vue";
import ContainerLayout from "../base/ContainerLayout.vue";
import heroImage from "../../assets/images/hero-coast.webp";
import { siteConfig } from "../../config/site";
</script>

<template>
  <section
    id="inicio"
    class="relative isolate flex min-h-[720px] items-end overflow-hidden bg-forest-950 pt-24 text-white lg:min-h-[min(900px,100svh)]"
  >
    <img
      :src="heroImage"
      alt="Costa serena con dunas y vegetación junto al mar"
      class="absolute inset-0 z-0 size-full object-cover object-[62%_center]"
      fetchpriority="high"
    />
    <div
      class="pointer-events-none absolute inset-0 z-[1] bg-[linear-gradient(90deg,rgba(6,30,24,.88)_0%,rgba(8,38,31,.68)_42%,rgba(8,38,31,.18)_76%),linear-gradient(0deg,rgba(5,25,20,.72)_0%,transparent_45%)]"
    />
    <div
      class="pointer-events-none absolute inset-0 z-[2] bg-forest-950/10"
    />

    <ContainerLayout class="relative z-10">
      <div class="max-w-3xl pb-24 pt-28 sm:pb-28 lg:pb-24">
        <p
          class="mb-6 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.24em] text-lime"
        >
          <span class="h-px w-10 bg-lime" aria-hidden="true" />
          Salud mental · Mar del Plata
        </p>
        <h1
          class="font-display text-5xl font-semibold leading-[0.97] tracking-[-0.035em] text-balance sm:text-7xl lg:text-[5.6rem]"
        >
          Psicólogos y psiquiatras en Mar del Plata
        </h1>
        <p
          class="mt-7 max-w-2xl text-base leading-8 text-white/76 sm:text-xl sm:leading-9"
        >
          Centro de salud mental con atención presencial en psicología,
          psiquiatría y psicopedagogía, para niños, adolescentes y adultos.
        </p>
        <p
          class="mt-7 max-w-2xl text-base leading-8 text-white/76 sm:text-xl sm:leading-9"
        >
          Un espacio profesional para recibir orientación y cuidar tu bienestar.
        </p>
        <div class="mt-10 flex flex-col gap-4 sm:flex-row">
          <BaseButton :href="siteConfig.whatsappHref" external size="lg">
            Solicitar turno <ArrowRight :size="18" aria-hidden="true" />
          </BaseButton>
          <BaseButton href="#proceso" variant="light" size="lg"
            >Conocer el proceso</BaseButton
          >
        </div>
      </div>

      <a
        href="#areas"
        class="absolute bottom-7 right-5 hidden items-center gap-3 text-xs uppercase tracking-[0.18em] text-white/60 transition hover:text-white sm:flex lg:right-12"
      >
        Descubrir
        <span
          class="grid size-10 place-items-center rounded-full border border-white/25"
          ><ArrowDown :size="16" aria-hidden="true"
        /></span>
      </a>
    </ContainerLayout>
  </section>
</template>
