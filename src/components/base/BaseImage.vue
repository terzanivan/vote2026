<script setup lang="ts">
import { ref, computed } from "vue";

interface Props {
  src: string;
  alt: string;
  aspectRatio?: string; // e.g., '16/9', '4/3', '1/1'
  objectFit?: "cover" | "contain" | "fill" | "none";
  lazy?: boolean;
  className?: string;
}

const props = withDefaults(defineProps<Props>(), {
  aspectRatio: "auto",
  objectFit: "cover",
  lazy: true,
  className: "",
});

const isLoaded = ref(false);
const hasError = ref(false);

const containerStyle = computed(() => ({
  aspectRatio: props.aspectRatio,
}));

const imageStyle = computed(() => ({
  objectFit: props.objectFit,
}));

const onImageLoad = () => {
  isLoaded.value = true;
};

const onImageError = () => {
  hasError.value = true;
  isLoaded.value = true;
};
</script>

<template>
  <div
    class="relative overflow-hidden bg-gray-100 transition-opacity duration-300"
    :class="[className, { 'opacity-0': !isLoaded && lazy }]"
    :style="containerStyle"
  >
    <!-- Placeholder/Skeleton -->
    <div v-if="!isLoaded" class="absolute inset-0 animate-pulse"></div>

    <!-- Error State -->
    <div
      v-if="hasError"
      class="absolute inset-0 flex items-center justify-center bg-gray-100 text-gray-400 p-4 text-center text-xs"
    >
      Image failed to load
    </div>

    <img
      v-else
      :src="src"
      :alt="alt"
      :loading="lazy ? 'lazy' : 'eager'"
      class="h-full w-full transition-transform duration-500"
      :class="{ 'scale-105': !isLoaded }"
      :style="imageStyle"
      @load="onImageLoad"
      @error="onImageError"
    />
  </div>
</template>
