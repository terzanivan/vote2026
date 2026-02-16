<script setup lang="ts">
import { computed } from "vue";
import {
  Chart as ChartJS,
  Title,
  Tooltip,
  Legend,
  BarElement,
  CategoryScale,
  LinearScale,
  type ChartOptions,
  type ChartData,
} from "chart.js";
import { Bar } from "vue-chartjs";
import { turnoutData } from "@/data/turnoutData";

ChartJS.register(
  Title,
  Tooltip,
  Legend,
  BarElement,
  CategoryScale,
  LinearScale,
);

const chartData = computed<ChartData<"bar">>(() => ({
  labels: turnoutData.map((d) => d.date),
  datasets: [
    {
      label: "АКТИВНИ ГЛАСОПОДАВАТЕЛИ",
      backgroundColor: "#00ff41", // Terminal Green
      borderColor: "#00ff41",
      borderWidth: 1,
      data: turnoutData.map((d) => d.voted),
      barThickness: 20,
    },
    {
      label: "НЕАКТИВНИ (ЗАГУБА)",
      backgroundColor: "#ff3333", // Alert Red
      borderColor: "#ff3333",
      borderWidth: 1,
      data: turnoutData.map((d) => d.notVoted),
      barThickness: 20,
    },
  ],
}));

const chartOptions = computed<ChartOptions<"bar">>(() => ({
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      position: "bottom",
      labels: {
        font: {
          family: "'JetBrains Mono', monospace",
          size: 12,
        },
        color: "#051b3b",
        boxWidth: 10,
        padding: 20,
      },
    },
    tooltip: {
      backgroundColor: "rgba(5, 27, 59, 0.9)",
      titleFont: { family: "'Oswald', sans-serif", size: 14 },
      bodyFont: { family: "'JetBrains Mono', monospace", size: 12 },
      borderColor: "#00ff41",
      borderWidth: 1,
      callbacks: {
        label: (context) => {
          const value = context.raw as number;
          return ` ${context.dataset.label}: ${value.toLocaleString("bg-BG")}`;
        },
      },
    },
  },
  scales: {
    x: {
      stacked: false,
      grid: {
        color: "#e5e7eb",
        drawTicks: true,
      },
      ticks: {
        font: {
          family: "'JetBrains Mono', monospace",
          size: 10,
        },
        color: "#051b3b",
      },
    },
    y: {
      stacked: false,
      grid: {
        color: "#e5e7eb",
      },
      ticks: {
        font: {
          family: "'JetBrains Mono', monospace",
        },
        color: "#051b3b",
        callback: (value) => `${(Number(value) / 1000000).toFixed(1)}M`,
      },
    },
  },
}));
</script>

<template>
  <div
    class="h-[400px] md:h-[500px] w-full bg-white border border-gray-200 p-4 relative"
  >
    <!-- Technical Overlay -->
    <div class="absolute top-2 left-2 text-[10px] font-mono text-gray-400">
      FIG. 2.1: TURNOUT METRICS
    </div>
    <Bar :data="chartData" :options="chartOptions" />
  </div>
</template>
