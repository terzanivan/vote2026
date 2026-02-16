<script setup lang="ts">
import { ref, onMounted, onUnmounted } from "vue";

interface Props {
  targetDate: string | Date;
}

const props = defineProps<Props>();

const days = ref(0);
const hours = ref(0);
const minutes = ref(0);
const seconds = ref(0);

let timer: number | null = null;

const calculateTimeLeft = () => {
  const target = new Date(props.targetDate).getTime();
  const now = new Date().getTime();
  const difference = target - now;

  if (difference > 0) {
    days.value = Math.floor(difference / (1000 * 60 * 60 * 24));
    hours.value = Math.floor(
      (difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60),
    );
    minutes.value = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
    seconds.value = Math.floor((difference % (1000 * 60)) / 1000);
  } else {
    days.value = 0;
    hours.value = 0;
    minutes.value = 0;
    seconds.value = 0;
    if (timer) clearInterval(timer);
  }
};

onMounted(() => {
  calculateTimeLeft();
  timer = window.setInterval(calculateTimeLeft, 1000);
});

onUnmounted(() => {
  if (timer) clearInterval(timer);
});

const formatNumber = (num: number) => num.toString().padStart(2, "0");
</script>

<template>
  <div class="flex items-center gap-4 sm:gap-8 font-mono">
    <!-- Days -->
    <div class="flex flex-col items-center">
      <span
        class="text-4xl sm:text-6xl md:text-8xl font-bold text-vote-green leading-none tracking-tight"
      >
        {{ formatNumber(days) }}
      </span>
      <span
        class="text-xs sm:text-sm uppercase tracking-widest text-gray-400 mt-2 border-t border-gray-600 pt-1 w-full text-center"
      >
        Дни
      </span>
    </div>

    <!-- Separator -->
    <div
      class="text-2xl sm:text-4xl text-gray-600 font-light self-start mt-2 sm:mt-4"
    >
      :
    </div>

    <!-- Hours -->
    <div class="flex flex-col items-center">
      <span
        class="text-4xl sm:text-6xl md:text-8xl font-bold text-vote-green leading-none tracking-tight"
      >
        {{ formatNumber(hours) }}
      </span>
      <span
        class="text-xs sm:text-sm uppercase tracking-widest text-gray-400 mt-2 border-t border-gray-600 pt-1 w-full text-center"
      >
        Часа
      </span>
    </div>

    <!-- Separator -->
    <div
      class="text-2xl sm:text-4xl text-gray-600 font-light self-start mt-2 sm:mt-4"
    >
      :
    </div>

    <!-- Minutes -->
    <div class="flex flex-col items-center">
      <span
        class="text-4xl sm:text-6xl md:text-8xl font-bold text-vote-green leading-none tracking-tight"
      >
        {{ formatNumber(minutes) }}
      </span>
      <span
        class="text-xs sm:text-sm uppercase tracking-widest text-gray-400 mt-2 border-t border-gray-600 pt-1 w-full text-center"
      >
        Минути
      </span>
    </div>

    <!-- Seconds (Optional, maybe for urgency) -->
    <div
      class="text-2xl sm:text-4xl text-gray-600 font-light self-start mt-2 sm:mt-4 hidden sm:block"
    >
      :
    </div>

    <div class="hidden sm:flex flex-col items-center">
      <span
        class="text-4xl sm:text-6xl md:text-8xl font-bold text-vote-red leading-none tracking-tight animate-pulse"
      >
        {{ formatNumber(seconds) }}
      </span>
      <span
        class="text-xs sm:text-sm uppercase tracking-widest text-gray-400 mt-2 border-t border-gray-600 pt-1 w-full text-center"
      >
        Сек
      </span>
    </div>
  </div>
</template>
