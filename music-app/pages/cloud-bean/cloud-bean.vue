<template>
  <view class="page-container">
    <view class="nav-bar" :style="{ paddingTop: statusBarHeight + 'px' }">
      <view class="nav-content">
        <view class="nav-back" @click="goBack">
          <text class="back-icon">‹</text>
        </view>
        <text class="nav-title">我的云贝</text>
        <view class="nav-action">
          <text class="action-text">明细</text>
        </view>
      </view>
    </view>
    <view class="content">
      <view class="bean-header">
        <view class="bean-amount">
          <text class="amount-number">{{ beanAmount }}</text>
          <text class="amount-unit">云贝</text>
        </view>
        <text class="bean-tips">可在云贝商城兑换商品</text>
        <view class="bean-actions">
          <view class="action-item">
            <text class="action-icon">🎁</text>
            <text class="action-label">兑换中心</text>
          </view>
          <view class="action-item">
            <text class="action-icon">🎯</text>
            <text class="action-label">任务中心</text>
          </view>
          <view class="action-item">
            <text class="action-icon">💰</text>
            <text class="action-label">充值云贝</text>
          </view>
        </view>
      </view>
      <view class="section">
        <view class="section-header">
          <text class="section-title">获取云贝</text>
        </view>
        <view class="task-list">
          <view v-for="task in tasks" :key="task.id" class="task-item">
            <view class="task-icon">{{ task.icon }}</view>
            <view class="task-info">
              <text class="task-name">{{ task.name }}</text>
              <text class="task-desc">{{ task.desc }}</text>
            </view>
            <view :class="['task-btn', { completed: task.completed }]">
              <text>{{ task.completed ? '已完成' : '去完成' }}</text>
            </view>
          </view>
        </view>
      </view>
      <view class="section">
        <view class="section-header">
          <text class="section-title">热门兑换</text>
        </view>
        <view class="goods-list">
          <view v-for="good in goods" :key="good.id" class="goods-item">
            <image class="goods-img" :src="good.image" mode="aspectFill" />
            <text class="goods-name">{{ good.name }}</text>
            <text class="goods-price">{{ good.price }} 云贝</text>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script>
export default {
  name: 'CloudBean',
  data() {
    return {
      statusBarHeight: 0,
      beanAmount: 1280,
      tasks: [
        { id: 1, icon: '🎵', name: '听歌30分钟', desc: '每日首次完成得2云贝', completed: false },
        { id: 2, icon: '❤️', name: '收藏歌曲', desc: '收藏3首歌曲得1云贝', completed: true },
        { id: 3, icon: '📝', name: '发布评论', desc: '发布3条评论得2云贝', completed: false },
        { id: 4, icon: '👥', name: '邀请好友', desc: '成功邀请得10云贝', completed: false },
      ],
      goods: [
        { id: 1, name: '黑胶VIP月卡', price: 980, image: 'https://picsum.photos/200/200?random=1' },
        { id: 2, name: '音乐周边礼包', price: 580, image: 'https://picsum.photos/200/200?random=2' },
        { id: 3, name: '演唱会门票', price: 1980, image: 'https://picsum.photos/200/200?random=3' },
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
.action-text {
  font-size: 14px;
  color: #fff;
}
.content {
  padding: 16px;
}
.bean-header {
  background: linear-gradient(135deg, #6c5ce7, #a29bfe);
  border-radius: 16px;
  padding: 24px;
  text-align: center;
  margin-bottom: 16px;
}
.bean-amount {
  display: flex;
  align-items: baseline;
  justify-content: center;
}
.amount-number {
  font-size: 48px;
  font-weight: bold;
  color: #fff;
}
.amount-unit {
  font-size: 18px;
  color: rgba(255,255,255,0.8);
  margin-left: 8px;
}
.bean-tips {
  font-size: 12px;
  color: rgba(255,255,255,0.7);
  margin-top: 8px;
  display: block;
}
.bean-actions {
  display: flex;
  justify-content: space-around;
  margin-top: 20px;
}
.action-item {
  display: flex;
  flex-direction: column;
  align-items: center;
}
.action-icon {
  font-size: 28px;
}
.action-label {
  font-size: 12px;
  color: rgba(255,255,255,0.9);
  margin-top: 6px;
}
.section {
  background: #fff;
  border-radius: 12px;
  padding: 16px;
  margin-bottom: 12px;
}
.section-header {
  margin-bottom: 16px;
}
.section-title {
  font-size: 16px;
  font-weight: bold;
  color: #333;
}
.task-list {
  padding: 0;
}
.task-item {
  display: flex;
  align-items: center;
  padding: 12px 0;
  border-bottom: 1px solid #f5f5f5;
}
.task-item:last-child {
  border-bottom: none;
}
.task-icon {
  font-size: 24px;
  width: 40px;
  text-align: center;
}
.task-info {
  flex: 1;
  margin-left: 12px;
}
.task-name {
  font-size: 14px;
  color: #333;
  display: block;
}
.task-desc {
  font-size: 12px;
  color: #999;
  margin-top: 2px;
  display: block;
}
.task-btn {
  background: #f5f5f5;
  padding: 6px 14px;
  border-radius: 16px;
}
.task-btn text {
  font-size: 12px;
  color: #6c5ce7;
}
.task-btn.completed {
  background: #e8e4ff;
}
.task-btn.completed text {
  color: #999;
}
.goods-list {
  display: flex;
  justify-content: space-between;
}
.goods-item {
  width: 31%;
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
  font-size: 12px;
  color: #6c5ce7;
  margin-top: 4px;
  display: block;
}
</style>