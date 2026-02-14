<script setup lang="ts">
import { computed } from 'vue';

interface Props {
  variant?: 'primary' | 'secondary' | 'accent' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  as?: string;
  href?: string;
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'primary',
  size: 'md',
  as: 'button'
});

const variantClasses = {
  primary: 'bg-vote-navy text-white hover:bg-opacity-90',
  secondary: 'bg-smoke-grey text-vote-navy hover:bg-gray-200',
  accent: 'bg-vote-green text-vote-navy font-bold hover:bg-opacity-90',
  outline: 'border-2 border-vote-navy text-vote-navy hover:bg-vote-navy hover:text-white',
  ghost: 'text-vote-navy hover:bg-smoke-grey'
};

const sizeClasses = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-base',
  lg: 'px-8 py-4 text-lg'
};

const classes = computed(() => {
  return [
    'inline-flex items-center justify-center rounded-sm transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-vote-green focus:ring-offset-2',
    variantClasses[props.variant],
    sizeClasses[props.size]
  ];
});

const componentTag = computed(() => {
  if (props.href) return 'a';
  return props.as;
});
</script>

<template>
  <component :is="componentTag" :href="href" :class="classes">
    <slot />
  </component>
</template>
