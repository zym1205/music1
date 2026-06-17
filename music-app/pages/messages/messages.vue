<template>
  <view class="page-container">
    <view class="nav-bar" :style="{ paddingTop: statusBarHeight + 'px' }">
      <view class="nav-content">
        <view class="nav-back" @click="goBack">
          <text class="back-icon">‹</text>
        </view>
        <text class="nav-title">我的消息</text>
        <view class="nav-action">
          <text class="action-icon">⚙</text>
        </view>
      </view>
    </view>
    <view class="content">
      <view class="message-tabs">
        <view :class="['tab-item', { active: activeTab === 'all' }]" @click="activeTab = 'all'">
          <text>全部</text>
          <view class="tab-badge">37</view>
        </view>
        <view :class="['tab-item', { active: activeTab === 'system' }]" @click="activeTab = 'system'">
          <text>系统</text>
        </view>
        <view :class="['tab-item', { active: activeTab === 'private' }]" @click="activeTab = 'private'">
          <text>私信</text>
        </view>
      </view>
      <view class="message-list">
        <view v-for="msg in messages" :key="msg.id" class="message-item">
          <image class="msg-avatar" :src="msg.avatar" mode="aspectFill" />
          <view class="msg-content">
            <view class="msg-header">
              <text class="msg-name">{{ msg.name }}</text>
              <text class="msg-time">{{ msg.time }}</text>
            </view>
            <text class="msg-preview">{{ msg.preview }}</text>
          </view>
          <view v-if="msg.badge" class="msg-badge">{{ msg.badge }}</view>
        </view>
      </view>
    </view>
  </view>
</template>

<script>
export default {
  name: 'Messages',
  data() {
    return {
      statusBarHeight: 0,
      activeTab: 'all',
      messages: [
        { id: 1, name: '网易云音乐', avatar: 'https://picsum.photos/200/200?random=1', time: '5分钟前', preview: '您的每日推荐已更新', badge: '12' },
        { id: 2, name: '音乐爱好者', avatar: 'https://picsum.photos/200/200?random=2', time: '1小时前', preview: '一起听歌吗？', badge: '' },
        { id: 3, name: '系统通知', avatar: 'https://picsum.photos/200/200?random=3', time: '2小时前', preview: '您的会员即将到期', badge: '1' },
        { id: 4, name: '歌单达人', avatar: 'https://picsum.photos/200/200?random=4', time: '昨天', preview: '分享了歌单「深夜治愈」', badge: '' },
        { id: 5, name: '活动中心', avatar: 'https://picsum.photos/200/200?random=5', time: '昨天', preview: '新活动「夏日音乐节」已上线', badge: '3' },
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
  color: #fff;
}
.content {
  padding-top: 12px;
}
.message-tabs {
  display: flex;
  background: #fff;
  padding: 0 16px;
}
.tab-item {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 14px 0;
  position: relative;
}
.tab-item text {
  font-size: 14px;
  color: #666;
}
.tab-item.active text {
  color: #d43535;
  font-weight: bold;
}
.tab-item.active::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 24px;
  height: 2px;
  background: #d43535;
}
.tab-badge {
  background: #ec4141;
  color: #fff;
  font-size: 10px;
  border-radius: 9px;
  padding: 1px 6px;
  margin-left: 4px;
}
.message-list {
  padding: 0 16px;
}
.message-item {
  display: flex;
  align-items: center;
  padding: 14px 0;
  border-bottom: 1px solid #f0f0f0;
  background: #fff;
}
.message-item:first-child {
  border-radius: 12px 12px 0 0;
  margin-top: 12px;
  padding-top: 16px;
}
.message-item:last-child {
  border-radius: 0 0 12px 12px;
  border-bottom: none;
  padding-bottom: 16px;
}
.msg-avatar {
  width: 44px;
  height: 44px;
  border-radius: 50%;
}
.msg-content {
  flex: 1;
  margin-left: 12px;
}
.msg-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.msg-name {
  font-size: 15px;
  color: #333;
  font-weight: bold;
}
.msg-time {
  font-size: 12px;
  color: #999;
}
.msg-preview {
  font-size: 13px;
  color: #999;
  margin-top: 4px;
  display: block;
}
.msg-badge {
  background: #ec4141;
  color: #fff;
  font-size: 10px;
  border-radius: 9px;
  padding: 2px 7px;
  min-width: 16px;
  text-align: center;
}
</style>