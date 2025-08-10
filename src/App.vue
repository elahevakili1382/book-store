<script setup></script>

<template>
  <Header />
  <!-- هدر رو اینجا می‌آوری -->
  <router-view />
  <!-- اینجا صفحات مختلف (مثل Home) رندر میشن -->
  <Footer />
  <!-- اگر فوتر داری -->
</template>

<script setup>
import Header from '@/components/Header.vue'
import Footer from '@/components/Footer.vue' // اگر داری
</script>
