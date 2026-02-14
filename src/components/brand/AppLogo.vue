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
  sm: 'h-6',
  md: 'h-8',
  lg: 'h-12'
};

const classes = computed(() => [
  'inline-flex items-center transition-transform duration-200 hover:scale-105',
]);

const imgClasses = computed(() => [
  'w-auto object-contain max-w-full',
  sizeClasses[props.size]
]);
</script>

<template>
  <router-link to="/" :class="classes">
    <img 
      src="/logo.png" 
      alt="VOTE2026 Logo"
      :class="imgClasses"
    />
  </router-link>
</template>
