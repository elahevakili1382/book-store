<template>
  <!-- بخش معرفی کتاب -->
  <section
    class="flex flex-col-reverse sm:flex-row justify-center items-center px-4 gap-4 sm:gap-8 mt-3"
  >
    <!-- عکس دختر و کتاب توی یه container نسبی -->
    <div class="relative w-48 sm:w-40 md:w-56 lg:w-64">
      <!-- عکس دختر -->
      <img
        src="/images/img-girl.png"
        alt="reader"
        class="w-full max-w-none object-contain scale-110 md:scale-100 transition-transform duration-300:"
      />
      <!-- عکس کتاب داخل div و چسبیده به سمت چپ دختر -->
      <img
        src="/images/Slider image (1).png"
        alt="کتاب Marauder"
        class="absolute w-1 sm-w-10 md:w-28 lg:w-32 left-[90%] top-[50%] -translate-y-1/2"
      />
    </div>

    <!-- متن -->
    <div class="max-w-xs mr-10 sm:mt-0">
      <h2 class="text-xl lg:text-3xl font-bold">کلایو کاسلر</h2>
      <p class="text-sm mt-2 text-gray-500">و بوید موریسون</p>
      <div class="flex flex-row md:flex-col gap-4 mt-1">
        <button class="bg-gray-300 hover:bg-gray-100 text-black px-4 py-2 rounded-full text-sm">
          اطلاعات بیشتر
        </button>
        <button class="bg-lime-400 text-black px-4 py-2 rounded-full text-sm hover:bg-lime-600">
          خرید کتاب
        </button>
      </div>
    </div>
  </section>

  <!-- بقیه کدها مثل جستجو و اسلایدر بدون تغییر -->
  <section
    class="w-full max-w-5xl mx-auto bg-white/45 border border-gray-100 backdrop-blur-lg rounded-3xl p-3 md:p-6 shadow-2xl"
  >
    <div class="flex flex-col items-center">
      <div class="relative w-full max-w-xl mb-6">
        <input
          type="text"
          placeholder="جستجوی کتاب..."
          class="w-full border border-gray-300 rounded-full py-2 px-4 text-right pr-10 shadow-sm text-black"
        />
        <button
          class="absolute left-2 top-1/2 transform -translate-y-1/2 bg-gray-800 text-white px-4 py-1 rounded-full"
        >
          جستجو
        </button>
      </div>

      <Swiper
        :slidesPerView="5"
        :spaceBetween="30"
        :pagination="{
          clickable: true,
        }"
        grab-cursor
        class="w-full max-w-2xl mt-5"
      >
        <SwiperSlide
          v-for="book in books"
          :key="book.title"
          class="w-15 sm:!w-24 !h-32 sm:!h-36 flex-shrink-0"
        >
          <img
            :src="book.cover"
            :alt="book.title"
            class="rounded items-center shadow-md w-[60px] h-[60px] object-cover"
          />
        </SwiperSlide>
      </Swiper>
    </div>
  </section>
</template>

<script setup>
import { Swiper, SwiperSlide } from 'swiper/vue'
import 'swiper/css'
import 'swiper/css/pagination'
import { Pagination } from 'swiper/modules'

const books = [
  { title: 'The Hobbit', cover: '/images/1 1 (1).png' },
  { title: 'The Hobbit', cover: '/images/1 1 (2).png' },
  { title: 'The Hobbit', cover: '/images/1 1 (3).png' },
  { title: 'The Hobbit', cover: '/images/1 1 (4).png' },
  { title: 'The Hobbit', cover: '/images/1 1.png' },
  { title: 'The Hobbit', cover: '/images/1.png' },
  { title: 'The Hobbit', cover: '/images/1 1 (2).png' },
  { title: 'The Hobbit', cover: '/images/1 1 (3).png' },
  { title: 'The Hobbit', cover: '/images/1 1 (4).png' },
  { title: 'The Hobbit', cover: '/images/1 1.png' },
  { title: 'The Hobbit', cover: '/images/1.png' },
]
</script>

<style scoped>
/* تنظیمات واکنش‌گرا برای جایگاه کتاب روی دست دختر */
@media (max-width: 640px) {
  /* موبایل */
  img[alt='کتاب Marauder'] {
    left: 55% !important;
    bottom: 18% !important;
    width: 5rem !important; /* معادل w-20 */
  }
}

@media (min-width: 641px) and (max-width: 1024px) {
  /* تبلت */
  img[alt='کتاب Marauder'] {
    left: 58% !important;
    bottom: 20% !important;
    width: 7rem !important; /* معادل w-28 */
  }
}

@media (min-width: 1025px) {
  /* دسکتاپ */
  img[alt='کتاب Marauder'] {
    left: 60% !important;
    bottom: 20% !important;
    width: 9rem !important; /* معادل w-36 */
  }
}
</style>
