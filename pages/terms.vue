<template>
  <div class="min-h-screen bg-[#F8FAFC] font-sans selection:bg-prime selection:text-white">
    
    <!-- Cinematic Header -->
    <div class="relative h-[45vh] min-h-[400px] bg-slate-50 flex items-center justify-center overflow-hidden">
      <!-- Abstract Bg -->
      <div class="absolute inset-0 opacity-30 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
      <div class="absolute top-0 right-0 w-2/3 h-full bg-gradient-to-bl from-accent/20 via-transparent to-transparent"></div>
      
      <div class="relative z-10 text-center px-6 max-w-4xl mx-auto mt-10">
        <h1 class="text-5xl md:text-7xl font-bold text-slate-900 mb-6 tracking-tight font-accent animate-fade-in-up">Terms of Service</h1>
        <p class="text-slate-400 text-lg md:text-xl font-light max-w-2xl mx-auto animate-fade-in-up delay-100">
          The principles that guide our dojang. <br class="hidden md:block" />
          Respect. Discipline. Honor.
        </p>
      </div>
    </div>

    <!-- Content Container -->
    <div class="container mx-auto px-4 md:px-6 relative z-20 -mt-20 md:-mt-32 mb-24">
      <div class="max-w-6xl mx-auto bg-white rounded-[2rem] shadow-xl shadow-slate-200/50 overflow-hidden animate-fade-in-up delay-200">
        <div class="flex flex-col md:flex-row">
          
          <!-- Navigation Sidebar (Clean Style) -->
          <div class="hidden md:block w-72 bg-white p-12 shrink-0 border-r border-slate-50">
             <div class="sticky top-32">
                <span class="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-8">Sections</span>
                <nav class="flex flex-col gap-5 text-sm font-medium text-slate-500">
                   <a href="#acceptance" class="hover:text-prime hover:translate-x-1 transition-all duration-300">1. Acceptance</a>
                   <a href="#membership" class="hover:text-prime hover:translate-x-1 transition-all duration-300">2. Membership</a>
                   <a href="#conduct" class="hover:text-prime hover:translate-x-1 transition-all duration-300">3. Conduct</a>
                   <a href="#liability" class="hover:text-prime hover:translate-x-1 transition-all duration-300">4. Liability</a>
                   <a href="#cancellation" class="hover:text-prime hover:translate-x-1 transition-all duration-300">5. Cancellation</a>
                </nav>
             </div>
          </div>

          <!-- Editorial Content -->
          <div class="flex-1 p-8 md:p-20">
            <div class="prose prose-lg prose-slate max-w-3xl mx-auto prose-headings:font-accent prose-headings:font-bold prose-headings:text-slate-900 prose-p:text-slate-600 prose-p:leading-relaxed prose-li:text-slate-600">
              
              <div class="flex items-center gap-3 text-sm text-slate-400 mb-12 font-medium">
                 <span class="w-2 h-2 rounded-full bg-accent"></span> <!-- Accent for terms -->
                 <span>Last Revised: September 1, 2025</span>
              </div>

              <p class="lead text-2xl text-slate-800 font-light mb-10">
                Welcome to <strong>Infinity Taekwondo</strong>. These terms establish the mutual respect and responsibilities that uphold the integrity of our martial arts community.
              </p>

              <hr class="my-12 border-slate-100" />

              <h2 id="acceptance" class="text-3xl mt-16 scroll-mt-32">1. Acceptance of Terms</h2>
              <p>By entering our dojang, enrolling in classes, or utilizing our digital platforms, you acknowledge and agree to these Terms of Service. Participation is a privilege, not a right.</p>

              <h2 id="membership" class="text-3xl mt-16 scroll-mt-32">2. Membership & Financials</h2>
              <ul class="list-none space-y-4 pl-0 my-8">
                <li class="p-6 rounded-xl bg-slate-50 border border-slate-100">
                   <strong>Tuition Protocol:</strong> Fees are due on the 1st of each cycle. We operate on a prepaid reservation basis to ensure class quality.
                </li>
                 <li class="p-6 rounded-xl bg-slate-50 border border-slate-100">
                   <strong>Late Policy:</strong> A grace period of 5 days is permitted. Beyond this, a standard administrative fee applies to reinstate active status.
                </li>
              </ul>

              <h2 id="conduct" class="text-3xl mt-16 scroll-mt-32">3. The Dojang Code</h2>
              <p>Taekwondo is built on courtesy and integrity. Violations including bullying, disrespect to instructors, or unsafe sparring practices will result in immediate review and potential dismissal without refund.</p>

              <h2 id="liability" class="text-3xl mt-16 scroll-mt-32">4. Liability & Safety</h2>
              <p>Martial arts training entails physical contact and exertion. Students assume all inherent risks. Infinity Taekwondo is dedicated to safety but cannot be held liable for injuries sustained during standard training activities.</p>

              <h2 id="cancellation" class="text-3xl mt-16 scroll-mt-32">5. Cancellation & Pausing</h2>
              <p>Life happens. To cancel or pause membership:</p>
              <ul>
                 <li>Submit a digital request <strong>30 days prior</strong> to the next billing cycle.</li>
                 <li>Medical holds are available with documentation.</li>
              </ul>

            </div>
            
            <div class="mt-24 pt-10 border-t border-slate-100 flex justify-between items-end opacity-50 hover:opacity-100 transition-opacity">
               <div class="text-xs text-slate-400">
                  <p>&copy; 2025 Infinity Taekwondo.</p>
                  <p>In Discipline We Trust.</p>
               </div>
               <img src="/images/Infinity TKD Logo.png" alt="Infinity Logo" class="h-10 grayscale">
            </div>
          </div>

        </div>
      </div>
    </div>

  </div>
</template>

<style scoped>
.animate-fade-in-up {
  animation: fadeInUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
  opacity: 0;
  transform: translateY(20px);
}

.delay-100 { animation-delay: 0.1s; }
.delay-200 { animation-delay: 0.2s; }
.delay-300 { animation-delay: 0.3s; }

@keyframes fadeInUp {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
