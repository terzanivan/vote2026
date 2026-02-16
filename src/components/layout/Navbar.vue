<script setup lang="ts">
import { ref } from "vue";
import { Menu, X } from "lucide-vue-next";
import BaseButton from "@/components/base/BaseButton.vue";
import AppLogo from "@/components/brand/AppLogo.vue";

const isOpen = ref(false);

const navItems = [
  { name: "НАЧАЛО", href: "/" },
  { name: "ЗАЩО Е ВАЖНО?", href: "/why-vote" },
  { name: "КАК ДА ГЛАСУВАМ?", href: "/how-to-vote" },
  { name: "ЗА КАМПАНИЯТА", href: "/about" },
];
</script>

<template>
  <nav
    class="bg-vote-navy/95 backdrop-blur-md border-b border-vote-green/30 sticky top-0 z-50 transition-all duration-300"
  >
    <div class="container-custom !border-none">
      <div class="flex justify-between h-20 items-center">
        <!-- Logo -->
        <div class="flex-shrink-0 flex items-center group">
          <router-link to="/">
            <AppLogo
              variant="light"
              size="lg"
              class="group-hover:opacity-90 transition-opacity"
            />
          </router-link>
        </div>

        <!-- Desktop menu -->
        <div class="hidden lg:flex items-center space-x-10">
          <router-link
            v-for="item in navItems"
            :key="item.name"
            :to="item.href"
            class="font-heading font-bold text-lg uppercase tracking-wide text-gray-300 hover:text-vote-green transition-colors relative py-2 group"
            active-class="!text-vote-green"
          >
            {{ item.name }}
            <span
              class="absolute bottom-0 left-0 w-full h-[2px] bg-vote-green transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left"
            ></span>
          </router-link>

          <div class="h-8 w-px bg-gray-600 mx-4"></div>

          <router-link to="/get-involved">
            <BaseButton
              variant="accent"
              size="md"
              class="!px-6 !py-2 !text-base shadow-[0_0_15px_rgba(0,255,65,0.2)]"
            >
              ВКЛЮЧИ СЕ
            </BaseButton>
          </router-link>
        </div>

        <!-- Mobile menu button -->
        <div class="lg:hidden flex items-center">
          <button
            @click="isOpen = !isOpen"
            class="text-vote-green p-2 hover:bg-white/10 rounded-sm transition-colors"
          >
            <Menu v-if="!isOpen" class="h-8 w-8" />
            <X v-else class="h-8 w-8" />
          </button>
        </div>
      </div>
    </div>

    <!-- Mobile menu Overlay -->
    <div
      v-if="isOpen"
      class="lg:hidden absolute top-20 left-0 w-full bg-vote-navy border-b border-vote-green/30 shadow-2xl overflow-hidden animate-in slide-in-from-top-4 fade-in duration-200"
    >
      <div class="container-custom !border-none py-6 space-y-4">
        <router-link
          v-for="item in navItems"
          :key="item.name"
          :to="item.href"
          class="block px-4 py-3 text-white font-heading font-bold text-xl uppercase tracking-wider hover:bg-white/5 border-l-4 border-transparent hover:border-vote-green transition-all"
          active-class="!text-vote-green !border-vote-green bg-white/5"
          @click="isOpen = false"
        >
          {{ item.name }}
        </router-link>

        <div class="pt-6 border-t border-white/10 px-4">
          <router-link to="/get-involved" @click="isOpen = false">
            <BaseButton variant="accent" block class="!text-lg">
              ВКЛЮЧИ СЕ
            </BaseButton>
          </router-link>
        </div>
      </div>
    </div>
  </nav>
</template>
