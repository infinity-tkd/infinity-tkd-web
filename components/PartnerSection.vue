<template>
  <div class="py-24 bg-slate-50 overflow-hidden">
    <div class="container mx-auto px-6 text-center">
      <h3 class="text-slate-400 font-medium tracking-widest uppercase text-sm mb-12">Trusted Partners & Collaborators</h3>
      
      <div class="flex flex-col md:flex-row justify-center items-center gap-12 md:gap-24 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
        <div 
          v-for="partner in partners" 
          :key="partner.id" 
          class="group cursor-default flex items-center gap-2 justify-center"
        >
           <!-- Image Logo (Priority) -->
           <!-- Use v-show to prevent broken icon flash significantly, but v-if is safer for fallback. 
                We use v-if, but style alt text to be invisible just in case. -->
           <img 
             v-if="partner.logo && !imageErrors[partner.id]"
             :src="partner.logo" 
             :alt="partner.name"
             @error="handleImageError(partner.id)"
             class="h-12 md:h-16 w-auto object-contain transition-transform duration-300 group-hover:scale-110"
             style="color: transparent" 
           />

           <!-- Text Fallback (If image missing or failed) -->
           <span 
             v-else 
             class="text-xl md:text-2xl font-bold text-slate-800 group-hover:text-prime transition-colors duration-300 font-accent text-center"
           >
             {{ partner.name }}
           </span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const { partners } = useCms()
const imageErrors = ref<Record<number, boolean>>({})

const handleImageError = (id: number) => {
  // Use object spread to force reactivity update
  imageErrors.value = { ...imageErrors.value, [id]: true }
}
</script>

<style scoped>
/* Optional: Add a subtle marquee animation if requested later */
</style>
