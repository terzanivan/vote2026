<script setup lang="ts">
import { ref } from "vue";
import { ChevronDown, ChevronUp } from "lucide-vue-next";

interface Props {
  title: string;
}

const props = defineProps<Props>();
const isExpanded = ref(false);

const toggle = () => {
  isExpanded.value = !isExpanded.value;
};
</script>

<template>
  <div
    class="border-b-2 border-dashed border-gray-300 transition-all duration-300 hover:bg-white hover:border-vote-navy/20"
  >
    <button
      @click="toggle"
      class="w-full flex items-center justify-between p-6 text-left group focus:outline-none"
    >
      <div class="flex items-center gap-4">
        <!-- Status LED -->
        <div
          class="w-2 h-2 rounded-full transition-colors duration-300"
          :class="
            isExpanded
              ? 'bg-vote-green animate-pulse'
              : 'bg-gray-300 group-hover:bg-vote-navy'
          "
        ></div>

        <span
          class="font-heading font-bold text-lg uppercase text-vote-navy tracking-tight group-hover:text-vote-green transition-colors"
        >
          {{ title }}
        </span>
      </div>

      <ChevronDown
        class="w-5 h-5 text-gray-400 transition-transform duration-300 group-hover:text-vote-navy"
        :class="{ 'rotate-180': isExpanded }"
      />
    </button>

    <div v-show="isExpanded" class="px-6 pb-6 pt-2">
      <div class="pl-6 border-l-2 border-vote-green">
        <div
          class="font-mono text-xs text-vote-green mb-3 uppercase tracking-widest flex items-center gap-2"
        >
          <span>// RESPONSE_LOG</span>
          <span class="flex-grow border-b border-vote-green/20"></span>
        </div>
        <div class="font-sans text-gray-700 leading-relaxed text-base">
          <slot />
        </div>
      </div>
    </div>
  </div>
</template>
