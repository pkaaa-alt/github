<script setup>
const plants = [
  {
    id: 0,
    name: 'มอนสเตอร่า',
    price: '450 บาท',
    image: new URL('./images/tree1.jpg', import.meta.url).href,
    desc: 'ไม้ฟอกอากาศ ใบใหญ่ สวย ดูแลง่าย'
  },
  {
    id: 1,
    name: 'ไทรใบสัก',
    price: '650 บาท',
    image: new URL('./images/tree2.jpg', import.meta.url).href,
    desc: 'ไม้ประดับยอดนิยม เหมาะกับบ้านมินิมอล'
  },
  {
    id: 2,
    name: 'บอนไซ',
    price: '1,200 บาท',
    image: new URL('./images/tree3.jpg', import.meta.url).href,
    desc: 'ไม้ศิลปะขนาดเล็ก เพิ่มความสงบให้บ้าน'
  }
]
</script>

<template>
  <div>
    <!-- HERO -->
    <section class="bg-green-50 py-16 text-center">
      <h1 class="text-4xl font-bold text-green-800 mb-3">
        🌿 ร้านพันธุ์ไม้
      </h1>
      <p class="text-gray-600 mb-6">
        เลือกต้นไม้ที่ใช่ สำหรับบ้านของคุณ
      </p>

      <NuxtLink to="/register">
        <UButton color="green" size="lg">
          สมัครสมาชิก
        </UButton>
      </NuxtLink>
    </section>

    <!-- PRODUCT LIST -->
    <section class="max-w-6xl mx-auto p-6">
      <h2 class="text-2xl font-bold mb-6 text-center">
        🌱 สินค้าแนะนำ
      </h2>

      <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        <UCard
          v-for="plant in plants"
          :key="plant.id"
          class="hover:shadow-lg transition cursor-pointer"
        >
          <img
            :src="plant.image"
            :alt="plant.name"
            class="h-48 w-full object-cover rounded-lg mb-4"
          />

          <h3 class="font-semibold text-lg">
            {{ plant.name }}
          </h3>

          <p class="text-sm text-gray-500 mb-2">
            {{ plant.desc }}
          </p>

          <p class="font-bold text-green-700">
            {{ plant.price }}
          </p>
        </UCard>
      </div>
    </section>
  </div>
</template>
