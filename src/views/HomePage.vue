<template>
  <HeroSection />
  <features :categories="categoryStore.categories" />
  <NewArrival />
  <BestSelling />
  <DealsOfDay />
  <ShopWithUs />
  <joinUs />
</template>

<script setup>
import HeroSection from '@/components/HeroSection.vue'
import features from '@/components/Features.vue'
import NewArrival from '@/components/NewArrival.vue'
import { useCategoryStore } from '@/stores/categories'
import { onMounted } from 'vue'
import BestSelling from '@/components/BestSelling.vue'
import DealsOfDay from '@/components/DealsOfDay.vue'
import ShopWithUs from '@/components/ShopWithUs.vue'
import joinUs from '@/components/joinUs.vue'

const categoryStore = useCategoryStore()

onMounted(() => {
  categoryStore.fetchCategories()
})
</script>
