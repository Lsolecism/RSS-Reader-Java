<script setup>
import {ref, watch} from 'vue'
import { ElMessage } from 'element-plus'
import {useUserStore} from "@/stores/useUserStore.js";
// 我的后端得开放一个接口，用于上传图片，并返回图片的URL
// 然后因为后端存储的是现在的照片和之前的照片，就两张照片可以直接登陆后就传输并保存
// 这里需要用什么就用什么就可以了

const userStore = useUserStore()
const dialogFormVisible = defineModel()
const isEditing = ref(false)// 显示是否编辑
const newPhoto = ref(null) // 临时保存新上传的头像

const formData = ref({
  newPhoto: null,
  userName: userStore.userName,
  userId: userStore.userId,
  email: userStore.email,
})

// 监听弹窗显示状态
watch(dialogFormVisible, (val) => {
  if (!val) {
    // 关闭弹窗时重置状态
    isEditing.value = false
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
    ElMessage.error('图片大小不能超过16MB!')
  }
  return isImage && isLt5M
}

function handleEdit() {
  isEditing.value = true
}

// 保存处理
const handleSave = async () => {
  try {
    // 构造提交数据
    const payload = {
      userName: formData.value.userName,
      userId: formData.value.userId,
      email: formData.value.email,
      newPhoto: newPhoto.value,
    }
    // 提交到后端
    fetch('http://localhost:5000/user/update', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('token')}`
      },
      body: JSON.stringify({
        userName: payload.userName,
        userId: payload.userId,
        email: payload.email,
        newPhoto: payload.newPhoto,
      })
    })
      .then(response => response.json())
      .then(data => {
        if (data.code === 200) {
          console.log(data)
          userStore.userName  = payload.userName
          userStore.email  = payload.email
          ElMessage.success('保存成功')
          newPhoto.value = null
          dialogFormVisible.value = false
          document.getElementById('head-touxiang').src = `http://localhost:5000/api/avatar/${payload.userId}`
        } else {
          ElMessage.error(data.message)
        }
      })
  }  catch (error) {
    ElMessage.error('保存失败')
  }
}
const handlePreview = (uploadFile) => {
  const file = uploadFile?.raw
  if (!(file instanceof File)) {
    ElMessage.error('无效的文件')
    return
  }

  const reader = new FileReader()
  reader.onload = (e) => {
    newPhoto.value = e.target.result
  }
  reader.readAsDataURL(file)
}


</script>

<template>
  <el-dialog v-model="dialogFormVisible" title="个人主页">
    <el-descriptions
        v-if="!isEditing"
        title="详情"
        direction="vertical"
        border
    >
      <el-descriptions-item
          :rowspan="2"
          :width="140"
          label="头像"
          align="center"
      >
        <el-image
            style="width: 100px; height: 100px"
            :src="`http://localhost:5000/api/avatar/${userStore.userId}`"
        />
      </el-descriptions-item>
      <el-descriptions-item label="昵称">{{ formData.userName }}</el-descriptions-item>
      <el-descriptions-item label="userId">{{ formData.userId }}</el-descriptions-item>
      <el-descriptions-item label="邮箱">{{ formData.email }}</el-descriptions-item>
    </el-descriptions>

    <el-form v-else :model="formData">
      <el-form-item label="头像">
        <el-upload
            class="avatar-uploader"
            :show-file-list="false"
            :before-upload="beforeAvatarUpload"
            @change="handlePreview"
        >
          <img :src="newPhoto || `http://localhost:5000/api/avatar/${useUserStore().userId}`" class="avatar" alt=""/>
        </el-upload>
      </el-form-item>
      <el-form-item label="昵称">
        <el-input v-model="formData.userName" />
      </el-form-item>
      <el-form-item label="邮箱">
        <el-input v-model="formData.email" />
      </el-form-item>
    </el-form>

    <template #footer>
      <span class="dialog-footer">
        <el-button @click="dialogFormVisible = false">取消</el-button>
        <el-button v-if="!isEditing" type="primary" @click="handleEdit">编辑</el-button>
        <el-button v-else type="primary" @click="handleSave">保存</el-button>
      </span>
    </template>
  </el-dialog>
</template>

<style scoped>
.el-dialog {
  border-radius: var(--radius);
  background-color: var(--background-color);
  color: var(--text-color);
}

.avatar-uploader {
  text-align: center;
  margin: 20px 0;
}

.avatar {
  width: 120px;
  height: 120px;
  border-radius: 50%;
  object-fit: cover;
  border: 4px solid var(--primary-color);
  transition: all 0.3s ease;
  cursor: pointer;
  display: block;
  margin: 0 auto;
}

.avatar:hover {
  transform: scale(1.05);
  box-shadow: 0 0 20px rgba(var(--primary) / 0.2);
}

:deep(.el-descriptions) {
  --el-descriptions-item-bordered-label-background: var(--secondary);
  background-color: var(--background-color);
}

:deep(.el-descriptions__title) {
  color: var(--text-color);
  font-size: 1.5rem;
  font-weight: 600;
  margin-bottom: 1.5rem;
}

:deep(.el-descriptions__label) {
  color: var(--text-color);
}

:deep(.el-descriptions__content) {
  color: var(--text-color);
}

:deep(.el-input__wrapper) {
  background-color: var(--background-color);
}

:deep(.el-input__inner) {
  color: var(--text-color);
}

:deep(.el-button) {
  border-radius: var(--radius);
  transition: all 0.3s ease;
}

:deep(.el-button--primary) {
  background-color: var(--primary-color);
}

:deep(.el-button--primary:hover) {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(var(--primary) / 0.2);
}

:deep(.el-dialog__title) {
  color: var(--text-color);
  font-size: 1.75rem;
  font-weight: 600;
}

:deep(.el-form-item__label) {
  color: var(--text-color);
}

.dialog-footer {
  margin-top: 1rem;
  display: flex;
  gap: 1rem;
  justify-content: flex-end;
}

/* Upload area styling */
:deep(.el-upload) {
  border: 2px dashed var(--border);
  border-radius: var(--radius);
  padding: 1rem;
  transition: all 0.3s ease;
  cursor: pointer;
}

:deep(.el-upload:hover) {
  border-color: var(--primary-color);
}

/* Form styling */
:deep(.el-form-item) {
  margin-bottom: 1.5rem;
}

:deep(.el-input__wrapper) {
  border-radius: var(--radius);
  border: 2px solid var(--border);
  transition: all 0.3s ease;
}

:deep(.el-input__wrapper:hover) {
  border-color: var(--primary-color);
}

:deep(.el-input__wrapper.is-focus) {
  border-color: var(--primary-color);
  box-shadow: 0 0 0 2px rgba(var(--primary) / 0.1);
}
</style>
