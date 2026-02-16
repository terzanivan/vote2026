<script setup lang="ts">
import {
  Users,
  Target,
  ShieldCheck,
  Map,
  Smartphone,
  Handshake,
  User,
  Fingerprint,
} from "lucide-vue-next";

const teamMembers = [
  {
    name: "Мартин Атанасов",
    role: "Инициатор",
    image: "https://placehold.co/400/051b3b/00ff41?text=MA",
  },
  {
    name: "Василена К. Димитрова",
    role: "Комуникации",
    image: "https://placehold.co/400/051b3b/00ff41?text=VD",
  },
  {
    name: "Александър Танев",
    role: "Стратегия",
    image: "https://placehold.co/400/051b3b/00ff41?text=AT",
  },
  {
    name: "Ивайло Маджаров",
    role: "Координатор",
    image: "https://placehold.co/400/051b3b/00ff41?text=IM",
  },
  {
    name: "Асен Лазаров",
    role: "Криейтив",
    image: "https://placehold.co/400/051b3b/00ff41?text=AL",
  },
  {
    name: "Андрей Димитров",
    role: "Логистика",
    image: "https://placehold.co/400/051b3b/00ff41?text=AD",
  },
];

const activities = [
  {
    title: "Дигитална кампания",
    description:
      "Ежедневни постове, видео истории, инфографики и онлайн инструменти.",
    icon: Smartphone,
    code: "OP-DIGITAL",
  },
  {
    title: "Обиколка из страната",
    description:
      "Посещения в малките градове. Срещи с местни общности. Дискусии за бъдещето.",
    icon: Map,
    code: "OP-GROUND",
  },
  {
    title: "Партньорства",
    description:
      "Работа с институции, граждански организации и медии за по-широк обхват.",
    icon: Handshake,
    code: "OP-ALLIANCE",
  },
];
</script>

<template>
  <div class="about-us bg-smoke-grey min-h-screen">
    <!-- Hero / Mission -->
    <section
      class="py-20 md:py-32 bg-vote-navy text-white text-center relative overflow-hidden border-b-4 border-vote-green"
    >
      <div
        class="absolute inset-0 bg-[url('/images/noise.png')] opacity-10"
      ></div>
      <div class="container-custom relative z-10 max-w-5xl">
        <div
          class="inline-block border border-vote-green text-vote-green px-4 py-1 font-mono text-xs uppercase mb-6 tracking-widest"
        >
          Mission Briefing
        </div>
        <h1
          class="text-5xl md:text-7xl font-heading font-black mb-8 uppercase tracking-tighter"
        >
          За кампанията
        </h1>
        <p
          class="text-xl md:text-2xl text-gray-300 leading-relaxed mb-16 font-light max-w-3xl mx-auto"
        >
          "Ние ще гласуваме" е национална надпартийна кампания. Бяхме на
          площада. Гласът ни свали правителството. Сега е време да преместим
          този глас в урните.
        </p>

        <!-- Boxing Tip / Values -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
          <div
            class="p-8 bg-vote-red/10 border-2 border-vote-red relative group hover:bg-vote-red/20 transition-colors"
          >
            <div class="absolute top-2 right-2 text-vote-red opacity-50">
              <Fingerprint class="w-8 h-8" />
            </div>
            <h3
              class="font-heading font-bold text-vote-red text-2xl mb-4 uppercase"
            >
              Не сме партия
            </h3>
            <p class="text-gray-300 font-mono text-sm">
              // Не участваме в изборите. Не подкрепяме кандидати.
            </p>
          </div>
          <div
            class="p-8 bg-white/5 border-2 border-white/20 relative group hover:bg-white/10 transition-colors"
          >
            <div class="absolute top-2 right-2 text-white opacity-50">
              <Target class="w-8 h-8" />
            </div>
            <h3
              class="font-heading font-bold text-white text-2xl mb-4 uppercase"
            >
              Не казваме за кого
            </h3>
            <p class="text-gray-300 font-mono text-sm">
              // Не предлагаме 'правилен избор'. Всеки решава сам.
            </p>
          </div>
          <div
            class="p-8 bg-vote-green/10 border-2 border-vote-green relative group hover:bg-vote-green/20 transition-colors"
          >
            <div class="absolute top-2 right-2 text-vote-green opacity-50">
              <ShieldCheck class="w-8 h-8" />
            </div>
            <h3
              class="font-heading font-bold text-vote-green text-2xl mb-4 uppercase"
            >
              Казваме ДА гласуваш
            </h3>
            <p class="text-gray-300 font-mono text-sm">
              // Защото участието е основата на демокрацията.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Team Section -->
    <section class="py-20 md:py-32 bg-smoke-grey">
      <div class="container-custom">
        <h2
          class="text-4xl md:text-6xl font-heading font-black text-center text-vote-navy mb-16 uppercase"
        >
          Команден състав
        </h2>
        <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          <div
            v-for="(member, idx) in teamMembers"
            :key="member.name"
            class="bg-white p-0 border-2 border-vote-navy hover:shadow-[8px_8px_0px_0px_rgba(5,27,59,1)] transition-all group"
          >
            <div
              class="relative aspect-square border-b-2 border-vote-navy overflow-hidden"
            >
              <img
                :src="member.image"
                :alt="member.name"
                class="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 scale-100 group-hover:scale-105"
              />
              <div
                class="absolute bottom-0 left-0 bg-vote-navy text-white px-3 py-1 font-mono text-xs uppercase"
              >
                ID: UNIT-{{ String(idx + 1).padStart(2, "0") }}
              </div>
            </div>
            <div class="p-6">
              <h3
                class="text-xl font-heading font-bold text-vote-navy mb-1 uppercase"
              >
                {{ member.name }}
              </h3>
              <p
                class="text-vote-green font-mono font-bold uppercase text-xs tracking-widest bg-vote-navy inline-block px-2 py-1"
              >
                {{ member.role }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Activities -->
    <section class="py-20 bg-white border-y border-gray-200">
      <div class="container-custom">
        <h2
          class="text-4xl md:text-6xl font-heading font-black text-center text-vote-navy mb-16 uppercase"
        >
          Операции
        </h2>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div
            v-for="act in activities"
            :key="act.title"
            class="border-l-4 border-vote-green pl-6 hover:bg-smoke-grey transition-colors p-4"
          >
            <div class="flex items-center justify-between mb-4">
              <component :is="act.icon" class="w-10 h-10 text-vote-navy" />
              <span class="font-mono text-xs text-gray-400 uppercase">{{
                act.code
              }}</span>
            </div>
            <h3
              class="text-2xl font-heading font-bold text-vote-navy mb-4 uppercase"
            >
              {{ act.title }}
            </h3>
            <p class="text-gray-600 text-lg font-mono text-sm leading-relaxed">
              {{ act.description }}
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Transparency -->
    <section
      class="py-20 md:py-32 bg-vote-navy text-white relative overflow-hidden"
    >
      <!-- Background Grid -->
      <div
        class="absolute inset-0 bg-[linear-gradient(rgba(0,255,65,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,255,65,0.03)_1px,transparent_1px)] bg-[size:40px_40px]"
      ></div>

      <div class="container-custom relative z-10 max-w-5xl text-center">
        <h2 class="text-4xl md:text-6xl font-heading font-black mb-8 uppercase">
          Прозрачност <span class="text-vote-green">&</span> Независимост
        </h2>

        <div
          class="border border-vote-green/30 bg-vote-navy/50 p-8 md:p-12 backdrop-blur-sm max-w-4xl mx-auto"
        >
          <p
            class="text-xl md:text-2xl font-mono text-gray-300 mb-12 uppercase"
          >
            // Знаем, че в България всеки пита „Кой стои зад вас?“ <br />
            // Отговорът е прост:
            <span
              class="text-vote-green font-bold border-b-2 border-vote-green ml-2"
              >НИКОЙ</span
            >.
          </p>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
            <div class="border-l-2 border-vote-green pl-4">
              <Users class="w-8 h-8 text-vote-green mb-4" />
              <h3 class="font-heading font-bold text-lg mb-2 uppercase">
                Напълно доброволно
              </h3>
              <p class="text-gray-400 text-xs font-mono">
                Никой от организаторите не получава средства. Всички даряват
                време и енергия безвъзмездно.
              </p>
            </div>
            <div class="border-l-2 border-vote-green pl-4">
              <Target class="w-8 h-8 text-vote-green mb-4" />
              <h3 class="font-heading font-bold text-lg mb-2 uppercase">
                Без чужди интереси
              </h3>
              <p class="text-gray-400 text-xs font-mono">
                Не работим за партии, олигарси или външни сили. Единствената ни
                цел е повече хора да гласуват.
              </p>
            </div>
            <div class="border-l-2 border-vote-green pl-4">
              <ShieldCheck class="w-8 h-8 text-vote-green mb-4" />
              <h3 class="font-heading font-bold text-lg mb-2 uppercase">
                Прозрачна подкрепа
              </h3>
              <p class="text-gray-400 text-xs font-mono">
                Приемаме дарения само от граждани, които искат да помогнат.
                Всички отчети ще са публични.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
