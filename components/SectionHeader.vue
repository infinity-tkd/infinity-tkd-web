<template>
  <div :class="['mb-16', centered ? 'text-center' : 'text-left']">
    <div v-if="subtitle" class="text-prime font-bold tracking-widest uppercase text-sm mb-3">
      {{ subtitle }}
    </div>
    <h2 class="text-4xl md:text-5xl font-bold text-black mb-6 leading-tight">
      {{ title }}
    </h2>
    <div :class="['h-1.5 w-24 bg-prime rounded-full', centered ? 'mx-auto' : '']"></div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  title: string;
  subtitle?: string;
  centered?: boolean;
}>();
</script>
