<template>
  <div class="wrapper">
    <div
        v-for="(social, index) in socials"
        :key="index"
        class="button"
        @mouseenter="hoverIndex = index"
        @mouseleave="hoverIndex = -1"
        @click="handleSocialClick(social.url)"
    >
      <div class="icon" :style="{ backgroundColor: hoverIndex === index ? social.color : 'transparent' }">
        <font-awesome-icon :icon="['fab', social.icon.replace('fa-', '')]" />
      </div>
      <span :style="{ color: social.color }">{{ social.name }}</span>
    </div>
  </div>
</template>

<script>
export default {
  name: 'SocialIcons',
  data() {
    return {
      hoverIndex: -1,
      socials: [
        {
          name: 'Facebook',
          icon: 'facebook-f',
          color: '#4A90E2',
          url: 'https://www.facebook.com' // 示例链接
        },
        {
          name: 'QQ',
          icon: 'qq',
          color: '#6BB4FF',
          url: 'https://im.qq.com'
        },
        {
          name: 'Instagram',
          icon: 'instagram',
          color: '#FF80B3',
          url: 'https://www.instagram.com'
        },
        {
          name: 'Github',
          icon: 'github',
          color: '#A3A8B5',
          url: 'https://github.com'
        },
        {
          name: 'Youtube',
          icon: 'youtube',
          color: '#FF6666',
          url: 'https://www.youtube.com'
        }
      ]
    };
  },
  methods: {
    handleSocialClick(url) {
      window.open(url, '_blank')
    }
  }
};
</script>

<style scoped>
.wrapper .button {
  display: inline-block;
  height: 40px;
  width: 40px;
  margin: 0 5px;
  overflow: hidden;
  background: linear-gradient(135deg, rgba(0,253,242,1) 0%, rgb(229, 232, 245) 100%);
  border-radius: 50px;
  cursor: pointer;
  box-shadow: 0 10px 10px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease-out;
}

.wrapper .button:hover {
  width: 175px;
}

.wrapper .button .icon {
  display: inline-block;
  height: 40px;
  width: 40px;
  text-align: center;
  border-radius: 50px;
  line-height: 40px;
  transition: background-color 0.3s ease-out;
}

.wrapper .button .icon i {
  font-size: 25px;
  line-height: 40px;
}

.wrapper .button span {
  font-size: 20px;
  font-weight: 600;
  line-height: 40px;
  margin-left: 10px;
}
</style>
