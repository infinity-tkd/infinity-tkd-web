<template>
  <div class="min-h-screen bg-slate-50 font-sans text-slate-900 selection:bg-black selection:text-white">

    <!-- Hero Section: Premium Cinematic Dark -->
    <div class="relative h-[65vh] min-h-[500px] flex items-center justify-center overflow-hidden bg-slate-950">
      <!-- Animated Background elements -->
      <div class="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
      <div class="absolute w-96 h-96 bg-prime/20 rounded-full blur-[100px] -top-20 -left-20 animate-pulse"></div>
      <div class="absolute w-96 h-96 bg-blue-600/10 rounded-full blur-[100px] -bottom-20 -right-20 animate-pulse delay-1000"></div>
      
      <div class="relative z-10 text-center px-6 max-w-5xl mx-auto">
        <div class="mb-8 relative inline-block">
           <span class="relative z-10 inline-block py-2 px-6 rounded-full bg-white/5 border border-white/10 text-white text-[10px] font-bold uppercase tracking-[0.3em] backdrop-blur-md">
             The Hall of Glory
           </span>
           <div class="absolute inset-0 bg-prime/20 blur-xl rounded-full"></div>
        </div>

        <h1 class="text-5xl md:text-8xl font-bold text-white mb-8 tracking-tighter font-accent leading-none animate-fade-in-up delay-100 drop-shadow-2xl">
          Legacy of <br>
          <span class="text-transparent bg-clip-text bg-gradient-to-r from-prime via-white to-blue-200 filter drop-shadow-[0_0_15px_rgba(255,255,255,0.2)]">Champions</span>
        </h1>
        
        <p class="text-slate-400 text-lg md:text-2xl font-light max-w-2xl mx-auto animate-fade-in-up delay-200 leading-relaxed">
          Every drop of sweat, every moment of discipline, <br class="hidden md:block"> etched into history.
        </p>
      </div>

      <!-- Scroll Action -->
      <div class="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2 opacity-60">
        <span class="text-[10px] uppercase tracking-widest text-white/50">Scroll to Explore</span>
        <div class="w-px h-12 bg-gradient-to-b from-white to-transparent"></div>
      </div>
    </div>

    <!-- Competition Achievements: Clean Light -->
    <div class="py-20 md:py-32 relative bg-white">
      <div class="container mx-auto px-6 relative z-10">
        <!-- Compact Header with Action -->
        <div class="flex flex-col md:flex-row items-end justify-between mb-16 border-b border-slate-100 pb-8 gap-6">
           <div>
              <span class="text-prime font-bold uppercase tracking-widest text-xs mb-2 block">Our Track Record</span>
              <h2 class="text-4xl md:text-5xl font-bold text-slate-900 font-accent">Competition <span class="text-slate-400">Dominance</span></h2>
           </div>
           
           <!-- Actions -->
           <div class="flex items-center gap-8">
               <!-- Mini Medal Tally -->
               <div class="hidden lg:flex gap-8 text-center border-r border-slate-200 pr-8">
                  <div><span class="block text-2xl font-bold text-slate-900">14</span><span class="text-[10px] uppercase tracking-widest text-slate-400">Gold</span></div>
                  <div><span class="block text-2xl font-bold text-slate-900">07</span><span class="text-[10px] uppercase tracking-widest text-slate-400">Silver</span></div>
                  <div><span class="block text-2xl font-bold text-slate-900">03</span><span class="text-[10px] uppercase tracking-widest text-slate-400">Bronze</span></div>
               </div>

               <NuxtLink to="/achievements" class="group flex items-center gap-3 px-6 py-3 rounded-full bg-prime text-white font-bold text-sm uppercase tracking-wider hover:bg-slate-900 transition-all shadow-lg hover:shadow-prime/30">
                  Show All History
                  <svg class="w-4 h-4 transform group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/></svg>
               </NuxtLink>
           </div>
        </div>

        <!-- Competition Cards (Compact & Clickable) -->
        <div class="grid gap-6">
           <!-- Only show first 3 items here -->
           <div 
             v-for="(comp, i) in competitions.slice(0, 3)" 
             :key="i" 
             @click="openDetail(comp, 'competition')"
             class="group relative bg-white border border-slate-100 rounded-2xl overflow-hidden cursor-pointer hover:shadow-2xl hover:shadow-prime/10 transition-all duration-500 hover:-translate-y-1"
           >
              <div class="flex flex-col md:flex-row h-auto md:h-56">
                 <!-- Image -->
                 <div class="w-full h-32 md:h-auto md:w-1/3 relative overflow-hidden">
                    <img :src="comp.image" :alt="comp.title" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-80 group-hover:opacity-100">
                    <div class="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent md:bg-gradient-to-r md:from-slate-900 md:to-transparent"></div>
                 </div>
                 
                 <!-- Content -->
                 <div class="w-full md:w-2/3 p-4 md:p-8 flex flex-col justify-center relative">
                    <div class="absolute top-4 right-4 md:top-6 md:right-6 flex gap-2">
                       <span v-if="comp.medals.gold" class="px-2 py-0.5 rounded-full bg-prime/10 text-prime text-[10px] font-bold flex items-center gap-1 border border-prime/5">
                          {{ comp.medals.gold }} Gold
                       </span>
                    </div>

                    <p class="text-slate-400 text-[10px] font-bold uppercase tracking-widest mb-1">{{ comp.date }} — {{ comp.event }}</p>
                    <h3 class="text-lg md:text-2xl font-bold text-slate-900 mb-2 group-hover:text-prime transition-colors line-clamp-1 md:line-clamp-none">{{ comp.title }}</h3>
                    <p class="text-slate-400 text-xs line-clamp-2">Click to view full event details and gallery.</p>
                 </div>
              </div>
           </div>
        </div>
      </div>
    </div>

    <!-- Student Spotlight: Clean White with Black Accents -->
    <div class="py-16 md:py-20 bg-slate-50 relative">
      <div class="container mx-auto px-6">
         <div class="flex justify-between items-end mb-12">
            <div>
               <h2 class="text-3xl md:text-4xl font-bold text-slate-900 font-accent">Future <span class="text-slate-400">Stars</span></h2>
               <p class="text-slate-500 mt-2 text-sm max-w-md">Meet the athletes defining our future.</p>
            </div>
            <!-- Slider Nav (Visual only for now) -->
            <div class="hidden md:flex gap-2">
               <button class="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center hover:bg-black hover:text-white transition-colors">
                  <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/></svg>
               </button>
               <button class="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center hover:bg-black hover:text-white transition-colors">
                  <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/></svg>
               </button>
            </div>
         </div>

         <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            <div 
               v-for="(student, i) in students" 
               :key="i" 
               @click="openDetail(student, 'student')"
               class="group relative bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-1 cursor-pointer ring-1 ring-slate-100"
            >
               <!-- Image Top (Smaller aspect ratio) -->
               <div class="h-64 overflow-hidden relative bg-gray-100">
                  <img :src="student.image" :alt="student.name" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 filter grayscale group-hover:grayscale-0">
                  <div class="absolute top-4 left-4 bg-black/80 backdrop-blur-md text-white text-[10px] font-bold px-2 py-1 rounded">
                     {{ student.achievement }}
                  </div>
               </div>
               
               <!-- Content Bottom -->
               <div class="p-6">
                  <h3 class="text-lg font-bold text-slate-900 mb-1 group-hover:text-prime transition-colors">{{ student.name }}</h3>
                  <p class="text-slate-500 text-xs italic line-clamp-2">"{{ student.quote }}"</p>
               </div>
            </div>
         </div>
      </div>
    </div>

    <!-- Other Achievements (Masonry style, smaller text) -->
    <div class="py-16 md:py-20 bg-white relative overflow-hidden border-t border-slate-100">
      <div class="container mx-auto px-6 relative z-10">
         <div class="text-center mb-12">
            <h2 class="text-3xl md:text-4xl font-bold text-slate-900 font-accent">Beyond The Mat</h2>
         </div>

         <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div v-for="(award, i) in awards" :key="i" class="bg-slate-50 border border-slate-100 p-6 rounded-2xl hover:border-black/5 transition-colors group">
               <div class="w-10 h-10 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center text-prime shadow-sm mb-4 group-hover:scale-110 transition-transform">
                  <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"/></svg>
               </div>
               <h4 class="text-slate-400 text-[10px] font-bold uppercase tracking-widest mb-1">{{ award.year }} — {{ award.organization }}</h4>
               <h3 class="text-lg font-bold text-slate-900 mb-2">{{ award.title }}</h3>
               <p class="text-slate-500 text-xs leading-relaxed">{{ award.description }}</p>
            </div>
         </div>
      </div>
    </div>

    <!-- Universal Detail Modal -->
    <Teleport to="body">
       <Transition
         enter-active-class="transition duration-300 ease-out"
         enter-from-class="transform opacity-0 translate-y-4"
         enter-to-class="transform opacity-100 translate-y-0"
         leave-active-class="transition duration-200 ease-in"
         leave-from-class="transform opacity-100 translate-y-0"
         leave-to-class="transform opacity-0 translate-y-4"
       >
         <div v-if="activeItem" class="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6" role="dialog">
            <!-- Backdrop -->
            <div class="absolute inset-0 bg-slate-900/40 backdrop-blur-sm transition-opacity" @click="closeDetail"></div>

            <!-- Modal Panel -->
            <div class="relative bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col">
               <!-- Header Image -->
               <div class="relative h-48 sm:h-64 shrink-0 bg-slate-100">
                  <img :src="activeItem.image" :alt="activeItem.title || activeItem.name" class="w-full h-full object-cover">
                  <div class="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  
                  <button @click="closeDetail" class="absolute top-4 right-4 bg-black/20 hover:bg-black/40 text-white p-2 rounded-full backdrop-blur-md transition-colors">
                     <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
                  </button>

                  <div class="absolute bottom-6 left-6 text-white">
                     <span class="inline-block px-2 py-1 rounded bg-prime text-white text-[10px] font-bold uppercase tracking-wider mb-2">
                        {{ activeType === 'competition' ? 'Event' : 'Athlete' }}
                     </span>
                     <h3 class="text-2xl sm:text-3xl font-bold font-accent">{{ activeItem.title || activeItem.name }}</h3>
                  </div>
               </div>

               <!-- Scrollable Content -->
               <div class="p-6 sm:p-8 overflow-y-auto">
                  
                  <div v-if="activeType === 'competition'">
                     <div class="flex gap-4 mb-6 text-sm text-slate-500 border-b border-slate-100 pb-4">
                        <div>
                           <span class="block text-[10px] uppercase font-bold text-slate-400">Date</span>
                           {{ activeItem.date }}
                        </div>
                        <div>
                           <span class="block text-[10px] uppercase font-bold text-slate-400">Category</span>
                           {{ activeItem.event }}
                        </div>
                     </div>
                     <div class="prose prose-sm prose-slate max-w-none">
                        <p class="text-lg text-slate-700 font-medium mb-4">An incredible performance by the team, securing major victories across multiple divisions.</p>
                        
                        <h4 class="text-sm font-bold uppercase tracking-widest text-slate-900 mb-3">Medal Tally</h4>
                        <div class="flex gap-4">
                           <div class="bg-slate-50 px-4 py-2 rounded-lg border border-slate-100 text-center">
                              <span class="block text-xl font-bold text-prime">{{ activeItem.medals.gold }}</span>
                              <span class="text-[10px] uppercase text-slate-500">Gold</span>
                           </div>
                           <div class="bg-slate-50 px-4 py-2 rounded-lg border border-slate-100 text-center">
                              <span class="block text-xl font-bold text-slate-600">{{ activeItem.medals.silver }}</span>
                              <span class="text-[10px] uppercase text-slate-400">Silver</span>
                           </div>
                           <div class="bg-slate-50 px-4 py-2 rounded-lg border border-slate-100 text-center">
                              <span class="block text-xl font-bold text-slate-700">{{ activeItem.medals.bronze }}</span>
                              <span class="text-[10px] uppercase text-slate-500">Bronze</span>
                           </div>
                        </div>
                     </div>
                  </div>

                  <div v-if="activeType === 'student'">
                     <p class="text-slate-500 text-xs uppercase font-bold tracking-widest mb-1">{{ activeItem.achievement }}</p>
                     <div class="prose prose-sm prose-slate max-w-none mt-4">
                        <blockquote class="border-l-4 border-prime pl-4 italic text-slate-600 mb-6 bg-slate-50 py-2 pr-2 rounded-r-lg">
                           "{{ activeItem.quote }}"
                        </blockquote>
                        <h4 class="text-sm font-bold text-slate-900 mb-2">The Journey</h4>
                        <p>{{ activeItem.fullStory }}</p>
                     </div>
                  </div>

               </div>
            </div>
         </div>
       </Transition>
    </Teleport>

  </div>
</template>

<script setup lang="ts">
const { competitions, outstandingStudents: students, getAwards } = useCms()

// Awards is static sync data now
const awards = ref(getAwards())

const activeItem = ref<any>(null)
const activeType = ref('')

const openDetail = (item: any, type: string) => {
   activeItem.value = item
   activeType.value = type
   document.body.style.overflow = 'hidden'
}

const closeDetail = () => {
   activeItem.value = null
   document.body.style.overflow = ''
}

// No onMounted needed!
// competitions and students are reactive computed refs that start with Mock and update to Live.

onUnmounted(() => {
   document.body.style.overflow = ''
})
</script>

<style scoped>
.animate-fade-in-up {
  animation: fadeInUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
  opacity: 0;
  transform: translateY(20px);
}

.delay-100 { animation-delay: 0.1s; }
.delay-200 { animation-delay: 0.2s; }

@keyframes fadeInUp {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
