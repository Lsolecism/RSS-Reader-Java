<script setup>
import { gsap } from 'gsap'
import { SplitText } from 'gsap/SplitText'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { onMounted, ref, onUnmounted } from 'vue'

// 添加模板引用
const textRef = ref(null)

const props = defineProps({
  title: {
    type: String,
    required: true,
  },
  container: {
    type: String,
    default: '',
  },
  choice: {
    type: String,
    default: '',
  },
})

//
gsap.registerPlugin(SplitText)
gsap.registerPlugin(ScrollTrigger)
//
//
let split
let animation1 = null
let animation2 = null
let animation3 = null
onMounted(() => {
  // 使用模板引用而不是类选择器
  split = SplitText.create(textRef.value, { type: 'chars,words,lines' })
  if (props.choice === '1') {
    animation1 = gsap.from(split.chars, {
      x: 150,
      opacity: 0,
      duration: 0.7,
      ease: 'power4',
      stagger: 0.04,
      scrollTrigger: {
        trigger: props.container,
        start: 'bottom 50%',
        end: '+=100',
        toggleActions: 'play none none reverse',
        scrub: 1,
      },
    })
  }
  if (props.choice === '2') {
    animation2 = gsap.from(split.words, {
      y: -100,
      opacity: 0,
      rotation: 'random(-80, 80)',
      duration: 0.7,
      ease: 'back',
      stagger: 0.15,
      scrollTrigger: {
        trigger: props.container,
        start: 'bottom 50%',
        end: '+=100',
        toggleActions: 'play none none reverse',
        scrub: 1,
      },
    })
  }
  if (props.choice === '3') {
    animation3 = gsap.from(split.lines, {
      rotationX: -100,
      transformOrigin: '50% 50% -160px',
      opacity: 0,
      duration: 0.8,
      ease: 'power3',
      stagger: 0.25,
      scrollTrigger: {
        trigger: props.container,
        start: 'bottom 70%',
        end: '+=100',
        toggleActions: 'play none none reverse',
        scrub: 1,
      },
    })
  }
})

// 添加清理函数
onUnmounted(() => {
  // 清理 SplitText 实例
  if (split) {
    split.revert()
  }

  // 清理动画实例
  if (animation1) animation1.kill()
  if (animation2) animation2.kill()
  if (animation3) animation3.kill()

  // 清理所有 ScrollTrigger 实例
  ScrollTrigger.refresh()
})
</script>

<template>
  <div class="container">
    <div class="text-gsap" ref="textRef">
      {{ props.title }}
    </div>
  </div>
</template>

<style scoped>
.text-gsap {
  color: var(--text-color);
  font-size: clamp(2rem, 12rem, 5vw);
  line-height: 1.2;
  box-sizing: border-box;
  width: 100%;
  text-align: center;
  perspective: 500px;
}
.container {
  position: relative;
  width: 90vw;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-evenly;
  border-radius: 9px;
  left: 5%;
}
</style>
