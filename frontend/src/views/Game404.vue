<script setup lang="ts">

</script>

<template>
  <div class="game-wrapper">
    <div class="game-title">
      暂未开发，敬请期待！😀
      先玩一会小游戏叭🤭
    </div>
    <div class="game-container">
      <iframe
          src="/webgl-404/index.html"
          width="100%"
          height="100%"
          style="border: none;"
      ></iframe>
    </div>
  </div>
</template>

<style scoped>
.game-wrapper {
  display: flex;
  flex-direction: column;
  align-items: center;
  min-height: 100vh;
}

.game-title {
  font-size: 24px;
  text-align: center;
  padding: 20px;
  margin-top: 30px;
  font-family: 'Arial', sans-serif;
  line-height: 1.6;
}

.game-container {
  width: 98vw;
  height: calc(100vh - 120px);
  overflow: hidden;
}
</style>