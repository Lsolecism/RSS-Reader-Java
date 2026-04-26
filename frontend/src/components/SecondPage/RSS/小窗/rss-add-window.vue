<!-- src/components/RSSPage/小窗/rss-add-window.vue -->
<template>
  <el-dialog v-model="dialogFormVisible" title="添加RSS订阅" width="500">
    <el-form :model="form">
      <el-input v-model="form.rss_address" placeholder="请输入你的rss订阅地址" autocomplete="off"></el-input>
      <el-input v-model="form.rss_name" placeholder="请取个名字" autocomplete="off"></el-input>
      <el-button type="primary" plain @click="dialogFormVisible = false">取消</el-button>
      <el-button type="primary" plain @click="sendData">确定</el-button>
    </el-form>
  </el-dialog>
</template>

<script setup>
import { reactive } from "vue";
const dialogFormVisible = defineModel();
const emit= defineEmits(['add-Rss']);
const form = reactive({
  rss_address: '',
  rss_name: '',
});
const sendData = () => {
  console.log(form);
  emit('add-Rss', {...form});
  form.rss_address = '';
  form.rss_name = '';
}
</script>

<style scoped>
</style>
