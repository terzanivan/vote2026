<script setup lang="ts">
import BaseButton from "@/components/base/BaseButton.vue";
import AppLogo from "@/components/brand/AppLogo.vue";
import { Facebook, Instagram, Twitter } from "lucide-vue-next";
</script>

<template>
  <footer class="bg-vote-navy text-white pt-16 pb-8">
    <div class="container-custom">
      <div class="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
        <div class="col-span-1 md:col-span-1">
          <router-link to="/">
            <AppLogo variant="light" class="mb-4 inline-block" />
          </router-link>
          <p class="text-gray-400 max-w-xs text-sm">
            Transforming political apathy into civic action for the 2026
            Bulgarian elections.
          </p>
        </div>

        <div>
          <h3 class="text-lg font-bold mb-4">Quick Links</h3>
          <ul class="space-y-2 text-gray-400 text-sm">
            <li>
              <router-link
                to="/"
                class="hover:text-vote-green transition-colors"
                >Home</router-link
              >
            </li>
            <li>
              <router-link
                to="/why-vote"
                class="hover:text-vote-green transition-colors"
                >Why Vote</router-link
              >
            </li>
            <li>
              <router-link
                to="/how-to-vote"
                class="hover:text-vote-green transition-colors"
                >How to Vote</router-link
              >
            </li>
            <li>
              <router-link
                to="/about"
                class="hover:text-vote-green transition-colors"
                >About Us</router-link
              >
            </li>
            <li>
              <router-link
                to="/get-involved"
                class="hover:text-vote-green transition-colors"
                >Get Involved</router-link
              >
            </li>
          </ul>
        </div>

        <div>
          <h3 class="text-lg font-bold mb-4">Legal</h3>
          <ul class="space-y-2 text-gray-400 text-sm">
            <li>
              <a href="#" class="hover:text-vote-green transition-colors"
                >Privacy Policy</a
              >
            </li>
            <li>
              <a href="#" class="hover:text-vote-green transition-colors"
                >Terms of Use</a
              >
            </li>
            <li>
              <router-link
                to="/contact"
                class="hover:text-vote-green transition-colors"
                >Contact Us</router-link
              >
            </li>
          </ul>
        </div>

        <div>
          <h3 class="text-lg font-bold mb-4">Stay Connected</h3>
          <p class="text-gray-400 mb-4 text-sm">
            Join the movement for a better future.
          </p>
          <div class="flex space-x-4">
            <a
              href="#"
              class="p-2 bg-white/10 rounded-full hover:bg-vote-green hover:text-vote-navy transition-all"
            >
              <Facebook class="w-5 h-5" />
            </a>
            <a
              href="#"
              class="p-2 bg-white/10 rounded-full hover:bg-vote-green hover:text-vote-navy transition-all"
            >
              <Instagram class="w-5 h-5" />
            </a>
            <a
              href="#"
              class="p-2 bg-white/10 rounded-full hover:bg-vote-green hover:text-vote-navy transition-all"
            >
              <Twitter class="w-5 h-5" />
            </a>
          </div>
          <p class="mt-6 text-gray-400 text-sm">
            <a
              href="mailto:hey@vote2026.bg"
              class="hover:text-vote-green transition-colors"
              >hey@vote2026.bg</a
            >
          </p>
        </div>
      </div>

      <!-- Footer CTA Section (Section 6 from spec) -->
      <div
        class="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center"
      >
        <p class="text-gray-400 mb-4 md:mb-0 text-sm">
          &copy; 2026 VOTE2026.BG | Non-partisan civic movement.
        </p>
        <div class="text-center md:text-right">
          <p class="font-bold text-vote-green">Election Day: Spring 2026</p>
          <p class="text-sm text-gray-400">This is your choice.</p>
        </div>
      </div>
    </div>
  </footer>
</template>
