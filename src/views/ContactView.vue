<script setup lang="ts">
import BaseButton from "@/components/base/BaseButton.vue";
import {
  Mail,
  Phone,
  Facebook,
  Instagram,
  Twitter,
  MessageSquare,
} from "lucide-vue-next";
</script>

<template>
  <div class="contact-us bg-smoke-grey min-h-screen relative overflow-hidden">
    <!-- Matrix Background -->
    <div
      class="absolute inset-0 z-0 opacity-5 pointer-events-none font-mono text-xs overflow-hidden leading-none whitespace-pre select-none"
    >
      101010101010101010101010101010101010101010101010101010101010101010
      010101010101010101010101010101010101010101010101010101010101010101
      101010101010101010101010101010101010101010101010101010101010101010 ...
      (repeated pattern)
    </div>

    <section class="py-20 md:py-32 relative z-10">
      <div class="container-custom max-w-6xl">
        <div
          class="bg-white border-2 border-vote-navy shadow-[16px_16px_0px_0px_rgba(5,27,59,1)] flex flex-col md:flex-row overflow-hidden"
        >
          <!-- Contact Info (Left/Top) -->
          <div
            class="bg-vote-navy text-white p-10 md:p-16 md:w-2/5 flex flex-col justify-between relative"
          >
            <div
              class="absolute top-4 left-4 font-mono text-xs text-vote-green uppercase tracking-widest animate-pulse"
            >
              // STATUS: ONLINE
            </div>

            <div>
              <h1
                class="text-4xl md:text-6xl font-heading font-black uppercase mb-8 leading-none"
              >
                Свържи се <br />
                <span
                  class="text-transparent bg-clip-text bg-gradient-to-r from-vote-green to-white"
                  >с нас</span
                >
              </h1>
              <p
                class="font-mono text-gray-400 text-sm mb-12 border-l-2 border-vote-green pl-4"
              >
                // Имате въпроси, идеи или просто искате да кажете "Здравей"?
                Пишете ни.
              </p>
            </div>

            <div class="space-y-8">
              <div class="group cursor-pointer">
                <div class="flex items-center gap-4 mb-2">
                  <Mail class="w-6 h-6 text-vote-green" />
                  <span
                    class="font-heading font-bold uppercase text-xl group-hover:text-vote-green transition-colors"
                    >Общи въпроси</span
                  >
                </div>
                <a
                  href="mailto:hey@vote2026.bg"
                  class="font-mono text-sm text-gray-400 hover:text-white pl-10 block transition-colors"
                  >>> hey@vote2026.bg</a
                >
              </div>

              <div class="group cursor-pointer">
                <div class="flex items-center gap-4 mb-2">
                  <Phone class="w-6 h-6 text-vote-green" />
                  <span
                    class="font-heading font-bold uppercase text-xl group-hover:text-vote-green transition-colors"
                    >Медии</span
                  >
                </div>
                <a
                  href="mailto:press@vote2026.bg"
                  class="font-mono text-sm text-gray-400 hover:text-white pl-10 block transition-colors"
                  >>> press@vote2026.bg</a
                >
              </div>
            </div>

            <div class="mt-12 pt-8 border-t border-white/10">
              <p
                class="font-mono text-xs text-gray-500 uppercase tracking-widest mb-4"
              >
                // FOLLOW_US
              </p>
              <div class="flex gap-4">
                <a
                  href="#"
                  class="p-2 border border-white/20 hover:bg-vote-green hover:text-vote-navy hover:border-vote-green transition-all"
                >
                  <Facebook class="w-5 h-5" />
                </a>
                <a
                  href="#"
                  class="p-2 border border-white/20 hover:bg-vote-green hover:text-vote-navy hover:border-vote-green transition-all"
                >
                  <Instagram class="w-5 h-5" />
                </a>
                <a
                  href="#"
                  class="p-2 border border-white/20 hover:bg-vote-green hover:text-vote-navy hover:border-vote-green transition-all"
                >
                  <Twitter class="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>

          <!-- Contact Form (Right/Bottom) -->
          <div class="p-10 md:p-16 md:w-3/5 relative bg-white">
            <div
              class="absolute top-0 right-0 p-4 opacity-10 pointer-events-none"
            >
              <MessageSquare class="w-32 h-32" />
            </div>

            <h2
              class="text-3xl font-heading font-black text-vote-navy mb-8 uppercase"
            >
              Директна връзка
            </h2>

            <form class="space-y-6 relative z-10">
              <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label
                    class="block text-xs font-mono font-bold text-vote-navy mb-2 uppercase tracking-widest"
                    >// ИМЕ:</label
                  >
                  <input
                    type="text"
                    class="w-full px-4 py-3 bg-gray-50 border-2 border-gray-200 outline-none focus:border-vote-navy transition-colors font-mono"
                    placeholder="Иван Иванов"
                  />
                </div>
                <div>
                  <label
                    class="block text-xs font-mono font-bold text-vote-navy mb-2 uppercase tracking-widest"
                    >// ТЕЛЕФОН:</label
                  >
                  <input
                    type="tel"
                    class="w-full px-4 py-3 bg-gray-50 border-2 border-gray-200 outline-none focus:border-vote-navy transition-colors font-mono"
                    placeholder="+359..."
                  />
                </div>
              </div>
              <div>
                <label
                  class="block text-xs font-mono font-bold text-vote-navy mb-2 uppercase tracking-widest"
                  >// EMAIL:</label
                >
                <input
                  type="email"
                  class="w-full px-4 py-3 bg-gray-50 border-2 border-gray-200 outline-none focus:border-vote-navy transition-colors font-mono"
                  placeholder="ivan@example.com"
                />
              </div>
              <div>
                <label
                  class="block text-xs font-mono font-bold text-vote-navy mb-2 uppercase tracking-widest"
                  >// СЪОБЩЕНИЕ:</label
                >
                <textarea
                  rows="5"
                  class="w-full px-4 py-3 bg-gray-50 border-2 border-gray-200 outline-none focus:border-vote-navy transition-colors font-mono"
                  placeholder="Здравейте..."
                ></textarea>
              </div>
              <div class="pt-4">
                <BaseButton
                  variant="primary"
                  size="lg"
                  class="w-full md:w-auto uppercase !text-lg !px-12"
                >
                  [ ИЗПРАТИ ]
                </BaseButton>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
