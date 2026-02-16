<script setup lang="ts">
import BaseButton from "@/components/base/BaseButton.vue";
import {
  Mail,
  Phone,
  MapPin,
  Facebook,
  Instagram,
  Twitter,
} from "lucide-vue-next";
</script>

<template>
  <div class="contact-us">
    <section
      class="py-20 md:py-32 bg-smoke-grey min-h-[80vh] flex items-center"
    >
      <div class="container-custom">
        <div
          class="max-w-6xl mx-auto bg-white rounded-sm shadow-xl overflow-hidden flex flex-col md:flex-row"
        >
          <!-- Contact Info (Left/Top) -->
          <div
            class="bg-vote-navy text-white p-10 md:p-16 md:w-2/5 flex flex-col justify-between relative overflow-hidden"
          >
            <!-- Decor -->
            <div
              class="absolute top-0 right-0 w-64 h-64 bg-vote-green/10 rounded-full blur-3xl -mr-32 -mt-32"
            ></div>

            <div class="relative z-10">
              <h1
                class="text-3xl md:text-5xl font-black uppercase mb-8 leading-tight"
              >
                Свържете се <br />
                с нас
              </h1>
              <p class="text-gray-300 text-lg mb-12">
                Имате въпроси, идеи или просто искате да кажете "Здравей"?
                Пишете ни.
              </p>

              <div class="space-y-6">
                <div class="flex items-center gap-4 group">
                  <div
                    class="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center group-hover:bg-vote-green group-hover:text-vote-navy transition-colors"
                  >
                    <Mail class="w-6 h-6" />
                  </div>
                  <div>
                    <p class="text-sm text-gray-400 uppercase tracking-widest">
                      Общи въпроси
                    </p>
                    <a
                      href="mailto:hey@vote2026.bg"
                      class="text-lg font-bold hover:text-vote-green transition-colors"
                      >hey@vote2026.bg</a
                    >
                  </div>
                </div>

                <div class="flex items-center gap-4 group">
                  <div
                    class="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center group-hover:bg-vote-green group-hover:text-vote-navy transition-colors"
                  >
                    <Phone class="w-6 h-6" />
                  </div>
                  <div>
                    <p class="text-sm text-gray-400 uppercase tracking-widest">
                      Медии
                    </p>
                    <a
                      href="mailto:press@vote2026.bg"
                      class="text-lg font-bold hover:text-vote-green transition-colors"
                      >press@vote2026.bg</a
                    >
                  </div>
                </div>
              </div>
            </div>

            <div class="mt-12 relative z-10">
              <p class="text-sm text-gray-400 uppercase tracking-widest mb-4">
                Последвайте ни
              </p>
              <div class="flex gap-4">
                <a
                  href="#"
                  class="p-3 bg-white/10 rounded-full hover:bg-vote-green hover:text-vote-navy transition-all hover:scale-110"
                >
                  <Facebook class="w-5 h-5" />
                </a>
                <a
                  href="#"
                  class="p-3 bg-white/10 rounded-full hover:bg-vote-green hover:text-vote-navy transition-all hover:scale-110"
                >
                  <Instagram class="w-5 h-5" />
                </a>
                <a
                  href="#"
                  class="p-3 bg-white/10 rounded-full hover:bg-vote-green hover:text-vote-navy transition-all hover:scale-110"
                >
                  <Twitter class="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>

          <!-- Contact Form (Right/Bottom) -->
          <div class="p-10 md:p-16 md:w-3/5">
            <h2 class="text-2xl font-bold text-vote-navy mb-8">
              Пишете ни директно
            </h2>
            <form class="space-y-6">
              <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label class="block text-sm font-bold text-gray-700 mb-2"
                    >Име и Фамилия</label
                  >
                  <input
                    type="text"
                    class="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-sm focus:ring-2 focus:ring-vote-navy outline-none transition-all"
                    placeholder="Иван Иванов"
                  />
                </div>
                <div>
                  <label class="block text-sm font-bold text-gray-700 mb-2"
                    >Телефон</label
                  >
                  <input
                    type="tel"
                    class="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-sm focus:ring-2 focus:ring-vote-navy outline-none transition-all"
                    placeholder="+359..."
                  />
                </div>
              </div>
              <div>
                <label class="block text-sm font-bold text-gray-700 mb-2"
                  >Email</label
                >
                <input
                  type="email"
                  class="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-sm focus:ring-2 focus:ring-vote-navy outline-none transition-all"
                  placeholder="ivan@example.com"
                />
              </div>
              <div>
                <label class="block text-sm font-bold text-gray-700 mb-2"
                  >Съобщение</label
                >
                <textarea
                  rows="5"
                  class="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-sm focus:ring-2 focus:ring-vote-navy outline-none transition-all"
                  placeholder="Здравейте, искам да попитам..."
                ></textarea>
              </div>
              <div class="pt-4">
                <BaseButton
                  variant="primary"
                  size="lg"
                  class="w-full md:w-auto justify-center px-12"
                >
                  Изпрати съобщение
                </BaseButton>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
