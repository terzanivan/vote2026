<script setup lang="ts">
import { computed } from "vue";

interface Props {
  title?: string;
  subtitle?: string;
  variant?: "default" | "alert" | "success";
  index?: string | number;
  interactive?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  variant: "default",
  interactive: false,
  index: "00",
});

const variantClasses = computed(() => {
  switch (props.variant) {
    case "alert":
      return "border-vote-red/50 hover:border-vote-red bg-vote-red/5";
    case "success":
      return "border-vote-green/50 hover:border-vote-green bg-vote-green/5";
    default:
      return "border-gray-200 hover:border-vote-navy bg-white";
  }
});
</script>

<template>
  <div
    class="relative group p-6 transition-all duration-300 border-2"
    :class="[
      variantClasses,
      interactive
        ? 'hover:-translate-y-1 hover:shadow-[4px_4px_0px_0px_rgba(5,27,59,0.1)] cursor-pointer'
        : '',
    ]"
  >
    <!-- Technical Corner Markers -->
    <div
      class="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-current opacity-50"
    ></div>
    <div
      class="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-current opacity-50"
    ></div>
    <div
      class="absolute bottom-0 left-0 w-2 h-2 border-b-2 border-l-2 border-current opacity-50"
    ></div>
    <div
      class="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 border-current opacity-50"
    ></div>

    <!-- Header / Metadata -->
    <div
      class="flex justify-between items-start mb-6 pb-4 border-b border-dashed border-gray-300"
    >
      <div v-if="index" class="font-mono text-xs text-gray-400">
        // REF-{{ String(index).padStart(2, "0") }}
      </div>
      <div class="flex gap-1">
        <div
          class="w-2 h-2 rounded-full bg-gray-200 group-hover:bg-vote-green transition-colors"
        ></div>
        <div
          class="w-2 h-2 rounded-full bg-gray-200 group-hover:bg-vote-green transition-colors delay-75"
        ></div>
        <div
          class="w-2 h-2 rounded-full bg-gray-200 group-hover:bg-vote-green transition-colors delay-150"
        ></div>
      </div>
    </div>

    <!-- Icon Slot -->
    <div
      v-if="$slots.icon"
      class="mb-6 text-vote-navy group-hover:text-vote-green transition-colors duration-300"
    >
      <slot name="icon" />
    </div>

    <!-- Title -->
    <h3
      v-if="title || $slots.title"
      class="font-heading font-bold text-2xl uppercase tracking-tight mb-2 text-vote-navy"
    >
      <slot name="title">{{ title }}</slot>
    </h3>

    <!-- Subtitle / Body -->
    <div class="font-sans text-gray-600 leading-relaxed text-sm">
      <slot />
    </div>

    <!-- Footer -->
    <div
      v-if="$slots.footer"
      class="mt-6 pt-4 border-t border-gray-100 font-mono text-xs text-gray-500 uppercase tracking-wider"
    >
      <slot name="footer" />
    </div>
  </div>
</template>
