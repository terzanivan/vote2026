import { createRouter, createWebHistory } from "vue-router";
import HomeView from "@/views/HomeView.vue";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/",
      name: "home",
      component: HomeView,
    },
    {
      path: "/why-vote",
      name: "why-vote",
      component: () => import("@/views/WhyVoteView.vue"),
    },
    {
      path: "/how-to-vote",
      name: "how-to-vote",
      component: () => import("@/views/HowToVoteView.vue"),
    },
    {
      path: "/get-involved",
      name: "get-involved",
      component: () => import("@/views/GetInvolvedView.vue"),
    },
    {
      path: "/about",
      name: "about",
      component: () => import("@/views/AboutView.vue"),
    },
    {
      path: "/contact",
      name: "contact",
      component: () => import("@/views/ContactView.vue"),
    },
  ],
  scrollBehavior() {
    return { top: 0 };
  },
});

export default router;
