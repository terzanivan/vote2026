<script setup lang="ts">
import { computed } from 'vue';

interface Props {
  variant?: 'default' | 'light' | 'dark';
  size?: 'sm' | 'md' | 'lg';
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'default',
  size: 'md'
});

const sizeClasses = {
  sm: 'text-xl',
  md: 'text-2xl',
  lg: 'text-4xl'
};

const colorClasses = {
  default: 'text-vote-navy',
  light: 'text-white',
  dark: 'text-vote-navy'
};

const classes = computed(() => [
  'font-black tracking-tighter transition-colors duration-200',
  sizeClasses[props.size],
  colorClasses[props.variant]
]);
</script>

<template>
  <router-link to="/" :class="classes">
    VOTE<span :class="variant === 'light' ? 'text-vote-green' : 'text-vote-green'">2026</span>
  </router-link>
</template>
