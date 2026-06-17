<template>
  <view class="page-container">
    <view class="nav-bar" :style="{ paddingTop: statusBarHeight + 'px' }">
      <view class="nav-content">
        <view class="nav-back" @click="goBack">
          <text class="back-icon">‹</text>
        </view>
        <text class="nav-title">双人空间</text>
        <view class="nav-placeholder"></view>
      </view>
    </view>
    <view class="content">
      <view class="main-section">
        <view class="section-title">💑 邀请好友一起听</view>
        <view class="invite-card">
          <view class="invite-icon">🎵</view>
          <text class="invite-text">与好友共享音乐时光</text>
          <view class="invite-btn">立即邀请</view>
        </view>
        <view class="friends-list">
          <view class="list-title">我的好友</view>
          <view v-for="friend in friends" :key="friend.id" class="friend-item">
            <image class="friend-avatar" :src="friend.avatar" mode="aspectFill" />
            <view class="friend-info">
              <text class="friend-name">{{ friend.name }}</text>
              <text class="friend-status">{{ friend.status }}</text>
            </view>
            <view class="friend-action">
              <text class="action-text">{{ friend.action }}</text>
            </view>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script>
export default {
  name: 'PairSpace',
  data() {
    return {
      statusBarHeight: 0,
      friends: [
        { id: 1, name: '音乐爱好者', avatar: 'https://picsum.photos/200/200?random=1', status: '在线', action: '一起听' },
        { id: 2, name: '歌单达人', avatar: 'https://picsum.photos/200/200?random=2', status: '在线', action: '一起听' },
        { id: 3, name: '深夜歌友', avatar: 'https://picsum.photos/200/200?random=3', status: '离线', action: '邀请' },
        { id: 4, name: 'K歌之王', avatar: 'https://picsum.photos/200/200?random=4', status: '在线', action: '一起听' },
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
.nav-placeholder {
  width: 44px;
}
.content {
  padding: 16px;
}
.main-section {
  background: #fff;
  border-radius: 12px;
  padding: 16px;
}
.section-title {
  font-size: 16px;
  font-weight: bold;
  color: #333;
  margin-bottom: 16px;
}
.invite-card {
  background: linear-gradient(135deg, #fef3f3, #ffeaea);
  border-radius: 12px;
  padding: 20px;
  text-align: center;
  margin-bottom: 16px;
}
.invite-icon {
  font-size: 48px;
  margin-bottom: 12px;
}
.invite-text {
  font-size: 14px;
  color: #666;
  display: block;
  margin-bottom: 12px;
}
.invite-btn {
  background: linear-gradient(135deg, #d43535, #b82525);
  color: #fff;
  font-size: 14px;
  padding: 8px 24px;
  border-radius: 20px;
  display: inline-block;
}
.friends-list {
  margin-top: 16px;
}
.list-title {
  font-size: 14px;
  color: #999;
  margin-bottom: 12px;
}
.friend-item {
  display: flex;
  align-items: center;
  padding: 12px 0;
  border-bottom: 1px solid #f0f0f0;
}
.friend-item:last-child {
  border-bottom: none;
}
.friend-avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
}
.friend-info {
  flex: 1;
  margin-left: 12px;
}
.friend-name {
  font-size: 14px;
  color: #333;
  display: block;
}
.friend-status {
  font-size: 12px;
  color: #999;
  margin-top: 2px;
  display: block;
}
.friend-action {
  background: #f5f5f5;
  padding: 6px 16px;
  border-radius: 16px;
}
.action-text {
  font-size: 12px;
  color: #d43535;
}
</style>