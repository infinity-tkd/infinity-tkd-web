<template>
  <div class="min-h-screen bg-black font-sans text-slate-100 selection:bg-prime selection:text-white">

    <!-- Hero Section: Premium Cinematic -->
    <div class="relative h-[65vh] min-h-[500px] flex items-center justify-center overflow-hidden bg-slate-950">
      <div class="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-10"></div>
      <div class="absolute inset-0 bg-gradient-to-b from-slate-900/50 via-slate-950/80 to-black z-0"></div>
      
      <!-- Content -->
      <div class="relative z-10 text-center px-6">
        <div class="inline-block mb-4 animate-fade-in-up">
           <div class="flex items-center justify-center gap-3 text-prime text-sm font-bold uppercase tracking-widest border border-prime/20 bg-prime/5 px-4 py-1.5 rounded-full backdrop-blur-md">
              <span class="w-2 h-2 rounded-full bg-prime animate-pulse"></span>
              Live The Action
           </div>
        </div>
        <h1 class="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tighter font-accent leading-none animate-fade-in-up delay-100">
          Visual <span class="text-transparent bg-clip-text bg-gradient-to-r from-prime to-yellow-200">Symphony</span>
        </h1>
        <p class="text-slate-400 text-lg md:text-xl font-light max-w-2xl mx-auto animate-fade-in-up delay-200">
          From the viral hits to the championship moments. <br class="hidden md:block"> Experience the energy of Infinity Taekwondo.
        </p>
      </div>
    </div>

    <!-- Section 1: Trending / Social Highlights (Vertical Video Feel) -->
    <div class="py-20 relative bg-black overflow-hidden group/social">
        <!-- Background Glow -->
        <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[500px] bg-prime/5 rounded-full blur-[120px] pointer-events-none"></div>

        <div class="container mx-auto px-6 relative z-10">
            <div class="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
                <div>
                   <h2 class="text-3xl md:text-4xl font-bold text-white font-accent mb-2">Trending <span class="text-prime">Now</span></h2>
                   <p class="text-slate-500 text-sm">Follow the hype on TikTok & Instagram</p>
                </div>
                <!-- Social Buttons -->
                <!-- Social Buttons -->
                <div class="flex gap-4">
                    <a href="#" class="flex items-center gap-3 px-6 py-2 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition-all group relative overflow-hidden">
                        <div class="absolute inset-0 bg-gradient-to-r from-[#E1306C]/20 to-purple-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                        <svg class="w-5 h-5 text-white relative z-10" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                        <span class="text-xs font-bold uppercase tracking-widest text-slate-300 group-hover:text-white relative z-10">Instagram</span>
                    </a>
                    <a href="#" class="flex items-center gap-3 px-6 py-2 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition-all group relative overflow-hidden">
                        <div class="absolute inset-0 bg-gradient-to-r from-[#00f2ea]/20 to-[#ff0050]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                        <svg class="w-5 h-5 text-white relative z-10" fill="currentColor" viewBox="0 0 24 24"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/></svg>
                        <span class="text-xs font-bold uppercase tracking-widest text-slate-300 group-hover:text-white relative z-10">TikTok</span>
                    </a>
                </div>
            </div>
            
            <!-- Horizontal Scroll / Grid for Mobile -->
            <div class="flex md:grid md:grid-cols-4 gap-4 md:gap-8 overflow-x-auto md:overflow-visible pb-4 md:pb-0 snap-x snap-mandatory px-4 md:px-0 -mx-4 md:mx-0 scrollbar-hide">
                <div v-for="video in socialVideos" :key="video.id" class="relative group min-w-[160px] w-[45%] md:w-auto flex-shrink-0 aspect-[9/16] rounded-2xl overflow-hidden cursor-pointer shadow-lg bg-slate-900 border border-slate-800 snap-center">
                    <img :src="video.thumbnail" class="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700" alt="Social Thumb">
                    <div class="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/90"></div>
                    
                    <!-- Platform Icon Badge -->
                    <div class="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/50 backdrop-blur-md flex items-center justify-center text-white border border-white/10">
                         <span class="text-xs">{{ video.platform === 'tiktok' ? '🎵' : '📸' }}</span>
                    </div>

                    <!-- Overlay Info -->
                    <div class="absolute bottom-0 left-0 p-4 w-full">
                        <div class="flex items-center gap-2 mb-2">
                             <span class="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-slate-300">
                                <svg class="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                                {{ video.views }}
                             </span>
                        </div>
                        <p class="text-white text-sm font-medium line-clamp-2 leading-tight mb-2">{{ video.caption }}</p>
                        <span class="text-[10px] text-prime font-bold uppercase tracking-widest">Watch Now &rarr;</span>
                    </div>
                </div>
            </div>
        </div>
    </div>


    <!-- Video Gallery (Long Form) -->
    <div class="py-20 bg-slate-950 border-t border-slate-900">
        <div class="container mx-auto px-6">
             <div class="flex items-center justify-between mb-12">
                <h2 class="text-3xl font-bold text-white font-accent">Featured <span class="text-slate-600">Films</span></h2>
             </div>
             
             <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                 <div v-for="video in videos" :key="video.id" class="group relative bg-black rounded-xl overflow-hidden border border-slate-800 hover:border-prime/50 transition-colors cursor-pointer">
                     <!-- Thumbnail Container -->
                     <div class="relative w-full aspect-video overflow-hidden">
                         <img :src="video.thumbnail" :alt="video.title" class="w-full h-full object-cover opacity-70 group-hover:opacity-100 transition-opacity duration-500">
                         <!-- Play Button -->
                         <div class="absolute inset-0 flex items-center justify-center">
                             <div class="w-14 h-14 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center group-hover:scale-110 transition-transform duration-300 border border-white/20 group-hover:bg-prime">
                                 <svg class="w-6 h-6 text-white group-hover:text-black ml-1" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
                             </div>
                         </div>
                         <div class="absolute bottom-3 right-3 bg-black/80 px-2 py-0.5 rounded text-[10px] font-bold text-white">
                            {{ video.duration }}
                         </div>
                     </div>
                     <div class="p-5">
                         <span class="text-xs text-prime uppercase tracking-wider mb-2 block">{{ video.category }}</span>
                         <h3 class="text-lg font-bold text-white group-hover:text-prime transition-colors">{{ video.title }}</h3>
                     </div>
                 </div>
             </div>
        </div>
    </div>

    <!-- Photo Gallery -->
    <div class="py-20 bg-slate-900 border-t border-slate-800">
      <div class="container mx-auto px-4 md:px-6">
        
        <div class="text-center mb-12">
            <h2 class="text-3xl font-bold text-white font-accent">The <span class="text-slate-500">Gallery</span></h2>
            
            <!-- Tabs -->
            <div class="flex flex-wrap items-center justify-center gap-4 mt-8">
                <button 
                  v-for="cat in categories" 
                  :key="cat"
                  @click="activeCategory = cat"
                  class="px-5 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 border"
                  :class="activeCategory === cat ? 'bg-white border-white text-black' : 'bg-transparent border-slate-700 text-slate-500 hover:border-slate-500 hover:text-white'"
                >
                  {{ cat }}
                </button>
            </div>
        </div>

        <!-- Masonry Grid -->
        <div class="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
            <div 
              v-for="(img, idx) in filteredImages" 
              :key="img.id"
              class="break-inside-avoid relative group overflow-hidden rounded-lg bg-black cursor-pointer"
              @click="openLightbox(idx)"
            >
                <!-- Image -->
                <img :src="img.src" :alt="img.caption" class="w-full h-auto object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110 opacity-80 group-hover:opacity-100">
                
                <!-- Overlay -->
                <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                    <p class="text-white font-bold text-sm">{{ img.caption }}</p>
                </div>
            </div>
        </div>
        
        <div v-if="filteredImages.length === 0" class="text-center py-20 text-slate-600">
            <p>No images found in this category.</p>
        </div>

      </div>
    </div>

    <!-- Simple Lightbox Modal -->
    <Teleport to="body">
        <Transition name="fade">
            <div v-if="lightboxOpen" class="fixed inset-0 z-[100] bg-black/95 backdrop-blur-xl flex items-center justify-center p-4" @click.self="closeLightbox">
                <button @click="closeLightbox" class="absolute top-6 right-6 text-slate-400 hover:text-white transition-colors z-50">
                    <svg class="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M6 18L18 6M6 6l12 12" /></svg>
                </button>
                <div class="max-w-7xl max-h-[90vh] relative flex flex-col items-center">
                    <img :src="currentImage?.src" :alt="currentImage?.caption" class="max-w-full max-h-[80vh] object-contain rounded shadow-2xl">
                    <div class="mt-4 text-center">
                         <h3 class="text-xl font-bold text-white">{{ currentImage?.caption }}</h3>
                    </div>
                </div>
            </div>
        </Transition>
    </Teleport>

  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'

// Use Reactive Data from useCms (Mock -> Live)
const { galleryImages, videos, socialVideos } = useCms()

// We can just alias or use directly.
const images = galleryImages
const activeCategory = ref('All')
const lightboxOpen = ref(false)
const currentImageIndex = ref(0) // Tracks the index within the FILTERED list

// Computed
const categories = ['All', 'Competition', 'Training', 'Demonstration', 'Events']

const filteredImages = computed(() => {
    if (activeCategory.value === 'All') return images.value
    return images.value.filter(img => img.category === activeCategory.value)
})

const currentImage = computed(() => {
    return filteredImages.value[currentImageIndex.value]
})

// Methods
const openLightbox = (index: number) => {
    currentImageIndex.value = index
    lightboxOpen.value = true
    document.body.style.overflow = 'hidden' // Prevent scroll
}

const closeLightbox = () => {
    lightboxOpen.value = false
    document.body.style.overflow = ''
}

// Keyboard nav
onMounted(() => {
    window.addEventListener('keydown', (e) => {
        if (!lightboxOpen.value) return
        if (e.key === 'Escape') closeLightbox()
    })
})

useHead({
  title: 'Media | Infinity Taekwondo',
  meta: [
    { name: 'description', content: 'Explore the gallery of champions. Moments of training, competition, and victory at Infinity Taekwondo.' }
  ]
})
</script>

<style scoped>
.font-accent {
  font-family: 'Outfit', sans-serif;
}

/* Fade Transition */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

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
