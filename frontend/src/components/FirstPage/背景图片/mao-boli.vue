<script setup>
import { gsap } from 'gsap'
import { onMounted, ref,onUnmounted } from 'vue'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)
let maoAnimation = null

const introduces = ref([
  {
    title: '重返未来1999·虚构集',
    content:
      '1975年，在墨西哥城的甘地书店，三名年轻、寂寂无名的诗人创立了“本能现实主义”诗歌运动。他们扰乱“官方”诗人的朗诵会，参加青年抗争运动……“重要的不是写诗，而是过着诗人一样的生活。”\n' +
      '\n' +
      '不被理解、孤独、贫穷、失败——一种属于诗人的荣耀诞生了。\n' +
      '\n' +
      '所有诞生在战后的拉丁美洲青年都逃不过这股狂热。他们是迷失在拉丁美洲的探求者，坚信着自己的抗争可以改变这片土地，改变世界。属于一代人的理想破灭得很快。最终，诗人结束了他的流亡生活，远走欧洲。\n' +
      '\n' +
      '传奇的抗争故事仍在诗人的小说中继续着。诗人写下曾经的漂泊与流浪，写下自己在拉丁美洲大地上游荡的一生，那些诗人未能完成的寻求，为现实的暴力所折损的理想……那个荒唐的、勇敢的、荣耀的、失败的诗人形象。',
    image: new URL('/src/assets/img/mao-boli/mao-boli-picture1.jpg', import.meta.url).href,
  },
  {
    title: '重返未来1999·梁月',
    content:
      '时值腊月初七，星回日穷，一年将尽。按照节令，此时须举行祭礼、驱除疫鬼，才能行四时之气，使百物苏生。于是群臣百官聚集在宫中，羽林军沿阶而立。宫城之外，一切农人、商贾、工匠也都献上祭品，就连经过的贤者都满怀敬仰，垂手而立。\n' +
      '“侲子备，请逐疫。”\n' +
      '中黄门唱诵咒语，侲僮们齐声应和。肃然的目光中，方相氏执戈扬盾，飒沓起舞，呼险道兽威名。它们在赤发白衣的侲僮身边次第显形，一条条麻鞭摇荡起舞，驱神兽、逐恶鬼，一切如仪。\n' +
      '\n' +
      '——但这一年仍有些不同。\n' +
      '大鸿胪已宣布礼毕，但险道兽依然迟迟不肯离去。侲僮们静静等候方相氏吩咐，却等来一份意料之外的重托。\n' +
      '“方相之裔，至于余身，已绝其绪……”\n' +
      '侲僮们相视愕然，他们这才注意到，年年玄衣朱裳的方相氏，早已须发皆白。\n' +
      '身旁的强梁低低地向他咆哮。这一日，他和众位侲僮一起，各自以受托的险道兽之名改换了姓氏，立下共同卫戍黎民的誓言。',
    image: new URL('/src/assets/img/mao-boli/mao-boli-picture2.jpg', import.meta.url).href,
  },
  {
    title: '莉兹与青鸟',
    content:
      '最后那28秒的两只鸟的镜头上。如果仔细看这两只鸟，可以发现原本并肩在飞，突然左边的鸟开始左转，越飞越远，在我以为两只鸟要分道扬镳的时候，左鸟又回来了；然后右鸟开始向右飞，也是越飞越远，但很快也回来了。之后两鸟交错飞行，再也没分开过。\n' +
      '\n' +
      '也就是说，其实所谓的“不相交”、所谓的“束缚”，所谓两人之间的差异，根本不如莉兹和青鸟的差异那般巨大。只要愿意好好认清自己，认清对方，就会发现之前的差异、分歧、误会，只是因为二者面朝的方向有所区别，没有谁是谁的负担，没有谁是谁的包袱，甚至没有谁是谁的莉兹，每个人都是青鸟，每个人都实实在在地拥有着翅膀，只要心意相通（二鸟飞行的方向相同），双方本来就是可以永远并肩前进的。\n' +
      '\n' +
      '至此，电影完成了对童话《莉兹与青鸟》的超越，我京继冰菓之后，再一次扫除了原作的阴影，用更加柔和的改编温暖了每个人的心。我还能说什么呢？\n' +
      '\n' +
      '吹爆好吗！！！！！！！！！！！！！！！！',
    image: new URL('/src/assets/img/mao-boli/mao-boli-picture3.jpg', import.meta.url).href,
  },
])

const currentIntroIndex = ref(0)

const handleWheel = (e) => {
  const delta = Math.sign(e.deltaY)
  const newIndex = currentIntroIndex.value + delta

  if (newIndex >= 0 && newIndex < introduces.value.length) {
    currentIntroIndex.value = newIndex
  }
}

onMounted(() => {
  maoAnimation = gsap.timeline({
    scrollTrigger: {
      trigger: '.mao-boli-container',
      start: 'top top',
      end: '+=800 top',
      pin: true,
      pinSpacing: true,
      scrub: true,
    },
  })
  maoAnimation
    .to('.content', {
      opacity: 1,
      scale: 1,
      duration: 1,
      clipPath: 'circle(50% at center)',
      ease: 'none',
    })
    .to('.content', {
      scale: 0.6,
      duration: 1,
      ease: 'none',
    })
    .to('.content', {
      x: -400,
      duration: 1,
      ease: 'none',
    })
    .to('.introduce', {
      opacity: 1,
      duration: 1,
      ease: 'none',
    })
    .to('.mao-boli-container', {
      borderRadius: '0% 0% 20% 20%',
    })
})
onUnmounted(() => {
  maoAnimation.kill()
})
</script>

<template>
  <div>
    <div class="mao-boli-container">
      <!-- 背景层 -->
      <div
        class="blur-background"
        :style="{ 'background-image': `url(${introduces[currentIntroIndex].image})` }"
      ></div>

      <!-- 内容层 -->
      <div class="content" id="mao">
        <transition name="image-fade" mode="out-in">
          <img :key="currentIntroIndex" :src="introduces[currentIntroIndex].image" alt="内容图片" />
        </transition>
      </div>

      <!-- 独立滚动介绍区域 -->
      <div class="introduce" @wheel.passive="handleWheel" id="wheel">
        <div class="introduce-backdrop"></div>
        <div class="introduce-content">
          <transition name="fade" mode="out-in">
            <div :key="currentIntroIndex" class="intro-item">
              <h3>{{ introduces[currentIntroIndex].title }}</h3>
              <p>{{ introduces[currentIntroIndex].content }}</p>
            </div>
          </transition>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.mao-boli-container {
  position: relative;
  width: 100vw;
  height: 100vh;
  margin: 0 auto;
  overflow: hidden;
  max-width: 100%;
}

.blur-background {
  position: absolute;
  top: -20px;
  left: -20px;
  right: -20px;
  bottom: -20px;
  background-position: center;
  background-size: cover;
  filter: blur(20px);
  z-index: -1;
  transition: background-image 0.5s ease;
}

.content {
  scale: 0;
  opacity: 0;
  position: relative;
  z-index: 2;
  background: rgba(255, 255, 255, 0.1);
  width: 80%;
  height: 675px;
  border-radius: 12px;
  margin: 100px auto;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
  overflow: hidden;
}

.content:hover {
  backdrop-filter: blur(12px);
  transform: translateY(-2px);
}

.content img {
  width: 100%;
  height: 100%;
  border-radius: 12px;
  object-fit: cover;
}

/* Image transition effects */
.image-fade-enter-active,
.image-fade-leave-active {
  transition:
    opacity 0.6s ease,
    transform 0.6s ease;
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
}

.image-fade-enter-from {
  opacity: 0;
  transform: scale(1.05);
}

.image-fade-leave-to {
  opacity: 0;
  transform: scale(0.95);
}

.introduce {
  position: fixed;
  top: 50%;
  right: 15%;
  transform: translateY(-50%);
  width: 450px;
  height: 500px;
  z-index: 3;
  border-radius: 12px;
  overflow: hidden;
  cursor: grab;
  opacity: 0;
}

.introduce-backdrop {
  position: absolute;
  inset: 0;
  background: rgba(255, 255, 255, 0.25);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.3);
  border-radius: 12px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
  z-index: -1;
}

.introduce-content {
  height: 100%;
  padding: 24px;
  overflow: hidden;
}

.introduce:active {
  cursor: grabbing;
}

.fade-enter-active,
.fade-leave-active {
  transition:
    opacity 0.3s ease,
    transform 0.3s ease;
}

.fade-enter-from {
  opacity: 0;
  transform: translateY(10px);
}

.fade-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}

.intro-item h3 {
  font-size: 1.5rem;
  margin-bottom: 16px;
  color: #2c3e50;
  font-weight: 600;
}

.intro-item p {
  line-height: 1.6;
  color: rgba(44, 62, 80, 0.85);
  font-size: 1rem;
}
</style>
