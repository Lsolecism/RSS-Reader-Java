<script setup>
import { RouterView, useRoute } from 'vue-router'
import StarBackground from '@/components/FirstPage/背景图片/star-background.vue'
import NavMe from '@/components/FirstPage/顶部导航栏/nav-me.vue'
import NewLoginRegister from '@/components/FirstPage/登录注册/new-login-register.vue'
import BottomBar from '@/components/FirstPage/底部栏/bottom-bar.vue'
import { ref, computed } from 'vue'

const route = useRoute()

// 控制登录框显示
const showLogin = ref(false)

// 计算是否显示导航和登录组件
const showNavAndLogin = computed(() => {
  return route.name !== 'admin'
})

// 打开登录框
const openLogin = () => {
  showLogin.value = true
}

// 关闭登录框
const closeLogin = () => {
  showLogin.value = false
}
</script>

<template>
  <nav-me v-if="showNavAndLogin" @login="openLogin" />
  <RouterView />
  <star-background />
  <new-login-register v-if="showNavAndLogin" :visible="showLogin" @close="closeLogin" />
  <bottom-bar/>
</template>

<style scoped></style>
