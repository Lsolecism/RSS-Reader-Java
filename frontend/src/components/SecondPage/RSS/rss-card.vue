<template>
  <CardContainer>
    <CardBody
      :style="{ width: props.width }"
      class="group/card relative size-auto rounded-xl border border-black/[0.1] bg-gray-50 p-6 sm:w-[30rem] dark:border-white/[0.2] dark:bg-black dark:hover:shadow-2xl dark:hover:shadow-emerald-500/[0.1]"
    >
      <div class="flex justify-between items-start mb-4">
        <CardItem
          :translate-z="50"
          class="text-xl font-bold text-neutral-600 dark:text-white flex-1 mr-4"
        >
          {{ props.title }}
        </CardItem>

        <div class="flex gap-2 flex-shrink-0">
          <el-button
            type="text"
            :class="{ 'is-read': props.read }"
            @click.stop="toggleRead"
            class="action-btn"
          >
            <el-icon><View /></el-icon>
          </el-button>
          <el-button type="text" class="action-btn delete-btn" @click.stop="handleDelete">
            <el-icon><Delete /></el-icon>
          </el-button>
        </div>
      </div>

      <el-button
        type="text"
        :class="{ 'is-favorite': props.like }"
        @click.stop="toggleFavorite"
        class="action-btn favorite-btn"
      >
        <el-icon><Star /></el-icon>
      </el-button>

      <CardItem
        as="p"
        translate-z="60"
        class="mt-2 max-w-sm text-sm text-neutral-500 dark:text-neutral-300"
      >
        {{ props.description }}
      </CardItem>

      <CardItem :translate-z="100" class="mt-4 w-full">
        <img
          :src="props.imageUrl"
          height="1000"
          width="1000"
          class="h-60 w-full rounded-xl object-cover group-hover/card:shadow-xl transition-transform duration-500 hover:scale-105"
          :class="{ 'opacity-80': props.read }"
          alt="thumbnail"
          @error="handleImageError"
        />
      </CardItem>

      <div class="mt-20 flex items-center justify-between">
        <CardItem
          :translate-z="20"
          as="a"
          :href="props.link"
          target="__blank"
        >
          {{ props.author + ' ' + props.pubDate }}
        </CardItem>
        <CardItem
          :translate-z="20"
          as="button"
          class="rounded-xl bg-black px-4 py-2 text-xs font-bold text-white dark:bg-white dark:text-black hover:opacity-80 transition-opacity duration-300"
          @click="handleReadClick"
        >
          {{ props.read ? '已读' : '阅读' }}
        </CardItem>
      </div>
    </CardBody>
  </CardContainer>
</template>
<script setup>
import CardBody from '@/components/FirstPage/卡片/inspira/CardBody.vue'
import CardItem from '@/components/FirstPage/卡片/inspira/CardItem.vue'
import CardContainer from '@/components/FirstPage/卡片/inspira/CardContainer.vue'
import { Delete, Star, View } from '@element-plus/icons-vue'
import router from '@/router'

const props = defineProps({
  title: { type: String, required: true },
  description: { type: String, required: true },
  imageUrl: { type: String, required: true },
  link: { type: String, required: true },
  author: { type: String, required: true },
  pubDate: { type: String, required: true },
  read: { type: Boolean, default: false },
  like: { type: Boolean, default: false },
  rssItemId: { type: Number, required: true },
  width: {
    type: String,
    default: '700px',
  },
})

const emit = defineEmits(['delete', 'toggleFavorite', 'toggleRead'])

const handleImageError = (e) => {
  e.target.src = 'https://picsum.photos/400/300'
  e.target.style.opacity = '0.8'
}

const toggleFavorite = () => {
  emit('toggleFavorite', !props.like)
}

const handleDelete = () => {
  emit('delete')
}

const handleReadClick = () => {
  emit('toggleRead', true)
  router.push({
    path: '/RSS/Show',
    query: {
      rssItemId: props.rssItemId,
      link: props.link
    }
  })
}

const toggleRead = () => {
  emit('toggleRead', !props.read)
}
</script>

<style scoped>
.action-btn {
  @apply rounded-full p-2 bg-gray-100 dark:bg-gray-800 transition-all duration-300;
}

.favorite-btn {
  @apply absolute right-6 top-20;
}

.action-btn [class*='el-icon'] {
  @apply text-lg transition-transform duration-300;
  color: var(--el-text-color-primary);
}

.is-favorite {
  @apply bg-yellow-100 dark:bg-yellow-900;
}

.is-favorite [class*='el-icon'] {
  @apply text-yellow-500 scale-110;
}

.is-read {
  @apply bg-blue-100 dark:bg-blue-900;
}

.is-read [class*='el-icon'] {
  @apply text-blue-500 scale-110;
}

.delete-btn:hover [class*='el-icon'] {
  @apply text-red-500 scale-110;
}

.action-btn:hover {
  @apply bg-gray-200 dark:bg-gray-700 transform scale-105;
}

.is-favorite:hover {
  @apply bg-yellow-200 dark:bg-yellow-800;
}

.is-read:hover {
  @apply bg-blue-200 dark:bg-blue-800;
}

.group\/card {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

:deep(.dark) {
  .action-btn {
    @apply bg-gray-800;
  }

  .action-btn:hover {
    @apply bg-gray-700;
  }
}
</style>
