<script setup lang="ts">
import { ref, onMounted } from "vue";
import BaseButton from "@/components/base/BaseButton.vue";
import BaseCard from "@/components/base/BaseCard.vue";
import {
  Handshake,
  HeartHandshake,
  Share2,
  Download,
  Building2,
  CheckCircle2,
  Facebook,
  Instagram,
  Twitter,
  Copy,
} from "lucide-vue-next";

// Animated Counter Logic
const pledgeCount = ref(2547);
const targetCount = 2547; // Start base

onMounted(() => {
  // Simple animation on mount
  let start = 0;
  const duration = 2000;
  const stepTime = Math.abs(Math.floor(duration / targetCount));

  const timer = setInterval(() => {
    start += 50;
    pledgeCount.value = start;
    if (start >= targetCount) {
      pledgeCount.value = targetCount;
      clearInterval(timer);
    }
  }, 10);
});

const actionCards = [
  {
    title: "Обещай",
    icon: Handshake,
    href: "#pledge",
    color: "text-vote-green",
  },
  {
    title: "Доброволец",
    icon: HeartHandshake,
    href: "#volunteer",
    color: "text-vote-red",
  },
  {
    title: "Сподели",
    icon: Share2,
    href: "#share",
    color: "text-blue-500",
  },
  {
    title: "Ресурси",
    icon: Download,
    href: "#resources",
    color: "text-purple-500",
  },
  {
    title: "Партньорство",
    icon: Building2,
    href: "#partners",
    color: "text-orange-500",
  },
];

const copyLink = () => {
  navigator.clipboard.writeText("https://vote2026.bg");
  alert("Линкът е копиран!");
};
</script>

<template>
  <div class="get-involved">
    <!-- Hero -->
    <section class="py-20 bg-vote-navy text-white text-center">
      <div class="container-custom">
        <h1 class="text-4xl md:text-6xl font-black uppercase mb-6">
          Включи се и ти. <br />
          От нас зависи.
        </h1>
        <p class="text-xl md:text-2xl font-light text-gray-300 mb-12">
          Избери как искаш да помогнеш.
        </p>

        <!-- Action Grid -->
        <div
          class="grid grid-cols-2 md:grid-cols-5 gap-4 md:gap-8 max-w-5xl mx-auto"
        >
          <a
            v-for="card in actionCards"
            :key="card.title"
            :href="card.href"
            class="bg-white/10 backdrop-blur-sm p-6 rounded-lg hover:bg-white/20 transition-all group flex flex-col items-center justify-center gap-4 border border-white/10"
          >
            <component
              :is="card.icon"
              class="w-10 h-10 md:w-12 md:h-12 transition-transform group-hover:scale-110"
              :class="card.color"
            />
            <span class="font-bold text-sm md:text-lg uppercase tracking-wider">
              {{ card.title }}
            </span>
          </a>
        </div>
      </div>
    </section>

    <!-- Section 1: Pledge -->
    <section id="pledge" class="py-20 md:py-32 bg-white scroll-mt-20">
      <div class="container-custom">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <!-- Left: Counter & Info -->
          <div class="text-center lg:text-left">
            <h2 class="text-3xl md:text-5xl font-bold text-vote-navy mb-8">
              Обещай, че ще гласуваш
            </h2>
            <div
              class="bg-smoke-grey inline-block p-8 rounded-2xl mb-8 border border-gray-200 shadow-inner"
            >
              <span
                class="block text-gray-500 text-sm uppercase tracking-widest mb-2"
              >
                Досега обещаха
              </span>
              <span
                class="text-6xl md:text-8xl font-black text-vote-green tabular-nums leading-none"
              >
                {{ pledgeCount.toLocaleString() }}
              </span>
            </div>
            <p class="text-xl text-gray-600 mb-8 max-w-lg mx-auto lg:mx-0">
              Хората, които публично обещават, че ще гласуват, имат 20% по-висок
              шанс да го направят.
            </p>
            <ul class="space-y-4 text-left max-w-md mx-auto lg:mx-0">
              <li class="flex items-center gap-3">
                <CheckCircle2 class="text-vote-green w-6 h-6" />
                <span>Получаваш напомняне преди изборите</span>
              </li>
              <li class="flex items-center gap-3">
                <CheckCircle2 class="text-vote-green w-6 h-6" />
                <span>Ставаш част от движението</span>
              </li>
            </ul>
          </div>

          <!-- Right: Form -->
          <div
            class="bg-white shadow-2xl p-8 md:p-12 rounded-sm border-t-4 border-vote-green"
          >
            <form class="space-y-6">
              <div>
                <label class="block text-sm font-bold text-gray-700 mb-2"
                  >Име</label
                >
                <input
                  type="text"
                  class="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-sm focus:ring-2 focus:ring-vote-green focus:border-transparent outline-none transition-all"
                  placeholder="Твоето име"
                />
              </div>
              <div>
                <label class="block text-sm font-bold text-gray-700 mb-2"
                  >Email</label
                >
                <input
                  type="email"
                  class="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-sm focus:ring-2 focus:ring-vote-green focus:border-transparent outline-none transition-all"
                  placeholder="name@example.com"
                />
              </div>
              <div>
                <label class="block text-sm font-bold text-gray-700 mb-2"
                  >Град</label
                >
                <input
                  type="text"
                  class="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-sm focus:ring-2 focus:ring-vote-green focus:border-transparent outline-none transition-all"
                  placeholder="София, Пловдив..."
                />
              </div>
              <div>
                <label class="block text-sm font-bold text-gray-700 mb-2"
                  >Защо ще гласуваш? (Опционално)</label
                >
                <textarea
                  class="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-sm focus:ring-2 focus:ring-vote-green focus:border-transparent outline-none transition-all"
                  rows="3"
                  placeholder="Ще гласувам, защото..."
                ></textarea>
              </div>
              <BaseButton
                variant="primary"
                size="lg"
                class="w-full justify-center"
              >
                Обещавам!
              </BaseButton>
            </form>
          </div>
        </div>
      </div>
    </section>

    <!-- Section 2: Volunteer -->
    <section
      id="volunteer"
      class="py-20 md:py-32 bg-vote-navy text-white scroll-mt-20"
    >
      <div class="container-custom text-center">
        <HeartHandshake class="w-24 h-24 mx-auto text-vote-green mb-8" />
        <h2 class="text-3xl md:text-5xl font-bold mb-6">Стани доброволец</h2>
        <p
          class="text-xl md:text-2xl font-light text-gray-300 max-w-3xl mx-auto mb-12"
        >
          Искаш да направиш повече от обещание? Кампанията се нуждае от експерти
          и посланици. Всички те са сърцето на "Ние ще гласуваме".
        </p>
        <div class="flex flex-wrap justify-center gap-6">
          <BaseButton href="mailto:hey@vote2026.bg" variant="accent" size="lg">
            Пиши ни на hey@vote2026.bg
          </BaseButton>
        </div>
      </div>
    </section>

    <!-- Section 3: Share -->
    <section
      id="share"
      class="py-20 md:py-32 bg-smoke-grey text-center scroll-mt-20"
    >
      <div class="container-custom">
        <h2 class="text-3xl md:text-5xl font-bold text-vote-navy mb-8">
          Сподели в социалните мрежи
        </h2>
        <p class="text-xl text-gray-600 mb-12">
          Твоите приятели те слушат. Ако ТИ им кажеш да гласуват - по-вероятно е
          да го направят.
        </p>
        <div class="flex justify-center gap-6 md:gap-12 mb-12">
          <button
            class="bg-[#1877F2] p-6 rounded-full text-white hover:scale-110 transition-transform"
          >
            <Facebook class="w-8 h-8" />
          </button>
          <button
            class="bg-gradient-to-br from-[#833AB4] via-[#FD1D1D] to-[#FCAF45] p-6 rounded-full text-white hover:scale-110 transition-transform"
          >
            <Instagram class="w-8 h-8" />
          </button>
          <button
            class="bg-black p-6 rounded-full text-white hover:scale-110 transition-transform"
          >
            <component
              :is="'svg'"
              viewBox="0 0 24 24"
              class="w-8 h-8 fill-current"
            >
              <!-- TikTok Icon Path Placeholder -->
              <path
                d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"
              />
            </component>
          </button>
          <button
            @click="copyLink"
            class="bg-gray-200 p-6 rounded-full text-gray-700 hover:bg-gray-300 hover:scale-110 transition-transform"
          >
            <Copy class="w-8 h-8" />
          </button>
        </div>
        <p class="font-bold text-2xl text-vote-navy tracking-widest">
          #НиеЩеГласуваме
        </p>
      </div>
    </section>

    <!-- Section 4: Resources -->
    <section
      id="resources"
      class="py-20 bg-white scroll-mt-20 border-t border-gray-100"
    >
      <div class="container-custom text-center">
        <h2 class="text-3xl font-bold text-vote-navy mb-8">Ресурси</h2>
        <div class="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
          <!-- Mock Placeholders -->
          <div
            v-for="i in 4"
            :key="i"
            class="aspect-[3/4] bg-gray-100 rounded-sm flex items-center justify-center relative group cursor-pointer border border-gray-200"
          >
            <span class="text-gray-400 font-bold">PDF {{ i }}</span>
            <div
              class="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white flex-col gap-2"
            >
              <Download class="w-8 h-8" />
              <span>Свали</span>
            </div>
          </div>
        </div>
        <p class="mt-8 text-gray-500 italic">
          Очаквайте скоро банери и указания...
        </p>
      </div>
    </section>

    <!-- Section 5: Partners -->
    <section id="partners" class="py-20 md:py-32 bg-smoke-grey scroll-mt-20">
      <div class="container-custom max-w-4xl">
        <div class="text-center mb-12">
          <h2 class="text-3xl md:text-5xl font-bold text-vote-navy mb-4">
            За организации и партньори
          </h2>
          <p class="text-xl text-gray-600">
            Представляваш НПО, студентска организация или бизнес? Нека работим
            заедно.
          </p>
        </div>

        <form
          class="bg-white p-8 md:p-12 rounded-sm shadow-xl space-y-6 border-t-4 border-vote-navy"
        >
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label class="block text-sm font-bold text-gray-700 mb-2"
                >Организация</label
              >
              <input
                type="text"
                class="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-sm outline-none focus:ring-2 focus:ring-vote-navy"
              />
            </div>
            <div>
              <label class="block text-sm font-bold text-gray-700 mb-2"
                >Вид</label
              >
              <select
                class="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-sm outline-none focus:ring-2 focus:ring-vote-navy"
              >
                <option>НПО</option>
                <option>Бизнес</option>
                <option>Медия</option>
                <option>Образователна институция</option>
              </select>
            </div>
          </div>
          <div>
            <label class="block text-sm font-bold text-gray-700 mb-2"
              >Контактно лице</label
            >
            <input
              type="text"
              class="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-sm outline-none focus:ring-2 focus:ring-vote-navy"
            />
          </div>
          <div>
            <label class="block text-sm font-bold text-gray-700 mb-2"
              >Email & Телефон</label
            >
            <input
              type="text"
              class="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-sm outline-none focus:ring-2 focus:ring-vote-navy"
            />
          </div>
          <div>
            <label class="block text-sm font-bold text-gray-700 mb-2"
              >Как искате да помогнете?</label
            >
            <textarea
              rows="4"
              class="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-sm outline-none focus:ring-2 focus:ring-vote-navy"
            ></textarea>
          </div>

          <div
            class="bg-blue-50 p-4 rounded-sm flex gap-3 text-sm text-blue-800 border border-blue-100"
          >
            <Building2 class="w-5 h-5 shrink-0" />
            <p>
              <strong>ВАЖНО:</strong> Ние сме напълно независими и безпартийни.
              Не приемаме партньорства с политически партии.
            </p>
          </div>

          <BaseButton variant="primary" size="lg" class="w-full justify-center"
            >Изпрати запитване</BaseButton
          >
        </form>
      </div>
    </section>
  </div>
</template>
