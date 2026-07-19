<script setup>
import { computed } from "vue";

const props = defineProps({
  href: { type: String, default: "" },
  variant: { type: String, default: "primary" },
  size: { type: String, default: "md" },
  type: { type: String, default: "button" },
  disabled: { type: Boolean, default: false },
  external: { type: Boolean, default: false },
});

const componentTag = computed(() => (props.href ? "a" : "button"));
const classes = computed(() => [
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full font-semibold transition duration-300",
  "disabled:pointer-events-none disabled:opacity-55",
  {
    "bg-lime text-forest-950 hover:bg-lime-hover hover:-translate-y-0.5":
      props.variant === "primary",
    "border border-forest-900/20 text-forest-900 hover:border-forest-900 hover:bg-forest-900 hover:text-white":
      props.variant === "outline",
    "bg-white/10 text-white ring-1 ring-white/30 backdrop-blur-sm hover:bg-white hover:text-forest-950":
      props.variant === "light",
    "text-forest-900 hover:bg-sage-100": props.variant === "ghost",
    "px-5 py-3 text-sm": props.size === "sm",
    "px-7 py-3.5 text-[0.94rem]": props.size === "md",
    "px-8 py-4 text-base": props.size === "lg",
    "bg-green-900 text-white hover:bg-forest-800 hover:-translate-y-0.5":
      props.variant === "forest",
  },
]);
</script>

<template>
  <component
    :is="componentTag"
    :href="href || undefined"
    :type="href ? undefined : type"
    :disabled="href ? undefined : disabled"
    :aria-disabled="disabled || undefined"
    :target="external ? '_blank' : undefined"
    :rel="external ? 'noopener noreferrer' : undefined"
    :class="classes"
  >
    <slot />
  </component>
</template>
