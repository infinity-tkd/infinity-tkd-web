<template>
  <div class="group relative bg-white rounded-lg overflow-hidden h-full transition-all duration-500 hover:shadow-xl hover:-translate-y-1 border border-slate-200">
    <!-- Image Header -->
    <div class="h-48 overflow-hidden relative">
      <div class="absolute inset-0 bg-prime/10 group-hover:bg-prime/0 transition-colors z-10"></div>
      <img :src="image || '/images/hero-bg-placeholder.jpg'" :alt="title" 
        class="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
      />
      <div class="absolute top-3 right-3 z-20 bg-white/90 backdrop-blur text-prime font-bold py-1 px-3 rounded-md text-xs shadow-sm shadow-black/10">
        {{ price }}
      </div>
    </div>

    <!-- Content -->
    <div class="p-5 relative">
      <h3 class="text-xl font-bold mb-2 font-accent text-slate-800">{{ title }}</h3>
      <p class="text-gray-500 mb-5 text-sm leading-relaxed line-clamp-3">{{ description }}</p>
      
      <div class="space-y-2 mb-6">
        <div v-for="(feature, idx) in features.slice(0, 3)" :key="idx" class="flex items-center text-xs text-gray-600 font-medium">
          <svg class="w-4 h-4 mr-2 text-prime" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M5 13l4 4L19 7" />
          </svg>
          {{ feature }}
        </div>
      </div>

      <!-- Action -->
      <div class="flex items-center justify-between pt-6 border-t border-gray-100">
        <span class="text-xs font-bold text-gray-400 uppercase tracking-wider">{{ time }}</span>
        <button class="w-10 h-10 rounded-full bg-prime text-white flex items-center justify-center group-hover:bg-accent transition-colors duration-300 ease-out">
          <svg class="w-5 h-5 transform group-hover:rotate-45 transition-transform duration-500 ease-out" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
          </svg>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  title: string
  description: string
  price: string
  time: string
  features: string[]
  image?: string
}>()
</script>
