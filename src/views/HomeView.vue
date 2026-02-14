<script setup lang="ts">
import BaseSection from "@/components/base/BaseSection.vue";
import BaseHeading from "@/components/base/BaseHeading.vue";
import BaseButton from "@/components/base/BaseButton.vue";
import BaseCard from "@/components/base/BaseCard.vue";
import BaseImage from "@/components/base/BaseImage.vue";
import AppCountdown from "@/components/features/AppCountdown.vue";
import { Info, HelpCircle, GraduationCap } from "lucide-vue-next";

const roadmapItems = [
  {
    title: "Campaign Info",
    description:
      "Learn about our non-partisan mission to increase civic participation.",
    icon: Info,
  },
  {
    title: "Importance of the Vote",
    description:
      "Understand how your individual choice shapes the collective future.",
    icon: HelpCircle,
  },
  {
    title: "Voting Procedures",
    description:
      "A step-by-step guide on how to register and cast your ballot.",
    icon: GraduationCap,
  },
];

const testimonials = [
  {
    quote:
      "I will vote because I want my children to grow up in a country where their voices matter.",
    author: "Ivan, 42, Professional",
  },
  {
    quote:
      "I used to think it didn't matter, but I realized that silence is also a choice.",
    author: "Elena, 21, Student",
  },
  {
    quote:
      "I've seen many changes in my life. The best ones always started at the ballot box.",
    author: "Georgi, 68, Retiree",
  },
];
</script>

<template>
  <div class="home">
    <!-- Section 1: Hero -->
    <section
      class="relative h-[80vh] min-h-[600px] flex items-center justify-start overflow-hidden"
    >
      <!-- Background Image with Overlay -->
      <div class="absolute inset-0">
        <BaseImage
          src="/images/landing_crowd.jpg"
          alt="Civic gathering in Bulgaria"
          class-name="h-full w-full"
        />
        <!--<div class="absolute inset-0 bg-black opacity-60"></div> -->
        <div
          class="absolute inset-0 bg-gradient-to-b from-transparent to-vote-navy/50"
        ></div>
      </div>

      <div class="heading-container ml-2 relative z-10 text-center">
        <p class="mb-2 font-bold text-6xl text-left text-white">
          Ние ще гласуваме.
        </p>
        <p class="text-4xl text-white font-light mb-12 text-left italic">
          А ти?
        </p>

        <div class="flex justify-start mt-8">
          <AppCountdown target-date="2026-04-05T00:00:00" />
        </div>
      </div>
    </section>

    <!-- Section 2: About the Movement -->
    <BaseSection id="about" variant="white">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        <BaseImage
          src="/images/landing_vote.jpg"
          alt="Citizens discussing civic duty"
          aspect-ratio="1/1"
          objectFit="contain"
          class-name="rounded-sm shadow-lg"
        />
        <div>
          <BaseHeading :level="2" class="mb-6"
            >What is "We Will Vote"?</BaseHeading
          >
          <p class="text-lg text-gray-600 mb-6">
            We are a brief mission statement focusing on non-partisan civic
            duty. Our goal is to transform political apathy into civic action
            for the 2026 Bulgarian elections through data visualization and
            psychological reframing.
          </p>
          <BaseButton variant="outline">Read Our Full Mission</BaseButton>
        </div>
      </div>
    </BaseSection>

    <!-- Section 3: The Context -->
    <BaseSection variant="smoke">
      <div class="max-w-3xl mx-auto text-center">
        <BaseHeading :level="2" class="mb-6"
          >Why It Matters Right Now</BaseHeading
        >
        <p class="text-xl text-gray-600">
          Bridging the gap between the 2025 protests and the 2026 ballot box.
          The energy of the streets must be translated into the power of the
          vote.
        </p>
      </div>
    </BaseSection>

    <!-- Section 4: Site Roadmap -->
    <BaseSection variant="white">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <BaseCard v-for="item in roadmapItems" :key="item.title">
          <template #icon>
            <component :is="item.icon" class="h-8 w-8 text-vote-green" />
          </template>
          <template #title>{{ item.title }}</template>
          {{ item.description }}
        </BaseCard>
      </div>
    </BaseSection>

    <!-- Section 5: The Human Element -->
    <BaseSection variant="navy">
      <BaseHeading :level="2" variant="white" align="center" class="mb-12">
        The Human Element
      </BaseHeading>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div
          v-for="t in testimonials"
          :key="t.author"
          class="bg-white/10 p-8 rounded-sm backdrop-blur-sm border border-white/10"
        >
          <p class="text-xl italic mb-6">"{{ t.quote }}"</p>
          <p class="text-vote-green font-bold">— {{ t.author }}</p>
        </div>
      </div>
    </BaseSection>

    <!-- Final CTA Banner (from Section 5 of spec) -->
    <BaseSection variant="smoke" padding="lg">
      <div
        class="bg-vote-navy text-white p-12 md:p-20 rounded-sm text-center relative overflow-hidden"
      >
        <div
          class="absolute top-0 right-0 w-64 h-64 bg-vote-green/10 rounded-full -mr-32 -mt-32"
        ></div>
        <div class="relative z-10">
          <BaseHeading
            :level="2"
            variant="white"
            class="mb-8 max-w-2xl mx-auto"
          >
            Democracy works for those who show up. This spring, do you stand
            aside or do you participate?
          </BaseHeading>
          <BaseButton variant="accent" size="lg" href="/why-vote">
            WE CHOSE. WE WILL VOTE. &rarr;
          </BaseButton>
        </div>
      </div>
    </BaseSection>
  </div>
</template>
