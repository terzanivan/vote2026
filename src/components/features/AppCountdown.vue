<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue';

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
    hours.value = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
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

const formatNumber = (num: number) => num.toString().padStart(2, '0');
</script>

<template>
  <div class="flex items-center space-x-6 md:space-x-12">
    <!-- Days -->
    <div class="flex flex-col items-center">
      <span class="text-4xl md:text-6xl font-bold text-vote-green leading-none mb-2">
        {{ formatNumber(days) }}
      </span>
      <span class="text-xl md:text-4xl font-bold text-white tracking-tight">
        Дни
      </span>
    </div>

    <!-- Separator -->
    <div class="h-16 md:h-20 w-[3px] bg-vote-green"></div>

    <!-- Hours -->
    <div class="flex flex-col items-center">
      <span class="text-4xl md:text-6xl font-bold text-vote-green leading-none mb-2">
        {{ formatNumber(hours) }}
      </span>
      <span class="text-xl md:text-4xl font-bold text-white tracking-tight">
        Часа
      </span>
    </div>

    <!-- Separator -->
    <div class="h-16 md:h-20 w-[3px] bg-vote-green"></div>

    <!-- Minutes -->
    <div class="flex flex-col items-center">
      <span class="text-4xl md:text-6xl font-bold text-vote-green leading-none mb-2">
        {{ formatNumber(minutes) }}
      </span>
      <span class="text-xl md:text-4xl font-bold text-white tracking-tight">
        Минути
      </span>
    </div>
  </div>
</template>
