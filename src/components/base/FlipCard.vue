<script setup lang="ts">
import { ref } from "vue";

import { MousePointerClickIcon, Circle } from "lucide-vue-next";
interface Props {
  variant?: "loss" | "gain";
  title: string;
}

const props = withDefaults(defineProps<Props>(), {
  variant: "loss",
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
        class="absolute inset-0 rounded-sm border p-8 flex flex-col items-center justify-center text-center transition-all duration-300 group-hover:-translate-y-2 group-hover:shadow-xl"
        :class="[
          variant === 'loss'
            ? 'bg-red-50 border-red-100 text-vote-navy'
            : 'bg-green-50 border-green-100 text-vote-navy',
        ]"
      >
        <div class="mb-4">
          <slot name="icon" />
        </div>
        <h3 class="text-xl font-bold leading-tight">
          {{ title }}
        </h3>
        <div class="absolute bottom-4 right-4">
          <MousePointerClickIcon color="#5fb3ce" :size="32" />
        </div>
      </div>

      <!-- Back -->
      <div
        class="absolute inset-0 backface-hidden rotate-y-180 rounded-sm border p-6 flex flex-col items-center justify-center text-center transition-all duration-300 shadow-inner"
        :class="[
          variant === 'loss'
            ? 'bg-vote-red text-white border-vote-red'
            : 'bg-vote-green text-vote-navy border-vote-green',
        ]"
      >
        <div
          class="text-base md:text-lg leading-relaxed font-medium overflow-y-auto max-h-full"
        >
          <slot />
        </div>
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
