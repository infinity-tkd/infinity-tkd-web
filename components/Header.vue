<template>
  <header 
    class="fixed w-full top-0 z-50 transition-all duration-500 border-b border-white/5"
    :class="[isScrolled ? 'bg-white/90 backdrop-blur-xl shadow-sm py-3' : 'bg-white/80 backdrop-blur-md py-5']"
  >
    <div class="container mx-auto px-6 md:px-12 flex justify-between items-center">
      <!-- Logo -->
      <NuxtLink to="/" class="flex items-center gap-3 group relative z-10">
        <img src="/images/Infinity TKD Logo.png" alt="Infinity Taekwondo" class="h-10 md:h-12 w-auto transition-transform duration-500 ease-out group-hover:scale-105" />
        <span class="text-xl md:text-2xl font-bold text-prime tracking-tight">INFINITY<span class="text-black font-light">TKD</span></span>
      </NuxtLink>

      <!-- Desktop Nav -->
      <nav class="hidden md:flex items-center gap-2 bg-slate-50/50 p-1.5 rounded-full border border-slate-200/50 backdrop-blur-sm">
        <NuxtLink v-for="link in links" :key="link.path" :to="link.path" 
          class="px-5 py-2 text-xs font-bold uppercase tracking-wider text-gray-500 transition-all duration-300 rounded-full hover:bg-white hover:text-prime hover:shadow-sm"
          active-class="bg-white text-prime shadow-sm"
        >
          {{ link.name }}
        </NuxtLink>
        <div class="w-px h-6 bg-slate-200 mx-2"></div>
        <NuxtLink to="/programs" class="bg-prime text-white px-6 py-2 rounded-full text-xs font-bold uppercase tracking-wide hover:bg-black transition-all duration-500 ease-out shadow-lg hover:shadow-prime/30 transform hover:-translate-y-0.5">
          Join Now
        </NuxtLink>
      </nav>

      <!-- Mobile Menu Button -->
      <button @click="isMenuOpen = !isMenuOpen" class="md:hidden p-2 text-prime focus:outline-none relative z-10 bg-white/50 rounded-lg backdrop-blur-sm">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-7 h-7">
          <path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" v-if="!isMenuOpen" />
          <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" v-else />
        </svg>
      </button>
    </div>

    <!-- Mobile Nav -->
    <Teleport to="body">
      <Transition
        enter-active-class="transition duration-300 ease-out"
        enter-from-class="transform -translate-y-full opacity-0"
        enter-to-class="transform translate-y-0 opacity-100"
        leave-active-class="transition duration-200 ease-in"
        leave-from-class="transform translate-y-0 opacity-100"
        leave-to-class="transform -translate-y-full opacity-0"
      >
        <div v-if="isMenuOpen" class="fixed inset-0 bg-white/95 backdrop-blur-xl z-40 flex flex-col items-center justify-center">
          <div class="flex flex-col items-center gap-6">
            <NuxtLink v-for="link in links" :key="link.path" :to="link.path" 
              @click="isMenuOpen = false"
              class="text-2xl font-bold text-slate-800 hover:text-prime transition-colors"
              active-class="text-prime"
            >
              {{ link.name }}
            </NuxtLink>
            <NuxtLink to="/program" @click="isMenuOpen = false" class="bg-prime text-white px-8 py-3 rounded-full font-bold uppercase tracking-widest mt-4 shadow-xl">
              Join Now
            </NuxtLink>
          </div>
        </div>
      </Transition>
    </Teleport>
  </header>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

const isMenuOpen = ref(false)
const isScrolled = ref(false)

const links = [
  { name: 'About', path: '/about' },
  { name: 'Programs', path: '/programs' },
  { name: 'Portfolio', path: '/portfolio' },
  { name: 'Media', path: '/media' },
]

const handleScroll = () => {
  isScrolled.value = window.scrollY > 20
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>
