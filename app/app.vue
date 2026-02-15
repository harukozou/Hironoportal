<template>
  <div class="app-wrapper" :class="{ 'app-ready': isReady }">
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const isReady = ref(false)

onMounted(() => {
  // Wait a tick for styles to apply fully
  requestAnimationFrame(() => {
    isReady.value = true
  })
})
</script>

<style>
.app-wrapper {
  opacity: 0;
  transition: opacity 0.3s ease;
}

.app-wrapper.app-ready {
  opacity: 1;
}
</style>
