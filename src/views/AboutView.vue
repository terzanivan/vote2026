<script setup lang="ts">
import {
  Users,
  Target,
  ShieldCheck,
  Map,
  Smartphone,
  Handshake,
} from "lucide-vue-next";

const teamMembers = [
  {
    name: "Мартин Атанасов",
    role: "Инициатор",
    image: "https://placehold.co/400",
  },
  {
    name: "Василена Киара Димитрова",
    role: "Комуникации",
    image: "https://placehold.co/400",
  },
  {
    name: "Александър Танев",
    role: "Стратегия",
    image: "https://placehold.co/400",
  },
  {
    name: "Ивайло Маджаров",
    role: "Координатор",
    image: "https://placehold.co/400",
  },
  { name: "Асен Лазаров", role: "Криейтив", image: "https://placehold.co/400" },
  {
    name: "Андрей Димитров",
    role: "Логистика",
    image: "https://placehold.co/400",
  },
];

const activities = [
  {
    title: "Дигитална кампания",
    description:
      "Ежедневни постове, видео истории, инфографики и онлайн инструменти.",
    icon: Smartphone,
  },
  {
    title: "Обиколка из страната",
    description:
      "Посещения в малките градове. Срещи с местни общности. Дискусии за бъдещето.",
    icon: Map,
  },
  {
    title: "Партньорства",
    description:
      "Работа с институции, граждански организации и медии за по-широк обхват.",
    icon: Handshake,
  },
];
</script>

<template>
  <div class="about-us">
    <!-- Hero / Mission -->
    <section class="py-20 md:py-32 bg-white text-center">
      <div class="container-custom max-w-4xl">
        <h1
          class="text-4xl md:text-6xl font-black text-vote-navy mb-8 uppercase tracking-tighter"
        >
          За кампанията
        </h1>
        <p class="text-xl md:text-2xl text-gray-600 leading-relaxed mb-12">
          "Ние ще гласуваме" е национална надпартийна кампания. Бяхме на
          площада. Гласът ни свали правителството. Сега е време да преместим
          този глас в урните.
        </p>

        <!-- Boxing Tip / Values -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
          <div class="p-8 bg-vote-red/10 border border-vote-red/20 rounded-sm">
            <h3 class="font-bold text-vote-red text-xl mb-2 uppercase">
              Не сме партия
            </h3>
            <p class="text-gray-700">
              Не участваме в изборите. Не подкрепяме кандидати.
            </p>
          </div>
          <div class="p-8 bg-vote-navy/5 border border-vote-navy/10 rounded-sm">
            <h3 class="font-bold text-vote-navy text-xl mb-2 uppercase">
              Не казваме за кого
            </h3>
            <p class="text-gray-700">
              Не предлагаме 'правилен избор'. Всеки решава сам.
            </p>
          </div>
          <div
            class="p-8 bg-vote-green/10 border border-vote-green/20 rounded-sm"
          >
            <h3 class="font-bold text-vote-green text-xl mb-2 uppercase">
              Казваме ДА гласуваш
            </h3>
            <p class="text-gray-700">
              Защото участието е основата на демокрацията.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Team Section -->
    <section class="py-20 md:py-32 bg-smoke-grey">
      <div class="container-custom">
        <h2
          class="text-3xl md:text-5xl font-bold text-center text-vote-navy mb-16"
        >
          Кои сме ние?
        </h2>
        <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          <div
            v-for="member in teamMembers"
            :key="member.name"
            class="bg-white p-6 rounded-sm shadow-sm hover:shadow-lg transition-shadow group text-center"
          >
            <div
              class="w-32 h-32 mx-auto mb-6 rounded-full overflow-hidden border-4 border-gray-100 group-hover:border-vote-green transition-colors"
            >
              <img
                :src="member.image"
                :alt="member.name"
                class="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
              />
            </div>
            <h3 class="text-xl font-bold text-vote-navy mb-1">
              {{ member.name }}
            </h3>
            <p
              class="text-vote-green font-medium uppercase text-sm tracking-widest"
            >
              {{ member.role }}
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Activities -->
    <section class="py-20 bg-white">
      <div class="container-custom">
        <h2
          class="text-3xl md:text-5xl font-bold text-center text-vote-navy mb-16"
        >
          Какво правим?
        </h2>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div v-for="act in activities" :key="act.title" class="text-center">
            <div
              class="w-20 h-20 bg-vote-navy text-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-xl"
            >
              <component :is="act.icon" class="w-10 h-10" />
            </div>
            <h3 class="text-2xl font-bold text-vote-navy mb-4">
              {{ act.title }}
            </h3>
            <p class="text-gray-600 text-lg">{{ act.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Transparency -->
    <section
      class="py-20 md:py-32 bg-vote-navy text-white relative overflow-hidden"
    >
      <!-- Decoration -->
      <div
        class="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl -mr-48 -mt-48"
      ></div>
      <div
        class="absolute bottom-0 left-0 w-64 h-64 bg-vote-green/10 rounded-full blur-3xl -ml-32 -mb-32"
      ></div>

      <div class="container-custom relative z-10 max-w-4xl text-center">
        <h2 class="text-3xl md:text-5xl font-bold mb-8">
          Прозрачност и независимост
        </h2>
        <p class="text-xl md:text-2xl font-light text-gray-300 mb-12">
          Знаем, че в България всеки пита „Кой стои зад вас?“ <br />
          Отговорът е прост:
          <span class="text-white font-bold border-b-2 border-vote-green"
            >никой</span
          >.
        </p>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
          <div
            class="bg-white/10 p-8 rounded-sm backdrop-blur-sm border border-white/10"
          >
            <Users class="w-10 h-10 text-vote-green mb-4" />
            <h3 class="text-xl font-bold mb-2">Напълно доброволно</h3>
            <p class="text-gray-300">
              Никой от организаторите не получава средства. Всички даряват време
              и енергия безвъзмездно.
            </p>
          </div>
          <div
            class="bg-white/10 p-8 rounded-sm backdrop-blur-sm border border-white/10"
          >
            <Target class="w-10 h-10 text-vote-green mb-4" />
            <h3 class="text-xl font-bold mb-2">Без чужди интереси</h3>
            <p class="text-gray-300">
              Не работим за партии, олигарси или външни сили. Единствената ни
              цел е повече хора да гласуват.
            </p>
          </div>
          <div
            class="bg-white/10 p-8 rounded-sm backdrop-blur-sm border border-white/10"
          >
            <ShieldCheck class="w-10 h-10 text-vote-green mb-4" />
            <h3 class="text-xl font-bold mb-2">Прозрачна подкрепа</h3>
            <p class="text-gray-300">
              Приемаме дарения само от граждани, които искат да помогнат. Всички
              отчети ще са публични.
            </p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
