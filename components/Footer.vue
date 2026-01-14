<template>
  <footer class="bg-white text-slate-900 relative overflow-hidden border-t border-slate-100">
    <!-- Gradient Top Border -->
    <div class="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-prime via-accent to-cyan-400"></div>

    <!-- Watermark Logo -->
    <div class="absolute -right-20 -bottom-20 opacity-10 pointer-events-none select-none">
       <img src="/images/Infinity TKD Logo.png" alt="" class="w-[600px] h-auto grayscale brightness-0" />
    </div>

    <div class="container mx-auto px-6 md:px-12 pt-16 md:pt-24 pb-12 relative z-10">
      <div class="grid grid-cols-1 md:grid-cols-12 gap-12 mb-16">
        
        <!-- Brand (Col 1-4) -->
        <div class="md:col-span-4 text-center md:text-left">
          <div class="flex flex-col md:flex-row items-center md:items-center gap-3 mb-8">
            <img src="/images/Infinity TKD Logo.png" alt="Infinity Taekwondo" class="h-16 w-auto" />
            <span class="text-2xl font-bold tracking-tight font-accent text-slate-900">INFINITY<span class="font-light text-slate-400">TKD</span></span>
          </div>
          <p class="text-slate-500 text-sm leading-relaxed mb-8 max-w-sm mx-auto md:mx-0">
            Forging excellence through the art of Taekwondo. Where traditional discipline meets cinematic innovation.
          </p>
          
          <div class="flex justify-center md:justify-start gap-4">
            <a href="https://www.facebook.com/infinity.tkd.kh/" target="_blank" class="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 hover:bg-[#1877F2] hover:text-white transition-all duration-300 ease-out hover:scale-110 border border-slate-100 hover:border-transparent">
              <span class="sr-only">Facebook</span>
              <svg class="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
            </a>
            <a href="https://www.instagram.com/infinity.tkd.kh/" target="_blank" class="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 hover:bg-[#E1306C] hover:text-white transition-all duration-300 ease-out hover:scale-110 border border-slate-100 hover:border-transparent group">
              <span class="sr-only">Instagram</span>
              <svg class="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
            </a>
            <a href="https://www.tiktok.com/@infinity.tkd" target="_blank" class="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 hover:bg-slate-900 hover:text-white transition-all duration-300 ease-out hover:scale-110 border border-slate-100 hover:border-transparent group">
              <span class="sr-only">TikTok</span>
              <svg class="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/></svg>
            </a>
          </div>
        </div>

        <!-- Links (Col 5-7) -->
        <div class="md:col-span-3 md:col-start-6 text-center md:text-left">
          <h4 class="text-sm font-bold uppercase tracking-widest text-slate-900 mb-6 font-accent">Explore</h4>
          <ul class="space-y-4 text-slate-500 text-sm">
            <li><NuxtLink to="/about" class="hover:text-prime transition-all duration-300">Our Story</NuxtLink></li>
            <li><NuxtLink to="/programs" class="hover:text-prime transition-all duration-300">Programs</NuxtLink></li>
            <li><NuxtLink to="/portfolio" class="hover:text-prime transition-all duration-300">Achievements</NuxtLink></li>
            <li><NuxtLink to="/media" class="hover:text-prime transition-all duration-300">Media Gallery</NuxtLink></li>
          </ul>
        </div>

        <!-- Contact (Col 8-12) -->
        <div class="md:col-span-4 md:col-start-9 text-center md:text-left">
          <h4 class="text-sm font-bold uppercase tracking-widest text-slate-900 mb-6 font-accent">Contact</h4>
          <ul class="space-y-4 text-slate-500 text-sm">
            <li class="flex items-start justify-center md:justify-start gap-4">
              <div class="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center shrink-0 border border-slate-100">
                 <svg class="w-4 h-4 text-prime" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
              </div>
              <span class="text-left">Olympic Stadium,<br>Phnom Penh, Cambodia</span>
            </li>
            <li class="flex items-center justify-center md:justify-start gap-4">
               <div class="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center shrink-0 border border-slate-100">
                  <svg class="w-4 h-4 text-prime" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
               </div>
              <span class="tracking-widest">+855 12 220 124</span>
            </li>
          </ul>
        </div>
      </div>

      <div class="border-t border-slate-100 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-slate-400 gap-6">
        <p>&copy; 2026 Infinity Taekwondo. All rights reserved.</p>
        
        <!-- Language Selector -->
        <div class="relative group">
            <select 
              :value="locale" 
              @change="(e) => setLocale((e.target as HTMLSelectElement).value)"
              class="appearance-none bg-slate-50 border border-slate-200 text-slate-500 py-1.5 pl-4 pr-10 rounded-full text-xs font-bold uppercase tracking-wider focus:outline-none focus:border-prime cursor-pointer hover:bg-slate-100 transition-colors"
            >
                <option value="en" class="font-sans">English</option>
                <option value="kh" class="font-['Noto_Sans_Khmer']">ភាសាខ្មែរ</option>
                <option value="zh" class="font-['Noto_Sans_SC']">中文</option>
            </select>
            <div class="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-slate-400">
                <svg class="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" /></svg>
            </div>
        </div>

        <div class="flex gap-6">
          <NuxtLink to="/privacy" class="hover:text-prime transition-colors">Privacy Policy</NuxtLink>
          <NuxtLink to="/terms" class="hover:text-prime transition-colors">Terms of Service</NuxtLink>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
const { locale, setLocale } = useCms()
</script>
