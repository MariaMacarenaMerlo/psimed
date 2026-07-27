<script setup>
import { MapPin, MessageCircle } from '@lucide/vue'
import BaseButton from '../base/BaseButton.vue'
import ContainerLayout from '../base/ContainerLayout.vue'
import { siteConfig } from '../../config/site'
</script>

<template>
  <section class="section-space bg-sage-50" aria-labelledby="local-care-title">
    <ContainerLayout>
      <div class="grid gap-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
        <div v-reveal>
          <p class="text-xs font-semibold uppercase tracking-[0.22em] text-forest-800">
            Atención presencial en Mar del Plata
          </p>
          <h2
            id="local-care-title"
            class="mt-5 font-display text-5xl font-semibold leading-[1.02] tracking-[-0.02em] text-forest-950 sm:text-6xl"
          >
            Salud mental en Mar del Plata, con orientación integral
          </h2>
          <div class="mt-8 flex items-start gap-3 text-sm leading-6 text-muted">
            <MapPin :size="20" class="mt-0.5 shrink-0 text-forest-800" aria-hidden="true" />
            <p>
              Nos encontrás en <strong class="font-semibold text-forest-950">{{ siteConfig.address }}</strong>,
              con atención de lunes a viernes.
            </p>
          </div>
        </div>

        <div v-reveal class="space-y-9 text-base leading-8 text-muted sm:text-lg">
          <div>
            <h3 class="font-display text-3xl font-semibold text-forest-950">
              Psicólogo en Mar del Plata
            </h3>
            <p class="mt-3">
              Si buscás un psicólogo en Mar del Plata, en PSIMED podés acceder a
              un espacio de escucha y acompañamiento para niños, adolescentes y
              adultos. La entrevista de admisión permite conocer tu consulta y
              orientarte hacia el profesional y el abordaje más adecuados.
            </p>
          </div>
          <div>
            <h3 class="font-display text-3xl font-semibold text-forest-950">
              Psiquiatra en Mar del Plata
            </h3>
            <p class="mt-3">
              Nuestro equipo de psiquiatría realiza evaluación, diagnóstico y
              seguimiento médico. Si necesitás consultar con un psiquiatra en Mar
              del Plata, te ayudamos a coordinar una primera entrevista según tu
              necesidad, cobertura y disponibilidad.
            </p>
          </div>
          <p>
            Psicología, psiquiatría y psicopedagogía trabajan de manera
            complementaria cuando cada situación lo requiere. También realizamos
            evaluaciones neurocognitivas y ofrecemos atención particular y con
            obras sociales.
          </p>
          <BaseButton :href="siteConfig.whatsappHref" external>
            <MessageCircle :size="18" aria-hidden="true" /> Consultar disponibilidad
          </BaseButton>
        </div>
      </div>
    </ContainerLayout>
  </section>
</template>
