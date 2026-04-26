<script setup>
import { onMounted } from 'vue'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import GsapText from '@/components/FirstPage/文字/gsap-text.vue'

gsap.registerPlugin(ScrollTrigger)

onMounted(() => {
  const parts = gsap.utils.toArray('.image-part')

  // 创建主时间轴
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: '.image-container',
      start: 'top top',
      end: '+=300%', // 需要滚动3屏距离
      scrub: 1,
      pin: true,
      snap: {
        snapTo: 1 / 3, // 分3段滚动
        duration: { min: 0.2, max: 0.8 },
      },
    },
  })

  // 分阶段动画
  tl.to(
    parts[0],
    {
      opacity: 1,
      duration: 0.8,
      ease: 'power2.inOut',
    },
    0,
  )
    .to(
      parts[2],
      {
        opacity: 1,
        duration: 0.8,
        ease: 'power2.inOut',
      },
      0.3,
    ) // 延迟30%
    .to(
      parts[1],
      {
        opacity: 1,
        duration: 0.8,
        ease: 'power2.inOut',
      },
      0.6,
    )
    .to(
      parts[3],
      {
        opacity: 1,
        duration: 0.8,
        ease: 'power2.inOut',
      },
      0.9,
    )
})
</script>

<template>
  <gsap-text
    title="The field of the second dimension!
You can share your unique insights about a certain work."
    container="#clip"
    choice="2"
    class="ppt-text"
  />
  <div class="image-container">
    <div
      v-for="index in 4"
      :key="index"
      :id="'part' + index"
      class="image-part"
      :style="{
        backgroundImage: `url(src/assets/img/bbb.jpg)`,
        backgroundPosition: `${((index - 1) * 100) / 3}% 0`,
      }"
    ></div>
  </div>
</template>

<style scoped>
.image-container {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  height: 100vh;
}

.image-part {
  height: 100vh;
  background-size: 400% 100%; /* 横向放大4倍 */
  background-repeat: no-repeat;
  overflow: hidden;
  opacity: 0;
}
</style>
