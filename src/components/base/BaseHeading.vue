<script setup lang="ts">
import { computed } from 'vue';

interface Props {
  level?: 1 | 2 | 3 | 4;
  align?: 'left' | 'center' | 'right';
  variant?: 'navy' | 'white' | 'accent';
}

const props = withDefaults(defineProps<Props>(), {
  level: 2,
  align: 'left',
  variant: 'navy'
});

const tag = computed(() => `h${props.level}`);

const classes = computed(() => {
  return [
    {
      'text-4xl md:text-6xl font-black uppercase tracking-tighter': props.level === 1,
      'text-3xl md:text-4xl font-bold': props.level === 2,
      'text-2xl font-bold': props.level === 3,
      'text-xl font-bold': props.level === 4,
    },
    {
      'text-center': props.align === 'center',
      'text-right': props.align === 'right',
    },
    {
      'text-vote-navy': props.variant === 'navy',
      'text-white': props.variant === 'white',
      'text-vote-green': props.variant === 'accent',
    }
  ];
});
</script>

<template>
  <component :is="tag" :class="classes">
    <slot />
  </component>
</template>
