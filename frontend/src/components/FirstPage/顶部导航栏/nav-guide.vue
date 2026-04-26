<script setup>
import router from '@/router/index.js'

const props = defineProps({
  items: {
    type: Array,
  },
})

const handleItemClick = (index, item) => {
  console.log(`Clicked on item ${index}`)
  console.log(item)
  router.push(item.route)
}
</script>

<template>
  <div class="nav-guide">
    <a
      class="nav-link"
      v-for="(item, index) in props.items"
      :key="index"
      @click="handleItemClick(index, item)"
      >{{ item.title }}</a
    >
  </div>
</template>

<style scoped>
/* 基础链接样式 */

.nav-guide {
  display: flex;
  align-items: center;
  gap: 0.6rem;
}
.nav-link {
  position: relative;
  color: var(--link-color);
  font-size: 1rem;
  font-weight: 500;
  text-decoration: none;
  cursor: pointer;
  padding: 0.5rem 0;
  transition: color 0.3s ease;
}

/* 下划线动画 */
.nav-link::after {
  content: '';
  position: absolute;
  left: 0;
  bottom: 0;
  width: 0;
  height: 2px;
  background: var(--primary-color);
  transition: width 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

/* 悬停效果 */
.nav-link:hover {
  color: var(--primary-color);
}

.nav-link:hover::after {
  width: 100%;
}
</style>
