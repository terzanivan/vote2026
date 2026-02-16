<script setup lang="ts">
import BaseButton from "@/components/base/BaseButton.vue";
import BaseCard from "@/components/base/BaseCard.vue";
import AppCountdown from "@/components/features/AppCountdown.vue";
import { Info, HelpCircle, GraduationCap } from "lucide-vue-next";

const roadmapItems = [
  {
    title: "Кампанията",
    description:
      "Научете повече за нашата надпартийна мисия за повишаване на гражданската активност.",
    icon: Info,
    to: "/about",
  },
  {
    title: "Значението на гласа",
    description:
      "Разберете как вашият индивидуален избор оформя колективното бъдеще.",
    icon: HelpCircle,
    to: "/why-vote",
  },
  {
    title: "Процедури за гласуване",
    description:
      "Лесна и достъпна информация за това как да се регистрирате и да гласувате.",
    icon: GraduationCap,
    to: "/how-to-vote",
  },
];

const testimonials = [
  {
    quote:
      "Ще гласувам, защото искам децата ми да растат в страна, в която гласът им има значение.",
    author: "Иван, 42г., Инженер",
  },
  {
    quote:
      "Преди мислех, че няма смисъл, но разбрах, че мълчанието също е избор, който някой друг ще използва.",
    author: "Елена, 21г., Студент",
  },
  {
    quote:
      "Видял съм много промени. Най-добрите винаги са започвали от избирателната урна.",
    author: "Георги, 68г., Пенсионер",
  },
];
</script>

<template>
  <div class="home">
    <!-- Section 1: Hero -->
    <section
      class="relative h-[90vh] min-h-[700px] flex items-center justify-start overflow-hidden"
    >
      <!-- Background Image with Overlay -->
      <div class="absolute inset-0">
        <img
          src="/images/landing_crowd.jpg"
          alt="Civic gathering in Bulgaria"
          class="h-full w-full object-cover"
        />
        <div class="absolute inset-0 bg-black/40"></div>
        <div
          class="absolute inset-0 bg-gradient-to-r from-vote-navy/80 via-vote-navy/40 to-transparent"
        ></div>
      </div>

      <div class="container-custom relative z-10 w-full">
        <div class="max-w-4xl reveal-on-scroll">
          <h1
            class="mb-4 font-black text-5xl sm:text-6xl md:text-8xl text-left text-white tracking-tighter uppercase leading-[0.9]"
          >
            Ние ще <br class="hidden sm:block" />
            гласуваме.
          </h1>
          <p
            class="text-2xl sm:text-4xl text-white font-light mb-12 text-left italic opacity-90"
          >
            А ти? Остават още:
          </p>

          <div
            class="inline-flex justify-start bg-black/30 backdrop-blur-md p-6 sm:p-10 rounded-sm border border-white/10 shadow-2xl"
          >
            <AppCountdown target-date="2026-04-05T00:00:00" />
          </div>

          <div class="mt-12 flex flex-wrap gap-4">
            <router-link to="/about">
              <BaseButton variant="accent" size="lg" as="span">
                Научете повече
              </BaseButton>
            </router-link>
            <router-link to="/why-vote">
              <BaseButton
                variant="outline"
                size="lg"
                as="span"
                class="!border-white !text-white hover:!bg-white hover:!text-vote-navy"
              >
                Защо е важно?
              </BaseButton>
            </router-link>
          </div>
        </div>
      </div>
    </section>

    <!-- Section 2: About the Movement -->
    <section id="about" class="py-20 md:py-32 bg-white">
      <div class="container-custom">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div class="relative group">
            <div
              class="absolute -inset-4 bg-vote-green/10 rounded-sm blur-2xl group-hover:bg-vote-green/20 transition-all duration-500"
            ></div>
            <img
              src="/images/landing_vote.jpg"
              alt="Граждани обсъждат гражданския дълг"
              class="relative rounded-md shadow-2xl w-full aspect-[4/3] object-cover bg-smoke-grey"
            />
          </div>
          <div class="reveal-on-scroll">
            <h2
              class="text-4xl md:text-5xl font-bold text-vote-navy mb-8 leading-tight"
            >
              Защо гласуването изобщо има значение? 🤨
            </h2>
            <div class="space-y-6 text-lg text-gray-600 leading-relaxed">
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
              <p
                class="font-bold text-vote-navy italic border-l-4 border-vote-green pl-6 py-2"
              >
                Да гласуваш не означава, че приемаш всичко такова, каквото е.
                Означава, че отказваш да бъдеш изключен от разговора за общото
                ни бъдеще.
              </p>
            </div>
            <div class="mt-10">
              <router-link to="/why-vote">
                <BaseButton variant="primary" size="lg" as="span"
                  >Вижте фактите</BaseButton
                >
              </router-link>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Section 3: The Context (What is it?) -->
    <section class="py-20 md:py-32 bg-smoke-grey overflow-hidden">
      <div class="container-custom">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div class="order-2 lg:order-1 reveal-on-scroll">
            <h2 class="text-3xl md:text-4xl font-bold text-vote-navy mb-8">
              Какво е "Ние ще гласуваме?"
            </h2>
            <div class="space-y-8 text-xl text-gray-600">
              <p>Гражданска инициатива, чията цел e да:</p>
              <ul class="space-y-4">
                <li class="flex items-start gap-3">
                  <span class="text-vote-green font-bold text-2xl leading-none"
                    >✓</span
                  >
                  <span>Покаже реалния смисъл от всеки индивидуален глас</span>
                </li>
                <li class="flex items-start gap-3">
                  <span class="text-vote-green font-bold text-2xl leading-none"
                    >✓</span
                  >
                  <span
                    >Предостави обективна информация за изборния процес</span
                  >
                </li>
                <li class="flex items-start gap-3">
                  <span class="text-vote-green font-bold text-2xl leading-none"
                    >✓</span
                  >
                  <span
                    >Помогне на всеки гражданин да направи информиран
                    избор</span
                  >
                </li>
              </ul>
            </div>
          </div>
          <div class="order-1 lg:order-2">
            <div class="relative">
              <div
                class="absolute -top-10 -right-10 w-64 h-64 bg-vote-green/10 rounded-full blur-3xl"
              ></div>
              <img
                src="/images/landing_vote.jpg"
                alt="Гражданско участие"
                class="relative rounded-md shadow-xl w-full aspect-video object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Section 4: Site Roadmap -->
    <section class="py-20 md:py-32 bg-white">
      <div class="container-custom">
        <div class="text-center max-w-3xl mx-auto mb-16">
          <h2 class="text-3xl md:text-4xl font-bold text-vote-navy mb-4">
            Навигирайте в кампанията
          </h2>
          <p class="text-gray-600 text-lg">
            Всичко, което трябва да знаете за изборите през 2026г. на едно
            място.
          </p>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <router-link
            v-for="item in roadmapItems"
            :key="item.title"
            :to="item.to"
            class="block h-full"
          >
            <BaseCard
              class="reveal-on-scroll h-full hover:shadow-lg transition-shadow"
            >
              <template #icon>
                <component :is="item.icon" class="h-10 w-10 text-vote-green" />
              </template>
              <template #title>{{ item.title }}</template>
              <p class="text-gray-600">{{ item.description }}</p>
            </BaseCard>
          </router-link>
        </div>
      </div>
    </section>

    <!-- Section 5: The Human Element -->
    <section
      class="py-20 md:py-32 bg-vote-navy text-white relative overflow-hidden"
    >
      <!-- Decorative background elements -->
      <div
        class="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none"
      >
        <div
          class="absolute top-10 left-10 w-96 h-96 border-2 border-white rounded-full"
        ></div>
        <div
          class="absolute bottom-10 right-10 w-64 h-64 border-2 border-white rounded-full"
        ></div>
      </div>

      <div class="container-custom relative z-10">
        <h2 class="text-3xl md:text-5xl font-bold text-center mb-16">
          Защо другите ще гласуват?
        </h2>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div
            v-for="(t, idx) in testimonials"
            :key="t.author"
            class="bg-white/5 p-10 rounded-sm backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-colors duration-300"
            :style="{ animationDelay: `${idx * 0.2}s` }"
          >
            <div class="text-5xl text-vote-green opacity-40 mb-4 font-serif">
              "
            </div>
            <p class="text-xl italic mb-8 relative z-10">{{ t.quote }}</p>
            <div class="flex items-center gap-4">
              <div class="w-10 h-1 bg-vote-green"></div>
              <p
                class="text-vote-green font-bold uppercase tracking-wider text-sm"
              >
                {{ t.author }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Final CTA Banner -->
    <section class="py-24 md:py-32 bg-white">
      <div class="container-custom">
        <div
          class="bg-gradient-to-br from-vote-navy via-vote-navy to-vote-navy/90 text-white p-12 md:p-24 rounded-sm text-center relative overflow-hidden shadow-2xl"
        >
          <div
            class="absolute top-0 right-0 w-96 h-96 bg-vote-green/10 rounded-full -mr-48 -mt-48 blur-3xl"
          ></div>
          <div
            class="absolute bottom-0 left-0 w-64 h-64 bg-vote-red/5 rounded-full -ml-32 -mb-32 blur-3xl"
          ></div>

          <div class="relative z-10 max-w-4xl mx-auto">
            <h2
              class="text-4xl md:text-6xl font-black mb-10 leading-[1.1] tracking-tighter uppercase"
            >
              Демокрацията работи за тези, които се появяват.
            </h2>
            <p class="text-xl md:text-2xl text-gray-300 mb-12 font-light">
              Тази пролет, ще останете ли отстрани или ще участвате в решението?
            </p>
            <div class="flex flex-wrap justify-center gap-6">
              <router-link to="/how-to-vote">
                <BaseButton
                  variant="accent"
                  size="lg"
                  as="span"
                  class="!px-12 !py-5 text-xl uppercase tracking-widest shadow-[0_0_30px_rgba(99,229,58,0.3)]"
                >
                  НИЕ ИЗБРАХМЕ. НИЕ ЩЕ ГЛАСУВАМЕ. &rarr;
                </BaseButton>
              </router-link>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
