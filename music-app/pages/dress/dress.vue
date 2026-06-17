<template>
  <view class="page-container">
    <view class="nav-bar" :style="{ paddingTop: statusBarHeight + 'px' }">
      <view class="nav-content">
        <view class="nav-back" @click="goBack">
          <text class="back-icon">‹</text>
        </view>
        <text class="nav-title">装扮中心</text>
        <view class="nav-action">
          <text class="action-text">我的装扮</text>
        </view>
      </view>
    </view>
    <view class="content">
      <view class="banner-section">
        <image class="banner-img" src="https://picsum.photos/600/200?random=1" mode="aspectFill" />
      </view>
      <view class="category-tabs">
        <scroll-view scroll-x class="tabs-scroll">
          <view class="tabs-inner">
            <view v-for="cat in categories" :key="cat.id" :class="['tab-item', { active: activeCat === cat.id }]" @click="activeCat = cat.id">
              <text>{{ cat.name }}</text>
            </view>
          </view>
        </scroll-view>
      </view>
      <view class="items-grid">
        <view v-for="item in items" :key="item.id" class="item-card">
          <image class="item-img" :src="item.image" mode="aspectFill" />
          <text class="item-name">{{ item.name }}</text>
          <view :class="['item-price', { free: item.price === 0 }]">
            <text>{{ item.price === 0 ? '免费' : item.price + '云贝' }}</text>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script>
export default {
  name: 'Dress',
  data() {
    return {
      statusBarHeight: 0,
      activeCat: 'theme',
      categories: [
        { id: 'theme', name: '主题皮肤' },
        { id: 'avatar', name: '头像框' },
        { id: 'banner', name: '个人主页' },
        { id: 'player', name: '播放器' },
        { id: 'font', name: '字体' },
      ],
      items: [
        { id: 1, name: '深夜治愈', price: 0, image: 'https://picsum.photos/200/200?random=1' },
        { id: 2, name: '夏日清新', price: 280, image: 'https://picsum.photos/200/200?random=2' },
        { id: 3, name: '星空漫游', price: 380, image: 'https://picsum.photos/200/200?random=3' },
        { id: 4, name: '简约白', price: 0, image: 'https://picsum.photos/200/200?random=4' },
        { id: 5, name: '复古唱片', price: 180, image: 'https://picsum.photos/200/200?random=5' },
        { id: 6, name: '霓虹之夜', price: 480, image: 'https://picsum.photos/200/200?random=6' },
      ]
    };
  },
  onLoad() {
    const sysInfo = uni.getSystemInfoSync();
    this.statusBarHeight = sysInfo.statusBarHeight || 20;
  },
  methods: {
    goBack() {
      uni.navigateBack();
    }
  }
};
</script>

<style lang="scss" scoped>
.page-container {
  min-height: 100vh;
  background: #f5f5f5;
}
.nav-bar {
  background: linear-gradient(135deg, #d43535, #b82525);
}
.nav-content {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 44px;
  padding: 0 16px;
}
.nav-back {
  width: 44px;
  height: 44px;
  display: flex;
  align-items: center;
}
.back-icon {
  font-size: 28px;
  color: #fff;
}
.nav-title {
  font-size: 17px;
  font-weight: bold;
  color: #fff;
}
.nav-action {
  width: 60px;
  height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.action-text {
  font-size: 14px;
  color: #fff;
}
.content {
  padding: 16px;
}
.banner-section {
  margin-bottom: 16px;
}
.banner-img {
  width: 100%;
  height: 120px;
  border-radius: 12px;
}
.category-tabs {
  background: #fff;
  border-radius: 12px;
  padding: 8px 0;
  margin-bottom: 16px;
}
.tabs-scroll {
  white-space: nowrap;
}
.tabs-inner {
  display: inline-flex;
  padding: 0 8px;
}
.tab-item {
  padding: 8px 16px;
  margin: 0 4px;
  border-radius: 20px;
}
.tab-item text {
  font-size: 14px;
  color: #666;
}
.tab-item.active {
  background: #fef3f3;
}
.tab-item.active text {
  color: #d43535;
  font-weight: bold;
}
.items-grid {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
}
.item-card {
  width: 48%;
  background: #fff;
  border-radius: 12px;
  margin-bottom: 12px;
  overflow: hidden;
}
.item-img {
  width: 100%;
  height: 120px;
}
.item-name {
  font-size: 14px;
  color: #333;
  padding: 10px;
  display: block;
}
.item-price {
  padding: 0 10px 10px;
}
.item-price text {
  font-size: 12px;
  color: #6c5ce7;
}
.item-price.free text {
  color: #27ae60;
}
</style>