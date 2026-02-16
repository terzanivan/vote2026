<script setup lang="ts">
import { ref } from "vue";
import BaseAccordion from "@/components/base/BaseAccordion.vue";
import BaseButton from "@/components/base/BaseButton.vue";
import {
  MapPin,
  IdCard,
  MousePointer2,
  CheckCircle,
  Box,
  Globe,
  FileText,
  UserX,
  RefreshCcw,
  EyeOff,
  ClipboardList,
} from "lucide-vue-next";

const activeTab = ref<"in-country" | "abroad">("in-country");
const completedSteps = ref<number[]>([]);

const toggleStep = (step: number) => {
  if (completedSteps.value.includes(step)) {
    completedSteps.value = completedSteps.value.filter((s) => s !== step);
  } else {
    completedSteps.value.push(step);
  }
};

const steps = [
  {
    step: 1,
    title: "Отиди в избирателната си секция",
    description:
      "Носи валидна лична карта. Намери адреса на секцията предварително онлайн.",
    icon: MapPin,
  },
  {
    step: 2,
    title: "Покажи личната си карта",
    description:
      "Секционната комисия ще провери дали си в списъка. Подписваш се срещу името си.",
    icon: IdCard,
  },
  {
    step: 3,
    title: "Избери как да гласуваш",
    description: "А) С машина (получаваш карта) или Б) С хартиена бюлетина.",
    icon: MousePointer2,
  },
  {
    step: 4,
    title: "Гласувай!",
    description:
      "Отбележи избора си. Можеш да гласуваш и с преференция за конкретен кандидат.",
    icon: CheckCircle,
  },
  {
    step: 5,
    title: "Пусни бюлетината",
    description:
      "Сгъни бюлетината (или разписката от машината) и я пусни в съответната урна. Върни картата (ако е машина).",
    icon: Box,
  },
];

const faqItems = [
  {
    title: "Какво е преференциален вот?",
    content:
      "Преференцията ти позволява да гласуваш не само за партия, но и за конкретен кандидат от листата (напр. номер 105). Така твоят човек има по-голям шанс да влезе в парламента.",
  },
  {
    title: "Какво значи 'Не подкрепям никого'?",
    content:
      "Това е опция в бюлетината. Гласът се брои за активност, но не се разпределя към партиите. Всъщност обаче той намалява тежестта на купения вот, но математически помага на победителите.",
  },
  {
    title: "Какво става, ако сгреша при гласуване?",
    content:
      "С машина: Можеш да промениш избора преди да натиснеш 'Гласуване'. С хартия: Ако сгрешиш ПРЕДИ да пуснеш в урната, поискай нова бюлетина от комисията (старата се унищожава).",
  },
  {
    title: "Може ли някой да види вота ми?",
    content:
      "НЕ! Гласуването е тайно. Никой няма право да вижда избора ти. Бюлетината се сгъва, а кабините осигуряват параван.",
  },
  {
    title: "Може ли да гласувам вместо роднина?",
    content:
      "НЕ! Всеки гласува ЛИЧНО. Гласуването с чужда лична карта е престъпление.",
  },
];
</script>

<template>
  <div class="how-to-vote bg-smoke-grey min-h-screen">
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
          <ClipboardList class="w-4 h-4" />
          <span>Operational Manual v.2026</span>
        </div>
        <h1
          class="font-heading font-black text-6xl md:text-8xl uppercase leading-none mb-6"
        >
          Протокол за гласуване
        </h1>
        <p
          class="text-xl md:text-2xl font-mono text-gray-400 max-w-2xl mx-auto border-t border-b border-vote-navy py-4"
        >
          // ESTIMATED TIME: 5-10 MINUTES
        </p>
      </div>
    </section>

    <!-- Tabs Navigation -->
    <section
      class="sticky top-20 z-40 bg-vote-navy/95 backdrop-blur shadow-md border-b border-white/10"
    >
      <div class="container-custom flex justify-center !border-none">
        <div class="flex">
          <button
            @click="activeTab = 'in-country'"
            class="px-8 py-6 font-heading font-bold text-xl uppercase tracking-wider transition-all relative group"
            :class="
              activeTab === 'in-country'
                ? 'text-vote-green bg-white/5'
                : 'text-gray-400 hover:text-white'
            "
          >
            <span class="mr-2">01</span> В България
            <div
              v-if="activeTab === 'in-country'"
              class="absolute bottom-0 left-0 w-full h-1 bg-vote-green"
            ></div>
          </button>

          <div class="w-px bg-white/10"></div>

          <button
            @click="activeTab = 'abroad'"
            class="px-8 py-6 font-heading font-bold text-xl uppercase tracking-wider transition-all relative group"
            :class="
              activeTab === 'abroad'
                ? 'text-vote-green bg-white/5'
                : 'text-gray-400 hover:text-white'
            "
          >
            <span class="mr-2">02</span> В Чужбина
            <div
              v-if="activeTab === 'abroad'"
              class="absolute bottom-0 left-0 w-full h-1 bg-vote-green"
            ></div>
          </button>
        </div>
      </div>
    </section>

    <!-- Tab Content: In Country -->
    <section v-if="activeTab === 'in-country'" class="py-16 md:py-24">
      <div class="container-custom max-w-4xl">
        <div class="bg-white p-8 md:p-16 border-2 border-vote-navy relative">
          <!-- Decorative Corner -->
          <div class="absolute top-0 right-0 w-16 h-16 bg-vote-navy"></div>
          <div class="absolute top-4 right-4 text-white font-mono text-xs z-10">
            STEP_BY_STEP
          </div>

          <h2
            class="text-4xl font-heading font-bold text-vote-navy mb-16 uppercase"
          >
            Инструкции за изпълнение
          </h2>

          <div
            class="relative pl-8 md:pl-12 border-l-2 border-dashed border-gray-300"
          >
            <div
              v-for="(step, idx) in steps"
              :key="step.step"
              class="relative mb-16 last:mb-0 group cursor-pointer"
              @click="toggleStep(step.step)"
            >
              <!-- Checkbox/Number -->
              <div
                class="absolute -left-[44px] md:-left-[60px] top-0 w-10 h-10 md:w-14 md:h-14 border-2 transition-all duration-300 flex items-center justify-center font-bold text-lg md:text-xl z-10"
                :class="
                  completedSteps.includes(step.step)
                    ? 'bg-vote-green border-vote-green text-vote-navy shadow-[0_0_15px_rgba(0,255,65,0.4)]'
                    : 'bg-white border-vote-navy text-vote-navy group-hover:border-vote-green group-hover:text-vote-green'
                "
              >
                <CheckCircle
                  v-if="completedSteps.includes(step.step)"
                  class="w-6 h-6"
                />
                <span v-else>{{ String(step.step).padStart(2, "0") }}</span>
              </div>

              <!-- Content -->
              <div
                class="group-hover:translate-x-2 transition-transform duration-300"
              >
                <h3
                  class="text-xl md:text-2xl font-bold text-vote-navy mb-2 uppercase flex items-center gap-3"
                  :class="{
                    'line-through opacity-50': completedSteps.includes(
                      step.step,
                    ),
                  }"
                >
                  {{ step.title }}
                </h3>
                <p
                  class="text-gray-600 font-mono text-sm md:text-base leading-relaxed border-l-2 border-transparent pl-4 group-hover:border-vote-green/50 transition-colors"
                  :class="{ 'opacity-50': completedSteps.includes(step.step) }"
                >
                  {{ step.description }}
                </p>
              </div>
            </div>
          </div>

          <div
            class="mt-12 pt-8 border-t border-gray-100 flex justify-between items-center text-sm font-mono text-gray-400"
          >
            <span
              >PROGRESS: {{ completedSteps.length }} / {{ steps.length }}</span
            >
            <span
              v-if="completedSteps.length === steps.length"
              class="text-vote-green font-bold animate-pulse"
              >MISSION READY</span
            >
          </div>
        </div>
      </div>
    </section>

    <!-- Tab Content: Abroad -->
    <section v-else class="py-16 md:py-24">
      <div class="container-custom">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          <!-- Option 1 -->
          <div
            class="bg-vote-navy text-white p-10 border-2 border-vote-green relative overflow-hidden group hover:shadow-[0_0_30px_rgba(0,255,65,0.1)] transition-shadow"
          >
            <div
              class="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity"
            >
              <FileText class="w-32 h-32" />
            </div>

            <div
              class="bg-vote-green text-vote-navy px-3 py-1 text-xs font-bold uppercase inline-block mb-6"
            >
              Препоръчително
            </div>

            <h3 class="text-3xl font-heading font-bold mb-6 uppercase">
              Подай заявление
            </h3>

            <div
              class="font-mono text-sm text-gray-300 mb-8 space-y-4 border-l border-white/20 pl-4"
            >
              <p>
                Подай електронно заявление през сайта на ЦИК. Това гарантира, че
                ще бъдеш включен в списъците.
              </p>
              <ul class="space-y-2 text-vote-green">
                <li>>> Става онлайн за 2 минути</li>
                <li>>> Трябва ти само ЕГН и адрес</li>
              </ul>
            </div>

            <BaseButton
              href="https://www.cik.bg"
              target="_blank"
              variant="accent"
              class="w-full"
            >
              Към сайта на ЦИК
            </BaseButton>
          </div>

          <!-- Option 2 -->
          <div
            class="bg-white p-10 border-2 border-vote-navy relative overflow-hidden group"
          >
            <div
              class="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity"
            >
              <Globe class="w-32 h-32" />
            </div>

            <div
              class="border border-vote-navy text-vote-navy px-3 py-1 text-xs font-bold uppercase inline-block mb-6"
            >
              Алтернатива
            </div>

            <h3
              class="text-3xl font-heading font-bold text-vote-navy mb-6 uppercase"
            >
              Гласувай на място
            </h3>

            <div
              class="font-mono text-sm text-gray-600 mb-8 space-y-4 border-l border-vote-navy/20 pl-4"
            >
              <p>
                Дори да не си подал заявление, можеш да отидеш директно в
                секцията в изборния ден.
              </p>
              <ul class="space-y-2">
                <li>>> Провери адресите на MFA.bg</li>
                <li>>> Попълваш декларация на място</li>
                <li>>> Носи лична карта или паспорт</li>
              </ul>
            </div>

            <BaseButton
              href="https://www.mfa.bg"
              target="_blank"
              variant="outline"
              class="w-full"
            >
              Виж адресите
            </BaseButton>
          </div>
        </div>
      </div>
    </section>

    <!-- Mobile Box Section -->
    <section class="py-16 bg-smoke-grey border-t border-gray-300">
      <div class="container-custom">
        <div
          class="bg-white border-l-4 border-vote-red p-8 md:p-12 flex flex-col md:flex-row gap-8 items-center shadow-sm"
        >
          <div class="bg-vote-red/10 p-6 rounded-full text-vote-red shrink-0">
            <UserX class="w-12 h-12" />
          </div>
          <div>
            <h3
              class="text-2xl font-heading font-bold text-vote-navy mb-2 uppercase"
            >
              Специални случаи
            </h3>
            <p class="text-gray-700 font-mono text-sm leading-relaxed">
              Ако имаш здравословен проблем или увреждане и не можеш да стигнеш
              до секцията, можеш да гласуваш с
              <strong class="text-vote-red">подвижна урна</strong>. Трябва да
              подадеш заявление в твоята община (често може и онлайн) преди
              крайния срок.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- FAQ Section -->
    <section class="py-20 bg-white border-t border-dashed border-gray-300">
      <div class="container-custom max-w-3xl">
        <div class="flex items-center justify-between mb-12">
          <h2 class="text-4xl font-heading font-bold text-vote-navy uppercase">
            Често задавани въпроси
          </h2>
          <div class="font-mono text-xs text-gray-400">REF: FAQ-26</div>
        </div>

        <div class="space-y-4">
          <BaseAccordion
            v-for="item in faqItems"
            :key="item.title"
            :title="item.title"
          >
            <p class="text-gray-700">{{ item.content }}</p>
          </BaseAccordion>
        </div>
      </div>
    </section>
  </div>
</template>
