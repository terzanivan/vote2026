<script setup lang="ts">
import { ref } from 'vue';

interface Props {
  variant?: 'loss' | 'gain';
  title: string;
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'loss'
});

const isFlipped = ref(false);

const toggleFlip = () => {
  isFlipped.value = !isFlipped.value;
};
</script>

<template>
  <div 
    class="flip-card h-[300px] cursor-pointer group perspective"
    @click="toggleFlip"
  >
    <div 
      class="relative w-full h-full duration-500 preserve-3d transition-transform"
      :class="{ 'rotate-y-180': isFlipped }"
    >
      <!-- Front -->
      <div 
        class="absolute inset-0 backface-hidden rounded-sm border p-8 flex flex-col items-center justify-center text-center transition-all duration-300 group-hover:-translate-y-2 group-hover:shadow-xl"
        :class="[
          variant === 'loss' 
            ? 'bg-red-50 border-red-100 text-vote-navy' 
            : 'bg-green-50 border-green-100 text-vote-navy'
        ]"
      >
        <div class="mb-4">
          <slot name="icon" />
        </div>
        <h3 class="text-xl font-bold leading-tight">
          {{ title }}
        </h3>
        <p class="mt-4 text-sm font-medium opacity-60 uppercase tracking-widest">
          Кликни за детайли
        </p>
      </div>

      <!-- Back -->
      <div 
        class="absolute inset-0 backface-hidden rotate-y-180 rounded-sm border p-6 flex flex-col items-center justify-center text-center transition-all duration-300 shadow-inner"
        :class="[
          variant === 'loss' 
            ? 'bg-vote-red text-white border-vote-red' 
            : 'bg-vote-green text-vote-navy border-vote-green'
        ]"
      >
        <div class="text-base md:text-lg leading-relaxed font-medium overflow-y-auto max-h-full">
          <slot />
        </div>
        <p class="mt-4 text-[10px] font-bold uppercase tracking-widest opacity-80 shrink-0">
          Кликни за връщане
        </p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.perspective {
  perspective: 1000px;
}
.preserve-3d {
  transform-style: preserve-3d;
}
.backface-hidden {
  backface-visibility: hidden;
}
.rotate-y-180 {
  transform: rotateY(180deg);
}
</style>
