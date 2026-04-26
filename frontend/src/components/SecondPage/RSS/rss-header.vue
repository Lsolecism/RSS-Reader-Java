<script setup>
import { Menu, Orange, Search, Star, SwitchButton, User } from '@element-plus/icons-vue'
import { computed, ref } from 'vue'
import { defineAsyncComponent } from 'vue'
import { useUserStore } from '@/stores/useUserStore.js'
import { useCategoryStore } from '@/stores/useCategoryStore.js'

const showRatingWindow = ref(false)
const showInfoWindow = ref(false)
const showExitWindow = ref(false)
const showHelpWindow = ref(false)
const input = ref('')
const categoryStore = useCategoryStore()
const userCategoriesArray = computed(() => Object.values(categoryStore.UserCategories))
const emit = defineEmits(['search', 'clear-search'])

// 动态引入窗口组件
const RatingWindow = defineAsyncComponent(
  () => import('@/components/SecondPage/RSS/小窗/rss-rate-window.vue'),
)
const InfoWindows = defineAsyncComponent(
  () => import('@/components/SecondPage/RSS/小窗/rss-info-window.vue'),
)
const ExitWindow = defineAsyncComponent(
  () => import('@/components/SecondPage/RSS/小窗/rss-exit-window.vue'),
)
const HelpWindow = defineAsyncComponent(
  () => import('@/components/SecondPage/RSS/小窗/rss-help-window.vue'),
)

const performSearch = (query) => {
  if (!query) return []
  const searchText = query.toLowerCase()

  return userCategoriesArray.value.flatMap((category) => {
    return (category.Items || [])
      .filter(
        (item) =>
          (item.title?.toLowerCase() || '').includes(searchText) ||
          (item.description?.toLowerCase() || '').includes(searchText),
      )
      .map((item) => ({
        ...item,
        categoryId: category.Id,
        categoryName: category.userName,
      }))
  })
}

const querySearch = (queryString, cb) => {
  const results = performSearch(queryString)
  cb(
    results.map((item) => ({
      value: item.title,
      ...item,
    })),
  )
}

const handleEnter = () => {
  if (input.value.trim()) {
    emit('search', input.value.trim())
  }
}

// 处理选择建议项
const handleSelect = (item) => {
  emit('search', item.title)
}

// 处理清除搜索
const handleClear = () => {
  input.value = ''
  emit('clear-search')
}
</script>

<template>
  <div class="header-container">
    <div class="search-section">
      <el-autocomplete
        v-model="input"
        :fetch-suggestions="querySearch"
        :trigger-on-focus="false"
        clearable
        :prefix-icon="Search"
        class="search-input"
        placeholder="Please Input"
        @keyup.enter.native="handleEnter"
        @select="handleSelect"
        @clear="handleClear"
      />
    </div>
    <div class="menu-section">
      <el-dropdown>
        <el-button class="menu-btn" type="text">
          <el-icon class="menu-icon" size="24">
            <Menu />
          </el-icon>
        </el-button>
        <template #dropdown>
          <el-dropdown-menu class="custom-dropdown-menu">
            <el-dropdown-item>
              <div class="dropdown-item" @click="showInfoWindow = true">
                <el-icon><User /></el-icon>
                <span>主页</span>
              </div>
            </el-dropdown-item>
            <el-dropdown-item>
              <div class="dropdown-item" @click="showRatingWindow = true">
                <el-icon><Star /></el-icon>
                <span>评分</span>
              </div>
            </el-dropdown-item>
            <el-dropdown-item>
              <div class="dropdown-item" @click="showHelpWindow = true">
                <el-icon><Orange /></el-icon>
                <span>帮助</span>
              </div>
            </el-dropdown-item>
            <el-dropdown-item divided>
              <div class="dropdown-item" @click="showExitWindow = true">
                <el-icon><SwitchButton /></el-icon>
                <span>退出</span>
              </div>
            </el-dropdown-item>
          </el-dropdown-menu>
        </template>
      </el-dropdown>
    </div>
  </div>
  <RatingWindow v-model="showRatingWindow" />
  <InfoWindows v-model="showInfoWindow" />
  <ExitWindow v-model="showExitWindow" />
  <HelpWindow v-model="showHelpWindow" />
</template>

<style scoped>
.header-container {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px;
  background-color: var(--background-color);
  border-radius: var(--radius);
}

.search-section {
  flex: 1;
  margin-right: 16px;
}

.search-input {
  width: 100%;
}

.menu-section {
  display: flex;
  align-items: center;
}

.menu-btn {
  padding: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.menu-icon {
  color: var(--text-color);
  transition: transform 0.3s ease;
}

.menu-btn:hover .menu-icon {
  transform: scale(1.1);
  color: var(--primary-color);
}

:deep(.el-dropdown-menu) {
  background-color: var(--background-color);
  border: 1px solid var(--border);
}

:deep(.el-dropdown-menu__item) {
  color: var(--text-color);
}

:deep(.el-dropdown-menu__item:hover) {
  background-color: var(--secondary);
  color: var(--primary-color);
}

.dropdown-item {
  display: flex;
  align-items: center;
  gap: 8px;
}

:deep(.el-input__wrapper) {
  background-color: var(--background-color);
  border: 1px solid var(--border);
}

:deep(.el-input__inner) {
  color: var(--text-color);
}

:deep(.el-input__inner::placeholder) {
  color: var(--text-color);
  opacity: 0.5;
}

:deep(.el-icon) {
  color: var(--text-color);
}

:deep(.el-dropdown-menu__item:hover .el-icon) {
  color: var(--primary-color);
}

:deep(.el-popper.is-light) {
  background-color: var(--background-color);
  border-color: var(--border);
}

:deep(.el-popper.is-light .el-popper__arrow::before) {
  background-color: var(--background-color);
  border-color: var(--border);
}
</style>
