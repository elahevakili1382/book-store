<template>
  <div
    class="flex flex-col justify-center items-center py-2 max-w-[210px] h-[560px] xs:max-w-full xs:px-4 transition hover:shadow-xl hover:rounded-2xl hover:scale-105"
  >
    <div class="w-full flex-shrink-0">
      <img
        :src="product.cover"
        alt="product image"
        class="w-full object-cover object-top rounded-xl"
      />
    </div>

    <div class="flex items-center gap-2 mt-3 mb-2 w-full px-4">
      <div
        class="flex items-center gap-1 rounded-2xl px-4 py-1 bg-[#DCF763] border border-[#435058] text-[#435058]"
      >
        <img src="/images/Vector (3).svg" alt="rating icon" />
        <span>4.5</span>
      </div>
      <p class="text-[#848C8E] text-xs font-normal">140 نظر</p>
    </div>
    <p class="text-[#848C8E] text-xs w-full px-4 mb-1">نویسنده‌ی کتاب</p>
    <h2 class="text-lg font-bold w-full px-4 mb-1 truncate">{{ product.title }}</h2>
    <p class="text-[#848C8E] text-xs w-full px-4 mb-2">قیمت کتاب</p>
    <h2 class="text-lg font-semibold w-full px-4 mb-4">{{ product.price }}</h2>
    <button
      class="bg-[#435058] rounded-full text-white flex items-center gap-2 px-9 py-1 hover:bg-[#5b6a6a] transition"
    >
      افزودن به سبد
      <img src="/images/user.svg" alt="add to cart icon" />
    </button>
  </div>
</template>

<script setup>
defineProps({
  product: {
    type: Object,
    required: true,
  },
})
</script>
