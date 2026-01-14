<template>
  <div class="min-h-screen bg-[#F8FAFC] font-sans selection:bg-prime selection:text-white">
    
    <!-- Cinematic Header -->
    <div class="relative h-[45vh] min-h-[400px] bg-slate-50 flex items-center justify-center overflow-hidden">
      <!-- Abstract Bg -->
      <div class="absolute inset-0 opacity-30 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]"></div>
      <div class="absolute top-0 right-0 w-2/3 h-full bg-gradient-to-bl from-prime/20 via-transparent to-transparent"></div>
      
      <div class="relative z-10 text-center px-6 max-w-4xl mx-auto mt-10">
        <h1 class="text-5xl md:text-7xl font-bold text-slate-900 mb-6 tracking-tight font-accent animate-fade-in-up">Privacy Policy</h1>
        <p class="text-slate-400 text-lg md:text-xl font-light max-w-2xl mx-auto animate-fade-in-up delay-100">
          Transparent. Secure. Respectful. <br class="hidden md:block" />
          How we protect the data that powers your journey.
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
                <span class="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-8">Table of Contents</span>
                <nav class="flex flex-col gap-5 text-sm font-medium text-slate-500">
                   <a href="#collection" class="hover:text-prime hover:translate-x-1 transition-all duration-300">Data Collection</a>
                   <a href="#usage" class="hover:text-prime hover:translate-x-1 transition-all duration-300">Usage & Purpose</a>
                   <a href="#media" class="hover:text-prime hover:translate-x-1 transition-all duration-300">Media Rights</a>
                   <a href="#security" class="hover:text-prime hover:translate-x-1 transition-all duration-300">Security</a>
                   <a href="#contact" class="hover:text-prime hover:translate-x-1 transition-all duration-300">Contact</a>
                </nav>
             </div>
          </div>

          <!-- Editorial Content -->
          <div class="flex-1 p-8 md:p-20">
            <div class="prose prose-lg prose-slate max-w-3xl mx-auto prose-headings:font-accent prose-headings:font-bold prose-headings:text-slate-900 prose-p:text-slate-600 prose-p:leading-relaxed prose-li:text-slate-600">
              <div class="flex items-center gap-3 text-sm text-slate-400 mb-12 font-medium">
                 <span class="w-2 h-2 rounded-full bg-prime"></span>
                 <span>Effective Date: September 1, 2025</span>
              </div>

              <p class="lead text-2xl text-slate-800 font-light mb-10">
                At <strong>Infinity Taekwondo</strong>, safeguarding your privacy is as fundamental as the discipline we teach. This policy details our commitment to your digital safety.
              </p>

              <h2 id="collection" class="text-3xl mt-16 scroll-mt-32">1. Information Collection</h2>
              <p>We collect only what is necessary to deliver an exceptional training experience. Specific data points include:</p>
              <ul class="list-none space-y-4 pl-0 my-8">
                <li class="flex gap-4 items-start">
                   <div class="w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center shrink-0 mt-1 text-prime text-xs font-bold">A</div>
                   <span><strong>Identity Data:</strong> Full name, date of birth (for age verification), and gender.</span>
                </li>
                <li class="flex gap-4 items-start">
                   <div class="w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center shrink-0 mt-1 text-prime text-xs font-bold">B</div>
                   <span><strong>Contact Data:</strong> Email address, phone number, and emergency contact details.</span>
                </li>
                <li class="flex gap-4 items-start">
                   <div class="w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center shrink-0 mt-1 text-prime text-xs font-bold">C</div>
                   <span><strong>Health Data:</strong> Voluntary disclosure of medical conditions strictly for student safety during training.</span>
                </li>
              </ul>

              <h2 id="usage" class="text-3xl mt-16 scroll-mt-32">2. Usage & Purpose</h2>
              <p>Your data fuels your progress. We utilize your information to:</p>
              <ul>
                <li>Orchestrate class schedules and belt promotion testings.</li>
                <li>Communicate vital dojang updates, weather closures, or event invitations.</li>
                <li>Process secure tuition payments and maintain membership records.</li>
              </ul>

              <h2 id="media" class="text-3xl mt-16 scroll-mt-32">3. Media & Visual Arts</h2>
              <div class="bg-slate-50 p-8 rounded-2xl border-l-4 border-prime my-8">
                <p class="m-0 italic text-slate-700 font-medium">
                  "As a cinematic martial arts academy, visual storytelling is part of our DNA. Students may be filmed or photographed to showcase their progress and the spirit of Infinity."
                </p>
              </div>
              <p><strong>Opt-Out:</strong> We respect your privacy. If you prefer to be excluded from public media, please submit a written request to our administration team.</p>

              <h2 id="security" class="text-3xl mt-16 scroll-mt-32">4. Digital Security</h2>
              <p>We employ enterprise-grade encryption and strict access controls. Your digital footprint is guarded with the same vigilance we apply to our physical training environment.</p>

              <h2 id="contact" class="text-3xl mt-16 scroll-mt-32">5. Contact Administration</h2>
              <p>For privacy concerns or data requests, reach out directly:</p>
              <p class="not-prose mt-6">
                <strong>Infinity Administration</strong><br>
                <a href="mailto:hello@infinitytkd.com" class="text-prime font-bold hover:underline">hello@infinitytkd.com</a>
              </p>
            </div>
            
            <div class="mt-24 pt-10 border-t border-slate-100 flex justify-between items-end opacity-50 hover:opacity-100 transition-opacity">
               <div class="text-xs text-slate-400">
                  <p>&copy; 2025 Infinity Taekwondo.</p>
                  <p>All rights reserved.</p>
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
