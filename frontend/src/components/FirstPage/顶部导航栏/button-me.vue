<script setup>
const props = defineProps({
  text: {
    type: String,
  },
  icon: {
    type: Object, // 接收组件对象
  },
})

// 添加 emit
const emit = defineEmits(['click'])

// 处理点击
const handleClick = () => {
  emit('click')
}
</script>

<template>
  <button class="custom-button" @click="handleClick">
    <el-icon class="button-icon">
      <component :is="props.icon" />
    </el-icon>
    <div class="text-container">
      <span class="button-text">{{ props.text }}</span>
      <span class="button-text">{{ props.text }}</span>
    </div>
  </button>
</template>

<style scoped>
.custom-button {
  /* 布局 */
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 12px 12px;
  overflow: hidden;
  height: 40px;
  /* 形状 */
  border-radius: 20px;
  cursor: pointer;
  border: 2px solid var(--primary-color);
  background-color: var(--background-color);
  /* 过渡效果 */
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);

  /* 阴影 */
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);

  /* 文字 */
  font-weight: 600;
  letter-spacing: 1px;
}
.text-container {
  display: flex;
  flex-direction: column;
  width: 50px;
}
.button-text {
  color: var(--text-color);
  transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  display: block;
  line-height: 1.2;
}
.button-text:nth-child(1) {
  transform: translateY(50%);
}
.button-text:nth-child(2) {
  transform: translateY(-250%);
}
/* 添加hover效果 */
.custom-button:hover .button-text:nth-child(1) {
  transform: translateY(200%);
}

.custom-button:hover .button-text:nth-child(2) {
  transform: translateY(-50%);
}
.button-icon {
  color: var(--primary-color);
  font-size: 1.2em;
  transition: transform 0.2s ease;
}

/* 悬停效果 */
.custom-button:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(var(--primary-color));
}

.custom-button:hover .button-icon {
  transform: rotate(-15deg);
}

/* 点击效果 */
.custom-button:active {
  transform: translateY(0);
  box-shadow: 0 2px 6px rgba(var(--primary-color));
}
/* 暗黑模式适配 */
html.Dark .custom-button {
  border: 2px solid var(--primary-color);
  background-color: var(--background-color);
}
</style>
