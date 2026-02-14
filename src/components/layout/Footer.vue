<script setup lang="ts">
import BaseButton from '@/components/base/BaseButton.vue';
import AppLogo from '@/components/brand/AppLogo.vue';
</script>

<template>
  <footer class="bg-vote-navy text-white pt-16 pb-8">
    <div class="container-custom">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
        <div>
          <AppLogo variant="light" class="mb-4 inline-block" />
          <p class="text-gray-400 max-w-xs">
            Transforming political apathy into civic action for the 2026 Bulgarian elections.
          </p>
        </div>
        <div>
          <h3 class="text-lg font-bold mb-4">Quick Links</h3>
          <ul class="space-y-2 text-gray-400">
            <li><router-link to="/" class="hover:text-vote-green">Home</router-link></li>
            <li><router-link to="/why-vote" class="hover:text-vote-green">Why Vote</router-link></li>
            <li><router-link to="/faq" class="hover:text-vote-green">FAQ</router-link></li>
          </ul>
        </div>
        <div>
          <h3 class="text-lg font-bold mb-4">Stay Connected</h3>
          <p class="text-gray-400 mb-4">Join the movement for a better future.</p>
          <div class="flex space-x-4">
            <!-- Social icons placeholder -->
          </div>
        </div>
      </div>
      
      <!-- Footer CTA Section (Section 6 from spec) -->
      <div class="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center">
        <p class="text-gray-400 mb-4 md:mb-0 text-sm">
          &copy; 2026 VOTE2026.BG | Non-partisan civic movement.
        </p>
        <div class="text-center md:text-right">
          <p class="font-bold text-vote-green">Election Day: Spring 2026</p>
          <p class="text-sm">This is your choice.</p>
        </div>
      </div>
    </div>
  </footer>
</template>
