<script setup lang="ts">
import BaseSection from '@/components/base/BaseSection.vue';
import BaseHeading from '@/components/base/BaseHeading.vue';
import BaseCard from '@/components/base/BaseCard.vue';
import { AlertTriangle, Users, Shield, TrendingUp, Zap } from 'lucide-vue-next';

const negativeImpacts = [
  {
    title: 'Losing Your Say',
    description: 'Decisions are made without you. Your silence is a proxy for whatever others decide.',
    icon: AlertTriangle
  },
  {
    title: 'Minority Rule',
    description: 'Small groups dictate terms for the masses when the majority stays home.',
    icon: Users
  },
  {
    title: 'Weak Accountability',
    description: 'Low pressure leads to institutional decay. Politicians fear voters, not critics.',
    icon: Shield
  },
  {
    title: 'Erosion of Trust',
    description: 'Apathy feeds the cycle of systemic failure and further disconnection.',
    icon: TrendingUp
  },
  {
    title: 'Stagnation',
    description: 'Change becomes mathematically impossible without mass participation.',
    icon: Zap
  }
];

const positiveImpacts = [
  {
    title: 'Future Control',
    content: 'Your vision for family and country starts with your ballot.'
  },
  {
    title: 'The "Firing" Power',
    content: 'Politicians fear active voters. Use your power to hold them accountable.'
  },
  {
    title: 'Rights Protection',
    content: 'Your basic rights are guarded at the ballot box, not just in the constitution.'
  },
  {
    title: 'The Chain of Change',
    content: '1990 → 2013 → 2025 → 2026 (The Answer is You).'
  }
];
</script>

<template>
  <div class="why-vote">
    <!-- Section A: The Silent Majority -->
    <BaseSection variant="white">
      <BaseHeading :level="1" class="mb-4">The Silent Majority</BaseHeading>
      <p class="text-2xl text-gray-600 mb-12">The biggest party is the one that stays home.</p>
      
      <div class="bg-smoke-grey p-12 rounded-sm border border-gray-100 min-h-[400px] flex flex-col items-center justify-center text-center">
        <div class="mb-8 p-8 bg-white rounded-full shadow-inner">
          <!-- Placeholder for JS Chart -->
          <TrendingUp class="h-24 w-24 text-vote-navy opacity-20" />
        </div>
        <BaseHeading :level="3" class="mb-4">Turnout Trend Visualization</BaseHeading>
        <p class="text-gray-500 max-w-lg">
          [ Data Visualization: Turnout trends over the last 7 elections showing the growth of non-voters ]
        </p>
      </div>
    </BaseSection>

    <!-- Section B: The Cost of Silence -->
    <BaseSection variant="smoke">
      <BaseHeading :level="2" align="center" class="mb-12">The Cost of Silence</BaseHeading>
      <div class="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
        <BaseCard v-for="card in negativeImpacts" :key="card.title">
          <template #icon>
            <component :is="card.icon" class="h-8 w-8 text-vote-red" />
          </template>
          <template #title>{{ card.title }}</template>
          <p class="text-sm">{{ card.description }}</p>
        </BaseCard>
      </div>
    </BaseSection>

    <!-- Section C: The Power of Presence -->
    <BaseSection variant="white">
      <div class="max-w-4xl mx-auto">
        <BaseHeading :level="2" class="mb-12">The Power of Presence</BaseHeading>
        <div class="space-y-12">
          <div v-for="(item, index) in positiveImpacts" :key="item.title" class="flex gap-8 items-start">
            <div class="flex-shrink-0 w-12 h-12 bg-vote-navy text-vote-green rounded-full flex items-center justify-center font-bold text-xl">
              {{ index + 1 }}
            </div>
            <div>
              <BaseHeading :level="3" class="mb-2">{{ item.title }}</BaseHeading>
              <p class="text-lg text-gray-600">{{ item.content }}</p>
            </div>
          </div>
        </div>
      </div>
    </BaseSection>
  </div>
</template>
