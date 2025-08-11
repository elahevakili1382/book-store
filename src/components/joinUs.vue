<template>
  <section
    class="w-full min-h-[400px] md:min-h-[300px] bg-gray-vector flex items-center justify-center overflow-hidden mb-5 py-8 px-4"
  >
    <div
      class="flex flex-col md:flex-row justify-center items-center gap-6 p-6 w-full max-w-[850px] rounded-[40px] backdrop-blur-[25px] border border-gray-400"
    >
      <div class="w-[150px] flex justify-center">
        <img src="/images/img.png" alt="کتاب" class="max-w-full h-auto" />
      </div>
      <div class="flex flex-col gap-4 text-center md:text-right">
        <h2 class="text-xl font-bold">عضو شدن در خبرنامه</h2>
        <p class="text-sm text-gray-700">
          Lorem ipsum dolor sit amet consectetur, adipisicing elit.
        </p>
        <form class="w-full max-w-[400px] mx-auto md:mx-0 relative">
          <input
            type="email"
            placeholder="ایمیل خود را وارد کنید"
            class="w-full px-[50px] py-3 rounded-[50px] border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#DCF763]"
          />
          <img
            src="/images/email icon.svg"
            alt="ایمیل"
            class="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 pointer-events-none"
          />
          <button
            type="submit"
            class="absolute top-1/2 left-1 transform -translate-y-1/2 px-6 py-2 bg-[#DCF763] rounded-3xl text-gray-700 font-semibold hover:bg-[#c4d94f] transition"
          >
            عضو شدن
          </button>
        </form>
      </div>
    </div>
  </section>
</template>

<style scoped>
.bg-gray-vector {
  background-image: url('/images/Vector%20(4).svg'), url('/images/Vector%20(4).svg');
  background-repeat: no-repeat, no-repeat;
  background-position:
    top right,
    bottom left;
  background-size:
    250px 150px,
    250px 150px; /* کوچکتر تا تو موبایل اضافه نزنه */
}
</style>
