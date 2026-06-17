<template>
  <view class="live-detail-page">
    <view class="nav-bar" :style="{ paddingTop: statusBarHeight + 'px' }">
      <view class="nav-content">
        <view class="nav-back" @click="goBack">
          <text class="back-icon">‹</text>
        </view>
        <text class="nav-title">直播中</text>
        <view class="nav-right">
          <text class="nav-icon">⋮</text>
        </view>
      </view>
    </view>

    <view class="live-header">
      <image class="live-bg" :src="liveInfo.coverUrl" mode="aspectFill" />
      <view class="live-overlay"></view>
      <view class="live-header-content">
        <view class="live-badge-wrap">
          <view class="live-badge">LIVE</view>
          <view class="live-viewers">
            <text class="viewer-icon">👥</text>
            <text class="viewer-count">{{ liveInfo.viewers }}</text>
          </view>
        </view>
        <text class="live-title">{{ liveInfo.title }}</text>
        <view class="live-host-info">
          <image class="host-avatar" :src="liveInfo.avatarUrl" mode="aspectFill" />
          <view class="host-text">
            <text class="host-name">{{ liveInfo.host }}</text>
            <text class="host-follow">+ 关注</text>
          </view>
        </view>
      </view>
    </view>

    <view class="live-chat-section">
      <view class="chat-header">
        <text class="chat-title">聊天室</text>
        <text class="chat-count">{{ chatMessages.length }} 人在线</text>
      </view>
      <scroll-view 
        class="chat-scroll" 
        scroll-y 
        :style="{ height: chatHeight + 'px' }"
        :scroll-into-view="scrollToId"
        scroll-with-animation
      >
        <view 
          v-for="(msg, idx) in chatMessages" 
          :key="idx" 
          :id="'msg-' + idx"
          class="chat-message"
        >
          <text class="msg-user">{{ msg.user }}:</text>
          <text class="msg-content">{{ msg.content }}</text>
        </view>
      </scroll-view>
      <view class="chat-input-wrap">
        <input 
          class="chat-input" 
          v-model="inputMsg" 
          placeholder="说点什么..." 
          @confirm="sendMessage"
        />
        <view class="send-btn" @click="sendMessage">发送</view>
      </view>
    </view>

    <view class="live-actions">
      <view class="action-item">
        <text class="action-icon">❤️</text>
        <text class="action-text">点赞</text>
      </view>
      <view class="action-item">
        <text class="action-icon">💬</text>
        <text class="action-text">弹幕</text>
      </view>
      <view class="action-item">
        <text class="action-icon">🎁</text>
        <text class="action-text">礼物</text>
      </view>
      <view class="action-item">
        <text class="action-icon">🔗</text>
        <text class="action-text">分享</text>
      </view>
    </view>
  </view>
</template>

<script>
import { liveData } from '@/utils/mock.js';

export default {
  data() {
    return {
      statusBarHeight: 20,
      chatHeight: 300,
      scrollToId: '',
      inputMsg: '',
      liveInfo: {},
      chatMessages: [
        { user: '音乐爱好者', content: '这首歌好好听！' },
        { user: '路人甲', content: '主播唱得太棒了' },
        { user: '粉丝团', content: '支持主播！' },
        { user: '新来的', content: '第一次来，求带' },
        { user: '资深听众', content: '每天都来听' },
        { user: '小明', content: '这首歌叫什么名字？' },
        { user: '管理员', content: '欢迎大家来到直播间' },
        { user: '小红', content: '666666' },
        { user: '路人乙', content: '主播辛苦了！' },
        { user: '忠实粉丝', content: '打卡第30天' }
      ]
    };
  },
  onLoad(options) {
    const sys = uni.getSystemInfoSync();
    this.statusBarHeight = sys.statusBarHeight || 20;
    this.chatHeight = sys.windowHeight - 200 - 44 - this.statusBarHeight - 60;
    
    const id = parseInt(options.id);
    const category = parseInt(options.category);
    const categoryData = liveData[category] || [];
    this.liveInfo = categoryData.find(item => item.id === id) || {};
    
    if (!this.liveInfo.id) {
      this.liveInfo = {
        title: '直播已结束',
        host: '未知主播',
        viewers: '0',
        coverUrl: 'https://picsum.photos/300/200?random=default',
        avatarUrl: 'https://picsum.photos/100/100?random=avatar'
      };
    }
  },
  methods: {
    goBack() {
      uni.navigateBack();
    },
    sendMessage() {
      if (!this.inputMsg.trim()) return;
      this.chatMessages.push({
        user: '我',
        content: this.inputMsg
      });
      this.inputMsg = '';
      setTimeout(() => {
        this.scrollToId = 'msg-' + (this.chatMessages.length - 1);
      }, 100);
    }
  }
};
</script>

<style lang="scss" scoped>
$red: #ec4141;

.live-detail-page {
  min-height: 100vh;
  background: #000;
}

.nav-bar {
  background: rgba(0,0,0,0.5);
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
}
.nav-content {
  height: 44px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 12px;
}
.nav-back {
  width: 44px;
  height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.back-icon {
  font-size: 28px;
  color: #fff;
  font-weight: bold;
}
.nav-title {
  font-size: 16px;
  font-weight: bold;
  color: #fff;
}
.nav-right {
  width: 44px;
  height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.nav-icon {
  font-size: 20px;
  color: #fff;
}

.live-header {
  position: relative;
  height: 240px;
}
.live-bg {
  width: 100%;
  height: 100%;
}
.live-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(transparent, rgba(0,0,0,0.8));
}
.live-header-content {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 20px 15px;
}
.live-badge-wrap {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 10px;
}
.live-badge {
  background: $red;
  color: #fff;
  font-size: 12px;
  font-weight: bold;
  padding: 4px 10px;
  border-radius: 4px;
}
.live-viewers {
  background: rgba(0,0,0,0.6);
  color: #fff;
  font-size: 12px;
  padding: 4px 10px;
  border-radius: 12px;
  display: flex;
  align-items: center;
}
.viewer-icon {
  font-size: 12px;
  margin-right: 4px;
}
.live-title {
  font-size: 18px;
  font-weight: bold;
  color: #fff;
  display: block;
  margin-bottom: 12px;
}
.live-host-info {
  display: flex;
  align-items: center;
}
.host-avatar {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  border: 2px solid $red;
}
.host-text {
  flex: 1;
  margin-left: 12px;
}
.host-name {
  font-size: 14px;
  color: #fff;
  display: block;
}
.host-follow {
  font-size: 12px;
  color: $red;
  margin-top: 4px;
}

.live-chat-section {
  padding: 0 15px;
}
.chat-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px 0;
  border-bottom: 1px solid #333;
}
.chat-title {
  font-size: 15px;
  color: #fff;
  font-weight: bold;
}
.chat-count {
  font-size: 12px;
  color: #999;
}
.chat-scroll {
  padding: 10px 0;
}
.chat-message {
  display: flex;
  margin-bottom: 8px;
}
.msg-user {
  font-size: 13px;
  color: #ff9800;
  margin-right: 8px;
  flex-shrink: 0;
}
.msg-content {
  font-size: 13px;
  color: #fff;
  word-break: break-all;
}
.chat-input-wrap {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 0;
  border-top: 1px solid #333;
}
.chat-input {
  flex: 1;
  height: 40px;
  background: #333;
  border-radius: 20px;
  padding: 0 15px;
  color: #fff;
  font-size: 14px;
}
.send-btn {
  width: 60px;
  height: 40px;
  background: $red;
  border-radius: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  font-size: 14px;
}

.live-actions {
  display: flex;
  justify-content: space-around;
  padding: 15px 0;
  background: #111;
  border-top: 1px solid #333;
}
.action-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 5px;
}
.action-icon {
  font-size: 28px;
}
.action-text {
  font-size: 11px;
  color: #999;
}
</style>