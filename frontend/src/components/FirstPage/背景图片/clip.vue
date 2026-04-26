<script setup>
import { onMounted, onUnmounted } from 'vue'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import GsapText from '@/components/FirstPage/文字/gsap-text.vue'

gsap.registerPlugin(ScrollTrigger)

let clipAnimation = null

// Vue 版本使用 onMounted 替代 React 的 useGSAP
onMounted(() => {
  clipAnimation = gsap.timeline({
    scrollTrigger: {
      trigger: '#clip',
      start: 'top top',
      end: '+=800 top',
      scrub: 1,
      pin: true,
      pinSpacing: true,
    },
  })
  clipAnimation.to('.mask-clip-path', {
    width: '100vw', // 改为相对父容器
    height: '100vh', // 改为相对父容器
    borderRadius: 0,
  })
})
onUnmounted(() => {
  clipAnimation.kill()
})
</script>

<template>
  <gsap-text
    title="This is a gift for class 12"
    container="#circle-item"
    choice="3"
    style="margin-bottom:10px "
  />
  <div class="clip-container" id="clip">
    <div class="clip-text-left">毋庸置疑，这是个创造的世纪。
      无数的先行者们前赴后继地扑在人类社会的各个角落，计算机、新工业、达达主义……人们恨不能将灵感的颜料倾倒在所见的每一寸土地。古物学家们同样如此，沃特金斯将好奇的目光投向那些错落有致的、无法言明的线条上，他赋予它们一个新的名字，“地脉线”。尽管应者寥寥，批评者众多，但好在，它仍算是磕磕绊绊地启程了。
      名为“文化传播”的列车将这门稚嫩的、尚在襁褓的理论送往世界的各个角落。它叩响一小撮人的俱乐部的门扉，刊发在考古与地理研究的文献与报刊上，而后又登上大学课程的教室，它有了一个更确凿的名字，理线学。
      越来越多的年轻人们为之侧目，立志投身于这一前途光明的殿堂。
      银白色头发的姑娘踌躇满志地填好了登记表，“很好，这是个全新的时代，也是属于我的时代。”</div>
    <div class="clip-text-right">这是鲜艳的八十年代。
      新鲜物件在街道上涌现，伏尔加汽车的司机摇下车窗，从小摊老板手里接过百事可乐，柜台上的小熊玩偶安静地注视着向它告别的人群。马戏团的帐篷中，节目如期上演，团员们向观众贩卖恰到好处的惊险与刺激，又在散场后以热腾腾的食物洗去少许恐惧。她被安然盛放在这枚蛋壳里，在它之外是混乱与人世的一切。
      团员们都爱在闲暇时向她讲述故事，夜校的同学们也乐于同她提起自己的见闻。神话传说和正发生的现实糅杂起来，像小熊皮毛上温暖粗糙的结块。那些话儿并非都能落到实处，却无一例外地溢满对未来的期待，让人忽视指间的冻疮、漫长的队伍、路途的奔波与疲劳。
      这里有一种理想，一种追寻更安稳生活的渴望。如果能够触及宇宙，痛苦与死亡又有什么不可战胜？
      为此，她反复踏上纤细的钢丝，期待着更高的视角。
      比那根丝线更高，比飘扬的旗帜更高。抵达足以俯瞰这颗玻璃球的地方——直到地面上的诸事物不分彼此，看起来全然一样。</div>

    <div class="mask-clip-path image-wrapper">
      <img src="../../../assets/img/clip/clip-picture1.jpg" alt="Background" class="centered-image" />
    </div>
  </div>
</template>

<style scoped>
.clip-text-left{
  top: 10%;
  left:10%;
  position: absolute;
  width: 400px;
}
.clip-text-right {
  top: 10%;
  right:10%;
  position: absolute;
  width: 400px;
}

  /* 在原有样式基础上添加 */
.clip-text-left::first-letter,
.clip-text-right::first-letter {
  /* 基础样式 */
  background: #5d9cec; /* 使用与左边文字相同的蓝色 */
  color: white;
  padding: 0.25em 0.3em;
  border-radius: 50%;
  margin-right: 0.2em;

  /* 增强效果 */
  display: inline-block;
  font-size: 1.5em;
  line-height: 1;
  vertical-align: text-top;
}

/* 调整左边文字原有 div 样式 */
.clip-text-left > div {
  display: inline; /* 使首字特效可正确应用 */
}

.clip-container {
  position: relative;
  width: 100vw;
  height: 100vh;
  margin: 0 auto;
  overflow: hidden;
  max-width: 100%;
}

/* 图片容器 */
.image-wrapper {
  position: absolute;
  left: 50%;
  top: 0;
  transform: translate(-50%);
  width: 24rem; /* 384px */
  height: 60vh;
  transform-origin: center;
  overflow: hidden;
  border-radius: 1.5rem;
}

/* 响应式调整 */
@media (min-width: 768px) {
  .image-wrapper {width: 30vw;
  }
}

/* 图片样式 */
.centered-image {
  position: absolute;
  left: 0;
  top: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  max-width: 100vw;
  max-height: 100vh;
}

/* 遮罩效果 */
.mask-clip-path {
  clip-path: polygon(0 0, 100% 0, 100% 100%, 0 100%);
}
</style>
