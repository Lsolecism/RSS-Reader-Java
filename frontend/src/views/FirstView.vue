<script setup>
import CircleItem from '@/components/FirstPage/圆圈跳转/circle-item.vue'
import Clip from '@/components/FirstPage/背景图片/clip.vue'
import NavMe from '@/components/FirstPage/顶部导航栏/nav-me.vue'
import MaoBoli from '@/components/FirstPage/背景图片/mao-boli.vue'
import BottomBar from '@/components/FirstPage/底部栏/bottom-bar.vue'
import VideoPlay from '@/components/FirstPage/视屏播放/video-play.vue'
import CardArea from '@/components/FirstPage/卡片/card-area.vue'

</script>

<template>
  <video-play />
  <circle-item id="circle-item" />
  <clip />
  <mao-boli />
  <card-area />
</template>

<style></style>
