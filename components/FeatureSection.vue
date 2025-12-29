<template>
  <section class="py-24 relative overflow-hidden">
    <!-- Background Decor (Optional) -->
    <div v-if="decorated" class="absolute top-0 right-0 w-1/2 h-full bg-gray-50 -z-10 rounded-l-[5rem]"></div>

    <div class="container mx-auto px-6">
      <div :class="['flex flex-col lg:flex-row items-center gap-16', reversed ? 'lg:flex-row-reverse' : '']">
        
        <!-- Text Content -->
        <div class="w-full lg:w-1/2" ref="textContent">
          <slot name="header"></slot>
          
          <h2 class="text-4xl md:text-5xl font-bold mb-6 leading-tight">
            {{ title }}
          </h2>
          <p class="text-lg text-gray-600 mb-8 leading-relaxed">
            {{ description }}
          </p>
          
          <slot name="action"></slot>
        </div>

        <!-- Visual Content -->
        <div class="w-full lg:w-1/2 relative group" ref="visualContent">
          <div class="relative rounded-lg overflow-hidden shadow-xl aspect-[4/3] transform transition-transform duration-700 hover:scale-[1.01]">
             <img :src="image || '/images/hero-bg-placeholder.jpg'" :alt="title" class="w-full h-full object-cover" />
             <div class="absolute inset-0 bg-gradient-to-t from-prime/40 to-transparent opacity-40"></div>
          </div>
          
          <!-- Floating Badge -->
          <div v-if="badge" class="absolute -bottom-6 -left-6 bg-white p-5 rounded-lg shadow-lg max-w-xs animate-float hidden md:block border border-gray-100">
            <p class="font-bold text-prime text-lg mb-0.5 font-accent">{{ badge.title }}</p>
            <p class="text-xs text-gray-500 font-medium uppercase tracking-wider">{{ badge.text }}</p>
          </div>
        </div>

      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const props = defineProps<{
  title: string
  description: string
  image?: string
  reversed?: boolean
  decorated?: boolean
  badge?: { title: string, text: string }
}>()

const textContent = ref(null)
const visualContent = ref(null)

onMounted(() => {
  gsap.registerPlugin(ScrollTrigger)
  
  gsap.from(textContent.value, {
    scrollTrigger: { trigger: textContent.value, start: 'top 80%' },
    y: 50, opacity: 0, duration: 1, ease: 'power3.out'
  })
  
  gsap.from(visualContent.value, {
    scrollTrigger: { trigger: visualContent.value, start: 'top 80%' },
    x: props.reversed ? -50 : 50, opacity: 0, duration: 1, delay: 0.2, ease: 'power3.out'
  })
})
</script>

<style scoped>
.animate-float {
  animation: float 6s ease-in-out infinite;
}
@keyframes float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-10px); }
}
</style>
