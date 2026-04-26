import { createRouter, createWebHistory } from 'vue-router'
import FirstView from '../views/FirstView.vue'
import {useUserStore} from "@/stores/useUserStore.js";
import RSSShowView from "@/views/SecondView/RSS/RSSShowView.vue";
import RSSView from "@/views/SecondView/RSS/RSSView.vue";
import AdminView from "@/views/AdminView.vue";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
// { title: '主页', route: '/' },
// { title: '哔哩哔哩', route: 'bilibili' },
// { title: '聊天', route: 'chat' },
// { title: '关于', route: 'about' },
// { title: '分享', route: 'share' },
// { title: 'RSS阅读器', route: { name: 'RSS' } },
// { title: '漂流瓶', route: 'piaoliuBottle' },
// ])
  routes: [
    {
      path: '/',
      name: 'home',
      component: FirstView,
      meta:{requiresAuth:false}
    },
     {
      path: '/bilibili',
      name: 'bilibili',
      component: () => import('@/views/Game404.vue'),
      meta:{requiresAuth:true}
    },
    {
      path: '/chat',
      name: 'chat',
      component: () => import('@/views/Game404.vue'),
      meta:{requiresAuth:true}
    },
    {
      path: '/about',
      name: 'about',
      component: () => import('@/views/Game404.vue'),
      meta:{requiresAuth:true}
    },
     {
      path: '/share',
      name: 'share',
      component: () => import('@/views/Game404.vue'),
      meta:{requiresAuth:true}
    },
     {
        path: '/piaoliuBottle',
       name: 'piaoliuBottle',
       component: () => import('@/views/Game404.vue'),
       meta:{requiresAuth:true}
     },
    {
      path: '/:pathMatch(.*)*', // 捕获所有未匹配的路由
      name: 'NotFound',
      component: () => import('@/views/Game404.vue'),
    },
    {
      path: '/RSS/Show',
      name: 'RSSShow',
      component: RSSShowView,
      meta:{ requiresAuth: true}
    },
    {
      path: '/RSS',
      name: 'RSS',
      component:RSSView,
      meta:{ requiresAuth: true}
    },
    {
      path: '/admin',
      name: 'admin',
      component:AdminView,
      meta:{ requiresAuth: true}
    }
  ],
})
router.beforeEach(async (to) => {
  const userStore = useUserStore()
  console.log('用户信息:', userStore.email)
  // 确保从store获取最新状态
  const isAuthenticated = !!userStore.email // 建议使用嵌套对象存储用户信息

  // 调试输出
  console.log('当前路由需要认证:', to.meta.requiresAuth)
  console.log('用户是否认证:', isAuthenticated)

  if (to.meta.requiresAuth && !isAuthenticated) {
    // 添加提示
    ElNotification.warning({
      title: '提示',
      message: '请先登录',
    })
    return {
      name: 'home',
      query: { redirect: to.fullPath },
      // 添加replace防止回退死循环
      replace: true
    }
  }
  return true
})
export default router
