<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import { gsap } from 'gsap'

const iconsContainer = ref(null)

const icons = ref([
  { src: 'src/assets/img/circle-item/bilibili.ico', alt: 'Bilibili', jump: 'bilibili' },
  { src: 'src/assets/img/circle-item/chat.jpg', alt: 'Chat', jump: 'chat' },
  { src: 'src/assets/img/circle-item/about.jpg', alt: 'About', jump: 'about' },
  { src: 'src/assets/img/circle-item/RSSlogo.png', alt: 'Rss', jump: 'rss' },
  { src: 'src/assets/img/circle-item/sharezoom.png', alt: 'Sharezoom', jump: 'sharezoom' },
  { src: 'src/assets/img/circle-item/piaoliuBottle.png', alt: 'Piaoliubottle', jump: 'piaoliubottle' },
])
const count = ref(0)
const handleIconHover = (icon, event) => {
  tween.pause()
  gsap.to(event.currentTarget, {
    scale: 1.2,
    duration: 0.3,
    overwrite: true,
  })
  count.value += 1
  if (count.value >= 6){
    console.log('6个图标已全部点击')
    gsap.to('#omen1', {
      opacity: 1,
      duration: 0.5,
      ease: 'power1.inOut',
    })
    gsap.to('#omen2', {
      opacity: 0,
      duration: 0.2,
      ease: 'power1.inOut',
    })
  }
  console.log(count.value)
  console.log(icon.alt)
  const box = document.getElementById(icon.alt)
  gsap.fromTo(
    box,
    {
      opacity: 0,
      scale: 0.2,
      rotate: -8,
      y: 20,
    },
    {
      opacity: 1,
      scale: 1,
      rotate: 0,
      y: 0,
      duration: 0.5,
      ease: 'elastic.out(1, 0.5)',
      overwrite: true,
      onComplete: () => {
        // 装饰元素动画
        const decoration = box.querySelector('.decoration')
        if (decoration) {
          gsap.to(decoration, {
            rotate: '360deg',
            duration: 10,
            repeat: -1,
            ease: 'linear',
          })

          // 图标微动画
          const boxIcon = box.querySelector('.box-icon')
          if (boxIcon) {
            gsap.to(boxIcon, {
              y: -3,
              duration: 1.5,
              repeat: -1,
              yoyo: true,
              ease: 'power1.inOut',
            })
          }
        }
      },
    },
  )
}

const handleIconLeave = (event) => {
  tween.resume()
  gsap.to(event.currentTarget, {
    scale: 1,
    duration: 0.3,
    overwrite: true,
  })
}

defineExpose({
  handleIconHover,
  handleIconLeave,
})

const handleIconClick = (index) => {
  const iconName = icons.value[index].jump.toLowerCase()
  const targetElement = document.getElementById(`${iconName}`)
  if (targetElement) {
    targetElement.scrollIntoView({ behavior: 'smooth' })
  }
}

let tween

const updateIconsAndLines = () => {
  const iconElements = iconsContainer.value.querySelectorAll('.icon')
  const numIcons = iconElements.length
  const angleStep = 360 / numIcons

  // 设置每个图标的位置和旋转
  iconElements.forEach((icon, index) => {
    const angleRad = (index * angleStep * Math.PI) / 180
    const radius = 200

    gsap.set(icon, {
      x: Math.cos(angleRad) * radius,
      y: Math.sin(angleRad) * radius,
      rotation: angleStep * index + 90,
      transformOrigin: 'center',
      cursor: 'pointer',
    })
  })

  // 设置盒子初始状态
  document.querySelectorAll('.box').forEach((box) => {
    gsap.set(box, {
      scale: 0.2,
      opacity: 0,
      rotate: -5,
    })
  })

  // 容器旋转动画
  if (tween) tween.kill()

  tween = gsap.to(iconsContainer.value, {
    duration: 10,
    rotation: 360,
    repeat: -1,
    ease: 'linear',
  })
}

onMounted(() => {
  if (iconsContainer.value) {
    updateIconsAndLines()
    // 添加窗口大小改变事件监听器
    window.addEventListener('resize', updateIconsAndLines)
  }
})

onUnmounted(() => {
  // 1. 清理主旋转动画
  tween?.kill()
  // 2. 清理所有图标悬停动画
  gsap.killTweensOf('.icon')
  gsap.killTweensOf('.box-icon')
  gsap.killTweensOf('.decoration')
  // 4. 清理事件监听器
  window.removeEventListener('resize', updateIconsAndLines)
  // 5. 清理 DOM 引用
  iconsContainer.value = null
  // 6. 重置计数器
  count.value = 0
  // 7. 清理小人动画
  gsap.killTweensOf('#omen1, #omen2')
})
</script>

<template>
  <div class="container" >
    <div id="Bilibili" class="box box1">
      <div class="icon-wrapper">
        <span class="box-icon">B</span>
      </div>
      <h3>二次元</h3>
      <p>点击进入二次元的集散地！悄悄说几句：还没完成</p>
      <div class="decoration"></div>
      <div class="texture-overlay"></div>
    </div>

    <div id="Chat" class="box box2">
      <div class="icon-wrapper">
        <span class="box-icon">💬</span>
      </div>
      <h3>友人·A</h3>
      <p>可以开始和同学们聊天啦！不过还不能视频QAQ</p>
      <div class="decoration"></div>
      <div class="texture-overlay"></div>
    </div>

    <div id="About" class="box box3">
      <div class="icon-wrapper">
        <span class="box-icon">👤</span>
      </div>
      <h3>关于</h3>
      <p>可以了解一下我和我可爱的舍友们，尤其是伟大的神ljc</p>
      <div class="decoration"></div>
      <div class="texture-overlay"></div>
    </div>

    <div id="Sharezoom" class="box box4">
      <div class="icon-wrapper">
        <span class="box-icon">🔍</span>
      </div>
      <h3>分享室</h3>
      <p>类似朋友圈的玩意，但是还没有想好该怎么做~</p>
      <div class="decoration"></div>
      <div class="texture-overlay"></div>
    </div>

    <div id="Rss" class="box box5">
      <div class="icon-wrapper">
        <span class="box-icon">📡</span>
      </div>
      <h3>RSS阅读器</h3>
      <p>订阅你自己的RSS吧！了解RSS从此刻开始</p>
      <div class="decoration"></div>
      <div class="texture-overlay"></div>
    </div>

    <div id="Piaoliubottle" class="box box6">
      <div class="icon-wrapper">
        <span class="box-icon">🍶</span>
      </div>
      <h3>漂流瓶</h3>
      <p>偶尔也会捡到有趣的瓶子，随便看看吧🤭</p>
      <div class="decoration"></div>
      <div class="texture-overlay"></div>
    </div>

    <!-- 可爱的小人 -->
    <div class="cute-character">
      <img src="../../../assets/img/circle-item/omen2.jpeg" alt="" id="omen2"/>
      <img src="../../../assets/img/circle-item/omen1.jpeg" alt="" id="omen1"/>
    </div>

    <div ref="iconsContainer" class="icons-container">
      <img
        v-for="(icon, index) in icons"
        :key="index"
        :src="icon.src"
        :alt="icon.alt"
        class="icon"
        @click="handleIconClick(index)"
        @mouseenter="(event) => handleIconHover(icon, event)"
        @mouseleave="handleIconLeave"
      />
    </div>
  </div>
</template>

<style scoped>
.container {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  position: relative;
  overflow: hidden;
}

.box {
  position: absolute;
  padding: 30px 25px;
  opacity: 0;
  width: 320px;
  color: white;
  font-weight: 500;
  text-align: center;
  transform-origin: center;
  /* 涂鸦风格 */
  border-radius: 255px 15px 225px 15px/15px 225px 15px 255px;
  border: 4px solid;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
  background-size: 100% 100%;
  transform: scale(0.2);
  /* 手绘效果 */
  background-image:
    url('data:image/svg+xml;utf8,<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><path fill="white" fill-opacity="0.05" d="M30,20 Q60,5 80,20 T90,50 T80,80 Q40,95 20,80 Q5,65 10,50 T30,20 Z" /></svg>'),
    url('data:image/svg+xml;utf8,<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><path fill="white" fill-opacity="0.03" d="M10,30 Q30,5 50,15 T90,30 T80,70 Q60,95 30,85 Q10,75 10,50 T10,30 Z" /></svg>');
  background-position: center, center;
  overflow: hidden;
}

/* 其他样式保持不变 */
.icon-wrapper {
  margin-bottom: 15px;
  position: relative;
}

.box-icon {
  display: inline-block;
  font-size: 2.5rem;
  margin-bottom: 5px;
  filter: drop-shadow(2px 2px 3px rgba(0, 0, 0, 0.2));
  transition: transform 0.3s ease;
}

.box-icon::after {
  content: '';
  position: absolute;
  width: 20px;
  height: 2px;
  background-color: rgba(255, 255, 255, 0.5);
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  border-radius: 2px;
}

.decoration {
  position: absolute;
  right: 15px;
  bottom: 15px;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background-color: rgba(255, 255, 255, 0.15);
  opacity: 0.6;
  transform-origin: center;
}

.decoration::before {
  content: '';
  position: absolute;
  top: -10px;
  left: -10px;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background-color: rgba(255, 255, 255, 0.2);
}

.decoration::after {
  content: '';
  position: absolute;
  bottom: 5px;
  right: -15px;
  width: 15px;
  height: 15px;
  border-radius: 50%;
  background-color: rgba(255, 255, 255, 0.15);
}

.box h3 {
  margin-top: 0;
  font-size: 1.8rem;
  letter-spacing: 1px;
  margin-bottom: 15px;
  font-family: 'Comic Sans MS', cursive, sans-serif;
  text-shadow: 1px 1px 3px rgba(0, 0, 0, 0.3);
}

.box p {
  margin-bottom: 0;
  font-size: 1.1rem;
  line-height: 1.5;
  opacity: 0.9;
  font-family: 'Comic Sans MS', cursive, sans-serif;
}

.box::after {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: url('data:image/svg+xml;utf8,<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg"><filter id="noiseFilter"><feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch"/><feColorMatrix type="matrix" values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 0.5 0"/></filter><rect width="100%" height="100%" filter="url(%23noiseFilter)"/></svg>');
  opacity: 0.1;
  mix-blend-mode: overlay;
  pointer-events: none;
  z-index: 1;
}

.box::before {
  content: '';
  position: absolute;
  top: -8px;
  left: -8px;
  right: -8px;
  bottom: -8px;
  z-index: -1;
  border-radius: inherit;
  opacity: 0.3;
  filter: blur(12px);
}

/* 删除连接线相关样式 */
.box:hover {
  transform: translateY(-5px) scale(1.02);
  box-shadow: 0 15px 35px rgba(0, 0, 0, 0.25);
  transition:
    transform 0.3s ease,
    box-shadow 0.3s ease;
}

/* 添加纹理效果 */
.box1 .texture-overlay,
.box2 .texture-overlay,
.box3 .texture-overlay,
.box4 .texture-overlay,
.box5 .texture-overlay,
.box6 .texture-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  mix-blend-mode: overlay;
  pointer-events: none;
  z-index: 2;
}

.box1 .texture-overlay {
  background:
    radial-gradient(circle at 20% 30%, rgba(255, 255, 255, 0.2) 0%, transparent 15%),
    radial-gradient(circle at 80% 70%, rgba(255, 255, 255, 0.2) 0%, transparent 15%);
}

.box2 .texture-overlay {
  background-image: linear-gradient(0deg, rgba(255, 255, 255, 0.1) 1px, transparent 1px);
  background-size: 100% 10px;
}

.box3 .texture-overlay {
  background:
    linear-gradient(135deg, rgba(255, 255, 255, 0.1) 25%, transparent 25%),
    linear-gradient(225deg, rgba(255, 255, 255, 0.1) 25%, transparent 25%);
  background-size: 20px 20px;
}

.box4 .texture-overlay {
  background-image:
    radial-gradient(circle at 30% 20%, rgba(255, 255, 255, 0.2) 0%, transparent 8%),
    radial-gradient(circle at 70% 50%, rgba(255, 255, 255, 0.15) 0%, transparent 8%),
    radial-gradient(circle at 40% 70%, rgba(255, 255, 255, 0.15) 0%, transparent 8%);
}

.box6 .texture-overlay {
  background:
    radial-gradient(circle at 30% 30%, rgba(255, 255, 255, 0.2) 0%, transparent 10%),
    radial-gradient(circle at 70% 70%, rgba(255, 255, 255, 0.2) 0%, transparent 10%);
}

/* 单独定位和样式 */
.box1 {
  top: 8%;
  left: 5%;
  background: linear-gradient(45deg, #ff6b6b, #ff8e8e, #ff5252);
  background-size: 600% 600%;
  animation: gradientShift 15s ease infinite;
  border-color: #ff5252;
  transform-origin: bottom right;
}

.box1::before {
  background: #ff5252;
}

.box1 .box-icon {
  background-color: rgba(255, 255, 255, 0.2);
  padding: 5px 15px;
  border-radius: 10px;
  font-size: 2.2rem;
  font-weight: bold;
  color: white;
  transform: rotate(-5deg);
  text-shadow: 2px 2px 0 #ff5252;
}

.box2 {
  top: 38%;
  left: 4%;
  background: linear-gradient(45deg, #4a89dc, #5d9cec, #3d78c3);
  background-size: 600% 600%;
  animation: gradientShift 18s ease infinite;
  border-color: #3d78c3;
  transform-origin: right center;
}

.box2::before {
  background: #3d78c3;
}

.box3 {
  top: 68%;
  left: 5%;
  background:
    radial-gradient(circle at top left, rgba(172, 146, 236, 0.8), transparent 80%),
    radial-gradient(circle at bottom right, rgba(118, 82, 209, 0.8), transparent 80%), #967adc;
  border-color: #7652d1;
  transform-origin: top right;
}

.box3::before {
  background: #7652d1;
}

.box4 {
  top: 8%;
  right: 5%;
  background:
    linear-gradient(135deg, transparent 20px, #48cfad 20px),
    radial-gradient(circle at bottom right, #37bc9b, transparent 70%);
  background-blend-mode: multiply;
  border-color: #2aa389;
  transform-origin: bottom left;
}

.box4::before {
  background: #2aa389;
}

.box5 {
  top: 38%;
  right: 4%;
  background-image:
    linear-gradient(
      45deg,
      #ffce54 25%,
      transparent 25%,
      transparent 50%,
      #ffce54 50%,
      #ffce54 75%,
      transparent 75%,
      transparent
    ),
    linear-gradient(
      -45deg,
      #f6bb42 25%,
      transparent 25%,
      transparent 50%,
      #f6bb42 50%,
      #f6bb42 75%,
      transparent 75%,
      transparent
    );
  background-size:
    60px 60px,
    60px 60px;
  background-color: #ffce54;
  background-blend-mode: soft-light;
  border-color: #e8a400;
  transform-origin: left center;
  animation: patternShift 30s linear infinite;
}

.box5::before {
  background: #e8a400;
}

.box6 {
  top: 68%;
  right: 5%;
  background:
    linear-gradient(to right, #ec87c0, #d770ad),
    repeating-linear-gradient(45deg, #ec87c0, #ec87c0 10px, #d770ad 10px, #d770ad 20px);
  background-blend-mode: multiply;
  border-color: #c44a93;
  transform-origin: top left;
}

.box6::before {
  background: #c44a93;
}

@keyframes gradientShift {
  0% {
    background-position: 0 50%;
  }
  50% {
    background-position: 100% 50%;
  }
  100% {
    background-position: 0 50%;
  }
}

@keyframes patternShift {
  0% {
    background-position:
      0 0,
      0 0;
  }
  100% {
    background-position:
      100px 100px,
      100px 100px;
  }
}

.icons-container {
  position: relative;
  width: 300px;
  height: 300px;
  transform-origin: center center;
}

.icon {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 100px;
  height: 100px;
  transform: translate(-50%, -50%);
  transition:
    filter 0.3s ease,
    transform 0.3s ease;
  cursor: pointer;
}
.cute-character {
  width: 150px;
  height: 150px;
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%); /* 新增这行 */
  z-index: 10; /* 确保在图标层之上 */
}
.cute-character  img {
  position: absolute;
}

#omen1{
  opacity: 0;
}

</style>
