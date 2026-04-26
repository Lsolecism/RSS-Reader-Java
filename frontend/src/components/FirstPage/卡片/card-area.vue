<script setup>
import InspiraCard from '@/components/FirstPage/卡片/inspira/inspira-card.vue'
import { ref } from 'vue'

const data = ref([
  {
    title: "二次元入口",
    description: "穿越次元壁的终极通道！专属二次元世界已加载完毕——这里有热血番剧、治愈系漫画、高能游戏角色全息投影，系统地址经量子加密还原，点击即刻开启360°沉浸式异次元冒险！",
    image: "src/assets/img/card-area/card-area-erciyuan.jpg",
    link: "[A]",
    linkText: "Click Me",
    buttonText: '传送门',
    width: '650px',
    jump:"bilibili"
  },
  {
    title: "友人-A 聊天室",
    description: "用文字编织青春的轨迹！专属班级频道已上线，支持表情包轰炸、匿名树洞和话题标签墙。虽暂未开放视频，但每条消息都会化作闪烁星尘，在深夜为你传递跨越光年的问候~",
    image: "src/assets/img/card-area/card-area-yourena.jpeg",
    link: "#",
    linkText: "Click Me",
    buttonText: '开始聊天',
    width: '650px',
    jump:"chat"
  },
  {
    title: "神秘会社档案",
    description: "揭开「夜枭开发组」的暗码之书！以神LJC为核心，聚集了AI吟游诗人、像素炼金术师等12位异能者。档案内含未公开的企划手稿、成员灵魂契约书，甚至藏有触发隐藏剧情的密匙…",
    image: "src/assets/img/card-area/card-area-shenmihuishe.jpg",
    link: "/about",
    linkText: "Click Me",
    buttonText: '成员揭秘',
    width: '650px',
    jump:"about"
  },
  {
    title: "幻想漂流瓶",
    description: "打捞来自多维宇宙的时空胶囊！可能捕获赛博修真界的渡劫日记、魔法少女的咒文练习卷轴，或是三体监听员最后的浪漫诗篇。每个瓶子都附带「次元共鸣」功能，可向发信坐标回传量子讯息！",
    image: "src/assets/img/card-area/card-area-piaoliuping.jpg",
    link: "/message-bottle",
    linkText: "Click Me",
    buttonText: '打捞瓶子',
    width: '650px',
    jump:"piaoliubottle"
  },
  {
    title: "次元朋友圈",
    description: "正在构建的元宇宙社交试验场！未来将支持全息动态投影、AR结界打卡、虚拟偶像共演等黑科技。现开放「创世者计划」，提交你的脑洞方案，或许下个版本就会诞生你的专属位面！",
    image: "src/assets/img/card-area/card-area-penyouquan.jpeg",
    link: "#",
    linkText: "Click Me",
    buttonText: '构想预览',
    width: '650px',
    jump:"sharezoom"
  },
  {
    title: "RSS 次元隧道",
    description: "定制你的超维信息枢纽！从新番速报到硬核技术拆解，从独立游戏制作秘闻到虚拟偶像训练日志，通过智能语义筛选取代传统订阅。开启「熵减模式」后，甚至能预测尚未发布的内容！",
    image: "src/assets/img/card-area/card-area-rss.png",
    link: "/rss-guide",
    linkText: "Click Me",
    buttonText: '开启订阅',
    width: '650px',
    jump:"rss"
  }
]);
</script>

<template>
  <div class="container-card">
    <div class="title-text">
      <span>Just be by your side</span>
      <span>give me more than words</span>
    </div>
    <!-- 2x2 grid of smaller boxes -->
    <div class="grid-container">
      <inspira-card
        v-for="(item, index) in data"
        :key="index"
        :id="item.jump"
        :width="item.width"
        :image="item.image"
        :title="item.title"
        :description="item.description"
        :link="item.link"
        :link-text="item.linkText"
        :button-text="item.buttonText"
      />
    </div>
  </div>
</template>

<style scoped>
.intro-text {
  position: absolute;
  top:20%; /* 垂直居中 */
  left:33%; /* 水平居中 */
  transform: translate(-50%, -50%); /* 精确居中 */
  z-index: 1;
  color: white;
  font-size: 4rem; /* 增加字体大小 */
  font-weight: bold; /* 加粗字体 */
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.5); /* 添加文本阴影 */
  padding: 10px 20px; /* 内边距 */
  border-radius: 5px; /* 圆角 */
}
.title-text {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  font-size: 2.5rem;
  font-weight: 500;
  line-height: 1.2;
  margin-bottom: 40px;
}

.title-text span {
  margin-bottom: 8px;
}

.container-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  margin: 12px auto;
  padding: 24px;
}

.top-box {
  border-radius: 50px;
  margin-bottom: 20px;
  width: 82%;
  height: 350px;
  position: relative; /* 新增定位上下文 */
  overflow: hidden;
}
.top-box video {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover; /* 保持视频比例并覆盖容器 */
  display: block; /* 消除视频底部间隙 */
}

.grid-container {
  display: grid;
  grid-template-columns: 1fr 1fr;
  width: 85%;
}
</style>
