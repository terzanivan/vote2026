<script setup lang="ts">
import { ref } from 'vue';
import { ChevronDown } from 'lucide-vue-next';

interface Props {
  title: string;
  isOpen?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  isOpen: false
});

const isExpanded = ref(props.isOpen);

const toggle = () => {
  isExpanded.value = !isExpanded.value;
};
</script>

<template>
  <div class="border-b border-gray-200 py-4">
    <button 
      @click="toggle"
      class="flex w-full items-center justify-between text-left focus:outline-none"
    >
      <span class="text-lg font-bold text-vote-navy">{{ title }}</span>
      <ChevronDown 
        class="h-5 w-5 text-vote-navy transition-transform duration-200"
        :class="{ 'rotate-180': isExpanded }"
      />
    </button>
    <div 
      v-show="isExpanded"
      class="mt-4 text-gray-600 leading-relaxed"
    >
      <slot />
    </div>
  </div>
</template>
