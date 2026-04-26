<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { ElMessage } from 'element-plus'

interface FeedBack {
  id: number
  userId: number
  rateScore: number
  feedbackComments: string
  feedbackTime: string
}

interface ResultDTO<T> {
  code: number
  message: string
  data: T
}

const feedbackList = ref<FeedBack[]>([])
const total = ref(0)
const currentPage = ref(1)
const pageSize = ref(10)
const loading = ref(false)
const userId = ref<string>('')

// 获取评论总数
const getFeedbackTotal = async () => {
  try {
    if (userId.value) {
      // 如果有userId，调用获取特定用户的评论数
      fetch('http://localhost:5000/feedback/getFeedbackNumberByUserId', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({
          userId: parseInt(userId.value)
        })
      }).then(response => response.json())
        .then(data => {
          console.log("特定用户评论总数：", data)
          total.value = data
        })
    } else {
      // 如果没有userId，调用获取所有评论数
      fetch('http://localhost:5000/feedback/getFeedbackNumber', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      }).then(response => response.json())
        .then(data => {
          console.log("评论总数：", data)
          total.value = data
        })
    }
  } catch (error) {
    console.error('获取评论总数失败:', error)
    ElMessage.error('获取评论总数失败')
  }
}

const getFeedbackList = async () => {
  loading.value = true
  try {
    fetch('http://localhost:5000/feedback/getFeedback', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
         Authorization: `Bearer ${localStorage.getItem('token')}`
      },
      body: JSON.stringify({
        userId: userId.value ? parseInt(userId.value) : null,
        pageNum: currentPage.value,
        pageSize: pageSize.value
      })
    }).then(response => response.json())
      .then((data: ResultDTO<FeedBack[]>) => {
        console.log("反馈列表：", data)
        if (data.code === 200 && Array.isArray(data.data)) {
          feedbackList.value = data.data
          // 如果当前页没有数据且不是第一页，回到上一页
          if (data.data.length === 0 && currentPage.value > 1) {
            currentPage.value--
            getFeedbackList()
          }
        } else {
          ElMessage.error(data.message || '获取反馈列表失败')
        }
        loading.value = false
      })
  } catch (error) {
    ElMessage.error('获取反馈列表失败')
    console.error(error)
    loading.value = false
  }
}

const handleSearch = async () => {
  currentPage.value = 1 // 搜索时重置到第一页
  await getFeedbackTotal() // 先获取新的总数
  await getFeedbackList() // 然后获取第一页数据
}

const handlePageChange = (page: number) => {
  // 计算最大页数
  const maxPage = Math.ceil(total.value / pageSize.value)
  // 确保页码不超过最大页数
  currentPage.value = Math.min(page, maxPage)
  getFeedbackList()
}

const handleSizeChange = async (size: number) => {
  pageSize.value = size
  currentPage.value = 1 // 改变每页数量时重置到第一页
  await getFeedbackList()
}

onMounted(async () => {
  await getFeedbackTotal() // 首次加载时获取总数
  await getFeedbackList()
})
</script>

<template>
  <div class="feedback-container">
    <div class="feedback-content">
      <h2 class="feedback-title">用户反馈列表</h2>
      
      <!-- 搜索区域 -->
      <div class="search-area">
        <el-form :inline="true">
          <el-form-item label="用户ID">
            <el-input
              v-model="userId"
              placeholder="请输入用户ID"
              clearable
              @clear="handleSearch"
            />
          </el-form-item>
          <el-form-item>
            <el-button type="primary" @click="handleSearch">查询</el-button>
          </el-form-item>
        </el-form>
      </div>

      <el-table
        v-loading="loading"
        :data="feedbackList"
        style="width: 100%"
        border
      >
        <el-table-column
          prop="rateScore"
          label="评分"
          width="150"
        >
          <template #default="{ row }">
            <el-rate
              v-model="row.rateScore"
              disabled
              show-score
            />
          </template>
        </el-table-column>
        <el-table-column
          prop="feedbackComments"
          label="反馈内容"
        />
        <el-table-column
          prop="feedbackTime"
          label="反馈时间"
          width="180"
        >
          <template #default="{ row }">
            {{ new Date(row.feedbackTime).toLocaleString() }}
          </template>
        </el-table-column>
      </el-table>

      <div class="pagination-container">
        <el-pagination
          v-model:current-page="currentPage"
          v-model:page-size="pageSize"
          :page-sizes="[10, 20, 50, 100]"
          :total="total"
          layout="total, sizes, prev, pager, next"
          @size-change="handleSizeChange"
          @current-change="handlePageChange"
        />
      </div>
    </div>
  </div>
</template>

<style scoped>
.feedback-container {
  min-height: 100vh;
  width: 100%;
  padding: 0;
  margin: 0;
  background-color: #f5f7fa;
}

.feedback-content {
  padding: 20px;
  max-width: 1200px;
  margin: 0 auto;
}

.feedback-title {
  margin: 0;
  padding: 16px 0;
  color: #303133;
  font-size: 20px;
  font-weight: 600;
}

.search-area {
  margin: 16px 0;
  padding: 16px;
  background-color: #fff;
  border-radius: 4px;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
}

.pagination-container {
  margin-top: 20px;
  display: flex;
  justify-content: center;
}

:deep(.el-table) {
  margin-top: 16px;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
}

:deep(.el-rate) {
  display: inline-block;
}
</style>