<template>
  <div class="rss-sidebar">
    <el-menu id="menu" default-active="" class="el-menu-vertical">
      <el-sub-menu
        v-for="category in fullCategories"
        :key="category.Id"
        :index="String(category.Id)"
      >
        <template #title>
          <div class="category-title">
            <span @click="handleClick(String(category.Id))">{{ category.userName }}</span>
            <el-button 
              type="text" 
              class="delete-category-btn"
              @click.stop.prevent="deleteCategory(category.Id)"
            >
              <el-icon><Delete /></el-icon>
            </el-button>
          </div>
        </template>
        <el-menu-item-group>
          <el-menu-item v-for="item in category.Items" :key="item.link" :index="item.link">
            {{ item.title }}
            <el-button type="text" @click.stop.prevent="deleteItem(item, category.Id)">
              <el-icon><Delete /></el-icon>
            </el-button>
          </el-menu-item>
        </el-menu-item-group>
      </el-sub-menu>
    </el-menu>
  </div>
</template>

<script lang="ts" setup>
import { computed } from 'vue'
import { Delete } from '@element-plus/icons-vue'
import { useCategoryStore } from '@/stores/useCategoryStore'

const categoryStore = useCategoryStore()
const emit = defineEmits(['categorySelected'])
const fullCategories = computed(() => categoryStore.fullCategories)

const deleteItem = (item: any, categoryId: any) => {
  categoryStore.removeItem(categoryId, item)
}

const deleteCategory = (categoryId: any) => {
  categoryStore.removeCategory(categoryId)
}

const handleClick = (key: string) => {
  emit('categorySelected', key)
}
</script>

<style scoped>
.rss-sidebar {
  background-color: var(--background-color);
  color: var(--text-color);
}

:deep(.el-menu) {
  background-color: var(--background-color) !important;
  border-right: 1px solid var(--border) !important;
}

:deep(.el-sub-menu__title) {
  background-color: var(--background-color) !important;
  color: var(--text-color) !important;
}

:deep(.el-menu-item) {
  background-color: var(--background-color) !important;
  color: var(--text-color) !important;
}

:deep(.el-menu-item:hover),
:deep(.el-sub-menu__title:hover) {
  background-color: var(--secondary) !important;
}

.category-title {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  color: var(--text-color);
}

.delete-category-btn {
  margin-left: 8px;
  color: var(--text-color);
}

.delete-category-btn:hover,
:deep(.el-button:hover) {
  color: var(--destructive) !important;
}

.el-menu-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

:deep(.el-icon) {
  color: var(--text-color);
}

:deep(.el-icon:hover) {
  color: var(--destructive);
}
</style>
