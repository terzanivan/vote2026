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
} from "lucide-vue-next";

const activeTab = ref<"in-country" | "abroad">("in-country");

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
  <div class="how-to-vote">
    <!-- Hero Header -->
    <section class="bg-vote-navy text-white py-20">
      <div class="container-custom text-center">
        <h1 class="text-4xl md:text-6xl font-black uppercase mb-6">
          Всичко за изборите
        </h1>
        <p
          class="text-xl md:text-2xl font-light text-gray-300 max-w-2xl mx-auto"
        >
          Гласуването отнема 5-10 минути. Ето как става, стъпка по стъпка.
        </p>
      </div>
    </section>

    <!-- Tabs Navigation -->
    <section
      class="bg-white sticky top-[70px] z-30 shadow-sm border-b border-gray-100"
    >
      <div class="container-custom flex justify-center">
        <div
          class="flex space-x-2 md:space-x-8 overflow-x-auto py-4 w-full md:w-auto"
        >
          <button
            @click="activeTab = 'in-country'"
            class="px-6 py-3 rounded-full font-bold text-sm md:text-lg transition-all whitespace-nowrap"
            :class="
              activeTab === 'in-country'
                ? 'bg-vote-green text-vote-navy shadow-lg'
                : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
            "
          >
            🗳️ В България
          </button>
          <button
            @click="activeTab = 'abroad'"
            class="px-6 py-3 rounded-full font-bold text-sm md:text-lg transition-all whitespace-nowrap"
            :class="
              activeTab === 'abroad'
                ? 'bg-vote-green text-vote-navy shadow-lg'
                : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
            "
          >
            🌍 В Чужбина
          </button>
        </div>
      </div>
    </section>

    <!-- Tab Content: In Country -->
    <section
      v-if="activeTab === 'in-country'"
      class="py-16 md:py-24 bg-smoke-grey min-h-[50vh]"
    >
      <div class="container-custom max-w-4xl">
        <div class="bg-white p-8 md:p-12 rounded-sm shadow-xl">
          <h2 class="text-3xl font-bold text-vote-navy mb-12 text-center">
            Стъпка по стъпка
          </h2>

          <div class="relative">
            <!-- Vertical Line -->
            <div
              class="absolute left-8 md:left-12 top-0 bottom-0 w-1 bg-gray-100"
            ></div>

            <!-- Steps -->
            <div
              v-for="(step, idx) in steps"
              :key="step.step"
              class="relative flex gap-6 md:gap-10 mb-12 last:mb-0"
            >
              <!-- Step Number/Icon -->
              <div
                class="relative z-10 w-16 h-16 md:w-24 md:h-24 bg-white border-4 border-vote-green rounded-full flex items-center justify-center shrink-0 shadow-sm"
              >
                <component
                  :is="step.icon"
                  class="w-8 h-8 md:w-10 md:h-10 text-vote-navy"
                />
                <div
                  class="absolute -top-2 -right-2 w-8 h-8 bg-vote-navy text-white rounded-full flex items-center justify-center font-bold text-sm"
                >
                  {{ step.step }}
                </div>
              </div>

              <!-- Content -->
              <div class="pt-2 md:pt-4">
                <h3 class="text-xl md:text-2xl font-bold text-vote-navy mb-2">
                  {{ step.title }}
                </h3>
                <p class="text-gray-600 text-lg leading-relaxed">
                  {{ step.description }}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Tab Content: Abroad -->
    <section v-else class="py-16 md:py-24 bg-smoke-grey min-h-[50vh]">
      <div class="container-custom">
        <div class="text-center mb-12">
          <h2 class="text-3xl md:text-5xl font-bold text-vote-navy mb-4">
            Можеш да гласуваш и от чужбина!
          </h2>
          <p class="text-xl text-gray-600">Имаш две възможности:</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          <!-- Option 1 -->
          <div
            class="bg-white p-10 rounded-sm shadow-lg border-t-8 border-vote-green relative overflow-hidden"
          >
            <div class="absolute top-0 right-0 p-4 opacity-10">
              <FileText class="w-24 h-24" />
            </div>
            <h3
              class="text-2xl font-bold text-vote-navy mb-4 flex items-center gap-3"
            >
              <span
                class="bg-vote-green text-vote-navy px-3 py-1 text-sm rounded-full"
                >Препоръчително</span
              >
              Подай заявление
            </h3>
            <p class="text-gray-600 mb-6">
              Подай електронно заявление през сайта на ЦИК. Това гарантира, че
              ще бъдеш включен в списъците.
            </p>
            <ul class="space-y-3 mb-8 text-gray-700">
              <li class="flex gap-2">✅ Става онлайн за 2 минути</li>
              <li class="flex gap-2">✅ Трябва ти само ЕГН и адрес</li>
            </ul>
            <BaseButton
              href="https://www.cik.bg"
              target="_blank"
              variant="primary"
              class="w-full justify-center"
            >
              Към сайта на ЦИК &rarr;
            </BaseButton>
          </div>

          <!-- Option 2 -->
          <div
            class="bg-white p-10 rounded-sm shadow-lg border-t-8 border-vote-navy relative overflow-hidden"
          >
            <div class="absolute top-0 right-0 p-4 opacity-10">
              <Globe class="w-24 h-24" />
            </div>
            <h3 class="text-2xl font-bold text-vote-navy mb-4">
              Гласувай на място
            </h3>
            <p class="text-gray-600 mb-6">
              Дори да не си подал заявление, можеш да отидеш директно в секцията
              в изборния ден.
            </p>
            <ul class="space-y-3 mb-8 text-gray-700">
              <li class="flex gap-2">📍 Провери адресите на MFA.bg</li>
              <li class="flex gap-2">📄 Попълваш декларация на място</li>
              <li class="flex gap-2">🆔 Носи лична карта или паспорт</li>
            </ul>
            <BaseButton
              href="https://www.mfa.bg"
              target="_blank"
              variant="outline"
              class="w-full justify-center"
            >
              Виж адресите на секциите
            </BaseButton>
          </div>
        </div>
      </div>
    </section>

    <!-- Mobile Box Section -->
    <section class="py-16 bg-white border-t border-gray-100">
      <div class="container-custom">
        <div
          class="bg-vote-navy/5 p-8 md:p-12 rounded-lg flex flex-col md:flex-row gap-8 items-center"
        >
          <div class="bg-white p-6 rounded-full shadow-sm text-vote-navy">
            <UserX class="w-12 h-12" />
          </div>
          <div>
            <h3 class="text-2xl font-bold text-vote-navy mb-2">
              Здравословен проблем или увреждане?
            </h3>
            <p class="text-gray-700 text-lg">
              Ако не можеш да стигнеш до секцията, можеш да гласуваш с
              <strong>подвижна урна</strong>. Трябва да подадеш заявление в
              твоята община (често може и онлайн) преди крайния срок.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- FAQ Section -->
    <section class="py-20 bg-smoke-grey">
      <div class="container-custom max-w-3xl">
        <h2 class="text-3xl font-bold text-center text-vote-navy mb-12">
          Често задавани въпроси
        </h2>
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
