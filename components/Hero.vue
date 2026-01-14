<template>
  <div class="relative w-full h-[100dvh] flex items-center justify-center overflow-hidden bg-dark">
    <!-- Background Layer -->
    <div class="absolute inset-0 z-0">
      <div class="absolute inset-0 bg-gradient-to-b from-dark/30 via-transparent to-dark z-10"></div>
      <div class="absolute inset-0 bg-black/40 z-10"></div>
      <img 
        v-if="bgImage" 
        :src="bgImage" 
        alt="Hero Background" 
        class="w-full h-full object-cover object-center scale-105 animate-slow-zoom"
      />
    </div>

    <!-- Main Content -->
    <div class="container mx-auto px-6 relative z-20 h-full flex flex-col justify-center">
      <div class="max-w-5xl mx-auto text-center" id="hero-content">
        
        <!-- Badge -->
        <div class="hero-reveal overflow-hidden mb-8 flex justify-center">
          <span class="inline-flex items-center py-2 px-6 border border-white/20 rounded-full bg-prime/30 backdrop-blur-md text-white text-xs md:text-sm font-bold tracking-[0.3em] uppercase shadow-[0_0_15px_rgba(19,25,80,0.5)]">
            <span class="w-2 h-2 rounded-full bg-accent mr-3 animate-pulse shadow-[0_0_10px_#3B82F6]"></span>
            The Next Evolution of Taekwondo
          </span>
        </div>

        <!-- Title -->
        <h1 class="hero-reveal text-6xl md:text-8xl lg:text-9xl font-black text-white leading-none mb-8 tracking-tighter drop-shadow-2xl">
          INFINITY
          <span class="block text-transparent bg-clip-text bg-gradient-to-b from-white to-white/60">TAEKWONDO</span>
        </h1>

        <!-- Subtitle -->
        <p class="hero-reveal text-lg md:text-2xl text-gray-300 mb-12 leading-relaxed max-w-2xl mx-auto font-light tracking-wide">
          {{ subtitle }}
        </p>

        <!-- CTA Buttons -->
        <div class="hero-reveal flex flex-col sm:flex-row gap-6 justify-center items-center">
          <NuxtLink 
            :to="ctaLink" 
            class="group relative px-10 py-5 bg-white text-prime rounded-full overflow-hidden font-bold uppercase tracking-widest hover:scale-105 transition-all duration-500 shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:shadow-[0_0_30px_rgba(59,130,246,0.6)]"
          >
            <span class="relative z-10 flex items-center gap-2">
              {{ ctaText }}
              <svg class="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
            </span>
          </NuxtLink>
          
          <NuxtLink 
            to="/about"
            class="group flex items-center gap-3 text-white px-8 py-5 font-bold uppercase tracking-widest hover:text-accent transition-all duration-300"
          >
            <span class="w-10 h-10 rounded-full border border-white/30 flex items-center justify-center group-hover:border-accent group-hover:shadow-[0_0_15px_#3B82F6] transition-all duration-300">
               <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
            </span>
            Watch Film
          </NuxtLink>
        </div>
      </div>
    </div>

    <!-- Scroll Indicator -->
    <div class="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-20 flex flex-col items-center gap-2 opacity-60">
      <span class="text-[10px] uppercase tracking-[0.2em] text-white">Scroll</span>
      <div class="w-[1px] h-12 bg-gradient-to-b from-white to-transparent"></div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import gsap from 'gsap'

defineProps<{
  title: string;
  subtitle: string;
  ctaText: string;
  ctaLink: string;
  bgImage: string;
}>()

onMounted(() => {
  const tl = gsap.timeline({ defaults: { ease: 'power3.out', duration: 1.5 } })
  
  tl.from('.hero-reveal', {
    y: 100,
    opacity: 0,
    stagger: 0.2,
    skewY: 5,
    duration: 1.2
  })
})
</script>

<style scoped>
.text-stroke-white {
  -webkit-text-stroke: 2px white;
}
@keyframes slow-zoom {
  0% { transform: scale(1.05); }
  100% { transform: scale(1.15); }
}
.animate-slow-zoom {
  animation: slow-zoom 20s infinite alternate ease-in-out;
}
</style>
