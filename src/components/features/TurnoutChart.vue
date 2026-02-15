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
      label: "Гласували",
      backgroundColor: "#0f2f64", // vote-navy
      data: turnoutData.map((d) => d.voted),
      stack: "stack1",
    },
    {
      label: "Негласували",
      backgroundColor: "#de3f35", // vote-red
      data: turnoutData.map((d) => d.notVoted),
      stack: "stack2",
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
          family: "Inter",
          size: 14,
          weight: "bold",
        },
        padding: 20,
      },
    },
    tooltip: {
      callbacks: {
        label: (context) => {
          const value = context.raw as number;
          return ` ${context.dataset.label}: ${value.toLocaleString("bg-BG")} души`;
        },
      },
    },
  },
  scales: {
    x: {
      stacked: true,
      grid: {
        display: false,
      },
    },
    y: {
      stacked: true,
      beginAtZero: true,
      ticks: {
        callback: (value) => `${(Number(value) / 1000000).toFixed(1)}M`,
      },
    },
  },
}));
</script>

<template>
  <div class="h-[400px] md:h-[500px] w-full">
    <Bar :data="chartData" :options="chartOptions" />
  </div>
</template>
