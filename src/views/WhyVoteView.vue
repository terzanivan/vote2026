<script setup lang="ts">
import TurnoutChart from "@/components/features/TurnoutChart.vue";
import FlipCard from "@/components/base/FlipCard.vue";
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
    content: "Отказваме се от участие в общите решения. Изборите продължават без нас, а други определят посоката вместо нас."
  },
  {
    title: "Малцинство решава за мнозинството",
    icon: Users,
    content: "Резултатите се определят от малка част от обществото. Това изкривява представителството и нуждите на хората."
  },
  {
    title: "Намалява отговорността на избраните",
    icon: ShieldCheck,
    content: "По-малко хора означава по-слаб натиск върху институциите. Гласуването е първата форма на обществен контрол."
  },
  {
    title: "Подкопаваме доверието в системата",
    icon: TrendingDown,
    content: "Ниската активност прави изборите да изглеждат безсмислени. Това задълбочава отчуждението от институциите."
  },
  {
    title: "Промяната става все по-трудна",
    icon: Lock,
    content: "Истинската промяна изисква участие. Без активност шансът за корекция на курса намалява, независимо от недоволството."
  }
];

const gainReasons = [
  {
    title: "Контрол върху бъдещето",
    icon: UserCheck,
    content: "С всеки вот упражняваш контрол върху визията за България и бъдещето на своето семейство и деца."
  },
  {
    title: "Отчетност на властта",
    icon: Eye,
    content: "Политиците се страхуват да не бъдат преизбрани. Твоят глас им казва, че ги наблюдаваш и държиш отговорни."
  },
  {
    title: "Защита на правата ти",
    icon: Shield,
    content: "Правата не се дават, те се пазят. Гласуването е начинът да защитаваш правата си всеки път на всеки избор."
  },
  {
    title: "Промяна, която виждаш",
    icon: Zap,
    content: "Всяка голяма промяна започва с избор. От 1990 до днес, отговорът за бъдещето винаги е в твоите ръце."
  }
];
</script>

<template>
  <div class="why-vote">
    <!-- Section A: The Silent Majority -->
    <section class="py-20 md:py-32 bg-white">
      <div class="container-custom">
        <div class="max-w-4xl mx-auto text-center mb-16">
          <h1 class="text-4xl md:text-6xl font-black text-vote-navy mb-6 tracking-tighter uppercase leading-[0.9]">
            Тихото <br /> мнозинство
          </h1>
          <p class="text-xl md:text-2xl text-gray-600 leading-relaxed">
            През последните 7 парламентарни избори активността спада драстично. Хората, които не гласуват, образуват „най-голямата партия“ – мнозинство, което не може да се мери по подкрепа с нито една политическа сила.
          </p>
        </div>

        <div class="bg-smoke-grey p-8 md:p-16 rounded-sm border border-gray-100 shadow-sm relative overflow-hidden">
          <div class="absolute top-0 right-0 w-64 h-64 bg-vote-red/5 rounded-full blur-3xl -mr-32 -mt-32"></div>
          <div class="relative z-10">
            <h2 class="text-2xl font-bold text-vote-navy mb-8 flex items-center gap-3">
              <span class="w-8 h-8 bg-vote-navy text-white rounded-full flex items-center justify-center text-sm">!</span>
              Диаграма на избирателната активност (2017 - 2024)
            </h2>
            <TurnoutChart />
            <p class="mt-8 text-sm text-gray-500 italic max-w-2xl mx-auto text-center">
              * Данните показват броя на гласувалите спрямо общия брой гласоподаватели. Визуализираното "червено" пространство е потенциалът за промяна, който остава неизползван.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Section B: What we lose -->
    <section class="py-20 md:py-32 bg-smoke-grey">
      <div class="container-custom">
        <div class="text-center max-w-3xl mx-auto mb-16">
          <h2 class="text-3xl md:text-5xl font-bold text-vote-navy mb-4">Какво губим като не гласуваме?</h2>
          <p class="text-xl text-gray-600 font-medium">Всеки пропуснат вот е изгубена възможност</p>
        </div>
        
        <div class="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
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
    <section class="py-20 md:py-32 bg-white relative overflow-hidden">
      <div class="absolute bottom-0 right-0 w-96 h-96 bg-vote-green/5 rounded-full blur-3xl -mr-48 -mb-48"></div>
      
      <div class="container-custom relative z-10">
        <div class="text-center max-w-3xl mx-auto mb-16">
          <h2 class="text-3xl md:text-5xl font-bold text-vote-navy mb-4">Какво печелим когато гласуваме?</h2>
          <p class="text-xl text-vote-green font-bold uppercase tracking-widest">Твоят глас = Твоята сила</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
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
          <div class="inline-block p-1 bg-gradient-to-r from-vote-navy to-vote-green rounded-sm">
             <div class="bg-white px-10 py-8 rounded-sm">
                <p class="text-2xl md:text-3xl font-black text-vote-navy uppercase tracking-tighter">
                  Гласуването не е просто "хвърляне на бюлетина"
                </p>
             </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
