<script setup>
import { Promotion } from '@element-plus/icons-vue'
import ThemeButton from '@/components/FirstPage/光暗主题切换按钮/theme-button.vue'
import Doro from '@/components/FirstPage/顶部导航栏/doro.vue'
import ButtonMe from '@/components/FirstPage/顶部导航栏/button-me.vue'
import NavGuide from '@/components/FirstPage/顶部导航栏/nav-guide.vue'
import { ref, watch, computed, onMounted } from 'vue'
import { useThrottleFn, useWindowScroll } from '@vueuse/core'
import { useUserStore } from '@/stores/useUserStore.js'

// 添加 emit
const emit = defineEmits(['login'])
const defaultAvatar = '/public/favicon.ico' // 默认图标路径
const avatarUrl = ref(defaultAvatar)
const userStore = useUserStore()
// 处理登录点击
const handleLogin = () => {
  emit('login')
}
const items = ref([
  { title: '主页', route: '/' },
  { title: '哔哩哔哩', route: 'bilibili' },
  { title: '聊天', route: 'chat' },
  { title: '关于', route: 'about' },
  { title: '分享', route: 'share' },
  { title: 'RSS阅读器', route: { name: 'RSS' } },
  { title: '漂流瓶', route: 'piaoliuBottle' },
])
const isNavVisible = ref(true)
const navContainer = ref(null)
const lastScrollY = ref(0)
const { y: currentScrollY } = useWindowScroll()

const handleScroll = useThrottleFn(() => {
  if (currentScrollY.value === 0) {
    // 在页面顶部：显示导航栏
    isNavVisible.value = true
    navContainer.value?.classList.remove('floating-nav')
  } else if (currentScrollY.value > lastScrollY.value) {
    // 向下滚动：隐藏导航栏
    isNavVisible.value = false
    navContainer.value?.classList.add('floating-nav')
  } else {
    // 向上滚动：显示导航栏
    isNavVisible.value = true
    navContainer.value?.classList.remove('floating-nav')
  }
  // 更新最后滚动位置
  lastScrollY.value = currentScrollY.value
}, 100)
watch(currentScrollY, handleScroll)
watch(
  () => userStore.userId,
  (newVal) => {
    avatarUrl.value = newVal
      ? `http://127.0.0.1:5000/api/avatar/${newVal}`
      : defaultAvatar
  },
  { immediate: true } // 立即执行一次
)
const handleAvatarError = () => {
  avatarUrl.value = defaultAvatar
  console.error('头像加载失败，使用默认图片')
}
const haveLogin = computed(() => {
  // 检查localStorage中是否有token和userId
  const token = localStorage.getItem('token');
  const userId = useUserStore().userId;
  return !(token && userId);
})

// 在组件挂载时检查用户状态
onMounted(() => {
  const token = localStorage.getItem('token');
  const userId = localStorage.getItem('userId');
  
  if (token && userId) {
    // 如果localStorage中有token和userId，更新用户信息
    userStore.setUserInfo({
      userId: userId,
      userName: localStorage.getItem('userName') || '',
      email: localStorage.getItem('email') || ''
    });
  }
})

</script>

<template>
  <header class="header">
    <nav class="nav" id="nav" ref="navContainer">
      <!--      logo+登录按钮-->
      <div>
        <img
          :src="avatarUrl"
          id="head-touxiang"
          @error="handleAvatarError"
          alt="logo"
          style="width: 50px; height: 50px; border-radius: 50px" />
        <button-me v-if="haveLogin" text="Login" :icon="Promotion" @click="handleLogin" />
        <div v-else> {{userStore.userName}}</div>
      </div>
      <!--      导航+音频播放+光亮切换-->
      <div>
        <nav-guide :items="items" />
        <theme-button />
        <doro />
      </div>
    </nav>
  </header>
</template>

<style scoped>
.nav {
  transition:
    transform 0.3s ease,
    opacity 0.3s ease;
  transform: translateY(0);
  opacity: 1;
  z-index: 1000;
}

.floating-nav {
  transform: translateY(-100%);
  opacity: 0;
  pointer-events: none; /* 添加这行 */
}
/* 导航容器 */
.nav {
  display: flex;
  justify-content: space-between; /* 两端对齐 */
  align-items: center; /* 垂直居中 */
  padding: 0 2rem; /* 左右留白 */
  height: 70px; /* 固定高度 */
  border-radius: 30px;
  margin: 5px;
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
}

/* 左右两侧容器公共样式 */
.nav > div {
  display: flex;
  align-items: center;
  gap: 1.5rem; /* 元素间距 */
  height: 100%; /* 继承父级高度 */
}

/* 左侧logo区域 */
.nav > div:first-child {
  min-width: 180px; /* 最小宽度防止挤压 */
}

/* 右侧功能区域 */
.nav > div:last-child {
  position: relative;
  padding-right: 1rem;
}

/* 响应式处理 */
@media (max-width: 768px) {
  .nav {
    padding: 0 1rem;
    height: 60px;
  }

  .nav > div {
    gap: 1rem;
  }
}
</style>
