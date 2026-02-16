<script setup lang="ts">
import { computed } from "vue";

interface Props {
  variant?: "default" | "light" | "dark";
  size?: "sm" | "md" | "lg";
}

const props = withDefaults(defineProps<Props>(), {
  variant: "default",
  size: "md",
});

const sizeClasses = {
  sm: "text-xl",
  md: "text-2xl",
  lg: "text-4xl",
};

const classes = computed(() => [
  "font-heading font-black tracking-tighter uppercase leading-none select-none",
  props.variant === "light" ? "text-white" : "text-vote-navy",
  sizeClasses[props.size],
]);
</script>

<template>
  <div :class="classes">
    <span :class="variant === 'dark' ? 'text-vote-navy' : 'text-white'"
      >VOTE</span
    >
    <span class="text-vote-green">2026</span>
    <span class="text-vote-red text-xs align-top ml-1">BG</span>
  </div>
</template>
