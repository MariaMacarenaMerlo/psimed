<script setup>
import { onBeforeUnmount, ref, watch } from "vue";
import { Menu, X } from "@lucide/vue";
import BaseButton from "../base/BaseButton.vue";
import ContainerLayout from "../base/ContainerLayout.vue";
import { navigationItems } from "../../config/navigation";
import { siteConfig } from "../../config/site";
import logo from "../../assets/images/logo-green.svg";

const isOpen = ref(false);

const closeMenu = () => {
  isOpen.value = false;
};
const handleEscape = (event) => {
  if (event.key === "Escape") closeMenu();
};

watch(isOpen, (open) => {
  document.body.style.overflow = open ? "hidden" : "";
  if (open) document.addEventListener("keydown", handleEscape);
  else document.removeEventListener("keydown", handleEscape);
});

onBeforeUnmount(() => {
  document.body.style.overflow = "";
  document.removeEventListener("keydown", handleEscape);
});
</script>

<template>
  <header
    class="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-cream text-white backdrop-blur-xl"
  >
    <ContainerLayout>
      <div class="flex h-20 items-center justify-between lg:h-24">
        <a
          href="#inicio"
          class="flex items-baseline gap-2"
          aria-label="PSIMED, volver al inicio"
        >
          <img :src="logo" alt="Logo de PSIMED" class="w-25" />
        </a>

        <nav
          class="hidden items-center gap-7 lg:flex"
          aria-label="Navegación principal"
        >
          <a
            v-for="item in navigationItems"
            :key="item.href"
            :href="item.href"
            class="text-sm text-forest-950/75 transition hover:text-white"
          >
            {{ item.label }}
          </a>
        </nav>

        <div class="hidden lg:block">
          <BaseButton
            :href="siteConfig.whatsappHref"
            external
            size="sm"
            variant="forest"
            >Solicitar turno</BaseButton
          >
        </div>

        <button
          class="grid size-12 place-items-center rounded-full border text-forest-900 border-green-800 lg:hidden"
          type="button"
          :aria-expanded="isOpen"
          aria-controls="mobile-navigation"
          :aria-label="isOpen ? 'Cerrar menú' : 'Abrir menú'"
          @click="isOpen = !isOpen"
        >
          <X v-if="isOpen" :size="22" aria-hidden="true" />
          <Menu v-else :size="22" aria-hidden="true" />
        </button>
      </div>
    </ContainerLayout>

    <Transition name="menu">
      <nav
        v-if="isOpen"
        id="mobile-navigation"
        class="absolute inset-x-0 top-full min-h-[calc(100vh-5rem)] bg-forest-950 px-5 py-10 lg:hidden"
        aria-label="Navegación móvil"
      >
        <div class="mx-auto flex max-w-7xl flex-col">
          <a
            v-for="item in navigationItems"
            :key="item.href"
            :href="item.href"
            class="border-b border-white/10 py-5 font-display text-3xl text-white/90"
            @click="closeMenu"
          >
            {{ item.label }}
          </a>
          <BaseButton
            :href="siteConfig.whatsappHref"
            external
            class="mt-8"
            @click="closeMenu"
            >Solicitar turno</BaseButton
          >
        </div>
      </nav>
    </Transition>
  </header>
</template>

<style scoped>
.menu-enter-active,
.menu-leave-active {
  transition:
    opacity 220ms ease,
    transform 220ms ease;
}
.menu-enter-from,
.menu-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}
</style>
