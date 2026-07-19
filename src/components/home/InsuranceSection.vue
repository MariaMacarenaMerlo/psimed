<script setup>
import { ref } from "vue";
import { ChevronDown, ShieldCheck } from "@lucide/vue";
import ContainerLayout from "../base/ContainerLayout.vue";
import BaseButton from "../base/BaseButton.vue";
import { insuranceProviders } from "../../data/insuranceProviders";
import { siteConfig } from "../../config/site";

const isOpen = ref(false);
</script>

<template>
  <section
    id="coberturas"
    class="section-space bg-cream"
    aria-labelledby="insurance-title"
  >
    <ContainerLayout>
      <div v-reveal>
        <div class="flex flex-col items-center text-center">
          <h2
            id="insurance-title"
            class="font-display text-5xl font-semibold leading-[1.02] tracking-[-0.02em] text-forest-950 sm:text-6xl"
          >
            Obras sociales
          </h2>
          <button
            type="button"
            class="mt-7 inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-forest-900/20 px-6 py-3 text-sm font-semibold text-forest-900 transition duration-300 hover:border-forest-900 hover:bg-forest-900 hover:text-white"
            :aria-expanded="isOpen"
            aria-controls="insurance-list"
            @click="isOpen = !isOpen"
          >
            <ChevronDown
              :size="18"
              class="transition duration-300"
              :class="isOpen && 'rotate-180'"
              aria-hidden="true"
            />
            {{ isOpen ? "Ocultar" : "Ver listado" }}
          </button>
        </div>

        <Transition name="insurance-list">
          <div
            v-show="isOpen"
            id="insurance-list"
            class="insurance-list"
            role="region"
            aria-labelledby="insurance-title"
          >
            <div class="min-h-0 overflow-hidden">
              <div class="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3">
                <div
                  v-for="provider in insuranceProviders"
                  :key="provider.id"
                  class="flex min-h-28 items-center justify-center rounded-2xl border border-forest-900/10 bg-white px-4 text-center"
                >
                  <div>
                    <ShieldCheck
                      :size="20"
                      class="mx-auto mb-2 text-forest-800/45"
                      aria-hidden="true"
                    />
                    <span
                      class="text-xs font-semibold uppercase tracking-[0.12em] text-muted/60"
                      >{{ provider.name }}</span
                    >
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Transition>
      </div>
    </ContainerLayout>
  </section>
</template>

<style scoped>
.insurance-list {
  display: grid;
  grid-template-rows: 1fr;
}

.insurance-list-enter-active,
.insurance-list-leave-active {
  transition:
    grid-template-rows 320ms ease,
    opacity 260ms ease;
}

.insurance-list-enter-from,
.insurance-list-leave-to {
  grid-template-rows: 0fr;
  opacity: 0;
}
</style>
