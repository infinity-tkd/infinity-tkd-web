<template>
  <div class="min-h-screen bg-white font-sans selection:bg-accent selection:text-white overflow-x-hidden">
    
    <!-- Loading State -->
    <div v-if="!heroData" class="h-screen flex flex-col items-center justify-center bg-dark text-white z-50 relative">
      <div class="w-16 h-16 border-4 border-white/20 border-t-accent rounded-full animate-spin mb-6"></div>
      <p class="text-sm tracking-[0.3em] uppercase font-bold text-white/50 animate-pulse">Initializing Experience</p>
    </div>

    <div v-else>
      <!-- Hero Section -->
      <Hero 
        :title="heroData.title"
        :subtitle="heroData.subtitle"
        :ctaText="heroData.ctaText"
        :ctaLink="heroData.ctaLink"
        :bgImage="heroData.bgImage"
      />

      <!-- Benefits / Why Join Section (New) -->
      <BenefitsSection />

      <!-- Philosophy / About Section -->
      <FeatureSection 
        title="The Legacy of Infinite Power" 
        description="We don't just teach kicking and punching. We cultivate a mindset of limitless potential. Our philosophy blends the ancient discipline of Taekwondo with modern cinematic movement."
        :image="aboutData?.image"
        :badge="{ title: 'Est. Sep 2025', text: 'Olympic Stadium' }"
        decorated
      >
        <template #header>
          <div class="flex items-center gap-4 mb-6">
            <span class="h-[1px] w-12 bg-accent"></span>
            <span class="text-accent font-bold uppercase tracking-widest text-sm">Who We Are</span>
          </div>
        </template>
        <template #action>
          <NuxtLink to="/about" class="group inline-flex items-center font-bold text-prime mt-4 border-b-2 border-prime/0 hover:border-prime transition-all pb-1">
            Discover Our Story
            <svg class="w-5 h-5 ml-2 transform group-hover:translate-x-2 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
          </NuxtLink>
        </template>
      </FeatureSection>

      <!-- Coach Section -->
      <CoachSection v-if="coaches" :coaches="coaches" />

      <!-- Cinematic Portfolio (Accordion) -->
      <section class="py-24 bg-slate-950 text-white relative overflow-hidden">
        <div class="absolute inset-0 opacity-5 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]"></div>
        
        <!-- Header Redesign: Minimal & Centered -->
        <div class="container mx-auto px-6 relative z-10 mb-12 text-center">
           <h2 class="text-3xl md:text-4xl font-light uppercase tracking-[0.2em] text-white/90">
             Poetry In <span class="font-bold text-white">Motion</span>
           </h2>
           <div class="w-12 h-0.5 bg-accent mx-auto mt-4"></div>
        </div>

        <!-- Accordion Strip (Vertical on Mobile, Horizontal on Desktop) -->
        <div class="w-full max-w-[1400px] mx-auto flex flex-col md:flex-row h-auto md:h-96 bg-black">
           <div v-for="(item, i) in portfolioItems" :key="i" 
                class="relative w-full md:w-auto h-64 md:h-auto md:flex-1 group transition-all duration-700 ease-out md:hover:flex-[3] overflow-hidden border-b md:border-b-0 md:border-r border-white/10 last:border-0 cursor-pointer">
              
              <!-- Image -->
              <img :src="item.image" :alt="item.title" class="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 opacity-80 md:opacity-60 group-hover:opacity-100" />
              
              <!-- Gradient Overlay -->
              <div class="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-90 md:opacity-80 group-hover:opacity-60 transition-opacity duration-500"></div>
              
              <!-- Content -->
              <div class="absolute inset-x-0 bottom-0 p-6 flex flex-col justify-end items-start md:items-start transform translate-y-0 md:translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                 <h3 class="text-xl font-bold text-white whitespace-nowrap opacity-100 md:opacity-80 group-hover:opacity-100 transition-opacity duration-300">{{ item.title }}</h3>
                 <p class="text-accent text-xs uppercase tracking-widest mt-1 opacity-100 md:opacity-0 group-hover:opacity-100 transition-all duration-500 delay-100 transform translate-y-0 md:translate-y-2 group-hover:translate-y-0">{{ item.description }}</p>
              </div>

               <!-- Active Line Indicator (Desktop Only) -->
               <div class="hidden md:block absolute bottom-0 left-0 w-full h-0.5 bg-accent transform scale-x-0 group-hover:scale-x-100 transition-transform duration-700 ease-out origin-left"></div>
           </div>
           
           <!-- Empty State -->
           <div v-if="!portfolioItems || portfolioItems.length === 0" class="w-full h-32 flex items-center justify-center text-gray-700">
              <span class="text-xs uppercase tracking-widest">Loading Gallery...</span>
           </div>
        </div>
        
        <div class="text-center mt-10 md:mt-12">
            <NuxtLink to="/portfolio" class="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-widest text-gray-500 hover:text-white transition-colors duration-300">
              View All Gallery <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3"/></svg>
            </NuxtLink>
        </div>
      </section>

      <!-- Combined Action Hub (Schedule + Community) -->
      <section class="py-24 bg-white relative border-t border-slate-100">
        <div class="container mx-auto px-6">
           <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-start">
              
              <!-- Left Col: Class Schedule -->
              <div>
                <SectionHeader title="Class Schedule" subtitle="Training Path" />
                <div class="max-w-md mx-auto lg:mx-0 mt-8">
                  <div class="h-[380px]">
                    <NuxtLink to="/programs" class="block h-full cursor-pointer hover:opacity-95 transition-opacity">
                      <ServiceCard 
                        v-if="programs && programs[0]"
                        :title="programs[0].title"
                        :description="programs[0].description"
                        :price="programs[0].price"
                        :time="programs[0].time"
                        :features="programs[0].features"
                        image="/images/hero-bg-placeholder.jpg"
                      />
                    </NuxtLink>
                  </div>
                </div>
              </div>

              <!-- Right Col: Community -->
              <div>
                 <SectionHeader title="Join The Community" subtitle="Digital Dojang" />
                 
                 <div class="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-8">
                    <!-- Facebook -->
                    <a href="#" class="group p-5 rounded-lg bg-white hover:bg-[#1877F2]/5 border border-slate-200 hover:border-[#1877F2]/20 transition-all duration-500 hover:-translate-y-1 flex items-center gap-4">
                       <div class="w-12 h-12 bg-[#1877F2] text-white rounded-full flex items-center justify-center shadow-md group-hover:scale-110 transition-transform duration-500">
                          <svg class="w-6 h-6 fill-current" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                       </div>
                       <div>
                          <h3 class="font-bold text-sm text-slate-800 group-hover:text-[#1877F2] transition-colors">Facebook</h3>
                          <p class="text-xs text-gray-400">Events & Updates</p>
                       </div>
                    </a>

                    <!-- Instagram -->
                    <a href="#" class="group p-5 rounded-lg bg-white hover:bg-[#E1306C]/5 border border-slate-200 hover:border-[#E1306C]/20 transition-all duration-500 hover:-translate-y-1 flex items-center gap-4">
                       <div class="w-12 h-12 bg-gradient-to-tr from-[#FFDC80] via-[#E1306C] to-[#833AB4] text-white rounded-full flex items-center justify-center shadow-md group-hover:scale-110 transition-transform duration-500">
                          <svg class="w-6 h-6 fill-current" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.949-.073zM12 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                       </div>
                       <div>
                          <h3 class="font-bold text-sm text-slate-800 group-hover:text-[#E1306C] transition-colors">Instagram</h3>
                          <p class="text-xs text-gray-400">Training Highlights</p>
                       </div>
                    </a>

                    <!-- TikTok -->
                     <a href="#" class="group p-5 rounded-lg bg-white hover:bg-black/5 border border-slate-200 hover:border-black/20 transition-all duration-500 hover:-translate-y-1 flex items-center gap-4 sm:col-span-2 md:col-span-1">
                       <div class="w-12 h-12 bg-black text-white rounded-full flex items-center justify-center shadow-md group-hover:scale-110 transition-transform duration-500">
                           <svg class="w-6 h-6 fill-current" viewBox="0 0 24 24"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.17-2.86-.6-4.12-1.31a8.776 8.776 0 0 1-1.81-1.35v6.59c-.05 2.01-.58 4.07-1.91 5.61-1.33 1.54-3.37 2.45-5.4 2.5-2.03.05-4.16-.62-5.48-2.19-1.32-1.57-1.82-3.7-1.45-5.7.37-2 1.7-3.83 3.55-4.7 1.85-.87 4.1-.71 5.79.44v-4.02c-1.32-.23-2.49-.93-3.32-1.97-.83-1.04-1.25-2.4-1.24-3.75V0l.5-.02z"/></svg>
                       </div>
                       <div>
                          <h3 class="font-bold text-sm text-slate-800 group-hover:text-black transition-colors">TikTok</h3>
                          <p class="text-xs text-gray-400">Viral Moves</p>
                       </div>
                    </a>
                 </div>
              </div>

           </div>
        </div>
      </section>


      <!-- Partners Section -->
      <PartnerSection />

    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import gsap from 'gsap'

const { 
  getHeroData, 
  getPrograms, 
  getAboutHighlight, 
  getPortfolioHighlights,
  coaches: allCoaches // Rename to avoid conflict if needed, or just use directly
} = useCms()

// 1. Static/Mock Data (Instant Load)
// 1. Static/Mock Data (Re-reactive)
const heroData = computed(() => getHeroData())
const programs = computed(() => getPrograms())
const aboutData = computed(() => getAboutHighlight())
const portfolioItems = computed(() => getPortfolioHighlights())

// 2. Dynamic Data (Reactive: Mock -> Live)
// We use a computed property here so it updates automatically when 'allCoaches' updates in useCms
const coaches = computed(() => {
    return allCoaches.value.filter((c: any) => ['Keo Moni', 'Chon Sovan'].includes(c.name))
})

// No onMounted needed for fetching anymore!
// useCms automatically triggers the background fetch.

</script>
