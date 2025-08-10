import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useCategoryStore = defineStore('category', () => {
  const categories = ref([])
  const isLoading = ref(false)

  const fetchCategories = async () => {
    isLoading.value = true
    try {
      const res = await fetch('/data/categories.json')
      categories.value = await res.json()
    } catch (err) {
      console.error('خطا در دریافت دسته‌ها:', err)
    } finally {
      isLoading.value = false
    }
  }
  return { categories, isLoading, fetchCategories }
})
