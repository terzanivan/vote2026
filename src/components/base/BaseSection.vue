<script setup lang="ts">
interface Props {
  variant?: 'white' | 'smoke' | 'navy';
  padding?: 'sm' | 'md' | 'lg' | 'none';
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'white',
  padding: 'md'
});

const bgClasses = {
  white: 'bg-white text-vote-navy',
  smoke: 'bg-smoke-grey text-vote-navy',
  navy: 'bg-vote-navy text-white'
};

const paddingClasses = {
  sm: 'py-8',
  md: 'py-16 md:py-24',
  lg: 'py-24 md:py-32',
  none: 'py-0'
};
</script>

<template>
  <section :class="[bgClasses[variant], paddingClasses[padding]]">
    <div class="container-custom">
      <slot />
    </div>
  </section>
</template>
