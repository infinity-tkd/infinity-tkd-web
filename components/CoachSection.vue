<template>
  <section class="py-24 bg-slate-50 relative">
    <div class="container mx-auto px-6 relative z-10">
      <SectionHeader title="Expert Guidance" subtitle="Leadership" centered />

      <div class="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 max-w-5xl mx-auto mt-16">
        <div v-for="(coach, i) in coaches" :key="i" 
             class="relative bg-white rounded-2xl p-8 md:p-12 shadow-lg border border-slate-100 transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 group overflow-hidden">
          
          <!-- Decorative BG -->
          <div class="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-prime to-accent transform scale-x-0 group-hover:scale-x-100 transition-transform duration-700"></div>

          <!-- Image -->
          <div class="relative w-40 h-40 md:w-48 md:h-48 mx-auto mb-8">
             <div class="absolute inset-0 rounded-full bg-prime/5 group-hover:bg-prime/10 transition-colors duration-500 scale-110"></div>
             <img :src="coach.image" :alt="coach.name" class="w-full h-full object-cover rounded-full border-4 border-white shadow-md relative z-10 transition-transform duration-500 group-hover:scale-105" />
             <!-- Badge -->
             <div class="absolute -bottom-2 right-4 bg-white text-prime p-2 rounded-full shadow-lg z-20">
                <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
             </div>
          </div>

          <!-- Content -->
          <div class="text-center">
             <span class="inline-block px-4 py-1.5 bg-slate-50 text-slate-500 text-[10px] font-bold uppercase tracking-[0.2em] rounded-full mb-4 group-hover:bg-prime group-hover:text-white transition-colors duration-300">{{ coach.title }}</span>
             <h3 class="text-2xl md:text-3xl font-bold mb-4 font-accent text-slate-900">{{ coach.name }}</h3>
             <p class="text-gray-500 text-sm leading-loose mb-6">{{ coach.bio }}</p>
             
             <!-- Signature -->
             <div class="flex justify-center opacity-40 group-hover:opacity-100 transition-opacity duration-500">
                <span class="font-handwriting text-2xl text-slate-400 rotate-[-4deg]">Master {{ coach.name.split(' ')[1] }}</span>
             </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
interface Coach {
  name: string;
  title: string;
  bio: string;
  image: string;
}

defineProps<{
  coaches: Coach[]
}>()
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Dancing+Script:wght@700&display=swap');
.font-handwriting {
  font-family: 'Dancing Script', cursive;
}
</style>
