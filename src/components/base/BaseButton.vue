<script setup lang="ts">
import { computed } from "vue";

interface Props {
  variant?: "primary" | "secondary" | "accent" | "outline" | "ghost" | "danger";
  size?: "sm" | "md" | "lg" | "xl";
  as?: string;
  href?: string;
  block?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  variant: "primary",
  size: "md",
  as: "button",
  block: false,
});

const variantClasses = {
  // Navy background, Green text (Terminal style)
  primary:
    "bg-vote-navy text-white border-2 border-vote-navy hover:bg-vote-green hover:text-vote-navy hover:border-vote-green",
  // Grey background, Navy text
  secondary:
    "bg-smoke-grey text-vote-navy border-2 border-smoke-grey hover:bg-gray-300 hover:border-gray-300",
  // Green background, Navy text (High visibility)
  accent:
    "bg-vote-green text-vote-navy border-2 border-vote-green hover:bg-white hover:text-vote-navy hover:border-white",
  // Transparent, Border only
  outline:
    "bg-transparent border-2 border-vote-navy text-vote-navy hover:bg-vote-navy hover:text-vote-green",
  // Minimal
  ghost: "text-vote-navy hover:bg-smoke-grey/50",
  // Red (Error/Danger)
  danger:
    "bg-vote-red text-white border-2 border-vote-red hover:bg-white hover:text-vote-red",
};

const sizeClasses = {
  sm: "px-4 py-2 text-xs",
  md: "px-8 py-3 text-sm",
  lg: "px-10 py-4 text-base",
  xl: "px-12 py-5 text-lg",
};

const classes = computed(() => [
  "inline-flex items-center justify-center font-heading font-bold uppercase tracking-widest transition-all duration-150",
  "focus:outline-none focus:ring-2 focus:ring-vote-green focus:ring-offset-2 focus:ring-offset-white",
  "active:translate-y-[2px]", // Tactile press effect
  variantClasses[props.variant],
  sizeClasses[props.size],
  props.block ? "w-full" : "",
]);

const componentTag = computed(() => {
  if (props.href) return "a";
  return props.as;
});
</script>

<template>
  <component :is="componentTag" :href="href" :class="classes">
    <!-- Left Decorative Bracket (Optional, for specific variants could serve well) -->
    <!-- <span v-if="variant === 'outline'" class="mr-2 opacity-50">[</span> -->

    <slot />

    <!-- Right Decorative Bracket -->
    <!-- <span v-if="variant === 'outline'" class="ml-2 opacity-50">]</span> -->
  </component>
</template>
