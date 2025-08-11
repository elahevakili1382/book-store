<template>
  <section class="w-full mx-auto mt-12 px-10">
    <div class="w-full flex justify-between items-center mb-3">
      <h2 class="text-2xl font-bold mb-6">جدیدترین محصولات</h2>

      <div class="flex gap-2">
        <div
          @click="slidePrev"
          :disabled="!swiperReady"
          class="rounded-full p-3 bg-[#F1F2EE] outline outline-1 cursor-pointer"
        >
          <img src="/images/Vector (1).svg" alt="prev" />
        </div>
        <div
          @click="slideNext"
          :disabled="!swiperReady"
          class="rounded-full p-3 bg-[#DCF763] outline outline-1 cursor-pointer"
        >
          <img src="/images/Vector (2).svg" alt="next" />
        </div>
      </div>
    </div>

    <Swiper
      :slidesPerView="'auto'"
      :spaceBetween="10"
      ref="swiperRef"
      grabCursor
      class="!overflow-hidden"
      @swiper="onSwiper"
    >
      <SwiperSlide v-for="product in productStore.products" :key="product.id" style="width: 257px">
        <ProductCard :product="product" />
      </SwiperSlide>
    </Swiper>
  </section>
</template>

<script setup>
import { onMounted } from 'vue'
import ProductCard from './ProductCard.vue'
import { useProductStore } from '@/stores/products'

import { Swiper, SwiperSlide } from 'swiper/vue'
import 'swiper/css'
import { ref } from 'vue'

const productStore = useProductStore()
const products = ref([])

onMounted(async () => {
  await productStore.fetchProducts()
  products.value = productStore.products
})

const swiperRef = ref(null)
const swiperInstance = ref(null)
const swiperReady = ref(false) // وقتی swiper آماده شد این تابع صدا زده میشه
const onSwiper = (swiper) => {
  swiperInstance.value = swiper
  swiperReady.value = true
  console.log('Swiper is ready', swiper)
}

const slideNext = () => {
  if (swiperInstance.value) {
    swiperInstance.value.slideNext()
  } else {
    console.warn('Swiper instance is not ready yet')
  }
}

const slidePrev = () => {
  if (swiperInstance.value) {
    swiperInstance.value.slidePrev()
  } else {
    console.warn('Swiper instance is not ready yet')
  }
}
</script>
