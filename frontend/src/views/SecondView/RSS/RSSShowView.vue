<script setup>
import { ref, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import router from "@/router/index.js";
import { useCategoryStore } from '@/stores/useCategoryStore.js';
import { ArrowLeft } from '@element-plus/icons-vue'

const route = useRoute();
const categoryStore = useCategoryStore();
const RssId = parseInt(route.query.rssItemId);
const HtmlContent = ref('');

onMounted(() => {
  // 从store中查找对应的文章
  const article = categoryStore.fullCategories.flatMap(cat => cat.Items)
    .find(item => item.rssItemId === RssId);

  console.log('Found article:', article);

  if (article) {
    HtmlContent.value = `<h1>${article.title}</h1>`
      + `<div style="font-size: 20px">by:${article.author}——published:${article.pubDate}</div>
        <div style="font-size: 20px">${article.description}</div>
        <a style="font-size: 20px" href="${article.link}" target="_blank">原文链接</a>`
      + article.contents;
  } else {
    console.log('Article not found for ID:', RssId);
    console.log('Available articles:', categoryStore.fullCategories.flatMap(cat => cat.Items));
  }
});

const handleGoBack = () => {
  router.back();
};
</script>

<template>
  <div class="show-container">
    <div class="content-wrapper">
      <div v-html="HtmlContent"></div>
      <div class="back-section">
        <el-button
            type="primary"
            class="back-btn"
            @click="handleGoBack"
        >
          <el-icon class="mr-1"><ArrowLeft /></el-icon>
          返回
        </el-button>
      </div>
    </div>
  </div>
</template>


<style scoped>
/* 添加全局样式（因为 v-html 内容不受 scoped 限制） */
.show-container :deep(.content-wrapper) {
  max-width: 1200px;
  margin: 0 auto;
  line-height: 1.8;
  font-size: 16px;
  color: var(--text-color);
  background-color: var(--background-color);
}

.show-container :deep(h1) {
  font-size: 40px;
  margin: 30px 0 15px;
  padding-bottom: 8px;
  border-bottom: 2px solid var(--primary-color);
  color: var(--text-color);
}

/* 标题美化 */
.show-container :deep(h2) {
  font-size: 35px;
  margin: 30px 0 15px;
  padding-bottom: 8px;
  border-bottom: 2px solid var(--primary-color);
  color: var(--text-color);
}

.show-container :deep(h3) {
  font-size: 20px;
  margin: 25px 0 12px;
  color: var(--text-color);
}

/* 图片美化 */
.show-container :deep(img) {
  max-width: 100%;
  height: auto;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
  margin: 15px auto;
  display: block;
}

/* 段落美化 */
.show-container :deep(p) {
  margin: 12px 0;
  font-size: 20px;
  text-align: justify;
  color: var(--text-color);
}

/* 链接美化 */
.show-container :deep(a) {
  color: var(--link-color);
  text-decoration: none;
  border-bottom: 1px solid transparent;
  transition: all 0.3s;
}

.show-container :deep(a:hover) {
  opacity: 0.8;
  border-bottom-color: currentColor;
}

/* 列表美化 */
.show-container :deep(ul) {
  padding-left: 2em;
  margin: 15px 0;
}

.show-container :deep(li) {
  margin: 8px 0;
  position: relative;
  color: var(--text-color);
}

.show-container :deep(li::before) {
  content: "•";
  color: var(--primary-color);
  position: absolute;
  left: -1em;
}

/* 代码块美化（如果包含代码） */
.show-container :deep(pre) {
  background: var(--background-color);
  padding: 15px;
  border-radius: 8px;
  overflow-x: auto;
  margin: 15px 0;
  border: 1px solid var(--border);
}

/* 响应式优化 */
@media (max-width: 768px) {
  .show-container :deep(.content-wrapper) {
    padding: 15px;
    font-size: 14px;
  }

  .show-container :deep(h2) {
    font-size: 20px;
  }

  .show-container :deep(h3) {
    font-size: 18px;
  }
}

.back-section {
  margin: 40px 0 20px;
  text-align: center;
}

.back-btn {
  padding: 12px 24px;
  font-size: 16px;
}

.content-wrapper {
  padding: 20px;
  border: 1px solid var(--border);
  border-radius: 4px;
  background: var(--background-color);
}
</style>