<script setup lang="ts">
interface Props {
  hover?: boolean;
}

withDefaults(defineProps<Props>(), {
  hover: true
});
</script>

<template>
  <div 
    class="bg-white p-6 rounded-sm shadow-sm border border-gray-100 transition-all duration-300"
    :class="{ 'hover:shadow-md hover:-translate-y-1': hover }"
  >
    <div v-if="$slots.icon" class="mb-4 text-vote-navy">
      <slot name="icon" />
    </div>
    <h3 v-if="$slots.title" class="text-xl font-bold mb-2">
      <slot name="title" />
    </h3>
    <div class="text-gray-600 leading-relaxed">
      <slot />
    </div>
    <div v-if="$slots.footer" class="mt-6 pt-4 border-t border-gray-50">
      <slot name="footer" />
    </div>
  </div>
</template>
