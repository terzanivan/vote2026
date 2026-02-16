<script setup lang="ts">
import { ref, onMounted } from "vue";
import BaseButton from "@/components/base/BaseButton.vue";
import {
  Handshake,
  HeartHandshake,
  Share2,
  Download,
  Building2,
  CheckCircle2,
  Facebook,
  Instagram,
  Copy,
  Radio,
  FileCheck,
  Megaphone,
  Network,
} from "lucide-vue-next";

// Animated Counter Logic
const pledgeCount = ref(2547);
const targetCount = 2547; // Start base

onMounted(() => {
  let start = 0;
  const duration = 2000;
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
    desc: "INITIATE PLEDGE",
  },
  {
    title: "Доброволец",
    icon: HeartHandshake,
    href: "#volunteer",
    color: "text-vote-red",
    desc: "JOIN SQUAD",
  },
  {
    title: "Сподели",
    icon: Share2,
    href: "#share",
    color: "text-blue-400",
    desc: "BROADCAST",
  },
  {
    title: "Ресурси",
    icon: Download,
    href: "#resources",
    color: "text-purple-400",
    desc: "DOWNLOAD DATA",
  },
  {
    title: "Партньорство",
    icon: Building2,
    href: "#partners",
    color: "text-orange-400",
    desc: "ALLIANCE",
  },
];

const copyLink = () => {
  navigator.clipboard.writeText("https://vote2026.bg");
  alert("UPLINK COPIED!");
};
</script>

<template>
  <div class="get-involved bg-smoke-grey min-h-screen">
    <!-- Hero Header -->
    <section
      class="bg-vote-navy text-white py-20 relative overflow-hidden border-b-4 border-vote-green"
    >
      <div
        class="absolute inset-0 bg-[url('/images/noise.png')] opacity-10"
      ></div>
      <div class="container-custom relative z-10 text-center">
        <div
          class="flex items-center justify-center gap-4 mb-4 text-vote-green font-mono text-sm uppercase tracking-widest"
        >
          <Radio class="w-4 h-4 animate-pulse" />
          <span>Mobilization Center</span>
        </div>
        <h1
          class="font-heading font-black text-6xl md:text-8xl uppercase leading-none mb-6"
        >
          Включи се. <br />
          <span
            class="text-transparent bg-clip-text bg-gradient-to-r from-vote-green to-white"
            >От нас зависи.</span
          >
        </h1>
        <p
          class="text-xl md:text-2xl font-mono text-gray-400 max-w-2xl mx-auto border-t border-b border-vote-navy py-4 uppercase"
        >
          // SELECT OPERATION MODE:
        </p>

        <!-- Action Grid -->
        <div
          class="grid grid-cols-2 md:grid-cols-5 gap-4 md:gap-8 max-w-6xl mx-auto mt-12"
        >
          <a
            v-for="card in actionCards"
            :key="card.title"
            :href="card.href"
            class="bg-vote-navy/50 backdrop-blur-sm p-6 border border-vote-green/30 hover:bg-vote-green/10 hover:border-vote-green transition-all group flex flex-col items-center justify-center gap-4 relative overflow-hidden"
          >
            <div class="absolute top-0 right-0 p-1 opacity-50">
              <div class="w-2 h-2 bg-vote-green rounded-full"></div>
            </div>
            <component
              :is="card.icon"
              class="w-10 h-10 md:w-12 md:h-12 transition-transform group-hover:scale-110"
              :class="card.color"
            />
            <div class="text-center">
              <span
                class="block font-heading font-bold text-lg uppercase tracking-wider text-white"
              >
                {{ card.title }}
              </span>
              <span
                class="block font-mono text-[10px] text-gray-400 mt-1 tracking-widest"
              >
                // {{ card.desc }}
              </span>
            </div>
          </a>
        </div>
      </div>
    </section>

    <!-- Section 1: Pledge (Enlistment) -->
    <section
      id="pledge"
      class="py-20 md:py-32 bg-white border-b border-gray-200 scroll-mt-20"
    >
      <div class="container-custom">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <!-- Left: Counter & Info -->
          <div class="text-center lg:text-left">
            <div
              class="font-mono text-vote-green mb-2 uppercase tracking-widest"
            >
              // STATUS: ACTIVE
            </div>
            <h2
              class="text-4xl md:text-6xl font-heading font-black text-vote-navy mb-8 uppercase leading-none"
            >
              Обещай, че ще гласуваш
            </h2>

            <div
              class="bg-black text-vote-green inline-block p-8 mb-12 border-4 border-gray-800 shadow-2xl relative"
            >
              <div
                class="absolute top-2 left-2 text-[10px] text-gray-500 font-mono"
              >
                COUNTER_REF_01
              </div>
              <span
                class="block text-gray-500 text-xs font-mono uppercase tracking-widest mb-2 text-right"
              >
                CONFIRMED PLEDGES
              </span>
              <span
                class="font-mono text-6xl md:text-8xl font-bold tracking-tighter tabular-nums leading-none"
              >
                {{ pledgeCount.toLocaleString() }}
              </span>
            </div>

            <p
              class="text-xl text-gray-600 mb-8 max-w-lg mx-auto lg:mx-0 font-light border-l-4 border-vote-green pl-4"
            >
              Хората, които публично обещават, че ще гласуват, имат
              <strong class="text-vote-navy">20% по-висок шанс</strong> да го
              направят.
            </p>

            <ul
              class="space-y-4 text-left max-w-md mx-auto lg:mx-0 font-mono text-sm text-vote-navy"
            >
              <li class="flex items-center gap-3">
                <FileCheck class="text-vote-green w-6 h-6" />
                <span>>> Получаваш напомняне</span>
              </li>
              <li class="flex items-center gap-3">
                <Network class="text-vote-green w-6 h-6" />
                <span>>> Ставаш част от мрежата</span>
              </li>
            </ul>
          </div>

          <!-- Right: Form -->
          <div
            class="bg-smoke-grey p-8 md:p-12 border-2 border-vote-navy shadow-[10px_10px_0px_0px_rgba(5,27,59,1)]"
          >
            <div
              class="font-mono text-xs text-gray-400 mb-6 uppercase border-b border-gray-300 pb-2 flex justify-between"
            >
              <span>// PLEDGE FORM</span>
              <span>SECURE_LINK</span>
            </div>

            <form class="space-y-6">
              <div>
                <label
                  class="block text-xs font-mono font-bold text-vote-navy mb-2 uppercase tracking-widest"
                  >// ИМЕ:</label
                >
                <input
                  type="text"
                  class="w-full px-4 py-3 bg-white border-2 border-gray-200 focus:border-vote-green outline-none transition-colors font-mono text-vote-navy"
                  placeholder="Твоето име"
                />
              </div>
              <div>
                <label
                  class="block text-xs font-mono font-bold text-vote-navy mb-2 uppercase tracking-widest"
                  >// EMAIL:</label
                >
                <input
                  type="email"
                  class="w-full px-4 py-3 bg-white border-2 border-gray-200 focus:border-vote-green outline-none transition-colors font-mono text-vote-navy"
                  placeholder="name@example.com"
                />
              </div>
              <div>
                <label
                  class="block text-xs font-mono font-bold text-vote-navy mb-2 uppercase tracking-widest"
                  >// ГРАД:</label
                >
                <input
                  type="text"
                  class="w-full px-4 py-3 bg-white border-2 border-gray-200 focus:border-vote-green outline-none transition-colors font-mono text-vote-navy"
                  placeholder="София"
                />
              </div>
              <div>
                <label
                  class="block text-xs font-mono font-bold text-vote-navy mb-2 uppercase tracking-widest"
                  >// МОТИВАЦИЯ (ОПЦИОНАЛНО):</label
                >
                <textarea
                  class="w-full px-4 py-3 bg-white border-2 border-gray-200 focus:border-vote-green outline-none transition-colors font-mono text-vote-navy"
                  rows="3"
                  placeholder="Ще гласувам, защото..."
                ></textarea>
              </div>

              <div class="pt-4">
                <BaseButton variant="primary" size="lg" block class="!text-lg">
                  [ ПОТВЪРДИ ОБЕЩАНИЕТО ]
                </BaseButton>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>

    <!-- Section 2: Volunteer -->
    <section
      id="volunteer"
      class="py-20 md:py-32 bg-vote-navy text-white scroll-mt-20 border-b-4 border-vote-red"
    >
      <div class="container-custom text-center">
        <HeartHandshake
          class="w-24 h-24 mx-auto text-vote-green mb-8 animate-pulse"
        />
        <h2 class="text-4xl md:text-6xl font-heading font-black uppercase mb-6">
          Стани доброволец
        </h2>
        <div class="w-32 h-1 bg-vote-green mx-auto mb-8"></div>
        <p
          class="text-xl md:text-2xl font-mono text-gray-300 max-w-3xl mx-auto mb-12"
        >
          // RECRUITING: EXPERTS & AMBASSADORS.<br />
          We need active units on the ground.
        </p>
        <div class="flex flex-wrap justify-center gap-6">
          <BaseButton
            href="mailto:hey@vote2026.bg"
            variant="accent"
            size="lg"
            class="shadow-[0_0_30px_rgba(0,255,65,0.3)]"
          >
            СВЪРЖИ СЕ: HEY@VOTE2026.BG
          </BaseButton>
        </div>
      </div>
    </section>

    <!-- Section 3: Share -->
    <section
      id="share"
      class="py-20 md:py-32 bg-smoke-grey text-center scroll-mt-20 relative overflow-hidden"
    >
      <!-- Background Grid -->
      <div
        class="absolute inset-0 bg-[linear-gradient(rgba(5,27,59,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(5,27,59,0.05)_1px,transparent_1px)] bg-[size:20px_20px]"
      ></div>

      <div class="container-custom relative z-10">
        <div
          class="inline-block border-2 border-vote-navy px-4 py-1 font-mono text-vote-navy text-xs uppercase mb-6 tracking-widest bg-white"
        >
          BROADCAST SIGNAL
        </div>
        <h2
          class="text-4xl md:text-5xl font-heading font-black text-vote-navy mb-8 uppercase"
        >
          Сподели в мрежата
        </h2>
        <p class="text-xl text-gray-600 mb-12 font-mono max-w-2xl mx-auto">
          "Твоите приятели те слушат. Ако ТИ им кажеш да гласуват - по-вероятно
          е да го направят."
        </p>

        <div class="flex justify-center gap-4 md:gap-8 mb-12 flex-wrap">
          <button
            class="group relative bg-white border-2 border-vote-navy p-6 hover:bg-vote-navy transition-colors"
          >
            <Facebook class="w-8 h-8 text-vote-navy group-hover:text-white" />
            <div
              class="absolute -top-3 -right-3 bg-vote-navy text-white text-[10px] font-mono px-2 py-1 opacity-0 group-hover:opacity-100 transition-opacity"
            >
              FB_LINK
            </div>
          </button>

          <button
            class="group relative bg-white border-2 border-vote-navy p-6 hover:bg-vote-navy transition-colors"
          >
            <Instagram class="w-8 h-8 text-vote-navy group-hover:text-white" />
            <div
              class="absolute -top-3 -right-3 bg-vote-navy text-white text-[10px] font-mono px-2 py-1 opacity-0 group-hover:opacity-100 transition-opacity"
            >
              IG_LINK
            </div>
          </button>

          <button
            class="group relative bg-white border-2 border-vote-navy p-6 hover:bg-vote-navy transition-colors"
          >
            <component
              :is="'svg'"
              viewBox="0 0 24 24"
              class="w-8 h-8 fill-current text-vote-navy group-hover:text-white"
            >
              <path
                d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"
              />
            </component>
            <div
              class="absolute -top-3 -right-3 bg-vote-navy text-white text-[10px] font-mono px-2 py-1 opacity-0 group-hover:opacity-100 transition-opacity"
            >
              TT_LINK
            </div>
          </button>

          <button
            @click="copyLink"
            class="group relative bg-vote-green border-2 border-vote-green p-6 hover:bg-white hover:text-vote-green text-vote-navy transition-colors"
          >
            <Copy class="w-8 h-8" />
            <div
              class="absolute -top-3 -right-3 bg-vote-navy text-white text-[10px] font-mono px-2 py-1 opacity-0 group-hover:opacity-100 transition-opacity"
            >
              COPY_URL
            </div>
          </button>
        </div>

        <p
          class="font-heading font-black text-4xl md:text-6xl text-vote-navy/10 uppercase select-none"
        >
          #НиеЩеГласуваме
        </p>
      </div>
    </section>

    <!-- Section 4: Resources -->
    <section
      id="resources"
      class="py-20 bg-white scroll-mt-20 border-t border-gray-200"
    >
      <div class="container-custom text-center">
        <h2
          class="text-3xl font-heading font-bold text-vote-navy mb-2 uppercase"
        >
          База данни
        </h2>
        <p
          class="font-mono text-gray-400 mb-8 text-xs uppercase tracking-widest"
        >
          // DOWNLOADABLE ASSETS
        </p>

        <div class="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
          <div
            v-for="i in 4"
            :key="i"
            class="aspect-[3/4] bg-gray-50 border-2 border-dashed border-gray-300 flex flex-col items-center justify-center relative group cursor-pointer hover:border-vote-navy transition-colors"
          >
            <div
              class="absolute top-2 left-2 font-mono text-[10px] text-gray-400"
            >
              FILE_0{{ i }}.PDF
            </div>
            <FileCheck
              class="w-12 h-12 text-gray-300 group-hover:text-vote-navy transition-colors mb-4"
            />
            <span class="font-bold text-vote-navy">DOCUMENT {{ i }}</span>

            <div
              class="absolute inset-0 bg-vote-navy/90 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white flex-col gap-2"
            >
              <Download class="w-8 h-8 text-vote-green animate-bounce" />
              <span class="font-mono text-xs uppercase tracking-widest"
                >DOWNLOAD</span
              >
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Section 5: Partners -->
    <section
      id="partners"
      class="py-20 md:py-32 bg-smoke-grey scroll-mt-20 border-t border-gray-300"
    >
      <div class="container-custom max-w-4xl">
        <div class="text-center mb-12">
          <h2
            class="text-3xl md:text-5xl font-heading font-bold text-vote-navy mb-4 uppercase"
          >
            За организации
          </h2>
          <p class="text-xl font-mono text-gray-600">
            // Представляваш НПО или бизнес? Нека работим заедно.
          </p>
        </div>

        <form
          class="bg-white p-8 md:p-16 border-2 border-vote-navy shadow-[12px_12px_0px_0px_rgba(5,27,59,0.1)] relative"
        >
          <div
            class="absolute -top-3 left-1/2 -translate-x-1/2 bg-vote-navy text-white px-4 py-1 font-mono text-xs uppercase tracking-widest"
          >
            PARTNERSHIP_REQUEST
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <label
                class="block text-xs font-mono font-bold text-vote-navy mb-2 uppercase tracking-widest"
                >// ОРГАНИЗАЦИЯ:</label
              >
              <input
                type="text"
                class="w-full px-4 py-3 bg-gray-50 border-2 border-gray-200 outline-none focus:border-vote-navy transition-colors font-mono"
              />
            </div>
            <div>
              <label
                class="block text-xs font-mono font-bold text-vote-navy mb-2 uppercase tracking-widest"
                >// ТИП:</label
              >
              <select
                class="w-full px-4 py-3 bg-gray-50 border-2 border-gray-200 outline-none focus:border-vote-navy transition-colors font-mono"
              >
                <option>НПО</option>
                <option>Бизнес</option>
                <option>Медия</option>
                <option>Образование</option>
              </select>
            </div>
          </div>

          <div class="mb-6">
            <label
              class="block text-xs font-mono font-bold text-vote-navy mb-2 uppercase tracking-widest"
              >// КОНТАКТ:</label
            >
            <input
              type="text"
              class="w-full px-4 py-3 bg-gray-50 border-2 border-gray-200 outline-none focus:border-vote-navy transition-colors font-mono"
            />
          </div>

          <div class="mb-6">
            <label
              class="block text-xs font-mono font-bold text-vote-navy mb-2 uppercase tracking-widest"
              >// СЪОБЩЕНИЕ:</label
            >
            <textarea
              rows="4"
              class="w-full px-4 py-3 bg-gray-50 border-2 border-gray-200 outline-none focus:border-vote-navy transition-colors font-mono"
            ></textarea>
          </div>

          <div
            class="bg-blue-50/50 border border-blue-100 p-4 mb-8 flex gap-3 text-sm text-blue-900 font-mono"
          >
            <Building2 class="w-5 h-5 shrink-0" />
            <p>
              <strong>NOTE:</strong> Ние сме напълно независими и безпартийни.
              Не приемаме партньорства с политически партии.
            </p>
          </div>

          <BaseButton
            variant="primary"
            size="lg"
            block
            class="!text-lg uppercase"
          >
            [ ИЗПРАТИ ЗАПИТВАНЕ ]
          </BaseButton>
        </form>
      </div>
    </section>
  </div>
</template>
