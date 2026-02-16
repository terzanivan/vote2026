<script setup lang="ts">
import TurnoutChart from "@/components/features/TurnoutChart.vue";
import BaseFlipCard from "@/components/base/BaseFlipCard.vue";
import BaseAccordion from "@/components/base/BaseAccordion.vue";
import {
  MicOff,
  Users,
  ShieldAlert,
  Activity,
  PauseCircle,
  Target,
  Power,
  ShieldCheck,
  Link,
  AlertTriangle,
} from "lucide-vue-next";

const damageCards = [
  {
    title: "Губим гласа си в решенията",
    content:
      "Когато не гласуваме, се отказваме от участие в общите решения. Изборите продължават да се случват – просто без нашия глас. Така оставяме други да определят посоката вместо нас.",
    icon: MicOff,
    id: "ERR-01",
  },
  {
    title: "Малцинство решава за мнозинството",
    content:
      "При ниска избирателна активност резултатите се определят от малка част от обществото. Това изкривява представителството и води до решения, които не отразяват реалните нагласи и нужди на хората.",
    icon: Users,
    id: "ERR-02",
  },
  {
    title: "Намалява отговорността на избраните",
    content:
      "Колкото по-малко хора участват, толкова по-слаб е общественият натиск върху институциите. Участието в изборите е първата форма на контрол – без него изискванията губят тежест.",
    icon: ShieldAlert,
    id: "ERR-03",
  },
  {
    title: "Подкопаваме доверието в системата",
    content:
      "Ниската активност създава усещане, че изборите са формални и безсмислени. Това задълбочава отчуждението и затваря кръга на недоверие между граждани и институции.",
    icon: Activity,
    id: "ERR-04",
  },
  {
    title: "Промяната става все по-трудна",
    content:
      "Истинската промяна изисква участие. Когато мнозинството остава пасивно, шансът за корекция на курса намалява – независимо от недоволството или очакванията.",
    icon: PauseCircle,
    id: "ERR-05",
  },
];

const benefitCards = [
  {
    title: "Контрол върху бъдещето",
    content:
      "С всеки вот ти казваш: „Ето моята визия за България. Ето какво искам за мен, за семейството ми, за децата ми.“ Ти не се отказваш от контрола - ти го упражняваш.",
    icon: Target,
    id: "SYS-01",
  },
  {
    title: "Отчетност на властта",
    content:
      "Политиците се страхуват само от едно: да не бъдат преизбрани. Когато гласуваш, ти им казваш: 'Аз те наблюдавам. Ако не вършиш работа - следващия път отиваш вън.' Това е истинска сила.",
    icon: Power,
    id: "SYS-02",
  },
  {
    title: "Защита на правата ти",
    content:
      "Историята ни учи: правата не се дават. Те се взимат и се пазят. Гласуването е как ги пазим - всеки път, на всеки избор. Минута усилие за години защита.",
    icon: ShieldCheck,
    id: "SYS-03",
  },
  {
    title: "Промяна, която виждаш",
    content:
      "Да, системата е бавна. Да, промяната отнема време. Но всяка голяма промяна започва с избор. 1990 г. - избори. 2013 г. - протести + избори. 2025 г. - протести. 2026 г. - ?",
    icon: Link,
    id: "SYS-04",
  },
];

const excuses = [
  {
    title: "„Всички са еднакви“",
    response:
      "Дори да са 90% еднакви, 10% разлика е огромна. Това е разликата между по-високи данъци или по-ниски. Между инвестиции в образование или не. Между борба с корупцията или статукво. Никой не е перфектен. Но избирай по-доброто, не чакай идеалното.",
  },
  {
    title: "„Нищо няма да се промени“",
    response:
      "Промяната никога не идва от един избор. Идва от последователност. Гласуваш веднъж - нищо. Гласуваш всеки път - системата започва да те слуша. Ако младите започнат да гласуват масово - младежките теми стават приоритет. Математика е.",
  },
  {
    title: "„Не разбирам от политика“",
    response:
      "Не трябва да си експерт. Трябва да знаеш кое е важно за теб. Инфлацията те притеснява? Образованието? Корупцията? Гласувай за тези, които обещават да работят по тези теми. Проследявай и правят ли го наистина. Следващия път - реши дали да им дадеш втори шанс. Това е демокрация. Не трябва докторска степен.",
  },
  {
    title: "„Няма за кого да гласувам“",
    response:
      "Ок, нямаш любимец. Но имаш най-малко лош вариант. Гласувай за него. Или гласувай ПРОТИВ най-лошия - като гласуваш за най-вероятния му конкурент. Гласуването не е любов - то е стратегия. Избираш по-добрия от възможните, не мечтания.",
  },
  {
    title: "„Моят един глас няма значение“",
    response:
      "Всеки глас ПООТДЕЛНО няма значение. Но хиляди гласа - имат. И ти си един от хилядите. Погледни го така: ако 100,000 млади казват 'моят глас няма значение' и не гласуват - губим 100,000 гласа. Това е достатъчно да обърне избори. Твоят глас + моят глас + техният глас = ПРОМЯНА.",
  },
];
</script>

<template>
  <div class="why-vote bg-smoke-grey min-h-screen">
    <!-- Header: System Diagnostics -->
    <section
      class="bg-vote-navy text-white py-20 relative overflow-hidden border-b-4 border-vote-green"
    >
      <div
        class="absolute inset-0 bg-[url('/images/noise.png')] opacity-10"
      ></div>
      <div class="container-custom relative z-10">
        <div
          class="flex items-center gap-4 mb-4 text-vote-green font-mono text-sm uppercase tracking-widest"
        >
          <AlertTriangle class="w-4 h-4 animate-pulse" />
          <span>System Diagnostics Mode</span>
        </div>
        <h1
          class="font-heading font-black text-6xl md:text-8xl uppercase leading-none mb-6"
        >
          Защо е важно?
        </h1>
        <p
          class="text-xl md:text-2xl font-mono text-gray-400 max-w-2xl border-l-2 border-vote-green pl-6"
        >
          // ANALYSIS: Assessing the impact of voter apathy on the national
          operating system.
        </p>
      </div>
    </section>

    <!-- Section 1: The Silent Majority (Chart) -->
    <section class="py-24 bg-white border-b border-gray-200">
      <div class="container-custom">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <div
              class="font-heading font-bold text-4xl uppercase text-vote-navy mb-6"
            >
              Тихото
              <span
                class="text-vote-red decoration-4 underline decoration-vote-red"
                >МНОЗИНСТВО</span
              >
            </div>
            <p class="text-lg text-gray-700 leading-relaxed mb-8">
              През последните 7 парламентарни избори активността спада
              драстично. Хората, които
              <span class="font-bold text-vote-red bg-vote-red/10 px-1"
                >НЕ ГЛАСУВАТ</span
              >, образуват мнозинство, което е по-голямо от подкрепата за която
              и да е партия.
            </p>
            <div
              class="font-mono text-xs text-gray-400 bg-gray-100 p-4 border border-gray-200"
            >
              DATA_SOURCE: CENTRAL_ELECTION_COMMISSION (CIK) // 2017-2024
            </div>
          </div>

          <div
            class="bg-smoke-grey p-6 border-2 border-gray-200 shadow-[8px_8px_0px_0px_rgba(5,27,59,0.1)]"
          >
            <TurnoutChart />
          </div>
        </div>
      </div>
    </section>

    <!-- Section 2: Damage Report (Cards) -->
    <section class="py-24 bg-smoke-grey relative">
      <div
        class="absolute inset-0 bg-[linear-gradient(45deg,#de3f35_1px,transparent_1px)] bg-[size:40px_40px] opacity-5"
      ></div>

      <div class="container-custom relative z-10">
        <div class="text-center mb-16">
          <h2
            class="text-4xl font-heading font-bold uppercase text-vote-red mb-4"
          >
            Какво губим?
          </h2>
          <div
            class="font-mono text-vote-navy uppercase tracking-widest bg-white inline-block px-4 py-1 border border-vote-navy/20"
          >
            // CRITICAL FAILURE REPORT
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <BaseFlipCard
            v-for="card in damageCards"
            :key="card.id"
            variant="danger"
            :index="card.id"
          >
            <template #icon-front>
              <component :is="card.icon" class="w-12 h-12" />
            </template>
            <template #title>{{ card.title }}</template>
            <template #content>{{ card.content }}</template>
          </BaseFlipCard>
        </div>
      </div>
    </section>

    <!-- Section 3: Repair Protocol (Benefits) -->
    <section
      class="py-24 bg-vote-navy text-white relative border-y-4 border-vote-green"
    >
      <div class="container-custom">
        <div class="text-center mb-16">
          <h2
            class="text-4xl font-heading font-bold uppercase text-vote-green mb-4"
          >
            Какво печелим?
          </h2>
          <div
            class="font-mono text-white/70 uppercase tracking-widest border border-vote-green/30 inline-block px-4 py-1"
          >
            // SYSTEM RESTORATION PROTOCOL
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <BaseFlipCard
            v-for="card in benefitCards"
            :key="card.id"
            variant="success"
            :index="card.id"
          >
            <template #icon-front>
              <component :is="card.icon" class="w-12 h-12" />
            </template>
            <template #title>{{ card.title }}</template>
            <template #content>{{ card.content }}</template>
          </BaseFlipCard>
        </div>

        <div
          class="mt-16 text-center font-heading font-bold text-3xl uppercase tracking-widest animate-pulse text-vote-green"
        >
          Отговорът е в теб.
        </div>
      </div>
    </section>

    <!-- Section 4: Debug Log (Excuses) -->
    <section class="py-24 bg-white">
      <div class="container-custom max-w-4xl">
        <div class="mb-12 border-l-8 border-vote-navy pl-6">
          <h2
            class="text-4xl font-heading font-bold uppercase text-vote-navy mb-2"
          >
            Причини да не гласуваш
          </h2>
          <div class="font-mono text-gray-400 uppercase tracking-widest">
            // ERROR LOG ANALYSIS & REBUTTAL
          </div>
        </div>

        <div class="space-y-4">
          <BaseAccordion
            v-for="(item, idx) in excuses"
            :key="idx"
            :title="item.title"
          >
            {{ item.response }}
          </BaseAccordion>
        </div>
      </div>
    </section>
  </div>
</template>
