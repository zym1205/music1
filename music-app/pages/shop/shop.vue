<template>
  <view class="page-container">
    <view class="nav-bar" :style="{ paddingTop: statusBarHeight + 'px' }">
      <view class="nav-content">
        <view class="nav-back" @click="goBack">
          <text class="back-icon">‹</text>
        </view>
        <text class="nav-title">商城</text>
        <view class="nav-action">
          <text class="action-icon">🔍</text>
        </view>
      </view>
    </view>
    <view class="content">
      <view class="banner-section">
        <image class="banner-img" src="https://picsum.photos/600/200?random=1" mode="aspectFill" />
      </view>
      <view class="category-grid">
        <view v-for="cat in categories" :key="cat.id" class="category-item">
          <view class="cat-icon">{{ cat.icon }}</view>
          <text class="cat-name">{{ cat.name }}</text>
        </view>
      </view>
      <view class="section">
        <view class="section-header">
          <text class="section-title">新品首发</text>
          <text class="section-more">查看全部 ›</text>
        </view>
        <view class="goods-list">
          <view v-for="good in goods" :key="good.id" class="goods-item">
            <image class="goods-img" :src="good.image" mode="aspectFill" />
            <text class="goods-name">{{ good.name }}</text>
            <text class="goods-price">¥{{ good.price }}</text>
          </view>
        </view>
      </view>
      <view class="section">
        <view class="section-header">
          <text class="section-title">热门推荐</text>
        </view>
        <view class="hot-list">
          <view v-for="hot in hotGoods" :key="hot.id" class="hot-item">
            <image class="hot-img" :src="hot.image" mode="aspectFill" />
            <view class="hot-info">
              <text class="hot-name">{{ hot.name }}</text>
              <text class="hot-desc">{{ hot.desc }}</text>
              <view class="hot-bottom">
                <text class="hot-price">¥{{ hot.price }}</text>
                <text class="hot-sales">{{ hot.sales }}人已购</text>
              </view>
            </view>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script>
export default {
  name: 'Shop',
  data() {
    return {
      statusBarHeight: 0,
      categories: [
        { id: 1, icon: '🎵', name: '音乐周边' },
        { id: 2, icon: '🎧', name: '音频设备' },
        { id: 3, icon: '👕', name: '服饰配件' },
        { id: 4, icon: '📚', name: '图书文创' },
        { id: 5, icon: '🎁', name: '精选礼盒' },
        { id: 6, icon: '🎟️', name: '演出票务' },
      ],
      goods: [
        { id: 1, name: '黑胶唱片', price: 199, image: 'https://picsum.photos/200/200?random=1' },
        { id: 2, name: '定制耳机', price: 299, image: 'https://picsum.photos/200/200?random=2' },
        { id: 3, name: '音乐T恤', price: 129, image: 'https://picsum.photos/200/200?random=3' },
        { id: 4, name: '限量海报', price: 69, image: 'https://picsum.photos/200/200?random=4' },
      ],
      hotGoods: [
        { id: 1, name: '网易云音乐定制蓝牙音箱', desc: '高品质音效，便携设计', price: 399, sales: 2341, image: 'https://picsum.photos/200/200?random=5' },
        { id: 2, name: '音乐主题帆布袋', desc: '环保材质，大容量', price: 59, sales: 5621, image: 'https://picsum.photos/200/200?random=6' },
        { id: 3, name: '黑胶VIP年卡', desc: '畅享一年音乐特权', price: 198, sales: 8932, image: 'https://picsum.photos/200/200?random=7' },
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
  width: 44px;
  height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.action-icon {
  font-size: 20px;
}
.content {
  padding: 16px;
}
.banner-section {
  margin-bottom: 16px;
}
.banner-img {
  width: 100%;
  height: 140px;
  border-radius: 12px;
}
.category-grid {
  display: flex;
  justify-content: space-between;
  background: #fff;
  border-radius: 12px;
  padding: 16px;
  margin-bottom: 16px;
}
.category-item {
  width: 15%;
  text-align: center;
}
.cat-icon {
  font-size: 32px;
  margin-bottom: 8px;
}
.cat-name {
  font-size: 11px;
  color: #666;
}
.section {
  background: #fff;
  border-radius: 12px;
  padding: 16px;
  margin-bottom: 12px;
}
.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}
.section-title {
  font-size: 16px;
  font-weight: bold;
  color: #333;
}
.section-more {
  font-size: 13px;
  color: #999;
}
.goods-list {
  display: flex;
  justify-content: space-between;
}
.goods-item {
  width: 23%;
  text-align: center;
}
.goods-img {
  width: 100%;
  height: 80px;
  border-radius: 8px;
}
.goods-name {
  font-size: 12px;
  color: #333;
  margin-top: 8px;
  display: block;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.goods-price {
  font-size: 14px;
  color: #d43535;
  font-weight: bold;
  margin-top: 4px;
  display: block;
}
.hot-list {
  padding: 0;
}
.hot-item {
  display: flex;
  padding: 12px 0;
  border-bottom: 1px solid #f5f5f5;
}
.hot-item:last-child {
  border-bottom: none;
}
.hot-img {
  width: 80px;
  height: 80px;
  border-radius: 8px;
}
.hot-info {
  flex: 1;
  margin-left: 12px;
}
.hot-name {
  font-size: 14px;
  color: #333;
  display: block;
}
.hot-desc {
  font-size: 12px;
  color: #999;
  margin-top: 4px;
  display: block;
}
.hot-bottom {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 8px;
}
.hot-price {
  font-size: 16px;
  color: #d43535;
  font-weight: bold;
}
.hot-sales {
  font-size: 12px;
  color: #999;
}
</style>