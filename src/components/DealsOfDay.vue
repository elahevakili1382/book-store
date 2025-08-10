<template>
  <section class="w-full mx-auto mt-12 px-4 sm:px-10">
    <div class="w-full flex justify-between items-center mb-3">
      <h2 class="text-2xl font-bold mb-6">فروش های روز</h2>

      <div class="flex gap-2">
        <button
          @click="slidePrev"
          :disabled="!swiperReady"
          class="rounded-full p-3 bg-[#F1F2EE] outline outline-1 cursor-pointer disabled:opacity-50"
        >
          <img src="/images/Vector (1).svg" alt="prev" />
        </button>
        <button
          @click="slideNext"
          :disabled="!swiperReady"
          class="rounded-full p-3 bg-[#DCF763] outline outline-1 cursor-pointer disabled:opacity-50"
        >
          <img src="/images/Vector (2).svg" alt="next" />
        </button>
      </div>
    </div>

    <Swiper
      :slides-per-view="'auto'"
      :space-between="16"
      ref="swiperRef"
      grab-cursor
      class="!overflow-hidden"
      @swiper="onSwiper"
      :breakpoints="{
        640: { slidesPerView: 1 },
        768: { slidesPerView: 3 },
        1024: { slidesPerView: 3 },
      }"
    >
      <SwiperSlide
        v-for="product in productStore.products"
        :key="product.id"
        class="flex justify-center"
      >
        <soldProductCart :product="product" />
      </SwiperSlide>
    </Swiper>
  </section>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import soldProductCart from './soldProductCart.vue'
import { useProductStore } from '@/stores/products'

import { Swiper, SwiperSlide } from 'swiper/vue'
import 'swiper/css'

const productStore = useProductStore()

onMounted(() => {
  productStore.fetchProducts()
})

const swiperRef = ref(null)
const swiperInstance = ref(null)
const swiperReady = ref(false)

const onSwiper = (swiper) => {
  swiperInstance.value = swiper
  swiperReady.value = true
}

const slideNext = () => swiperInstance.value?.slideNext()
const slidePrev = () => swiperInstance.value?.slidePrev()
</script>
