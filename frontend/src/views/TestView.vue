<script setup>
import {ref, watch} from 'vue'
import { ElMessage } from 'element-plus'
import {Plus} from "@element-plus/icons-vue";
import {useUserStore} from "@/stores/useUserStore.js";
// 我的后端得开放一个接口，用于上传图片，并返回图片的URL
// 然后因为后端存储的是现在的照片和之前的照片，就两张照片可以直接登陆后就传输并保存
// 这里需要用什么就用什么就可以了

const userStore = useUserStore()
const dialogFormVisible = defineModel()
const isEditing = ref(false)
const originalPhoto = ref(userStore.AvatarURL) 
const tempPhoto = ref(null)

const formData = ref({
  AvatarURL: originalPhoto.value,
  Name: userStore.Name,
  UID: userStore.UID,
  Email: userStore.Email,
  remarks: userStore.remarks,
  Profile: userStore.Profile
})

// 监听弹窗显示状态
watch(dialogFormVisible, (val) => {
  if (!val) {
    // 关闭弹窗时重置状态
    isEditing.value = false
    formData.value.AvatarURL = originalPhoto.value
    console.log(originalPhoto.value)
    console.log(tempPhoto.value)
    if (tempPhoto.value){
      fetch("http://localhost:5000/deleteImage", {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ action: 'delete', imageId: tempPhoto.value })
      })
          .then(response => response.json())
          .then(data => {
            if (data.success==='200') {
              console.log('删除成功')
            } else {
              console.log('删除失败')
            }
          })
    }
  }
})

// 图片上传前校验
const beforeAvatarUpload = (file) => {
  const isImage = ['image/jpeg', 'image/png', 'image/gif'].includes(file.type)
  const isLt5M = file.size / 1024 / 1024 < 5
  if (!isImage) {
    ElMessage.error('只能上传图片文件!')
  }
  if (!isLt5M) {
    ElMessage.error('图片大小不能超过5MB!')
  }
  return isImage && isLt5M
}

// 上传成功处理
const handleAvatarSuccess = async (response) => {
  console.log(response)
  if (response.success==='200') {
    tempPhoto.value = response.imageId
    console.log(tempPhoto.value, originalPhoto.value)
    formData.value.AvatarURL = tempPhoto.value // 预览新图片
    console.log(tempPhoto.value, originalPhoto.value)
    ElMessage.success('上传成功')
  } else {
    ElMessage.error( '上传失败')
  }
}

function handleEdit() {
  isEditing.value = true
}

// 保存处理
const handleSave = async () => {
  try {
    // 构造提交数据
    const payload = {
      AvatarURL: tempPhoto.value || originalPhoto.value,
      Name: formData.value.Name,
      Email: formData.value.Email,
      remarks: formData.value.remarks,
      Profile: formData.value.Profile,
    }
    // 提交到后端
    const response = await fetch('http://localhost:5000/update', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({"newUserInfo":payload,"Email":userStore.Email})
    })
    const result = await response.json()
    if (result.success==='200') {
        // 更新本地存储
        userStore.updateUserInfo(payload)
        // 更新原始头像
        originalPhoto.value = payload.AvatarURL
        ElMessage.success('保存成功')
        tempPhoto.value = null
        dialogFormVisible.value = false
    } else {
      ElMessage.error(result.message || '保存失败')
    }
  } catch (error) {
    ElMessage.error('网络请求失败')
  }
}

</script>

<template>
  <div class="avatar-container">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>头像测试</span>
        </div>
      </template>
      
      <!-- 头像展示 -->
      <div class="avatar-display">
        <el-image 
          v-if="avatarUrl" 
          :src="avatarUrl" 
          fit="cover"
          class="avatar-image"
        />
        <el-empty v-else description="暂无头像" />
      </div>

      <!-- 测试表单 -->
      <el-form class="avatar-form">
        <el-form-item>
          <el-button type="primary" @click="fetchAvatar" :loading="loading">
            获取头像
          </el-button>
        </el-form-item>

        <el-divider />

        <el-form-item label="上传头像">
          <el-upload
            class="avatar-uploader"
            :show-file-list="false"
            :before-upload="beforeAvatarUpload"
            :http-request="customUpload"
          >
            <el-button type="primary">选择图片</el-button>
          </el-upload>
        </el-form-item>
      </el-form>
    </el-card>
  </div>
</template>

<style scoped>
.avatar-container {
  max-width: 600px;
  margin: 20px auto;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.avatar-display {
  display: flex;
  justify-content: center;
  margin-bottom: 20px;
}

.avatar-image {
  width: 150px;
  height: 150px;
  border-radius: 50%;
}

.avatar-form {
  max-width: 400px;
  margin: 0 auto;
}

:deep(.el-upload) {
  width: 100%;
}

:deep(.el-upload-dragger) {
  width: 100%;
}
</style>
