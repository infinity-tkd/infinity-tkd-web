<template>
  <div class="min-h-screen flex flex-col bg-white text-secondary font-sans selection:bg-prime selection:text-white">
    <Header />
    <main class="flex-grow pt-20"> <!-- pt-20 to account for fixed header -->
      <slot />
    </main>
    <Footer />
  </div>
</template>

<script setup lang="ts">
// Layout logic if needed
</script>
