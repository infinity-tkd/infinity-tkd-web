<template>
  <div class="min-h-screen bg-slate-50 font-sans text-slate-900 selection:bg-prime selection:text-white">

    <!-- Hero Section: Premium Cinematic Dark -->
    <div class="relative h-[70vh] min-h-[600px] flex items-center justify-center overflow-hidden bg-slate-950">
      <!-- Animated Background elements -->
      <div class="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20"></div>
      <!-- Dojang Atmosphere Image/Video Placeholder -->
      <div class="absolute inset-0 z-0 opacity-40">
          <img src="https://images.unsplash.com/photo-1555597673-b21d5c935865?q=80&w=2072&auto=format&fit=crop" class="w-full h-full object-cover" alt="Taekwondo Training">
      </div>
      <div class="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/80 to-transparent z-0"></div>

      <div class="absolute w-[500px] h-[500px] bg-prime/10 rounded-full blur-[120px] top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 animate-pulse"></div>
      
      <div class="relative z-10 text-center px-6 max-w-5xl mx-auto">
        <div class="mb-6 relative inline-block animate-fade-in-up">
           <span class="relative z-10 inline-block py-2 px-6 rounded-full bg-white/5 border border-white/10 text-prime text-[11px] font-bold uppercase tracking-[0.3em] backdrop-blur-md">
             World Class Training
           </span>
        </div>

        <h1 class="text-5xl md:text-8xl font-bold text-white mb-8 tracking-tighter font-accent leading-none animate-fade-in-up delay-100 drop-shadow-2xl">
          Path to <br>
          <span class="text-transparent bg-clip-text bg-gradient-to-r from-prime via-yellow-200 to-yellow-500 filter drop-shadow-[0_0_20px_rgba(234,179,8,0.3)]">Mastery</span>
        </h1>
        
        <p class="text-slate-300 text-lg md:text-2xl font-light max-w-3xl mx-auto animate-fade-in-up delay-200 leading-relaxed">
          More than just kicking. A complete system of discipline, <br class="hidden md:block"> artistic expression, and scientific performance.
        </p>
      </div>
    </div>

    <!-- The Core Disciplines -->
    <div class="py-24 relative bg-white overflow-hidden">
      <div class="container mx-auto px-6 relative z-10">
        <div class="text-center mb-20">
           <h2 class="text-4xl md:text-5xl font-bold text-slate-900 font-accent mb-4">Our <span class="text-prime">Focus</span></h2>
           <p class="text-slate-500 max-w-2xl mx-auto text-lg">We specialize in the art of performance. Our curriculum is designed to create champions in both traditional forms and modern demonstration.</p>
        </div>

        <div class="grid md:grid-cols-2 gap-12 lg:gap-20">
            <!-- Poomsae Column -->
            <div class="group relative">
                <div class="absolute -inset-4 bg-slate-50 rounded-3xl transform -rotate-1 transition-transform group-hover:rotate-0"></div>
                <div class="relative bg-white border border-slate-100 rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300">
                    <div class="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center mb-8 rotate-3 text-prime">
                         <svg class="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                    </div>
                    <h3 class="text-3xl font-bold text-slate-900 mb-6 font-accent">Poomsae</h3>
                    <p class="text-slate-500 mb-8 leading-relaxed">The art of forms. Precision, balance, and focus are the keys to mastering the patterns of Taekwondo.</p>
                    
                    <ul class="space-y-4">
                        <li class="flex items-start gap-3">
                            <span class="w-6 h-6 rounded-full bg-prime/10 text-prime flex items-center justify-center text-xs font-bold mt-0.5">✓</span>
                            <div>
                                <strong class="text-slate-900 block">Recognized Poomsae</strong>
                                <span class="text-xs text-slate-500">Traditional WTF standard forms from Taegeuk to High Dan.</span>
                            </div>
                        </li>
                        <li class="flex items-start gap-3">
                            <span class="w-6 h-6 rounded-full bg-prime/10 text-prime flex items-center justify-center text-xs font-bold mt-0.5">✓</span>
                            <div>
                                <strong class="text-slate-900 block">Freestyle Poomsae</strong>
                                <span class="text-xs text-slate-500">Creative forms integrating music, acrobatics, and high-difficulty kicks.</span>
                            </div>
                        </li>
                    </ul>
                </div>
            </div>

            <!-- Demonstration Column -->
            <div class="group relative">
                <div class="absolute -inset-4 bg-slate-50 rounded-3xl transform rotate-1 transition-transform group-hover:rotate-0"></div>
                <div class="relative bg-white border border-slate-100 rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300">
                    <div class="w-16 h-16 bg-prime rounded-2xl flex items-center justify-center mb-8 -rotate-3">
                         <svg class="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                    </div>
                    <h3 class="text-3xl font-bold text-slate-900 mb-6 font-accent">Demonstration</h3>
                    <p class="text-slate-500 mb-8 leading-relaxed">High-energy performance arts. We push the limits of what the human body can do.</p>
                    
                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div class="flex items-center gap-3 p-3 rounded-lg bg-slate-50">
                            <span class="w-1.5 h-1.5 rounded-full bg-slate-400"></span>
                            <span class="font-bold text-slate-700 text-sm">Tricking</span>
                        </div>
                        <div class="flex items-center gap-3 p-3 rounded-lg bg-slate-50">
                            <span class="w-1.5 h-1.5 rounded-full bg-slate-400"></span>
                            <span class="font-bold text-slate-700 text-sm">Acrobatics</span>
                        </div>
                        <div class="flex items-center gap-3 p-3 rounded-lg bg-slate-50">
                            <span class="w-1.5 h-1.5 rounded-full bg-slate-400"></span>
                            <span class="font-bold text-slate-700 text-sm">Self Defense</span>
                        </div>
                        <div class="flex items-center gap-3 p-3 rounded-lg bg-slate-50">
                            <span class="w-1.5 h-1.5 rounded-full bg-slate-400"></span>
                            <span class="font-bold text-slate-700 text-sm">TKD Aerobic</span>
                        </div>
                         <div class="flex items-center gap-3 p-3 rounded-lg bg-slate-50 col-span-1 sm:col-span-2">
                            <span class="w-1.5 h-1.5 rounded-full bg-slate-400"></span>
                            <span class="font-bold text-slate-700 text-sm">Board Breaking</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </div>

    <!-- The Infinity Advantage (Tech & Science) -->
    <div class="py-24 bg-white text-slate-900 relative overflow-hidden">
        <!-- Decoration -->
        <div class="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[100px] pointer-events-none"></div>
        <div class="absolute bottom-0 left-0 w-[600px] h-[600px] bg-prime/10 rounded-full blur-[100px] pointer-events-none"></div>

        <div class="container mx-auto px-6 relative z-10">
            <div class="text-center mb-16">
                 <span class="text-prime font-bold uppercase tracking-widest text-xs mb-2 block">Why Choose Infinity</span>
                 <h2 class="text-3xl md:text-5xl font-bold font-accent">The <span class="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-white">Modern Edge</span></h2>
            </div>
            
            <div class="grid md:grid-cols-3 gap-8">
                <!-- Sport Science -->
                <div class="bg-white/5 backdrop-blur-sm border border-white/10 p-8 rounded-2xl hover:bg-white/10 transition-colors group">
                    <div class="w-12 h-12 rounded-xl bg-blue-500/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                        <svg class="w-6 h-6 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.384-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" /></svg>
                    </div>
                    <h3 class="text-xl font-bold mb-3">Sport Science Based</h3>
                    <p class="text-slate-400 text-sm leading-relaxed">Our training methodologies aren't just tradition; they are backed by modern sport science to maximize performance and minimize injury.</p>
                </div>
                <!-- LMS -->
                <div class="bg-white/5 backdrop-blur-sm border border-white/10 p-8 rounded-2xl hover:bg-white/10 transition-colors group">
                    <div class="w-12 h-12 rounded-xl bg-prime/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                        <svg class="w-6 h-6 text-prime" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>
                    </div>
                    <h3 class="text-xl font-bold mb-3">LMS Integration</h3>
                    <p class="text-slate-400 text-sm leading-relaxed">Access our visual library of curriculum from home. Never forget a form or technique with our Learning Management System.</p>
                </div>
                <!-- SMS -->
                <div class="bg-white/5 backdrop-blur-sm border border-white/10 p-8 rounded-2xl hover:bg-white/10 transition-colors group">
                    <div class="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                        <svg class="w-6 h-6 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>
                    </div>
                    <h3 class="text-xl font-bold mb-3">Student Management</h3>
                    <p class="text-slate-400 text-sm leading-relaxed">Track progress, attendance, and achievements in real-time. A professional ecosystem for professional development.</p>
                </div>
            </div>
        </div>
    </div>

    <!-- Belt System Map -->
    <div class="py-24 bg-slate-50 relative">
        <div class="container mx-auto px-6">
             <div class="text-center mb-16">
                <h2 class="text-3xl md:text-5xl font-bold text-slate-900 font-accent mb-4">The <span class="text-prime">Journey</span></h2>
                <p class="text-slate-500">From White Belt to Black Belt, every step is earned.</p>
             </div>

             <!-- Horizontal Scrollable Belt Path (Desktop Concept) -->
             <div class="relative">
                 <!-- Line -->
                 <div class="absolute top-1/2 left-0 w-full h-1 bg-gradient-to-r from-slate-200 via-slate-300 to-black hidden md:block transform -translate-y-1/2"></div>
                 
                 <div class="grid grid-cols-2 md:grid-cols-7 gap-6 relative z-10">
                    <!-- White -->
                    <div class="flex flex-col items-center group">
                        <div class="w-8 h-8 rounded-full bg-white border-4 border-slate-200 shadow-md mb-4 relative z-10 group-hover:scale-125 transition-transform"></div>
                        <span class="text-xs font-bold uppercase tracking-widest text-slate-900">White</span>
                        <span class="text-[10px] text-slate-400">Beginner</span>
                    </div>
                     <!-- Yellow -->
                    <div class="flex flex-col items-center group">
                        <div class="w-8 h-8 rounded-full bg-yellow-400 border-4 border-white shadow-md mb-4 relative z-10 group-hover:scale-125 transition-transform"></div>
                        <span class="text-xs font-bold uppercase tracking-widest text-slate-900">Yellow</span>
                        <span class="text-[10px] text-slate-400">Foundation</span>
                    </div>
                     <!-- Green -->
                    <div class="flex flex-col items-center group">
                        <div class="w-8 h-8 rounded-full bg-green-500 border-4 border-white shadow-md mb-4 relative z-10 group-hover:scale-125 transition-transform"></div>
                        <span class="text-xs font-bold uppercase tracking-widest text-slate-900">Green</span>
                        <span class="text-[10px] text-slate-400">Growth</span>
                    </div>
                     <!-- Blue -->
                    <div class="flex flex-col items-center group">
                        <div class="w-8 h-8 rounded-full bg-blue-500 border-4 border-white shadow-md mb-4 relative z-10 group-hover:scale-125 transition-transform"></div>
                        <span class="text-xs font-bold uppercase tracking-widest text-slate-900">Blue</span>
                        <span class="text-[10px] text-slate-400">Structure</span>
                    </div>
                     <!-- Brown -->
                    <div class="flex flex-col items-center group">
                        <div class="w-8 h-8 rounded-full bg-[#8B4513] border-4 border-white shadow-md mb-4 relative z-10 group-hover:scale-125 transition-transform"></div>
                        <span class="text-xs font-bold uppercase tracking-widest text-slate-900">Brown</span>
                        <span class="text-[10px] text-slate-400">Advanced</span>
                    </div>
                     <!-- Red -->
                    <div class="flex flex-col items-center group">
                        <div class="w-8 h-8 rounded-full bg-red-600 border-4 border-white shadow-md mb-4 relative z-10 group-hover:scale-125 transition-transform"></div>
                        <span class="text-xs font-bold uppercase tracking-widest text-slate-900">Red</span>
                        <span class="text-[10px] text-slate-400">Control</span>
                    </div>
                     <!-- Black -->
                    <div class="flex flex-col items-center group">
                        <div class="w-8 h-8 rounded-full bg-black border-4 border-prime shadow-xl shadow-prime/20 mb-4 relative z-10 group-hover:scale-125 transition-transform"></div>
                        <span class="text-xs font-bold uppercase tracking-widest text-slate-900">Black</span>
                        <span class="text-[10px] text-prime font-bold">Mastery</span>
                    </div>
                 </div>
             </div>
        </div>
    </div>

    <!-- Pricing & Joining -->
    <div class="py-24 bg-white border-t border-slate-100">
        <div class="container mx-auto px-6 max-w-4xl">
            <div class="bg-slate-50 rounded-3xl p-8 md:p-12 text-center text-slate-900 relative overflow-hidden shadow-xl border border-slate-200">
                 <div class="absolute top-0 right-0 w-64 h-64 bg-prime/20 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2"></div>
                 
                 <div class="relative z-10">
                     <h2 class="text-3xl font-bold font-accent mb-2">Join the Elite</h2>
                     <p class="text-slate-400 mb-8">Start your journey today. Simple, transparent pricing.</p>
                     
                     <div class="flex items-center justify-center gap-2 mb-2">
                         <span class="text-6xl font-bold font-accent text-prime">$25</span>
                         <span class="text-xl text-slate-400 self-end mb-2">/ month</span>
                     </div>
                     <p class="text-sm text-accent font-bold uppercase tracking-widest mb-8">*Requires one-time uniform purchase</p>

                     <button class="bg-white text-slate-900 font-bold uppercase tracking-wide py-4 px-10 rounded-full hover:bg-prime hover:text-white transition-all transform hover:scale-105 shadow-lg hover:shadow-white/20">
                         Sign Up Now
                     </button>
                 </div>
            </div>
        </div>
    </div>

  </div>
</template>

<script setup lang="ts">
useHead({
  title: 'Programs | Infinity Taekwondo',
    meta: [
      { name: 'description', content: 'Our specialized training programs in Poomsae, Demonstration, and Sport Science based Taekwondo.' }
    ],
    link: [
      { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
      { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
      { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Outfit:wght@100..900&family=Noto+Sans+Khmer:wght@100..900&family=Noto+Sans+SC:wght@100..900&display=swap' }
    ]
  })
</script>

<style scoped>
.font-accent {
  font-family: 'Outfit', sans-serif; /* Ensuring consistency if defined in layout, otherwise falls back to sans */
}

/* Custom fade-in-up animation */
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-fade-in-up {
  animation: fadeInUp 0.8s ease-out forwards;
}

.delay-100 {
  animation-delay: 0.1s;
}

.delay-200 {
  animation-delay: 0.2s;
}
</style>
