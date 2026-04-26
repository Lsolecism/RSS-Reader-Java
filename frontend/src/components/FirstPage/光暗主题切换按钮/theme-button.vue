<!-- 光亮转换按钮.vue -->
<script setup>
import { ref, watchEffect, nextTick } from 'vue'
import SunMoon from './sun-moon.vue'  // 引入自定义组件

const theme = ref('Light')
const changeTheme = ref(null) // 现在指向 SunMoon 组件实例

// 处理 SunMoon 的状态变化
const handleThemeChange = (newStatus) => {
  theme.value = newStatus ? 'Dark' : 'Light'
}

watchEffect(async () => {
  const isDark = theme.value === 'Dark'
  console.log(theme.value)
  await nextTick()
  if (!changeTheme.value?.$el) return
  const rect = changeTheme.value.$el.getBoundingClientRect()
  const {x,y} = rect

  const targetRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
  )

  const transition = document.startViewTransition(async () => {
    await nextTick()
    document.documentElement.classList.toggle('Dark', isDark)
    document.documentElement.classList.toggle('dark', isDark)
  })

  await transition.ready.then(() => {
    document.documentElement.animate({
      clipPath: [
        `circle(0 at ${x}px ${y}px)`,
        `circle(${targetRadius}px at ${x}px ${y}px)`
      ]
    }, {
      duration: 1000,
      pseudoElement: `::view-transition-new(root)`
    })
  })
})
</script>

<template>
  <div class="container">
    <!-- 替换 el-switch 为 SunMoon 组件 -->
    <SunMoon
        ref="changeTheme"
        :status="theme === 'Dark'"
        @onStatus="handleThemeChange"
    />
  </div>
</template>

<style>
/* 调整容器样式 */
.container {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
}

/* 保持原有过渡样式 */
::view-transition-old(root),
::view-transition-new(root) {
  animation: none;
}

p {
  color: var(--text-color);
  font-size: 1.2rem;
}
</style>
