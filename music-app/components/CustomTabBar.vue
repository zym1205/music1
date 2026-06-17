<template>
  <view class="custom-tabbar" :class="{ 'custom-tabbar-dark': darkMode }">
    <view
      v-for="(item, index) in tabList"
      :key="index"
      class="tab-item"
      :class="{ active: currentIndex === index }"
      @click="switchTab(index)"
    >
      <text class="tab-text">{{ item.text }}</text>
    </view>
  </view>
</template>

<script>
export default {
  name: 'CustomTabBar',
  props: {
    currentIndex: {
      type: Number,
      default: 0
    },
    darkMode: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      tabList: [
        { pagePath: '/pages/index/index', text: '首页' },
        { pagePath: '/pages/discover/discover', text: '搜索' },
        { pagePath: '/pages/cloud/cloud', text: '笔记' },
        { pagePath: '/pages/profile/profile', text: '我的' }
      ]
    };
  },
  methods: {
    switchTab(index) {
      if (index === this.currentIndex) return;
      uni.switchTab({
        url: this.tabList[index].pagePath
      });
    }
  }
};
</script>

<style lang="scss">
.custom-tabbar {
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 9999;
  display: flex;
  align-items: center;
  justify-content: space-around;
  height: 50px;
  background: #fff;
  border-top: 1px solid #f0f0f0;
}

.custom-tabbar-dark {
  background: #000 !important;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
}

.tab-item {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100%;
}

.tab-text {
  font-size: 11px;
  color: #999;
}

.tab-item.active .tab-text {
  color: #ec4141;
}

.custom-tabbar-dark .tab-text {
  color: rgba(255, 255, 255, 0.6);
}

.custom-tabbar-dark .tab-item.active .tab-text {
  color: #fff;
}
</style>