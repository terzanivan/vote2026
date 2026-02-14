<script setup lang="ts">
import BaseAccordion from "@/components/base/BaseAccordion.vue";

const myths = [
  {
    question: "They are all the same",
    answer:
      "10% difference is the difference between your taxes and your education. Even minor variations in political agendas affect your daily life and long-term security.",
  },
  {
    question: "Nothing changes",
    answer:
      "Change is a marathon of consistency, not a sprint. Every major historical shift started with consistent participation over multiple election cycles.",
  },
  {
    question: "I don't understand politics",
    answer:
      "You understand your own bills and needs; that’s all you need. You don't need a degree to know if your community is safe or if prices are fair.",
  },
  {
    question: "No one to vote for",
    answer:
      "Voting is strategy, not marriage. Pick the 'least worst' or the competitor to the one you dislike. It's about moving the needle in the right direction.",
  },
  {
    question: "My vote doesn't matter",
    answer:
      "100,000 'meaningless' individual votes change governments. Every seat in parliament is decided by a few thousand votes.",
  },
];
</script>

<template>
  <div class="faq">
    <section class="py-24 md:py-32 bg-white">
      <div class="container-custom">
        <div class="max-w-3xl mx-auto">
          <h1 class="text-4xl md:text-5xl font-black text-vote-navy mb-4 tracking-tighter uppercase">
            FAQ – Myth-Busting
          </h1>
          <p class="text-xl text-gray-600 mb-12">
            Facts don't care about apathy. Here are the common excuses
            dismantled.
          </p>

          <div class="bg-smoke-grey rounded-sm p-8 md:p-12 border border-gray-100 shadow-sm">
            <BaseAccordion
              v-for="myth in myths"
              :key="myth.question"
              :title="myth.question"
            >
              <p class="font-bold text-vote-navy mb-2">Rebuttal:</p>
              {{ myth.answer }}
            </BaseAccordion>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
