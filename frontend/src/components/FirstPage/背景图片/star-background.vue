<script setup>
import '@/assets/animated-stars.css'
</script>

<template>
  <div class="stars-background">
    <div id="stars"></div>
    <div id="stars2"></div>
    <div id="stars3"></div>
    <div id="stars4"></div>
  </div>
</template>

<style scoped>
.stars-background  {
  position: fixed;
  top: 0;
  left: 0;
  pointer-events: none;
  z-index: 0;
  width: 100vw;
  height: 100vh;
}
</style>