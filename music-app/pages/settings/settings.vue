<template>
  <view class="settings-page">
    <view class="nav-bar" :style="{ paddingTop: statusBarHeight + 'px' }">
      <view class="nav-content">
        <view class="nav-back" @click="goBack">
          <text class="back-icon">‹</text>
        </view>
        <text class="nav-title">设置</text>
        <view class="nav-action"></view>
      </view>
    </view>

    <scroll-view class="content" scroll-y :style="{ height: scrollHeight + 'px' }">
      <view class="section">
        <view class="section-title">账号与安全</view>
        <view class="menu-list">
          <view class="menu-item" @click="goToPage('修改密码')">
            <text class="menu-icon">🔐</text>
            <text class="menu-label">修改密码</text>
            <text class="menu-arrow">›</text>
          </view>
          <view class="menu-item" @click="goToPage('绑定手机')">
            <text class="menu-icon">📱</text>
            <text class="menu-label">绑定手机</text>
            <text class="menu-arrow">›</text>
          </view>
          <view class="menu-item" @click="goToPage('第三方绑定')">
            <text class="menu-icon">🔗</text>
            <text class="menu-label">第三方绑定</text>
            <text class="menu-arrow">›</text>
          </view>
        </view>
      </view>

      <view class="section">
        <view class="section-title">播放与下载</view>
        <view class="menu-list">
          <view class="menu-item">
            <text class="menu-icon">🎵</text>
            <text class="menu-label">播放音质</text>
            <text class="menu-value">标准</text>
            <text class="menu-arrow">›</text>
          </view>
          <view class="menu-item">
            <text class="menu-icon">⬇️</text>
            <text class="menu-label">下载音质</text>
            <text class="menu-value">高清</text>
            <text class="menu-arrow">›</text>
          </view>
          <view class="menu-item">
            <text class="menu-icon">📁</text>
            <text class="menu-label">下载目录</text>
            <text class="menu-value">默认</text>
            <text class="menu-arrow">›</text>
          </view>
          <view class="menu-item">
            <text class="menu-icon">🔄</text>
            <text class="menu-label">自动播放</text>
            <switch class="menu-switch" :checked="autoPlay" @change="toggleAutoPlay" />
          </view>
          <view class="menu-item">
            <text class="menu-icon">🔀</text>
            <text class="menu-label">随机播放</text>
            <switch class="menu-switch" :checked="shufflePlay" @change="toggleShuffle" />
          </view>
        </view>
      </view>

      <view class="section">
        <view class="section-title">通用设置</view>
        <view class="menu-list">
          <view class="menu-item">
            <text class="menu-icon">🌙</text>
            <text class="menu-label">深色模式</text>
            <switch class="menu-switch" :checked="darkMode" @change="toggleDarkMode" />
          </view>
          <view class="menu-item">
            <text class="menu-icon">🔔</text>
            <text class="menu-label">通知</text>
            <switch class="menu-switch" :checked="notifications" @change="toggleNotifications" />
          </view>
          <view class="menu-item" @click="goToPage('隐私设置')">
            <text class="menu-icon">🔒</text>
            <text class="menu-label">隐私设置</text>
            <text class="menu-arrow">›</text>
          </view>
          <view class="menu-item" @click="goToPage('存储空间')">
            <text class="menu-icon">💾</text>
            <text class="menu-label">存储空间</text>
            <text class="menu-value">2.5 GB</text>
            <text class="menu-arrow">›</text>
          </view>
        </view>
      </view>

      <view class="section">
        <view class="section-title">关于</view>
        <view class="menu-list">
          <view class="menu-item" @click="goToPage('关于网易云音乐')">
            <text class="menu-icon">ℹ️</text>
            <text class="menu-label">关于网易云音乐</text>
            <text class="menu-arrow">›</text>
          </view>
          <view class="menu-item" @click="goToPage('帮助与反馈')">
            <text class="menu-icon">❓</text>
            <text class="menu-label">帮助与反馈</text>
            <text class="menu-arrow">›</text>
          </view>
          <view class="menu-item">
            <text class="menu-icon">📊</text>
            <text class="menu-label">版本号</text>
            <text class="menu-value">2.9.0</text>
          </view>
        </view>
      </view>

      <view class="logout-section">
        <button class="logout-btn" @click="handleLogout">退出登录</button>
      </view>

      <view class="footer-space"></view>
    </scroll-view>
  </view>
</template>

<script>
export default {
  name: 'Settings',
  data() {
    return {
      statusBarHeight: 0,
      scrollHeight: 0,
      autoPlay: true,
      shufflePlay: false,
      darkMode: false,
      notifications: true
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
    },
    goToPage(title) {
      uni.showToast({ title: title + '（功能待实现）', icon: 'none' });
    },
    toggleAutoPlay(e) {
      this.autoPlay = e.detail.value;
      uni.showToast({ title: this.autoPlay ? '已开启自动播放' : '已关闭自动播放', icon: 'none' });
    },
    toggleShuffle(e) {
      this.shufflePlay = e.detail.value;
      uni.showToast({ title: this.shufflePlay ? '已开启随机播放' : '已关闭随机播放', icon: 'none' });
    },
    toggleDarkMode(e) {
      this.darkMode = e.detail.value;
      uni.showToast({ title: this.darkMode ? '已开启深色模式' : '已关闭深色模式', icon: 'none' });
    },
    toggleNotifications(e) {
      this.notifications = e.detail.value;
      uni.showToast({ title: this.notifications ? '已开启通知' : '已关闭通知', icon: 'none' });
    },
    handleLogout() {
      uni.showModal({
        title: '确认退出',
        content: '确定要退出登录吗？',
        success: (res) => {
          if (res.confirm) {
            uni.removeStorageSync('isLogin');
            uni.removeStorageSync('userInfo');
            uni.redirectTo({ url: '/pages/login/login' });
          }
        }
      });
    }
  }
};
</script>

<style lang="scss" scoped>
.settings-page {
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
}

.content {
  padding: 16px;
}

.section {
  background: #fff;
  border-radius: 12px;
  margin-bottom: 12px;
  overflow: hidden;
}

.section-title {
  font-size: 12px;
  color: #999;
  padding: 12px 16px;
  margin-bottom: 0;
}

.menu-list {
  padding: 0 16px;
}

.menu-item {
  display: flex;
  align-items: center;
  height: 52px;
  border-bottom: 1px solid #f5f5f5;
}

.menu-item:last-child {
  border-bottom: none;
}

.menu-icon {
  font-size: 18px;
  margin-right: 12px;
}

.menu-label {
  flex: 1;
  font-size: 15px;
  color: #333;
}

.menu-value {
  font-size: 14px;
  color: #999;
  margin-right: 8px;
}

.menu-arrow {
  font-size: 18px;
  color: #ccc;
}

.menu-switch {
  transform: scale(0.85);
}

.logout-section {
  padding: 20px 16px;
}

.logout-btn {
  width: 100%;
  height: 44px;
  background: #fff;
  color: #ec4141;
  font-size: 15px;
  border-radius: 22px;
  border: 1px solid #ec4141;
}

.footer-space {
  height: 30px;
}
</style>