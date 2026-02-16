<script setup lang="ts">
import BaseButton from "@/components/base/BaseButton.vue";
import BaseCard from "@/components/base/BaseCard.vue";
import AppCountdown from "@/components/features/AppCountdown.vue";
import {
  Info,
  HelpCircle,
  GraduationCap,
  CheckCircle,
  AlertTriangle,
  ArrowRight,
} from "lucide-vue-next";

const roadmapItems = [
  {
    title: "Кампанията",
    description:
      "Научете повече за нашата надпартийна мисия за повишаване на гражданската активност.",
    icon: Info,
    to: "/about",
    id: "01",
  },
  {
    title: "Значението на гласа",
    description:
      "Разберете как вашият индивидуален избор оформя колективното бъдеще.",
    icon: HelpCircle,
    to: "/why-vote",
    id: "02",
  },
  {
    title: "Процедури за гласуване",
    description:
      "Лесна и достъпна информация за това как да се регистрирате и да гласувате.",
    icon: GraduationCap,
    to: "/how-to-vote",
    id: "03",
  },
];

const testimonials = [
  {
    quote:
      "Ще гласувам, защото искам децата ми да растат в страна, в която гласът им има значение.",
    author: "Иван",
    role: "Инженер",
    age: "42",
    id: "S-104",
  },
  {
    quote:
      "Преди мислех, че няма смисъл, но разбрах, че мълчанието също е избор, който някой друг ще използва.",
    author: "Елена",
    role: "Студент",
    age: "21",
    id: "S-209",
  },
  {
    quote:
      "Видял съм много промени. Най-добрите винаги са започвали от избирателната урна.",
    author: "Георги",
    role: "Пенсионер",
    age: "68",
    id: "S-007",
  },
];
</script>

<template>
  <div
    class="home bg-smoke-grey min-h-screen font-sans selection:bg-vote-green selection:text-vote-navy"
  >
    <!-- Section 1: Hero (The Situation Room) -->
    <section
      class="relative h-screen min-h-[800px] flex items-center overflow-hidden border-b-4 border-vote-navy"
    >
      <!-- Background Matrix -->
      <div class="absolute inset-0 z-0 bg-vote-navy/20">
        <img
          src="/images/landing_crowd.jpg"
          alt="Civic gathering"
          class="h-full w-full object-cover opacity-90 brightness-90 contrast-110"
        />
        <!-- Grid Overlay (Lighter) -->
        <div
          class="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:40px_40px] mix-blend-overlay"
        ></div>
        <div
          class="absolute inset-0 bg-gradient-to-t from-vote-navy via-vote-navy/20 to-transparent"
        ></div>
      </div>

      <div
        class="container-custom relative z-10 w-full flex flex-col justify-center h-full pt-20"
      >
        <!-- Status Indicator -->
        <div
          class="inline-flex items-center gap-2 mb-8 border border-vote-green/30 bg-vote-navy/80 px-4 py-2 self-start backdrop-blur-sm"
        >
          <div class="w-2 h-2 bg-vote-green rounded-full animate-pulse"></div>
          <span
            class="text-vote-green font-mono text-xs uppercase tracking-widest"
            >Внимание: Ниска избирателна активност!</span
          >
        </div>

        <h1
          class="font-heading font-black text-6xl sm:text-8xl md:text-9xl text-white uppercase leading-[0.85] tracking-tighter mb-4 shadow-black drop-shadow-lg"
        >
          <span
            class="block typewriter-effect w-min text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-200"
          >
            Ние ще
          </span>
          <span class="block text-vote-green glitch-hover"> гласуваме. </span>
        </h1>

        <div class="max-w-4xl mb-12">
          <p
            class="font-heading font-black italic text-3xl sm:text-4xl md:text-5xl text-white uppercase tracking-tighter opacity-90 drop-shadow-md"
          >
            А ти? Остават още:
          </p>
        </div>

        <!-- Countdown Module -->
        <div class="mb-12">
          <AppCountdown target-date="2026-04-05T00:00:00" />
        </div>

        <div class="flex flex-wrap gap-4">
          <router-link to="/about">
            <BaseButton variant="primary" size="lg" class="group">
              <span class="mr-2 group-hover:animate-pulse">></span> Научете
              повече
            </BaseButton>
          </router-link>
          <router-link to="/why-vote">
            <BaseButton
              variant="outline"
              size="lg"
              class="!text-white !border-white hover:!bg-white hover:!text-vote-navy"
            >
              Защо е важно?
            </BaseButton>
          </router-link>
        </div>
      </div>

      <!-- Scrolling Marquee Footer -->
      <div
        class="absolute bottom-0 left-0 w-full bg-vote-green text-vote-navy py-2 font-mono text-sm uppercase tracking-widest overflow-hidden whitespace-nowrap border-t-2 border-vote-navy"
      >
        <div class="inline-block animate-marquee">
          /// ВНИМАНИЕ: ОПАСНО НИСКА ИЗБИРАТЕЛНА АКТИВНОСТ /// ДЕЙСТВИЕ:
          ПОВИШАВАМЕ ИЗБИРАТЕЛНАТА АКТИВНОСТ /// ТЪРСИМ ТВОЯ ГЛАС /// ВНИМАНИЕ:
          ОПАСНО НИСКА ИЗБИРАТЕЛНА АКТИВНОСТ /// ДЕЙСТВИЕ: ПОВИШАВАМЕ
          ИЗБИРАТЕЛНАТА АКТИВНОСТ /// ТЪРСИМ ТВОЯ ГЛАС ///
        </div>
      </div>
    </section>

    <!-- Section 2: About (The Mission) -->
    <section id="about" class="py-24 bg-white relative">
      <div class="container-custom">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <!-- Industrial Image Container -->
          <div
            class="relative pl-8 pt-8 border-l-2 border-t-2 border-vote-navy/20"
          >
            <div
              class="absolute top-0 left-0 bg-vote-navy text-white text-xs font-mono px-2 py-1"
            >
              ФИГ. 01: ГРАЖДАНСКИ ДЪЛГ
            </div>
            <img
              src="/images/landing_vote.jpg"
              alt="Граждани обсъждат"
              class="w-full contrast-125 transition-all duration-500"
            />
            <!-- Decorative Crosshairs -->
            <div class="absolute -bottom-4 -right-4 text-vote-green text-4xl">
              +
            </div>
          </div>

          <div class="space-y-8">
            <h2
              class="text-5xl font-heading font-bold uppercase text-vote-navy leading-none"
            >
              Защо <span class="text-vote-green">гласуването</span><br />изобщо
              има значение?
            </h2>

            <div
              class="font-mono text-sm text-vote-red uppercase tracking-wider border-b border-gray-200 pb-2"
            >
              // ПРОБЛЕМ: ОБЩЕСТВЕНА АПАТИЯ
            </div>

            <div
              class="space-y-6 text-lg text-gray-700 leading-relaxed font-sans"
            >
              <p>
                Гласуването e начинът, по който решаваме дали искаме да
                участваме в общите решения — или да оставим други да ги вземат
                вместо нас.
              </p>
              <p>
                В последните години много хора се отказаха. От умора. От
                разочарование. От усещането, че нищо не зависи от тях. Това е
                разбираемо. Но точно тогава изборите започват да тежат най-много
                — защото се решават от все по-малко хора.
              </p>

              <div
                class="bg-smoke-grey p-6 border-l-4 border-vote-navy font-mono text-sm"
              >
                <p class="font-bold text-vote-navy uppercase mb-2">
                  >> SYSTEM MESSAGE:
                </p>
                Да гласуваш не означава, че приемаш всичко такова, каквото е.
                Означава, че отказваш да бъдеш изключен от разговора за общото
                ни бъдеще.
              </div>
            </div>

            <router-link to="/why-vote">
              <BaseButton variant="accent" size="lg">
                ВИЖТЕ ФАКТИТЕ
              </BaseButton>
            </router-link>
          </div>
        </div>
      </div>
    </section>

    <!-- Section 3: Context (The Machine) -->
    <section class="py-24 bg-smoke-grey border-y border-gray-300">
      <div class="container-custom">
        <div class="max-w-4xl mx-auto text-center mb-16">
          <h2
            class="text-4xl md:text-5xl font-heading font-bold uppercase text-vote-navy mb-6"
          >
            Какво е "Ние ще гласуваме?"
          </h2>
          <div class="w-24 h-1 bg-vote-green mx-auto mb-8"></div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <BaseCard index="01" title="ЦЕЛ" class="h-full bg-white">
            <template #icon><CheckCircle class="w-8 h-8" /></template>
            Покаже реалния смисъл от всеки индивидуален глас и как той задвижва
            машината.
          </BaseCard>

          <BaseCard index="02" title="ИНФОРМАЦИЯ" class="h-full bg-white">
            <template #icon><Info class="w-8 h-8" /></template>
            Предостави обективна, техническа информация за изборния процес без
            политически шум.
          </BaseCard>

          <BaseCard index="03" title="ИЗБОР" class="h-full bg-white">
            <template #icon><AlertTriangle class="w-8 h-8" /></template>
            Помогне на всеки гражданин да направи информиран, стратегически
            избор.
          </BaseCard>
        </div>
      </div>
    </section>

    <!-- Section 4: Roadmap (Process Flow) -->
    <section class="py-24 bg-vote-navy text-white relative overflow-hidden">
      <!-- Blueprint Grid Background -->
      <div
        class="absolute inset-0 opacity-10"
        style="
          background-image: radial-gradient(#ffffff 1px, transparent 1px);
          background-size: 20px 20px;
        "
      ></div>

      <div class="container-custom relative z-10">
        <div
          class="flex flex-col md:flex-row justify-between items-end mb-16 border-b border-white/20 pb-8"
        >
          <h2 class="text-4xl md:text-6xl font-heading font-bold uppercase">
            План за действие
          </h2>
          <div class="font-mono text-vote-green mt-4 md:mt-0">
            // SEQUENCE: 1 -> 2 -> 3
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          <!-- Connecting Line (Desktop) -->
          <div
            class="hidden md:block absolute top-12 left-0 w-full h-0.5 bg-white/20 z-0"
          ></div>

          <router-link
            v-for="item in roadmapItems"
            :key="item.title"
            :to="item.to"
            class="block h-full relative z-10 group"
          >
            <div
              class="bg-vote-navy border border-white/20 p-8 hover:bg-white hover:text-vote-navy transition-all duration-300 h-full flex flex-col"
            >
              <div
                class="bg-vote-green text-vote-navy font-mono font-bold w-12 h-12 flex items-center justify-center mb-6 text-xl shadow-[4px_4px_0px_0px_rgba(255,255,255,0.2)] group-hover:shadow-[4px_4px_0px_0px_rgba(5,27,59,0.2)] transition-shadow"
              >
                {{ item.id }}
              </div>

              <h3 class="font-heading font-bold text-2xl uppercase mb-4">
                {{ item.title }}
              </h3>
              <p
                class="text-gray-400 group-hover:text-vote-navy/80 font-mono text-sm leading-relaxed mb-8 flex-grow"
              >
                {{ item.description }}
              </p>

              <div
                class="mt-auto self-end opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <ArrowRight class="w-6 h-6" />
              </div>
            </div>
          </router-link>
        </div>
      </div>
    </section>

    <!-- Section 5: Testimonials (Field Reports) -->
    <section class="py-24 bg-white">
      <div class="container-custom">
        <h2
          class="text-4xl font-heading font-bold uppercase text-vote-navy mb-16 text-center"
        >
          <span class="bg-vote-navy text-white px-2">ДОКЛАДИ</span> ОТ ГРАЖДАНИ
        </h2>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div
            v-for="t in testimonials"
            :key="t.id"
            class="bg-smoke-grey p-8 border-t-4 border-vote-green relative"
          >
            <div
              class="font-mono text-xs text-gray-400 mb-4 flex justify-between"
            >
              <span>ID: {{ t.id }}</span>
              <span>AGE: {{ t.age }}</span>
            </div>

            <p
              class="font-serif text-xl italic text-vote-navy mb-8 leading-relaxed"
            >
              "{{ t.quote }}"
            </p>

            <div class="border-t border-gray-300 pt-4">
              <div class="font-bold uppercase tracking-wider text-sm">
                {{ t.author }}
              </div>
              <div class="text-xs text-gray-500 uppercase font-mono">
                {{ t.role }}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Section 6: Final CTA (The Button) -->
    <section class="py-24 bg-smoke-grey">
      <div class="container-custom">
        <div
          class="bg-vote-navy text-white p-12 md:p-24 text-center relative overflow-hidden border-4 border-vote-navy"
        >
          <!-- Animated Background -->
          <div
            class="absolute inset-0 bg-[url('/images/noise.png')] opacity-10"
          ></div>

          <div class="relative z-10 max-w-4xl mx-auto">
            <h2
              class="text-5xl md:text-7xl font-heading font-black uppercase mb-8 leading-none"
            >
              Демокрацията работи за тези, които се
              <span
                class="text-transparent bg-clip-text bg-gradient-to-r from-vote-green to-white"
                >появяват</span
              >.
            </h2>

            <p
              class="font-mono text-vote-green mb-12 uppercase tracking-widest text-sm md:text-base"
            >
              // STATUS: AWAITING INPUT...
            </p>

            <router-link to="/how-to-vote">
              <BaseButton
                variant="accent"
                size="xl"
                class="!text-xl !px-16 !py-6 shadow-[0_0_50px_rgba(0,255,65,0.3)] animate-pulse"
              >
                [ ИНИЦИИРАНЕ НА ВОТ ]
              </BaseButton>
            </router-link>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.animate-marquee {
  animation: marquee 20s linear infinite;
}

@keyframes marquee {
  0% {
    transform: translateX(100%);
  }
  100% {
    transform: translateX(-100%);
  }
}
</style>
