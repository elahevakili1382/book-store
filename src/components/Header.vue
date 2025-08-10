<template>
  <header class="flex justify-between items-center px-4 py-4 relative">
    <!-- لوگو -->
    <div class="flex items-center space-x-2 rtl:space-x-reverse">
      <img src="/images/brandlogo.png" alt="Booklet Logo" class="w-[154px] h-[40px]" />
    </div>

    <!-- منوی موبایل -->
    <button @click="ui.toggleMobileMenu()" class="md:hidden text-gray-800 focus:outline-none">
      <svg
        v-if="!ui.isMobileMenuOpen"
        xmlns="http://www.w3.org/2000/svg"
        class="h-6 w-6"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke-width="2"
          d="M4 6h16M4 12h16M4 18h16"
        />
      </svg>
      <svg
        v-else
        xmlns="http://www.w3.org/2000/svg"
        class="h-6 w-6"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke-width="2"
          d="M6 18L18 6M6 6l12 12"
        />
      </svg>
    </button>

    <!-- منوی دسکتاپ -->
    <nav class="hidden md:flex items-center space-x-6 space-x-reverse">
      <RouterLink to="" class="font-bold px-6 py-1 bg-[#435058] rounded-full text-white"
        >خانه</RouterLink
      >
      <RouterLink to="" class="font-bold text-gray-600 hover:text-gray-500"
        >دسته بندی ها</RouterLink
      >
      <RouterLink to="" class="font-bold text-gray-600">منتخب ها</RouterLink>
      <RouterLink to="" class="font-bold text-gray-600">تازه ها </RouterLink>
      <RouterLink to="" class="font-bold text-gray-600">پرفروش ها </RouterLink>
      <RouterLink to="" class="font-bold text-gray-600">پیشنهاد روز </RouterLink>
      <RouterLink to="" class="font-bold text-gray-600">درباره ما </RouterLink>
    </nav>

    <!-- آیکون‌ها -->
    <div class="flex items-center gap-2">
      <RouterLink
        to="/cart"
        class="w-10 h-10 flex items-center justify-center rounded-full bg-gray-700"
      >
        <img src="/images/shopping bag-minus.svg" alt="سبد خرید" class="w-5 h-5" />
      </RouterLink>
      <RouterLink
        to="/favorites"
        class="w-10 h-10 flex items-center justify-center rounded-full bg-white text-gray-600 outline outline-1"
      >
        <img src="/images/favourite.svg" alt="علاقه‌مندی‌ها" class="w-5 h-5" />
      </RouterLink>
      <RouterLink
        to="/login"
        class="box-border flex justify-center items-center px-7 py-[10px] gap-2 w-[120px] h-[35px] bg-[#DCF763] border border-[#435058] rounded-[40px]"
      >
        <img src="/images/user icon.svg" alt="ورود" class="w-5 h-5" />
        <span class="text-black text-sm">ورود</span>
      </RouterLink>
    </div>

    <!-- منوی موبایل بازشونده -->
    <transition name="fade">
      <div
        v-if="ui.isMobileMenuOpen"
        class="absolute top-16 left-0 w-full bg-black text-white p-4 flex flex-col space-y-4 md:hidden z-50"
      >
        <router-link to="/" class="hover:text-lime-400">خانه</router-link>
        <router-link to="/categories" class="hover:text-lime-400">دسته‌بندی</router-link>
        <router-link to="/new" class="hover:text-lime-400">تازه‌ها</router-link>
        <router-link to="/bestsellers" class="hover:text-lime-400">پرفروش‌ها</router-link>
        <router-link to="/offer" class="hover:text-lime-400">پیشنهاد روز</router-link>
        <router-link to="/contact" class="hover:text-lime-400">تماس با ما</router-link>
        <router-link to="/login">
          <button
            class="bg-lime-400 text-black px-4 py-1 rounded-full text-sm hover:bg-lime-500 w-fit text-center"
          >
            ورود
          </button>
        </router-link>
      </div>
    </transition>
  </header>
</template>

<script setup>
import { useUIStore } from '@/stores/ui'
import { RouterLink } from 'vue-router'

const ui = useUIStore()
</script>
