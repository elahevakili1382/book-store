import { defineStore } from 'pinia'

export const useProductStore = defineStore('products', {
  state: () => ({
    products: [],
    categories: [
      'بیوگرافی تاریخی ',
      'رهبران و برجسته ',
      'بیوگرافی های مدرن ',
      'بیوگرافی ورزشی',
      'بیوگرافی ایالات متحده ',
      'اکشن و ماجراجویی',
    ],
    selectedCategory: 'بیوگرافی ورزشی',

    isLoading: false,
  }),

  getters: {
    filteredProducts(state) {
      if (!state.selectedCategory) return state.products
      return state.products.filter((p) => p.category === state.selectedCategory)
    },
  },
  actions: {
    async fetchProducts() {
      this.isLoading = true
      try {
        const res = await fetch('/data/products.json')
        this.products = await res.json()
      } catch (e) {
        console.error(e)
      } finally {
        this.isLoading = false
      }
    },

    selectedCategory(category) {
      this.selectedCategory = category
    },
  },
})
