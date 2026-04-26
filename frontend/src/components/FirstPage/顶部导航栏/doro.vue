<script setup>
import { gsap } from 'gsap'
import { ref, watch, onMounted, onUnmounted } from 'vue'

const doro = ref(false)
const doroEl = ref(null)
const doroDanceEl = ref(null)
const audioEl = ref(null)
let t1

function handleMedia() {
  doro.value = !doro.value

  // 控制音频播放/暂停
  if (doro.value) {
    // 播放音频
    if (audioEl.value) {
      audioEl.value.play().catch((e) => {
        console.log('音频播放失败:', e)
      })
    }
  } else {
    // 暂停音频
    if (audioEl.value) {
      audioEl.value.pause()
    }
  }
}

onMounted(() => {
  // 初始化音频设置
  if (audioEl.value) {
    audioEl.value.loop = true // 循环播放
    audioEl.value.volume = 0.2 // 设置音量为50%
  }

  t1 = gsap.to(doroDanceEl.value, {
    duration: 0.5,
    y: -20,
    repeat: -1,
    yoyo: true,
    ease: 'power1',
  })

  watch(doro, (newVal) => {
    if (newVal) {
      gsap.to(doroEl.value, {
        duration: 1,
        opacity: 0,
        ease: 'power1.inOut',
      })
      gsap.to(doroDanceEl.value, {
        duration: 1,
        opacity: 1,
        ease: 'power1.inOut',
      })
      t1.play()
    } else {
      gsap.to(doroEl.value, {
        duration: 1,
        opacity: 1,
        ease: 'power1.inOut',
      })
      gsap.to(doroDanceEl.value, {
        duration: 1,
        opacity: 0,
        ease: 'power1.inOut',
      })
      t1.pause()
    }
  })
})

onUnmounted(() => {
  // 清理音频
  if (audioEl.value) {
    audioEl.value.pause()
    audioEl.value.currentTime = 0
  }
  gsap.killTweensOf([doroEl.value, doroDanceEl.value])
  t1.revert()
})
</script>

<template>
  <div class="doro-container">
    <!-- 音频元素 -->
    <audio ref="audioEl" preload="auto" style="display: none">
      <source src="../../../assets/songs/spring.mp3" type="audio/mpeg" />
      您的浏览器不支持音频播放。
    </audio>

    <img
      ref="doroEl"
      src="../../../assets/img/nav-bar/doro.png"
      alt="Doro"
      @click="handleMedia"
      class="doro"
    />
    <img
      ref="doroDanceEl"
      src="../../../assets/img/nav-bar/doro-dance.png"
      alt="Doro Dance"
      @click="handleMedia"
      style="opacity: 0"
      class="doro-dance"
    />
  </div>
</template>

<style scoped>
.doro-container {
  position: relative;
  width: 40px;
  height: 40px;
}
.doro,
.doro-dance {
  position: absolute;
  left: 0;
  top: 0;
  width: 100%;
  height: 100%;
}
</style>
