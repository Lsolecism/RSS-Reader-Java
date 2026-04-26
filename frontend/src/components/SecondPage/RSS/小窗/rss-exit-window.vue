<script setup>
import {reactive} from "vue";
import {useUserStore} from "@/stores/useUserStore.js";
import {useCategoryStore} from "@/stores/useCategoryStore.js";
import {ElNotification} from "element-plus";

const dialogFormVisible = defineModel()
const form = reactive({
})

// 这边之前返回的是所有的文章，我现在需要的是只返回文章title和状态（读过没有，喜欢不？）就可以了
function logout(){
  dialogFormVisible.value = false
  try {
    useCategoryStore().SaveRss();
  }catch (e){
    ElNotification({
      title: '提示',
      message: '保存失败，请检查网络连接',
      type: 'error',
    });
  }
  useUserStore().clearUserInfo()
  useCategoryStore().clearUserCategories()
  window.location.href = "/"
}
</script>

<template>
  <el-dialog v-model="dialogFormVisible" title="退出登录" width="500">
    <el-form :model="form">
      <el-form-item label="真的要走了吗qaq">
        <el-button  type="primary" plain @click="dialogFormVisible = false">取消</el-button>
        <el-button type="primary" plain @click="logout">
          确定
        </el-button>
      </el-form-item>
    </el-form>
  </el-dialog>
</template>

<style scoped>

</style>