<template>
  <div
    class="flex flex-row gap-[10px] p-4 w-full max-w-[536px] rounded-xl shadow hover:shadow-lg transition relative bg-gray-50"
  >
    <!-- تصویر محصول -->
    <div class="flex-shrink-0 w-[45%]">
      <img
        :src="product.cover"
        alt="product image"
        class="w-full h-[250px] sm:h-full object-cover rounded-xl"
      />
    </div>

    <!-- جزئیات محصول -->
    <div class="flex flex-col justify-between w-[55%] p-2 sm:p-4">
      <div>
        <p class="text-[#848C8E] text-xs mb-1">نویسنده‌ی کتاب</p>
        <h2 class="text-sm sm:text-lg font-bold mb-2 truncate">{{ product.title }}</h2>

        <p class="text-[#848C8E] text-xs mb-1">قیمت کتاب</p>
        <h2 class="text-sm sm:text-lg font-semibold mb-4">{{ formattedPrice }}</h2>
      </div>

      <!-- امتیاز -->
      <div class="flex items-center gap-2 mb-3 sm:mb-4">
        <div
          class="flex items-center gap-1 rounded-2xl px-3 py-1 bg-[#DCF763] border border-[#435058] text-[#435058] text-xs sm:text-sm"
        >
          <img src="/images/Vector (3).svg" alt="rating icon" class="w-3 h-3 sm:w-4 sm:h-4" />
          <span>4.5</span>
        </div>
        <p class="text-[#848C8E] text-xs">140 نظر</p>
      </div>
      <!-- بخش فروش رفته -->
      <div class="w-full sm:w-[200px]">
        <p class="text-sm sm:text-base">فروش رفته <span class="font-bold">21/99</span></p>
        <div class="relative w-full h-2 bg-[#848C8E] rounded-lg mb-5">
          <div class="absolute bg-[#DCF763] w-[70%] h-full rounded-lg"></div>
        </div>
      </div>

      <!-- دکمه افزودن -->
      <button
        type="button"
        class="w-full sm:w-[200px] bg-[#435058] rounded-full text-white flex items-center justify-center gap-2 px-4 sm:px-6 py-1.5 sm:py-2 hover:bg-[#5b6a6a] transition whitespace-nowrap text-lg"
      >
        افزودن به سبد
        <img src="/images/user.svg" alt="add to cart icon" class="w-3 h-3 sm:w-4 sm:h-4" />
      </button>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  product: {
    type: Object,
    required: true,
  },
})

const formattedPrice = computed(
  () => new Intl.NumberFormat('fa-IR').format(props.product.price) + ' تومان',
)
</script>
