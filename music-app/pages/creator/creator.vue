<template>
  <view class="page-container">
    <view class="nav-bar" :style="{ paddingTop: statusBarHeight + 'px' }">
      <view class="nav-content">
        <view class="nav-back" @click="goBack">
          <text class="back-icon">‹</text>
        </view>
        <text class="nav-title">创作者中心</text>
        <view class="nav-placeholder"></view>
      </view>
    </view>
    <view class="content">
      <view class="stats-card">
        <view class="stat-item">
          <text class="stat-value">{{ stats.playCount }}</text>
          <text class="stat-label">播放量</text>
        </view>
        <view class="stat-divider"></view>
        <view class="stat-item">
          <text class="stat-value">{{ stats.followerCount }}</text>
          <text class="stat-label">粉丝数</text>
        </view>
        <view class="stat-divider"></view>
        <view class="stat-item">
          <text class="stat-value">{{ stats.likeCount }}</text>
          <text class="stat-label">获赞数</text>
        </view>
      </view>
      <view class="quick-actions">
        <view class="action-card" v-for="action in quickActions" :key="action.id" @click="onActionClick(action.id)">
          <text class="action-icon">{{ action.icon }}</text>
          <text class="action-name">{{ action.name }}</text>
        </view>
      </view>
      <view class="section">
        <view class="section-header">
          <text class="section-title">我的作品</text>
          <text class="section-more">查看全部 ›</text>
        </view>
        <view class="works-list">
          <view v-for="work in works" :key="work.id" class="work-item">
            <image class="work-cover" :src="work.cover" mode="aspectFill" />
            <view class="work-info">
              <text class="work-title">{{ work.title }}</text>
              <text class="work-stats">{{ work.playCount }}播放 · {{ work.likeCount }}赞</text>
            </view>
          </view>
        </view>
      </view>
      <view class="section">
        <view class="section-header">
          <text class="section-title">创作数据</text>
        </view>
        <view class="data-card">
          <view class="data-row">
            <text class="data-label">昨日播放</text>
            <text class="data-value">+128</text>
          </view>
          <view class="data-row">
            <text class="data-label">新增粉丝</text>
            <text class="data-value">+23</text>
          </view>
          <view class="data-row">
            <text class="data-label">累计获赞</text>
            <text class="data-value">+567</text>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script>
export default {
  name: 'Creator',
  data() {
    return {
      statusBarHeight: 0,
      stats: {
        playCount: '12.5万',
        followerCount: '3.2万',
        likeCount: '8.9万'
      },
      quickActions: [
        { id: 'upload', icon: '📤', name: '上传作品' },
        { id: 'draft', icon: '📝', name: '草稿箱' },
        { id: 'analytics', icon: '📊', name: '数据中心' },
        { id: 'help', icon: '❓', name: '帮助中心' },
      ],
      works: [
        { id: 1, title: '原创歌曲Demo', cover: 'https://picsum.photos/200/200?random=1', playCount: '1.2万', likeCount: '567' },
        { id: 2, title: '翻唱合集', cover: 'https://picsum.photos/200/200?random=2', playCount: '8.9千', likeCount: '423' },
        { id: 3, title: '音乐分享', cover: 'https://picsum.photos/200/200?random=3', playCount: '3.5千', likeCount: '234' },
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
    },
    onActionClick(id) {
      uni.showToast({ title: quickActions.find(a => a.id === id)?.name + '（功能待实现）', icon: 'none' });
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
.nav-placeholder {
  width: 44px;
}
.content {
  padding: 16px;
}
.stats-card {
  background: linear-gradient(135deg, #d43535, #b82525);
  border-radius: 16px;
  padding: 24px;
  display: flex;
  justify-content: space-around;
  margin-bottom: 16px;
}
.stat-item {
  text-align: center;
}
.stat-value {
  font-size: 28px;
  font-weight: bold;
  color: #fff;
  display: block;
}
.stat-label {
  font-size: 12px;
  color: rgba(255,255,255,0.8);
  margin-top: 4px;
  display: block;
}
.stat-divider {
  width: 1px;
  background: rgba(255,255,255,0.3);
}
.quick-actions {
  display: flex;
  justify-content: space-between;
  margin-bottom: 16px;
}
.action-card {
  width: 23%;
  background: #fff;
  border-radius: 12px;
  padding: 16px 0;
  text-align: center;
}
.action-icon {
  font-size: 28px;
  display: block;
}
.action-name {
  font-size: 12px;
  color: #666;
  margin-top: 8px;
  display: block;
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
.works-list {
  padding: 0;
}
.work-item {
  display: flex;
  align-items: center;
  padding: 12px 0;
  border-bottom: 1px solid #f5f5f5;
}
.work-item:last-child {
  border-bottom: none;
}
.work-cover {
  width: 60px;
  height: 60px;
  border-radius: 8px;
}
.work-info {
  flex: 1;
  margin-left: 12px;
}
.work-title {
  font-size: 14px;
  color: #333;
  display: block;
}
.work-stats {
  font-size: 12px;
  color: #999;
  margin-top: 4px;
  display: block;
}
.data-card {
  padding: 0;
}
.data-row {
  display: flex;
  justify-content: space-between;
  padding: 12px 0;
  border-bottom: 1px solid #f5f5f5;
}
.data-row:last-child {
  border-bottom: none;
}
.data-label {
  font-size: 14px;
  color: #666;
}
.data-value {
  font-size: 14px;
  color: #27ae60;
  font-weight: bold;
}
</style>