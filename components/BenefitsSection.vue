<template>
  <section class="py-24 bg-slate-50 relative overflow-hidden">
    <!-- Background Decor -->
    <div class="absolute inset-0 opacity-[0.03] bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>

    <div class="container mx-auto px-6 relative z-10">
      
      <!-- Header -->
      <div class="text-center max-w-3xl mx-auto mb-16">
        <span class="text-accent font-bold uppercase tracking-widest text-xs mb-2 block animate-fade-in-up">The Infinity Difference</span>
        <h2 class="text-3xl md:text-5xl font-bold text-slate-900 mb-6 font-accent">Why Join Infinity TKD?</h2>
        <p class="text-slate-500 text-lg leading-relaxed">
          More than just a dojang. We are a hub of modern martial arts innovation, blending tradition with cutting-edge technology and elite performance training.
        </p>
      </div>

      <!-- Benefits Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <div 
          v-for="(item, index) in benefits" 
          :key="index"
          class="group bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:shadow-xl hover:border-accent/20 transition-all duration-500 hover:-translate-y-2"
        >
          <!-- Icon Container -->
          <div class="w-14 h-14 rounded-2xl bg-gradient-to-br from-slate-50 to-slate-100 group-hover:from-prime group-hover:to-accent text-prime group-hover:text-white flex items-center justify-center mb-6 transition-all duration-500 shadow-sm group-hover:shadow-[0_0_15px_#3B82F6]">
            
            <!-- Dynamic Icons based on string ID -->
            <!-- LMS / Digital -->
            <svg v-if="item.icon === 'lms'" class="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
            
            <!-- Coach / Elite -->
            <svg v-else-if="item.icon === 'coach'" class="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
            
            <!-- Community -->
            <svg v-else-if="item.icon === 'community'" class="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
            
            <!-- Kick / Poomsae -->
            <svg v-else-if="item.icon === 'kick'" class="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
            
             <!-- Trend / Viral -->
            <svg v-else class="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>
          </div>

          <h3 class="text-xl font-bold text-slate-900 mb-3 group-hover:text-accent transition-colors">{{ item.title }}</h3>
          <p class="text-slate-500 text-sm leading-relaxed">{{ item.description }}</p>
        </div>
      </div>

    </div>
  </section>
</template>

<script setup lang="ts">
const { getBenefits } = useCms()
const benefits = getBenefits()
</script>
