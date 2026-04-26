<script setup>
import RssCard from '@/components/SecondPage/RSS/rss-card.vue'
import RssSideBar from '@/components/SecondPage/RSS/rss-side-bar.vue'
import RssHeader from '@/components/SecondPage/RSS/rss-header.vue'
import RssAddWindow from '@/components/SecondPage/RSS/小窗/rss-add-window.vue'
import { ref, onMounted, computed } from 'vue'
import { useCategoryStore } from '@/stores/useCategoryStore.js'
import { Plus, View } from '@element-plus/icons-vue'
import { useUserStore } from '@/stores/useUserStore.js'
import { ElNotification } from 'element-plus'
import { getFirstImage } from '@/utils/getFirstImage.js'

const categoryStore = useCategoryStore()
const showAddRssWindow = ref(false)
const activeCategoryId = ref('all')
const currentPage = ref(1)
const itemsPerPage = 6
const displayMode = ref('all') // 'all', 'liked', 'read', 'unread'
const searchQuery = ref('') // 添加搜索查询状态

// 根据显示模式和搜索条件过滤卡片
const filteredCards = computed(() => {
  let cards = categoryStore.fullCategories.flatMap((cat) => cat.Items)

  // 先按显示模式过滤
  switch (displayMode.value) {
    case 'liked':
      cards = cards.filter((card) => card.liked)
      break
    case 'read':
      cards = cards.filter((card) => card.readed)
      break
    case 'unread':
      cards = cards.filter((card) => !card.readed)
      break
  }
  // 如果有搜索关键词，进一步过滤
  if (searchQuery.value) {
    const searchText = searchQuery.value.toLowerCase()
    cards = cards.filter(
        (card) =>
            (card.title?.toLowerCase() || '').includes(searchText) ||
            (card.description?.toLowerCase() || '').includes(searchText),
    )
  }
  // 如果选择了特定分类（不是'all'），按分类过滤
  else if (activeCategoryId.value !== 'all') {
    const category = categoryStore.UserCategories.find(cat => cat.Id === parseInt(activeCategoryId.value))
    cards = category ? category.Items : []
    switch (displayMode.value) {
      case 'liked':
        cards = cards.filter((card) => card.liked)
        break
      case 'read':
        cards = cards.filter((card) => card.readed)
        break
      case 'unread':
        cards = cards.filter((card) => !card.readed)
        break
    }
  }
  return cards
})

// 分页后的卡片
const paginatedCards = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage
  const end = start + itemsPerPage
  return filteredCards.value.slice(start, end)
})

// 初始化测试数据
onMounted(() => {
  if (!categoryStore.HasLoaded){
    categoryStore.initData()
  }
})

const handleCategorySelected = (categoryId) => {
  console.log('当前分类:', categoryId)
  activeCategoryId.value = categoryId
  searchQuery.value = '' // 清除搜索条件
  currentPage.value = 1
}

const handleSearch = (searchText) => {
  searchQuery.value = searchText
  currentPage.value = 1 // 重置到第一页
  activeCategoryId.value = 'all' // 重置分类选择
}

const handlePageChange = (page) => {
  currentPage.value = page
}

// 处理显示方式切换
const handleDisplayModeChange = () => {
  const modes = ['all', 'liked', 'read', 'unread']
  const currentIndex = modes.indexOf(displayMode.value)
  displayMode.value = modes[(currentIndex + 1) % modes.length]
  currentPage.value = 1 // 重置页码
}

// 获取显示方式按钮的文本
const displayModeText = computed(() => {
  switch (displayMode.value) {
    case 'liked':
      return '收藏文章'
    case 'read':
      return '已读文章'
    case 'unread':
      return '未读文章'
    default:
      return '显示全部'
  }
})

// 处理RSS添加
// TODO: 添加RSS源,后端修改了现在返回的不仅仅是rssitem的列表而是一整个rssSubcription和rssitem的列表
const handleAddRss = (formData) => {
  const { rss_name, rss_address } = formData
  fetch('http://localhost:5000/rss/getRSSItems', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${localStorage.getItem('token')}`
    },
    body: JSON.stringify({
      userId:useUserStore().userId,
      rssTitle:rss_name,
      rssFeed:rss_address
    })
  })
    .then(response => response.json())
    .then(data =>{
      // 对于返回数据处理
      console.log(data)
      if (data.code === 200){
        const categoryId = categoryStore.createCategory(rss_name, rss_address,data.data.rssSubscription.rssId)
        console.log(categoryId)
        const ArticlesList  = data.data['rssItems']
        console.log(ArticlesList)
        ArticlesList.forEach(item => {
          if (item.readed === null)
            item.readed = false
          if (item.liked === null)
            item.liked = false
          item.imageUrl = getFirstImage(item.contents)
          console.log(item.imageUrl)
          categoryStore.addItem(categoryId, item)
        })
        handleCategorySelected(categoryId)
        ElNotification({
          title: '成功',
          message: '添加成功',
          type: 'success'
        })
      }else{
        ElNotification({
          title: '失败',
          message: '添加失败',
          type: 'error'
        })
      }
    })
  showAddRssWindow.value = false
}

// 处理文章删除
const handleDelete = (card) => {
  // 找到文章所属的分类
  const category = categoryStore.fullCategories.find((cat) =>
      cat.Items.some((item) => item.link === card.link),
  )
  if (category) {
    categoryStore.removeItem(category.Id, card)
  }
}

// 处理清除搜索
const handleClearSearch = () => {
  searchQuery.value = ''
  activeCategoryId.value = 'all'
  currentPage.value = 1
}

</script>

<template>
  <div class="rss-container">
    <div class="main-content">
      <el-aside width="250px" class="sidebar">
        <RssSideBar @categorySelected="handleCategorySelected" @if-all="handleCategorySelected" />
      </el-aside>

      <div class="content-area">
        <div class="top-section">
          <div class="search-header">
            <RssHeader @search="handleSearch" @clear-search="handleClearSearch" />
          </div>

          <div class="action-buttons">
            <el-button type="primary" class="add-btn" @click="showAddRssWindow = true">
              <el-icon><Plus /></el-icon>添加RSS源
            </el-button>
            <el-button type="primary" @click="handleCategorySelected('all')"> all </el-button>
            <el-button type="info" class="display-btn" @click="handleDisplayModeChange">
              <el-icon><View /></el-icon>{{ displayModeText }}
            </el-button>
          </div>
        </div>

        <div class="card-container">
          <RssCard
              v-for="card in paginatedCards"
              :key="card.link"
              :title="card.title"
              :description="card.description"
              :image-url="card.imageUrl"
              :link="card.link"
              :author="card.author"
              :pubDate="card.pubDate.toString()"
              :read="card.readed"
              :like="card.liked"
              :rss-item-id="card.rssItemId"
              width="650px"
              @toggle-favorite="(value) => categoryStore.setArticleLiked(card.rssItemId, value)"
              @toggle-read="(value) => categoryStore.setArticleIsReaded(card.rssItemId, value)"
              @delete="() => handleDelete(card)"
          />
        </div>

        <div class="pagination-wrapper">
          <el-pagination
              :current-page="currentPage"
              :page-size="itemsPerPage"
              layout="prev, pager, next, jumper"
              :total="filteredCards.length"
              @current-change="handlePageChange"
          />
        </div>
      </div>
    </div>
  </div>
  <!-- RSS添加窗口 -->
  <RssAddWindow v-model="showAddRssWindow" @add-rss="handleAddRss" />
</template>

<style scoped>
.rss-container {
  display: flex;
  flex-direction: column;
  height: calc(100vh - 120px);
  margin: 60px 0;
  background-color: var(--background-color);
  color: var(--text-color);
}

.main-content {
  display: flex;
  flex: 1;
  overflow: hidden;
}

.sidebar {
  background-color: var(--background-color);
  box-shadow: 2px 0 4px rgba(0, 0, 0, 0.1);
  height: 100%;
  overflow-y: auto;
  border-right: 1px solid var(--border);
  scrollbar-width: none; /* Firefox */
  -ms-overflow-style: none; /* IE and Edge */
}

.sidebar::-webkit-scrollbar {
  display: none; /* Chrome, Safari, Opera */
}

.content-area {
  flex: 1;
  display: flex;
  flex-direction: column;
  padding: 20px;
  overflow-y: auto;
  scrollbar-width: none;
  -ms-overflow-style: none;
}

.content-area::-webkit-scrollbar {
  display: none;
}

.top-section {
  margin-bottom: 20px;
}

.search-header {
  margin-bottom: 16px;
  background-color: var(--background-color);
}

.action-buttons {
  display: flex;
  gap: 12px;
  margin-top: 16px;
}

.add-btn,
.display-btn {
  display: flex;
  align-items: center;
  gap: 4px;
}

.card-container {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  margin-bottom: 20px;
  justify-content: center;
}

.pagination-wrapper {
  display: flex;
  justify-content: center;
  padding: 20px 0;
}

:deep(.el-pagination) {
  --el-pagination-bg-color: var(--background-color);
  --el-pagination-hover-color: var(--primary-color);
  background-color: var(--background-color);
}

:deep(.el-pagination button) {
  background-color: var(--background-color);
  color: var(--text-color);
}

:deep(.el-pagination .el-pager li) {
  background-color: var(--background-color);
  color: var(--text-color);
}

:deep(.el-pagination .el-pager li.active) {
  background-color: var(--primary-color);
  color: var(--background-color);
}

/* 添加按钮悬停效果 */
.add-btn:hover,
.display-btn:hover {
  opacity: 0.9;
  transform: translateY(-1px);
  transition: all 0.3s ease;
}
</style>
