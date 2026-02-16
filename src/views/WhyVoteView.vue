<script setup lang="ts">
import TurnoutChart from "@/components/features/TurnoutChart.vue";
import FlipCard from "@/components/base/FlipCard.vue";
import BaseAccordion from "@/components/base/BaseAccordion.vue";
import {
  AlertCircle,
  Users,
  ShieldCheck,
  TrendingDown,
  Lock,
  UserCheck,
  Eye,
  Shield,
  Zap,
} from "lucide-vue-next";

const lossReasons = [
  {
    title: "Губим гласа си в решенията",
    icon: AlertCircle,
    content:
      "Когато не гласуваме, се отказваме от участие в общите решения. Изборите продължават да се случват – просто без нашия глас. Така оставяме други да определят посоката вместо нас.",
  },
  {
    title: "Малцинство решава за мнозинството",
    icon: Users,
    content:
      "При ниска избирателна активност резултатите се определят от малка част от обществото. Това изкривява представителството и води до решения, които не отразяват реалните нагласи и нужди на хората.",
  },
  {
    title: "Намалява отговорността на избраните",
    icon: ShieldCheck,
    content:
      "Колкото по-малко хора участват, толкова по-слаб е общественият натиск върху институциите. Участието в изборите е първата форма на контрол – без него изискванията губят тежест.",
  },
  {
    title: "Подкопаваме доверието в системата",
    icon: TrendingDown,
    content:
      "Ниската активност създава усещане, че изборите са формални и безсмислени. Това задълбочава отчуждението и затваря кръга на недоверие между граждани и институции.",
  },
  {
    title: "Промяната става все по-трудна",
    icon: Lock,
    content:
      "Истинската промяна изисква участие. Когато мнозинството остава пасивно, шансът за корекция на курса намалява – независимо от недоволството или очакванията.",
  },
];

const gainReasons = [
  {
    title: "Контрол върху бъдещето",
    icon: UserCheck,
    content:
      "С всеки вот ти казваш: „Ето моята визия за България. Ето какво искам за мен, за семейството ми, за децата ми.“ Ти не се отказваш от контрола - ти го упражняваш.",
  },
  {
    title: "Отчетност на властта",
    icon: Eye,
    content:
      "Политиците се страхуват само от едно: да не бъдат преизбрани. Когато гласуваш, ти им казваш: 'Аз те наблюдавам. Ако не вършиш работа - следващия път отиваш вън.' Това е истинска сила.",
  },
  {
    title: "Защита на правата ти",
    icon: Shield,
    content:
      "Историята ни учи: правата не се дават. Те се взимат и се пазят. Гласуването е как ги пазим - всеки път, на всеки избор. Минута усилие за години защита.",
  },
  {
    title: "Промяна, която виждаш",
    icon: Zap,
    content:
      "Да, системата е бавна. Да, промяната отнема време. Но всяка голяма промяна започва с избор. 1990 г. - избори. 2013 г. - протести + избори. 2025 г. - протести. 2026 г. - ?",
  },
];

const faqReasons = [
  {
    question: "„Всички са еднакви“",
    answer:
      "Дори да са 90% еднакви, 10% разлика е огромна. Това е разликата между по-високи данъци или по-ниски. Между инвестиции в образование или не. Между борба с корупцията или статукво. Никой не е перфектен. Но избирай по-доброто, не чакай идеалното.",
  },
  {
    question: "„Нищо няма да се промени“",
    answer:
      "Промяната никога не идва от един избор. Идва от последователност. Гласуваш веднъж - нищо. Гласуваш всеки път - системата започва да те слуша. Ако младите започнат да гласуват масово - младежките теми стават приоритет. Математика е.",
  },
  {
    question: "„Не разбирам от политика“",
    answer:
      "Не трябва да си експерт. Трябва да знаеш кое е важно за теб. Инфлацията те притеснява? Образованието? Корупцията? Гласувай за тези, които обещават да работят по тези теми. Проследявай и правят ли го наистина. Следващия път - реши дали да им дадеш втори шанс. Това е демокрация. Не трябва докторска степен.",
  },
  {
    question: "„Няма за кого да гласувам“",
    answer:
      "Ок, нямаш любимец. Но имаш най-малко лош вариант. Гласувай за него. Или гласувай ПРОТИВ най-лошия - като гласуваш за най-вероятния му конкурент. Гласуването не е любов - то е стратегия. Избираш по-добрия от възможните, не мечтания.",
  },
  {
    question: "„Моят един глас няма значение“",
    answer:
      "Всеки глас ПООТДЕЛНО няма значение. Но хиляди гласа - имат. И ти си един от хилядите. Погледни го така: ако 100,000 млади казват 'моят глас няма значение' и не гласуват - губим 100,000 гласа. Това е достатъчно да обърне избори. Твоят глас + моят глас + техният глас = ПРОМЯНА.",
  },
];
</script>

<template>
  <div class="why-vote">
    <!-- Section A: The Silent Majority -->
    <section class="py-20 md:py-32 bg-white">
      <div class="container-custom">
        <div class="max-w-4xl mx-auto text-center mb-16">
          <h1
            class="text-4xl md:text-6xl font-black text-vote-navy mb-6 tracking-tighter uppercase leading-[0.9]"
          >
            Тихото <br />
            мнозинство
          </h1>
          <p class="text-xl md:text-2xl text-gray-600 leading-relaxed">
            През последните 7 парламентарни избори активността спада драстично.
            Хората, които не гласуват, образуват „най-голямата партия“ –
            мнозинство, което не може да се мери по подкрепа с нито една
            политическа сила.
          </p>
        </div>

        <div
          class="bg-smoke-grey p-8 md:p-16 rounded-sm border border-gray-100 shadow-sm relative overflow-hidden"
        >
          <div
            class="absolute top-0 right-0 w-64 h-64 bg-vote-red/5 rounded-full blur-3xl -mr-32 -mt-32"
          ></div>
          <div class="relative z-10">
            <h2
              class="text-2xl font-bold text-vote-navy mb-8 flex items-center gap-3"
            >
              <span
                class="w-8 h-8 bg-vote-navy text-white rounded-full flex items-center justify-center text-sm"
                >!</span
              >
              Диаграма на избирателната активност (2017 - 2024)
            </h2>
            <TurnoutChart />
            <p
              class="mt-8 text-sm text-gray-500 italic max-w-2xl mx-auto text-center"
            >
              * Данните показват броя на гласувалите спрямо общия брой
              гласоподаватели. Визуализираното "червено" пространство е
              потенциалът за промяна, който остава неизползван.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Section B: What we lose -->
    <section class="py-20 md:py-32 bg-smoke-grey">
      <div class="container-custom">
        <div class="text-left max-w-3xl mx-4 md:mx-12 mb-16">
          <h2 class="text-3xl md:text-5xl font-bold text-vote-navy mb-4">
            Какво губим като не гласуваме?
          </h2>
          <p class="text-xl italic text-gray-600 font-light">
            Всеки пропуснат вот е изгубена възможност
          </p>
        </div>

        <div
          class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 grid-rows-3 lg:grid-rows-2 gap-6 mx-4 md:mx-12"
        >
          <FlipCard
            v-for="reason in lossReasons"
            :key="reason.title"
            variant="loss"
            :title="reason.title"
          >
            <template #icon>
              <component :is="reason.icon" class="h-10 w-10 text-vote-red" />
            </template>
            {{ reason.content }}
          </FlipCard>
        </div>
      </div>
    </section>

    <!-- Section C: What we gain -->
    <section class="py-12 md:py-20 bg-white relative overflow-hidden">
      <div
        class="absolute bottom-0 right-0 w-96 h-96 bg-vote-green/5 rounded-full blur-3xl -mr-48 -mb-48"
      ></div>

      <div class="container-custom relative z-10">
        <div class="text-left max-w-3xl mx-4 md:mx-12 mb-16">
          <h2 class="text-3xl md:text-5xl font-bold text-vote-navy mb-4">
            Какво печелим когато гласуваме?
          </h2>
          <p
            class="text-xl text-vote-green font-bold uppercase tracking-widest"
          >
            Твоят глас = Твоята сила
          </p>
        </div>

        <div
          class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mx-4 md:mx-12"
        >
          <FlipCard
            v-for="reason in gainReasons"
            :key="reason.title"
            variant="gain"
            :title="reason.title"
          >
            <template #icon>
              <component :is="reason.icon" class="h-10 w-10 text-vote-green" />
            </template>
            {{ reason.content }}
          </FlipCard>
        </div>

        <div class="mt-20 text-center">
          <div
            class="inline-block p-1 bg-gradient-to-r from-vote-navy to-vote-green rounded-sm"
          >
            <div class="bg-white px-10 py-8 rounded-sm">
              <p
                class="text-2xl md:text-3xl font-black text-vote-navy uppercase tracking-tighter"
              >
                Гласуването не е просто "хвърляне на бюлетина"
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Section D: Common Excuses -->
    <section class="py-12 md:py-20 bg-smoke-grey">
      <div class="max-w-3xl mx-auto px-4">
        <h2
          class="text-3xl md:text-5xl font-bold text-vote-navy mb-2 text-left"
        >
          Причини да не гласуваш
        </h2>
        <h3
          class="text-xl italic md:text-lg font-extralight text-vote-navy mb-12 text-left"
        >
          И какво ги прави лъжливи
        </h3>
        <div class="space-y-2 shadow-lg px-4 md:px-10 py-8 bg-white rounded-sm">
          <BaseAccordion
            v-for="item in faqReasons"
            :key="item.question"
            :title="item.question"
          >
            <p class="text-lg">{{ item.answer }}</p>
          </BaseAccordion>
        </div>
      </div>
    </section>
  </div>
</template>
