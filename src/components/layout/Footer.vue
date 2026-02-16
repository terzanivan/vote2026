<script setup lang="ts">
import AppLogo from "@/components/brand/AppLogo.vue";
import { Facebook, Instagram, Twitter, ShieldCheck } from "lucide-vue-next";
</script>

<template>
  <footer
    class="bg-vote-navy text-white pt-20 pb-8 border-t-4 border-vote-green relative overflow-hidden"
  >
    <!-- Background Grid -->
    <div
      class="absolute inset-0 bg-[linear-gradient(rgba(0,255,65,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,255,65,0.03)_1px,transparent_1px)] bg-[size:40px_40px]"
    ></div>

    <div class="container-custom relative z-10">
      <div class="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        <!-- Sector 01: Brand -->
        <div class="col-span-1 md:col-span-1 border-l-2 border-vote-green pl-6">
          <div class="font-mono text-vote-green text-xs mb-2">
            SECTOR_01 // ID
          </div>
          <router-link to="/">
            <AppLogo variant="light" class="mb-6 inline-block" />
          </router-link>
          <p class="text-gray-400 font-mono text-sm leading-relaxed">
            Трансформиране на политическата апатия в гражданско действие за
            изборите през 2026 г.
          </p>
        </div>

        <!-- Sector 02: Navigation -->
        <div>
          <div class="font-mono text-vote-green text-xs mb-4">
            SECTOR_02 // NAV
          </div>
          <ul
            class="space-y-3 text-sm font-heading font-bold uppercase tracking-wider"
          >
            <li>
              <router-link
                to="/"
                class="hover:text-vote-green hover:pl-2 transition-all block border-b border-transparent hover:border-vote-green/30 pb-1"
              >
                Начало
              </router-link>
            </li>
            <li>
              <router-link
                to="/why-vote"
                class="hover:text-vote-green hover:pl-2 transition-all block border-b border-transparent hover:border-vote-green/30 pb-1"
              >
                Защо е важно
              </router-link>
            </li>
            <li>
              <router-link
                to="/how-to-vote"
                class="hover:text-vote-green hover:pl-2 transition-all block border-b border-transparent hover:border-vote-green/30 pb-1"
              >
                Как да гласувам
              </router-link>
            </li>
            <li>
              <router-link
                to="/about"
                class="hover:text-vote-green hover:pl-2 transition-all block border-b border-transparent hover:border-vote-green/30 pb-1"
              >
                За кампанията
              </router-link>
            </li>
            <li>
              <router-link
                to="/get-involved"
                class="hover:text-vote-green hover:pl-2 transition-all block border-b border-transparent hover:border-vote-green/30 pb-1"
              >
                Включи се
              </router-link>
            </li>
          </ul>
        </div>

        <!-- Sector 03: Legal -->
        <div>
          <div class="font-mono text-vote-green text-xs mb-4">
            SECTOR_03 // LEGAL
          </div>
          <ul class="space-y-3 text-sm font-mono text-gray-400">
            <li>
              <a
                href="#"
                class="hover:text-white transition-colors flex items-center gap-2"
              >
                <ShieldCheck class="w-4 h-4" /> Поверителност
              </a>
            </li>
            <li>
              <a
                href="#"
                class="hover:text-white transition-colors flex items-center gap-2"
              >
                <ShieldCheck class="w-4 h-4" /> Общи условия
              </a>
            </li>
            <li>
              <router-link
                to="/contact"
                class="hover:text-white transition-colors"
              >
                >> Контакти
              </router-link>
            </li>
          </ul>
        </div>

        <!-- Sector 04: Comms -->
        <div>
          <div class="font-mono text-vote-green text-xs mb-4">
            SECTOR_04 // COMMS
          </div>
          <p class="text-gray-400 mb-6 text-sm font-mono">
            Присъедини се към мрежата.
          </p>
          <div class="flex space-x-4 mb-8">
            <a
              href="#"
              class="p-2 border border-white/20 hover:bg-vote-green hover:text-vote-navy transition-all"
            >
              <Facebook class="w-5 h-5" />
            </a>
            <a
              href="#"
              class="p-2 border border-white/20 hover:bg-vote-green hover:text-vote-navy transition-all"
            >
              <Instagram class="w-5 h-5" />
            </a>
            <a
              href="#"
              class="p-2 border border-white/20 hover:bg-vote-green hover:text-vote-navy transition-all"
            >
              <Twitter class="w-5 h-5" />
            </a>
          </div>
          <p class="text-gray-400 font-mono text-xs uppercase tracking-widest">
            UPLINK:
            <a
              href="mailto:hey@vote2026.bg"
              class="text-vote-green hover:underline"
              >hey@vote2026.bg</a
            >
          </p>
        </div>
      </div>

      <!-- System Status Footer -->
      <div
        class="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center font-mono text-xs text-gray-500 uppercase tracking-widest"
      >
        <p class="mb-4 md:mb-0">
          &copy; 2026 VOTE2026.BG | SYSTEM STATUS: ONLINE
        </p>
        <div class="flex items-center gap-4">
          <div class="flex items-center gap-2">
            <div class="w-2 h-2 bg-vote-green rounded-full animate-pulse"></div>
            <span>PROTOCOL ACTIVE</span>
          </div>
          <span class="text-vote-green">ELECTION DAY: SPRING 2026</span>
        </div>
      </div>
    </div>
  </footer>
</template>
