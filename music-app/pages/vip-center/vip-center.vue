<template>
  <view class="vip-center-page">
    <view class="nav-bar" :style="{ paddingTop: statusBarHeight + 'px' }">
      <view class="nav-content">
        <view class="nav-back" @click="goBack">
          <text class="back-icon">‹</text>
        </view>
        <text class="nav-title">会员中心</text>
        <view class="nav-action">
          <text class="action-icon">⚙</text>
        </view>
      </view>
    </view>

    <scroll-view class="content" scroll-y :style="{ height: scrollHeight + 'px' }">
      <view class="vip-card">
        <view class="card-bg"></view>
        <view class="card-content">
          <view class="vip-info">
            <image class="vip-avatar" src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face" mode="aspectFill" />
            <view class="vip-user">
              <text class="vip-name">老干妈 yeah</text>
              <text class="vip-level">黑胶 VIP</text>
            </view>
          </view>
          <view class="vip-duration">
            <text class="duration-label">会员有效期至</text>
            <text class="duration-date">2025年12月31日</text>
          </view>
          <view class="vip-benefits">
            <view class="benefit-item">
              <text class="benefit-icon">🎵</text>
              <text class="benefit-text">无损音质</text>
            </view>
            <view class="benefit-item">
              <text class="benefit-icon">📶</text>
              <text class="benefit-text">免广告</text>
            </view>
            <view class="benefit-item">
              <text class="benefit-icon">⬇️</text>
              <text class="benefit-text">无限下载</text>
            </view>
            <view class="benefit-item">
              <text class="benefit-icon">🎁</text>
              <text class="benefit-text">专属曲库</text>
            </view>
          </view>
        </view>
      </view>

      <view class="section">
        <view class="section-title">VIP特权</view>
        <view class="privilege-grid">
          <view class="privilege-item">
            <view class="privilege-icon-wrap">
              <text class="privilege-icon">🎧</text>
            </view>
            <text class="privilege-name">无损音质</text>
            <text class="privilege-desc">百万首无损歌曲</text>
          </view>
          <view class="privilege-item">
            <view class="privilege-icon-wrap">
              <text class="privilege-icon">🚫</text>
            </view>
            <text class="privilege-name">免广告</text>
            <text class="privilege-desc">纯净听歌体验</text>
          </view>
          <view class="privilege-item">
            <view class="privilege-icon-wrap">
              <text class="privilege-icon">📥</text>
            </view>
            <text class="privilege-name">无限下载</text>
            <text class="privilege-desc">随时随地听</text>
          </view>
          <view class="privilege-item">
            <view class="privilege-icon-wrap">
              <text class="privilege-icon">🎵</text>
            </view>
            <text class="privilege-name">专属曲库</text>
            <text class="privilege-desc">独家音乐内容</text>
          </view>
          <view class="privilege-item">
            <view class="privilege-icon-wrap">
              <text class="privilege-icon">🎤</text>
            </view>
            <text class="privilege-name">K歌特权</text>
            <text class="privilege-desc">更多伴奏选择</text>
          </view>
          <view class="privilege-item">
            <view class="privilege-icon-wrap">
              <text class="privilege-icon">🎨</text>
            </view>
            <text class="privilege-name">个性装扮</text>
            <text class="privilege-desc">专属皮肤主题</text>
          </view>
        </view>
      </view>

      <view class="section">
        <view class="section-title">续费优惠</view>
        <view class="price-card">
          <view class="price-item popular">
            <view class="price-tag">推荐</view>
            <text class="price-period">12个月</text>
            <view class="price-amount">
              <text class="price-symbol">¥</text>
              <text class="price-number">128</text>
            </view>
            <text class="price-discount">原价180元</text>
            <view class="buy-btn">立即开通</view>
          </view>
          <view class="price-item">
            <text class="price-period">3个月</text>
            <view class="price-amount">
              <text class="price-symbol">¥</text>
              <text class="price-number">45</text>
            </view>
            <text class="price-discount">原价54元</text>
            <view class="buy-btn">立即开通</view>
          </view>
          <view class="price-item">
            <text class="price-period">1个月</text>
            <view class="price-amount">
              <text class="price-symbol">¥</text>
              <text class="price-number">18</text>
            </view>
            <text class="price-discount">原价20元</text>
            <view class="buy-btn">立即开通</view>
          </view>
        </view>
      </view>

      <view class="section">
        <view class="section-title">成长值</view>
        <view class="growth-card">
          <view class="growth-info">
            <text class="growth-label">当前成长值</text>
            <text class="growth-value">8,520</text>
          </view>
          <view class="growth-bar">
            <view class="growth-progress" :style="{ width: '65%' }"></view>
          </view>
          <text class="growth-next">距离 Lv.9 还需 1,480 成长值</text>
        </view>
      </view>

      <view class="section">
        <view class="section-title">会员活动</view>
        <view class="activity-list">
          <view class="activity-item">
            <image class="activity-img" src="https://picsum.photos/300/150?random=1" mode="aspectFill" />
            <view class="activity-info">
              <text class="activity-title">暑期特惠</text>
              <text class="activity-desc">开通年卡享8折优惠</text>
            </view>
          </view>
          <view class="activity-item">
            <image class="activity-img" src="https://picsum.photos/300/150?random=2" mode="aspectFill" />
            <view class="activity-info">
              <text class="activity-title">邀请有礼</text>
              <text class="activity-desc">邀请好友得会员天数</text>
            </view>
          </view>
        </view>
      </view>

      <view class="footer-space"></view>
    </scroll-view>
  </view>
</template>

<script>
export default {
  name: 'VipCenter',
  data() {
    return {
      statusBarHeight: 0,
      scrollHeight: 0
    };
  },
  onLoad() {
    const sysInfo = uni.getSystemInfoSync();
    this.statusBarHeight = sysInfo.statusBarHeight || 20;
    this.scrollHeight = sysInfo.windowHeight - this.statusBarHeight - 44;
  },
  methods: {
    goBack() {
      uni.navigateBack();
    }
  }
};
</script>

<style lang="scss" scoped>
.vip-center-page {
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
  color: #fff;
}

.content {
  padding: 16px;
}

.vip-card {
  position: relative;
  border-radius: 16px;
  overflow: hidden;
  margin-bottom: 16px;
}

.card-bg {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(135deg, #d43535, #b82525);
}

.card-content {
  position: relative;
  z-index: 1;
  padding: 20px;
}

.vip-info {
  display: flex;
  align-items: center;
  margin-bottom: 16px;
}

.vip-avatar {
  width: 56px;
  height: 56px;
  border-radius: 50%;
  border: 3px solid rgba(255, 255, 255, 0.4);
}

.vip-user {
  margin-left: 12px;
}

.vip-name {
  display: block;
  font-size: 18px;
  font-weight: bold;
  color: #fff;
}

.vip-level {
  display: block;
  font-size: 12px;
  color: rgba(255, 255, 255, 0.8);
  margin-top: 4px;
}

.vip-duration {
  background: rgba(255, 255, 255, 0.2);
  border-radius: 20px;
  padding: 8px 16px;
  margin-bottom: 16px;
}

.duration-label {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.8);
}

.duration-date {
  font-size: 12px;
  color: #fff;
  font-weight: bold;
  margin-left: 8px;
}

.vip-benefits {
  display: flex;
  justify-content: space-around;
}

.benefit-item {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.benefit-icon {
  font-size: 24px;
  margin-bottom: 4px;
}

.benefit-text {
  font-size: 11px;
  color: rgba(255, 255, 255, 0.9);
}

.section {
  background: #fff;
  border-radius: 12px;
  padding: 16px;
  margin-bottom: 16px;
}

.section-title {
  font-size: 15px;
  font-weight: bold;
  color: #333;
  margin-bottom: 16px;
}

.privilege-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}

.privilege-item {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.privilege-icon-wrap {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: linear-gradient(135deg, #fdf2f2, #fee2e2);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 8px;
}

.privilege-icon {
  font-size: 22px;
}

.privilege-name {
  font-size: 13px;
  color: #333;
  font-weight: 500;
}

.privilege-desc {
  font-size: 11px;
  color: #999;
  margin-top: 2px;
}

.price-card {
  display: flex;
  gap: 12px;
}

.price-item {
  flex: 1;
  background: #f8f8f8;
  border-radius: 12px;
  padding: 16px 8px;
  text-align: center;
  position: relative;
  border: 2px solid transparent;
}

.price-item.popular {
  background: linear-gradient(135deg, #fff5f5, #ffe4e4);
  border-color: #ec4141;
}

.price-tag {
  position: absolute;
  top: -1px;
  left: 50%;
  transform: translateX(-50%);
  background: #ec4141;
  color: #fff;
  font-size: 10px;
  padding: 2px 10px;
  border-radius: 0 0 8px 8px;
}

.price-period {
  font-size: 13px;
  color: #666;
}

.price-amount {
  margin-top: 8px;
}

.price-symbol {
  font-size: 14px;
  color: #ec4141;
}

.price-number {
  font-size: 28px;
  color: #ec4141;
  font-weight: bold;
}

.price-discount {
  font-size: 10px;
  color: #999;
  margin-top: 4px;
}

.buy-btn {
  margin-top: 12px;
  background: #ec4141;
  color: #fff;
  font-size: 13px;
  padding: 8px;
  border-radius: 20px;
}

.price-item.popular .buy-btn {
  background: linear-gradient(135deg, #ec4141, #d43535);
}

.growth-card {
  padding: 16px;
  background: #f8f8f8;
  border-radius: 12px;
}

.growth-info {
  display: flex;
  justify-content: space-between;
  margin-bottom: 12px;
}

.growth-label {
  font-size: 13px;
  color: #666;
}

.growth-value {
  font-size: 24px;
  color: #ec4141;
  font-weight: bold;
}

.growth-bar {
  height: 8px;
  background: #f0f0f0;
  border-radius: 4px;
  overflow: hidden;
  margin-bottom: 8px;
}

.growth-progress {
  height: 100%;
  background: linear-gradient(90deg, #ec4141, #f87171);
  border-radius: 4px;
}

.growth-next {
  font-size: 12px;
  color: #999;
}

.activity-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.activity-item {
  display: flex;
  align-items: center;
  background: #f8f8f8;
  border-radius: 10px;
  overflow: hidden;
}

.activity-img {
  width: 100px;
  height: 60px;
}

.activity-info {
  flex: 1;
  padding: 12px;
}

.activity-title {
  display: block;
  font-size: 14px;
  color: #333;
  font-weight: 500;
}

.activity-desc {
  display: block;
  font-size: 12px;
  color: #999;
  margin-top: 4px;
}

.footer-space {
  height: 30px;
}
</style>