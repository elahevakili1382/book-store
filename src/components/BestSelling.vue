<template>
  <section
    class="bg-[#435058]/[0.08] border border-[#435058]/[0.15] backdrop-blur-[25px] rounded-[52px] max-w-[1600px] w-full mx-auto mt-[120px] p-10 flex flex-col gap-8 relative"
  >
    <div class="flex justify-between items-center">
      <h1 class="text-2xl font-bold">خرید با دسته‌بندی</h1>
      <div class="flex gap-2">
        <button
          @click="slidePrev"
          class="rounded-full p-3 bg-[#F1F2EE] outline outline-1 cursor-pointer"
          :disabled="!swiperReady"
          aria-label="قبلی"
        >
          <img src="/images/Vector (2).svg" alt="prev" />
        </button>
        <button
          @click="slideNext"
          class="rounded-full p-3 bg-[#DCF763] outline outline-1 cursor-pointer"
          :disabled="!swiperReady"
          aria-label="بعدی"
        >
          <img src="/images/Vector (1).svg" alt="next" />
        </button>
      </div>
    </div>

    <div class="flex gap-3">
      <div
        class="bg-white rounded-3xl w-72 p-6 flex flex-col gap-6 shadow-md shrink-0 hidden md:block"
      >
        <h2 class="font-semibold text-lg">دسته بندی</h2>
        <ul class="flex flex-col gap-3 text-gray-700">
          <li
            v-for="category in categories"
            :key="category"
            @click="selectedCategory = category"
            :class="[
              'cursor-pointer hover:text-green-500 px-4 py-2',
              selectedCategory === category ? 'bg-gray-300' : '',
            ]"
          >
            {{ category }}
          </li>
        </ul>
        <button class="mt-20 text-green-600 hover:underline self-start">مشاهده بیشتر &gt;</button>
      </div>

      <div v-if="isLoading" class="flex justify-center items-center h-full">
        <span class="text-gray-500 text-lg">در حال بارگذاری ...</span>
      </div>
      <Swiper
        class="flex-1 !overflow-hidden"
        :slidesPerView="'auto'"
        :spaceBetween="10"
        grab-cursor
        ref="swiperRef"
        @swiper="onSwiper"
        :breakpoints="{
          640: { slidesPerView: 1 },
          768: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
        }"
      >
        <SwiperSlide
          v-for="product in productStore.products"
          :key="product.id"
          class="justify-center items-center w-[350px]"
        >
          <ProductCard :product="product" />
        </SwiperSlide>
      </Swiper>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, watch, computed } from 'vue'
import { Swiper, SwiperSlide } from 'swiper/vue'
import 'swiper/css'
import ProductCard from './ProductCard.vue'
import { useProductStore } from '@/stores/products'

const productStore = useProductStore()
onMounted(() => {
  productStore.fetchProducts()
})

const categories = computed(() => productStore.categories)
const selectedCategory = computed({
  get: () => productStore.selectedCategory,
  set: (val) => {
    productStore.selectedCategory = val
  },
})

const products = computed(() => productStore.filteredProducts)
const isLoading = computed(() => productStore.isLoading)

const swiperRef = ref(null)
const swiperInstance = ref(null)
const swiperReady = ref(false)

const onSwiper = (swiper) => {
  swiperInstance.value = swiper
  swiperReady.value = true
}

// به‌روزرسانی اسلایدر هنگام تغییر محصولات
watch(
  () => productStore.products,
  () => {
    if (swiperInstance.value) {
      swiperInstance.value.update()
    }
  },
)

const slideNext = () => {
  swiperInstance.value?.slideNext()
}

const slidePrev = () => {
  swiperInstance.value?.slidePrev()
}
</script>
