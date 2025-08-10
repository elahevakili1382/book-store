<template>
  <section class="w-full mx-auto mt-12 px-10">
    <div class="w-full flex justify-between items-center mb-3">
      <h1 class="text-2xl font-bold mb-6 justify-start">خرید با دسته‌بندی</h1>
      <div class="flex gap-2">
        <button
          @click="slidePrev"
          class="rounded-full p-3 bg-[#F1F2EE] outline outline-1 cursor-pointer"
          :disabled="!swiperReady"
          aria-label="قبلی"
        >
          <img src="/public/images/Vector (2).svg" alt="prev" />
        </button>
        <button
          @click="slideNext"
          class="rounded-full p-3 bg-[#DCF763] outline outline-1 cursor-pointer"
          :disabled="!swiperReady"
          aria-label="بعدی"
        >
          <img src="/public/images/Vector (1).svg" alt="next" />
        </button>
      </div>
    </div>

    <Swiper
      ref="swiperRef"
      :slides-per-view="'auto'"
      :space-between="16"
      :pagination="{ clickable: true }"
      grab-cursor
      class="!overflow-hidden"
      @swiper="onSwiper"
    >
      <SwiperSlide v-for="(cat, index) in categories" :key="index" class="!w-[220px]">
        <div
          class="flex flex-col justify-center items-start p-4 gap-2 h-[90px] rounded-3xl bg-[#F1F2EE]"
        >
          <div class="flex flex-row items-center gap-4">
            <img :src="cat.icon" :alt="cat.name" class="w-8 h-8 object-contain" />
            <div class="flex flex-col">
              <p class="text-lg text-black">{{ cat.name }}</p>
              <p class="text-xs text-gray-500">{{ cat.items }} مورد</p>
            </div>
          </div>
        </div>
      </SwiperSlide>
    </Swiper>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import { Swiper, SwiperSlide } from 'swiper/vue'
import 'swiper/css'

const swiperRef = ref(null)
const swiperInstance = ref(null)
const swiperReady = ref(false)

defineProps({
  categories: {
    type: Array,
    required: true,
  },
})

// وقتی swiper آماده شد این تابع صدا زده میشه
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
