<template>
  <el-dialog v-model="dialogFormVisible" title="帮助与资源">
    <el-row>
      <el-col v-for="(link, index) in links" :key="index">
        <el-link
            :href="link.url"
            target="_blank"
            class="help-link"
        >
          {{ link.text }}
        </el-link>
      </el-col>
    </el-row>
  </el-dialog>
</template>

<script setup>
const links = [
  { text: 'RSSHub文档', url: 'https://docs.rsshub.app/zh/guide/' },
  { text: 'RSS使用技巧', url: 'https://diygod.cc/ohmyrss' },
  { text: 'RSS生态', url: 'https://docs.rsshub.app/zh/ecosystem' },
  { text: 'RSSHub源码', url: 'https://github.com/DIYgod/RSSHub' },
  { text: 'SeaLand阅读器源码', url: 'https://github.com/Lsolecism/RSS-Reader-front-end' },
];
const dialogFormVisible = defineModel();
</script>

<style scoped>

</style>
