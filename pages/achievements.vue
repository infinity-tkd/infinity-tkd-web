<template>
  <div class="min-h-screen bg-slate-50 font-sans selection:bg-prime selection:text-white">

    <!-- Simple Header -->
    <div class="pt-32 pb-12 bg-slate-900 text-white text-center rounded-b-[3rem] relative overflow-hidden">
       <div class="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
       <div class="container mx-auto px-6 relative z-10">
          <span class="text-prime font-bold uppercase tracking-widest text-xs mb-2 block">Our History</span>
          <h1 class="text-4xl md:text-5xl font-bold font-accent">The Trophy Room</h1>
          <p class="text-slate-400 mt-4 max-w-xl mx-auto">A complete record of our journey, medal by medal, victory by victory.</p>
       </div>
    </div>

    <div class="container mx-auto px-6 py-16">
      
      <!-- Big Stats Board -->
      <div class="bg-white rounded-3xl p-8 md:p-12 shadow-xl border border-slate-100 mb-16 -mt-24 relative z-20">
         <div class="grid grid-cols-1 md:grid-cols-4 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-slate-100">
            <div class="pb-6 md:pb-0">
               <span class="block text-5xl md:text-6xl font-bold text-slate-900 mb-2">{{ totalMedals }}</span>
               <span class="text-xs font-bold uppercase tracking-widest text-slate-400">Total Medals</span>
            </div>
            <div class="py-6 md:py-0">
               <span class="block text-5xl md:text-6xl font-bold text-yellow-500 mb-2">{{ goldCount }}</span>
               <span class="text-xs font-bold uppercase tracking-widest text-yellow-600/60">Gold</span>
            </div>
            <div class="py-6 md:py-0">
               <span class="block text-5xl md:text-6xl font-bold text-slate-400 mb-2">{{ silverCount }}</span>
               <span class="text-xs font-bold uppercase tracking-widest text-slate-500">Silver</span>
            </div>
            <div class="pt-6 md:pt-0">
               <span class="block text-5xl md:text-6xl font-bold text-amber-700 mb-2">{{ bronzeCount }}</span>
               <span class="text-xs font-bold uppercase tracking-widest text-amber-800/60">Bronze</span>
            </div>
         </div>
      </div>

      <!-- All Competitions List -->
      <div class="grid gap-8">
         <div v-for="(comp, i) in competitions" :key="i" class="flex flex-col md:flex-row gap-6 md:items-center bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-lg transition-shadow">
            
            <!-- Date Badge -->
            <div class="w-full md:w-32 shrink-0 flex md:flex-col items-center gap-2 md:gap-0 justify-between md:justify-center text-center p-4 bg-slate-50 rounded-xl border border-slate-200/50">
               <span class="text-xs font-bold uppercase text-slate-400 tracking-wider">Date</span>
               <span class="text-lg font-bold text-slate-900">{{ comp.date }}</span>
            </div>

            <!-- Content -->
            <div class="grow">
               <h3 class="text-xl md:text-2xl font-bold text-slate-900 mb-1">{{ comp.title }}</h3>
               <p class="text-slate-500 text-sm font-medium uppercase tracking-wide">{{ comp.event }}</p>
            </div>

            <!-- Medals -->
            <div class="shrink-0 flex gap-3">
               <div v-if="comp.medals.gold" class="flex flex-col items-center">
                  <span class="text-xl font-bold text-yellow-500">{{ comp.medals.gold }}</span>
                  <span class="text-[10px] uppercase text-slate-400">Gold</span>
               </div>
               <div v-if="comp.medals.silver" class="flex flex-col items-center">
                  <span class="text-xl font-bold text-slate-400">{{ comp.medals.silver }}</span>
                  <span class="text-[10px] uppercase text-slate-400">Silver</span>
               </div>
               <div v-if="comp.medals.bronze" class="flex flex-col items-center">
                  <span class="text-xl font-bold text-amber-700">{{ comp.medals.bronze }}</span>
                  <span class="text-[10px] uppercase text-slate-400">Bronze</span>
               </div>
            </div>

         </div>
      </div>
      
      <!-- Back to Portfolio -->
      <div class="text-center mt-16">
         <NuxtLink to="/portfolio" class="inline-flex items-center gap-2 text-slate-400 hover:text-slate-900 font-bold uppercase text-xs tracking-widest transition-colors">
            <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"/></svg>
            Back to Portfolio
         </NuxtLink>
      </div>

    </div>
  </div>
</template>

<script setup lang="ts">
const { competitions } = useCms()
// const competitions = ref([]) <- No longer needed, it's reactive from useCms

const goldCount = computed(() => competitions.value.reduce((acc: number, curr: any) => acc + (curr.medals?.gold || 0), 0))
const silverCount = computed(() => competitions.value.reduce((acc: number, curr: any) => acc + (curr.medals?.silver || 0), 0))
const bronzeCount = computed(() => competitions.value.reduce((acc: number, curr: any) => acc + (curr.medals?.bronze || 0), 0))
const totalMedals = computed(() => goldCount.value + silverCount.value + bronzeCount.value)

// No onMounted needed

</script>
