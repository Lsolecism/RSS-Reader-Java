<script setup>
import {gsap} from 'gsap'
import { ref, computed, onMounted,onUnmounted } from 'vue'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)
let videoAnimation = null
onMounted(() => {
  console.log('组件已挂载')
  videoAnimation  = gsap.timeline({
    scrollTrigger: {
      trigger: ".video-play",
      start: "top top",
      end: "+=300 top",
      scrub: 1,
    }
  })
  videoAnimation.fromTo(".video-play",
      {
        clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)", // 明确初始值
        borderRadius: 0
      },
      {
        clipPath: "polygon(14% 0, 72% 0, 88% 90%, 0 95%)",
        borderRadius: "0% 0% 40% 10%",
        ease: "power1.inOut"
      }
  );

})
onUnmounted(() => {
  videoAnimation.kill()
})
// 使用import.meta.url引用资源
const hero1 = new URL('/src/assets/videos/hero-1.mp4', import.meta.url).href
const hero2 = new URL('/src/assets/videos/hero-2.mp4', import.meta.url).href
const hero3 = new URL('/src/assets/videos/hero-3.mp4', import.meta.url).href
const hero4 = new URL('/src/assets/videos/hero-4.mp4', import.meta.url).href

const videoSource = ref([{ src: hero1 }, { src: hero2 }, { src: hero3 }, { src: hero4 }])

const currentIndex = ref(0)
const currentVideo = computed(() => {
  return videoSource.value[currentIndex.value % videoSource.value.length] // 添加取模运算防止越界
})

const nextIndex = computed(() => {
  return (currentIndex.value + 1) % videoSource.value.length
})
const nextVideo = computed(() => {
  return videoSource.value[nextIndex.value]
})

// refs引用DOM元素
const beforeVideoRef = ref(null)
const mainVideoRef = ref(null)
const videoBeforeContainer = ref(null)

// 视角偏移数据
const rotateX = ref(0)
const rotateY = ref(0)
const transform = computed(() => {
  return `perspective(1000px) rotateX(${rotateX.value}deg) rotateY(${rotateY.value}deg)`
})

// 处理鼠标移动，更新视角
const handleMouseMove = (e) => {
  if (!videoBeforeContainer.value) return

  const rect = videoBeforeContainer.value.getBoundingClientRect()
  const centerX = rect.left + rect.width / 2
  const centerY = rect.top + rect.height / 2

  const maxRotate = 15
  rotateX.value = -((e.clientY - centerY) / (rect.height / 2)) * maxRotate
  rotateY.value = ((e.clientX - centerX) / (rect.width / 2)) * maxRotate
}

const resetRotation = () => {
  rotateX.value = 0
  rotateY.value = 0
}

const switchVideo = () => {
  console.log('当前索引:', currentIndex.value)
  console.log('当前视频URL:', currentVideo.value.src)
  console.log('下一个视频URL:', nextVideo.value.src)

  currentIndex.value = (currentIndex.value + 1) % videoSource.value.length

  // 强制重新加载视频
  if (beforeVideoRef.value) {
    beforeVideoRef.value.load()
  }
  if (mainVideoRef.value) {
    mainVideoRef.value.load()
  }
}
</script>

<template>
  <div class="container-video">
    <div
      class="video-play-before"
      ref="videoBeforeContainer"
      @click="switchVideo"
      @mousemove="handleMouseMove"
      @mouseleave="resetRotation"
    >
      <div class="rotate-container" :style="{ transform }">
        <video ref="beforeVideoRef" muted preload="auto">
          <source :src="nextVideo.src" type="video/mp4" />
        </video>
      </div>
    </div>
    <div class="art-text2">
      Fair is foul
    </div>

    <div class="art-text5">
      欢迎来到！这里是我们的家园
      <br />
      ENJOY YOUR DAY
    </div>

    <div class="video-play">
      <div class="art-text1">
        Fair is foul
      </div>

      <video ref="mainVideoRef" autoplay muted loop preload="auto">
        <source :src="currentVideo.src" type="video/mp4" />
      </video>

      <div class="art-text3">
        foul is fair
      </div>
    </div>

    <div class="art-text4">
      foul is fair
    </div>
  </div>
</template>

<style scoped>
.container-video {
  position: relative;
  width: 100vw;
  height: 100vh;
  margin: 0 auto;
  overflow: hidden;
  max-width: 100%;
}

.video-play-before {
  position: absolute;
  top: 50vh;
  left: 50vw;
  width: 300px;
  height: 300px;
  transform: translate(-50%, -50%);
  z-index: 2;
  opacity: 0;
  border-radius: 25px;
  perspective: 1000px;
  transition: opacity 0.5s ease;
  overflow: hidden;
}

.rotate-container {
  width: 100%;
  height: 100%;
  transition: transform 0.1s ease-out;
}

.video-play-before video {
  border-radius: 25px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
}

.video-play-before:hover {
  opacity: 1;
  transition: opacity 1s ease;
}

.video-play-before:hover video {
  transition: transform 1s ease;
}

.video-play {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 1;
  clip-path: polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%); /* 初始矩形 */
  border-radius: 0; /* 初始直角 */
}

video {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.art-text1,  .art-text2 ,  .art-text3 , .art-text4{
  position: absolute;
  font-family: 'Arial Black', sans-serif; /* 选择一个粗体无衬线字体 */
  font-size: 5.5rem; /* 大号字体，根据实际需求调整 */
  font-weight: 700; /* 极粗 */
  text-transform: uppercase; /* 全部大写 */
  letter-spacing: -5px; /* 字母间距 */
  line-height: 1; /* 行高，使文字更紧凑 */
  width: 100%; /* 宽度为容器宽度 */
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.5);
}
.art-text5{
  position: absolute;
  flex-direction: column;
  color: var(--background-color);
  font-family: 'Arial Black', sans-serif; /* 选择一个粗体无衬线字体 */
  font-size: 2rem; /* 大号字体，根据实际需求调整 */
  font-weight: 500; /* 极粗 */
  text-transform: uppercase; /* 全部大写 */
  letter-spacing: 0px; /* 字母间距 */
  line-height: 1; /* 行高，使文字更紧凑 */
  width: 100%; /* 宽度为容器宽度 */
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.5);
  z-index: 3;
  top: 20%;
  left: 2%;
}
.art-text1 {
  z-index: 3;
  color: var(--background-color);
  top: 8%;
  left: 0;
}
.art-text2 {
  z-index: 1;
  color: var(--text-color);
  top: 8%;
  left: 0;
}
.art-text3 {
  z-index: 3;
  color: var(--background-color);
  bottom: 8%;
  left: 65%;
}
.art-text4 {
  z-index: 0;
  color: var(--text-color);
  bottom: 8%;
  left: 65%;
}
</style>
