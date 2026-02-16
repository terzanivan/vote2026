<script setup lang="ts">
import { ref } from "vue";

interface Props {
  variant?: "danger" | "success";
  index?: string;
}

const props = withDefaults(defineProps<Props>(), {
  variant: "danger",
  index: "00",
});

const isFlipped = ref(false);

const toggleFlip = () => {
  isFlipped.value = !isFlipped.value;
};
</script>

<template>
  <div
    class="flip-card-container h-64 cursor-pointer perspective-1000"
    @click="toggleFlip"
  >
    <div
      class="flip-card-inner relative w-full h-full transition-transform duration-500 transform-style-3d"
      :class="{ 'rotate-y-180': isFlipped }"
    >
      <!-- Front -->
      <div
        class="flip-card-front absolute w-full h-full backface-hidden border-2 flex flex-col items-center justify-center p-6 text-center shadow-lg bg-white"
        :class="
          variant === 'danger'
            ? 'border-vote-red/50 hover:border-vote-red text-vote-red'
            : 'border-vote-green/50 hover:border-vote-green text-vote-green'
        "
      >
        <div class="font-mono text-xs opacity-50 absolute top-4 left-4">
          CODE: {{ index }}
        </div>
        <div class="mb-4">
          <slot name="icon-front" />
        </div>
        <h3 class="font-heading font-bold text-2xl uppercase">
          <slot name="title" />
        </h3>
        <div class="mt-4 font-mono text-xs animate-pulse">
          [ CLICK TO ANALYZE ]
        </div>
      </div>

      <!-- Back -->
      <div
        class="flip-card-back absolute w-full h-full backface-hidden rotate-y-180 border-2 p-6 flex flex-col justify-center bg-white"
        :class="
          variant === 'danger'
            ? 'border-vote-red bg-vote-red/5'
            : 'border-vote-green bg-vote-green/5'
        "
      >
        <div class="font-mono text-xs opacity-50 mb-2">// EXPANDED DATA</div>
        <p class="font-sans text-vote-navy text-sm leading-relaxed">
          <slot name="content" />
        </p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.perspective-1000 {
  perspective: 1000px;
}
.transform-style-3d {
  transform-style: preserve-3d;
}
.backface-hidden {
  backface-visibility: hidden;
}
.rotate-y-180 {
  transform: rotateY(180deg);
}
</style>
