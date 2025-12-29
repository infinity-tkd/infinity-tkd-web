<template>
  <div class="min-h-screen bg-slate-50 font-sans selection:bg-prime selection:text-white">

    <!-- Hero Section -->
    <div class="relative h-[50vh] md:h-[60vh] min-h-[400px] md:min-h-[500px] bg-slate-900 flex items-center justify-center overflow-hidden">
      <!-- Background & Overlay -->
      <div class="absolute inset-0 opacity-40 bg-[url('https://www.transparenttextures.com/patterns/shattered-island.png')]"></div>
      <div class="absolute inset-0 bg-gradient-to-b from-transparent via-slate-900/50 to-slate-900"></div>
      
      <div class="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <span class="inline-block py-1 px-4 rounded-full bg-prime/20 text-prime text-xs font-bold uppercase tracking-[0.2em] mb-6 border border-prime/20 backdrop-blur-md animate-fade-in-up">The Origin</span>
        <h1 class="text-4xl md:text-7xl font-bold text-white mb-6 tracking-tight font-accent leading-tight animate-fade-in-up delay-100">
          More Than A <br> <span class="text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-400">Martial Art</span>
        </h1>
        <p class="text-slate-300 text-sm md:text-2xl font-light max-w-2xl mx-auto animate-fade-in-up delay-200 leading-relaxed md:leading-normal">
          We are a collective of disciplined minds and strong spirits, forging the future of Taekwondo in Phnom Penh.
        </p>
      </div>
    </div>

    <!-- Editorial Story Section -->
    <div class="py-16 md:py-32 bg-white relative overflow-hidden">
      <div class="container mx-auto px-6">
        <div class="flex flex-col md:flex-row gap-12 md:gap-16 items-center">
          <!-- Text Content -->
          <div class="flex-1 max-w-xl order-2 md:order-1">
             <h2 class="text-3xl md:text-5xl font-bold text-slate-900 mb-6 md:mb-8 font-accent leading-tight">Founded on <br><span class="text-prime">Excellence</span></h2>
             <div class="prose prose-base md:prose-lg prose-slate text-slate-600">
               <p>
                 Infinity Taekwondo was born from a vision to create a space where tradition meets modern innovation. Located at the heart of Phnom Penh's Olympic Stadium, we are not just a gym; we are a sanctuary for growth.
               </p>
               <p>
                 Our philosophy is simple: <strong>Indomitable Spirit</strong>. We believe that true strength lies not just in the physical kick, but in the resilience to rise after every fall.
               </p>
             </div>
             
             <!-- Values Grid -->
             <div class="grid grid-cols-2 gap-4 md:gap-8 mt-8 md:mt-12">
               <div class="p-4 rounded-2xl bg-slate-50 border border-slate-100/50">
                 <div class="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-white flex items-center justify-center mb-3 text-prime shadow-sm">
                   <svg class="w-5 h-5 md:w-6 md:h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>
                 </div>
                 <h4 class="font-bold text-slate-900 text-sm md:text-base">Dynamic Energy</h4>
                 <p class="text-xs md:text-sm text-slate-500 mt-1">Explosive power & modern techniques.</p>
               </div>
               <div class="p-4 rounded-2xl bg-slate-50 border border-slate-100/50">
                 <div class="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-white flex items-center justify-center mb-3 text-prime shadow-sm">
                   <svg class="w-5 h-5 md:w-6 md:h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg>
                 </div>
                 <h4 class="font-bold text-slate-900 text-sm md:text-base">Unbreakable Honor</h4>
                 <p class="text-xs md:text-sm text-slate-500 mt-1">Respect for self and others.</p>
               </div>
             </div>
          </div>

          <!-- Visual Image -->
          <div class="flex-1 relative group w-full order-1 md:order-2 md:max-w-lg mx-auto">
            <div class="absolute inset-0 bg-prime/10 rounded-3xl transform rotate-3 transition-transform group-hover:rotate-6 duration-700 hidden md:block"></div>
            <div class="relative rounded-3xl overflow-hidden shadow-2xl aspect-video md:aspect-square bg-gray-100">
               <img src="/images/hero-bg-placeholder.jpg" alt="Infinity Team" class="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-105 group-hover:scale-110">
               <!-- Overlay Badge -->
               <div class="absolute bottom-4 left-4 md:bottom-8 md:left-8 bg-white/90 backdrop-blur-md p-3 md:p-4 rounded-xl border border-white/20 shadow-lg max-w-[150px] md:max-w-[200px]">
                 <p class="text-[10px] md:text-xs font-bold text-slate-400 uppercase tracking-wider mb-0.5">Established</p>
                 <p class="text-xl md:text-2xl font-bold text-slate-900 font-accent">2025</p>
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Core Team Section -->
    <div class="py-16 md:py-24 bg-slate-50 relative">
      <div class="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-30"></div>
      <div class="container mx-auto px-6 relative z-10">
        <div class="text-center max-w-3xl mx-auto mb-10 md:mb-16">
          <span class="inline-block py-1 px-3 border border-prime/30 text-prime rounded-full text-xs font-bold uppercase tracking-widest mb-4 bg-white/50 backdrop-blur-sm">The Vanguard</span>
          <h2 class="text-3xl md:text-5xl font-bold text-slate-900 font-accent">Core Leadership</h2>
        </div>

        <div class="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6">
          <div 
            v-for="(coach, i) in coaches" 
            :key="i" 
            @click="openMember(coach)"
            class="group cursor-pointer relative bg-white rounded-xl md:rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 ring-1 ring-slate-100"
          >
            <!-- Image Area -->
            <div class="aspect-[4/5] overflow-hidden bg-gray-200 relative">
               <!-- Gradient Overlay -->
               <div class="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent opacity-80 group-hover:opacity-40 transition-opacity z-10"></div>
               
               <img :src="coach.image" :alt="coach.name" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 filter grayscale group-hover:grayscale-0 relative z-0" />
               
               <!-- Hover Icon (Desktop) -->
               <div class="hidden md:block absolute top-4 right-4 z-20 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0 text-white bg-white/20 backdrop-blur-md p-2 rounded-full">
                  <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/></svg>
               </div>
            </div>
            
            <!-- Content Area -->
            <div class="absolute bottom-0 inset-x-0 p-3 md:p-6 z-20">
               <h3 class="text-sm md:text-xl font-bold text-white mb-0.5 drop-shadow-md group-hover:text-prime transition-colors">{{ coach.name }}</h3>
               <p class="text-slate-300 text-[10px] md:text-xs font-medium tracking-wider uppercase md:mb-3 line-clamp-1">{{ coach.title }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Contact Section -->
    <div class="py-24 bg-slate-900 relative">
      <div class="container mx-auto px-6">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
          <!-- Contact Info -->
          <div>
             <span class="text-prime font-bold uppercase tracking-widest text-sm mb-3 block">Connect</span>
             <h2 class="text-4xl font-bold text-white font-accent mb-8">Join the Legacy</h2>
             <p class="text-slate-400 text-lg mb-12">Whether you're a beginner or a seasoned athlete, your journey begins with a single step. Visit us at the Olympic Stadium.</p>

             <div class="space-y-8">
               <div class="flex items-start gap-6 group">
                 <div class="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center shrink-0 group-hover:bg-prime group-hover:border-prime transition-colors duration-300">
                   <svg class="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                 </div>
                 <div>
                   <h4 class="text-white font-bold text-lg">Location</h4>
                   <p class="text-slate-400 mt-1 hover:text-white transition-colors">Olympic Stadium<br>Phnom Penh, Cambodia</p>
                 </div>
               </div>

               <div class="flex items-start gap-6 group">
                 <div class="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center shrink-0 group-hover:bg-prime group-hover:border-prime transition-colors duration-300">
                   <svg class="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
                 </div>
                 <div>
                   <h4 class="text-white font-bold text-lg">Contact</h4>
                   <p class="text-slate-400 mt-1 hover:text-white transition-colors">+855 12 345 678<br>hello@infinitytkd.com</p>
                 </div>
               </div>

               <div class="flex items-start gap-6 group">
                 <div class="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center shrink-0 group-hover:bg-prime group-hover:border-prime transition-colors duration-300">
                   <svg class="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                 </div>
                 <div>
                   <h4 class="text-white font-bold text-lg">Hours</h4>
                   <p class="text-slate-400 mt-1">
                     Sat - Sun: 8:00 AM - 11:00 AM<br>
                     <span class="text-prime text-sm uppercase font-bold tracking-wider">Weekend Training</span>
                   </p>
                 </div>
               </div>
             </div>
          </div>

          <!-- Map / Form Area -->
          <div class="relative bg-slate-800 rounded-3xl overflow-hidden border border-white/5 shadow-2xl h-[500px]">
             <!-- Placeholder for Map -->
             <div class="absolute inset-0 bg-slate-700 flex items-center justify-center">
                <div class="text-center opacity-30">
                   <svg class="w-16 h-16 mx-auto mb-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0121 18.382V7.618a1 1 0 01-.894-.553L16 15m0-13l-4.553-2.276A1 1 0 0115 1.618V12.382a1 1 0 01-.894.553L16 15m16 0h-2v2h2v-2zm0-4h-2v2h2v-2zm0-4h-2v2h2v-2zm0-4h-2v2h2V3z"/></svg>
                   <p class="text-white font-bold">Interactive Map Component</p>
                   <p class="text-sm">Loading Google Maps...</p>
                </div>
                <!-- Actual iframe would go here -->
                <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3908.7732296531955!2d104.91143831480795!3d11.55885899179374!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3109513b1931320d%3A0x2863641753457e7a!2sOlympic%20National%20Stadium!5e0!3m2!1sen!2skh!4v1684305884245!5m2!1sen!2skh" width="100%" height="100%" style="border:0; opacity: 0.6; filter: grayscale(100%) invert(90%) contrast(85%);" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade" class="absolute inset-0"></iframe>
             </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Member Detail Modal -->
    <Teleport to="body">
      <Transition
        enter-active-class="transition duration-300 ease-out"
        enter-from-class="transform opacity-0 scale-95"
        enter-to-class="transform opacity-100 scale-100"
        leave-active-class="transition duration-200 ease-in"
        leave-from-class="transform opacity-100 scale-100"
        leave-to-class="transform opacity-0 scale-95"
      >
        <div v-if="selectedMember" class="fixed inset-0 z-[60] flex items-end md:items-center justify-center p-0 md:p-8">
          <!-- Backdrop (Clickable) -->
          <div class="absolute inset-0 bg-slate-950/90 backdrop-blur-sm transition-opacity" @click="closeMember"></div>

          <!-- Modal Content -->
          <div class="relative w-full max-w-4xl bg-white md:rounded-3xl rounded-t-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row h-[85vh] md:h-auto md:max-h-[90vh] z-10 transition-transform">
            
            <!-- Close Button -->
            <button @click="closeMember" class="absolute top-4 right-4 z-30 p-2 bg-black/20 hover:bg-black/30 text-white md:text-slate-800 md:bg-black/5 md:hover:bg-black/10 rounded-full transition-colors backdrop-blur-md">
               <svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
            </button>

            <!-- Image Side -->
            <div class="w-full md:w-2/5 relative h-[35vh] md:h-auto shrink-0">
               <img :src="selectedMember.image" :alt="selectedMember.name" class="absolute inset-0 w-full h-full object-cover">
               <div class="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent md:hidden"></div>
               <div class="absolute bottom-6 left-6 text-white md:hidden pr-12">
                  <h3 class="text-3xl font-bold font-accent leading-tight shadow-black/50 drop-shadow-lg">{{ selectedMember.name }}</h3>
                  <p class="text-prime font-bold uppercase tracking-wider text-xs mt-1 drop-shadow-md shadow-black/50">{{ selectedMember.title }}</p>
               </div>
            </div>

            <!-- Content Side -->
            <div class="w-full md:w-3/5 p-6 md:p-12 overflow-y-auto bg-white relative">
               <div class="hidden md:block mb-8">
                  <h3 class="text-4xl font-bold text-slate-900 font-accent">{{ selectedMember.name }}</h3>
                  <p class="text-prime font-bold uppercase tracking-wider text-sm mt-1">{{ selectedMember.title }}</p>
               </div>

               <div class="space-y-6 pb-20 md:pb-0">
                  <div>
                    <h4 class="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">Biography</h4>
                    <p class="text-slate-600 leading-relaxed text-base md:text-lg">{{ selectedMember.fullBio || selectedMember.bio }}</p>
                  </div>

                  <div class="pt-8 border-t border-slate-100">
                     <p class="text-slate-500 italic mb-6 font-medium">"Identify your passion, discipline your mind, and the body will follow."</p>
                     
                     <NuxtLink 
                        v-if="selectedMember.portfolioUrl" 
                        :to="selectedMember.portfolioUrl" 
                        class="inline-flex w-full md:w-auto justify-center items-center gap-2 bg-slate-900 text-white px-8 py-4 md:py-3 rounded-xl md:rounded-full font-bold uppercase tracking-wider text-sm md:text-xs hover:bg-prime transition-colors shadow-lg shadow-slate-900/20"
                     >
                        <span>View Portfolio</span>
                        <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
                     </NuxtLink>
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
const { coaches } = useCms()
const selectedMember = ref<any>(null)

const openMember = (member: any) => {
  selectedMember.value = member
  document.body.style.overflow = 'hidden' // Prevent scrolling
}

const closeMember = () => {
  selectedMember.value = null
  document.body.style.overflow = '' // Restore scrolling
}

// No onMounted needed; 'coaches' is reactive and auto-fetches
onUnmounted(() => {
   document.body.style.overflow = '' // Cleanup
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
