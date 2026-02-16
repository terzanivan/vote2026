<script setup lang="ts">
import { ref } from "vue";
import { Menu, X } from "lucide-vue-next";
import BaseButton from "@/components/base/BaseButton.vue";
import AppLogo from "@/components/brand/AppLogo.vue";

const isOpen = ref(false);

const navItems = [
  { name: "Home", href: "/" },
  { name: "Why Vote", href: "/why-vote" },
  { name: "How to Vote", href: "/how-to-vote" },
  { name: "About Us", href: "/about" },
];
</script>

<template>
  <nav class="bg-white border-b border-gray-100 sticky top-0 z-50">
    <div class="container-custom">
      <div class="flex justify-between h-16 items-center">
        <div class="flex-shrink-0 flex items-center">
          <router-link to="/">
            <AppLogo />
          </router-link>
        </div>

        <!-- Desktop menu -->
        <div class="hidden md:flex items-center space-x-8">
          <router-link
            v-for="item in navItems"
            :key="item.name"
            :to="item.href"
            class="text-vote-navy font-medium hover:text-vote-green transition-colors"
          >
            {{ item.name }}
          </router-link>
          <router-link to="/get-involved">
            <BaseButton variant="primary" size="sm">Get Involved</BaseButton>
          </router-link>
        </div>

        <!-- Mobile menu button -->
        <div class="md:hidden flex items-center">
          <button @click="isOpen = !isOpen" class="text-vote-navy">
            <Menu v-if="!isOpen" class="h-6 w-6" />
            <X v-else class="h-6 w-6" />
          </button>
        </div>
      </div>
    </div>

    <!-- Mobile menu -->
    <div v-if="isOpen" class="md:hidden bg-white border-t border-gray-100 pb-4">
      <div class="px-2 pt-2 pb-3 space-y-1">
        <router-link
          v-for="item in navItems"
          :key="item.name"
          :to="item.href"
          class="block px-3 py-2 text-vote-navy font-medium"
          @click="isOpen = false"
        >
          {{ item.name }}
        </router-link>
        <div class="px-3 pt-4">
          <router-link to="/get-involved" @click="isOpen = false">
            <BaseButton variant="primary" class="w-full"
              >Get Involved</BaseButton
            >
          </router-link>
        </div>
      </div>
    </div>
  </nav>
</template>
