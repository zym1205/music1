<template>
  <view class="more-page">
    <view class="nav-bar" :style="{ paddingTop: statusBarHeight + 'px' }">
      <view class="nav-content">
        <view class="nav-back" @click="goBack">
          <text class="back-icon">‹</text>
        </view>
        <text class="nav-title">更多</text>
        <view class="nav-action"></view>
      </view>
    </view>

    <scroll-view class="content" scroll-y :style="{ height: scrollHeight + 'px' }">
      <view class="feature-grid">
        <view class="feature-item" @click="goToPage(item)" v-for="item in features" :key="item.id">
          <view class="feature-icon-wrap" :style="{ background: item.bgColor }">
            <text class="feature-icon">{{ item.icon }}</text>
          </view>
          <text class="feature-name">{{ item.name }}</text>
        </view>
      </view>

      <view class="section">
        <view class="section-title">音乐服务</view>
        <view class="menu-list">
          <view class="menu-item" @click="goToPage({ name: '音乐云盘' })">
            <text class="menu-icon">☁️</text>
            <text class="menu-label">音乐云盘</text>
            <text class="menu-desc">上传音乐至云端</text>
            <text class="menu-arrow">›</text>
          </view>
          <view class="menu-item" @click="goToPage({ name: '听歌识曲' })">
            <text class="menu-icon">🎶</text>
            <text class="menu-label">听歌识曲</text>
            <text class="menu-desc">识别正在播放的音乐</text>
            <text class="menu-arrow">›</text>
          </view>
          <view class="menu-item" @click="goToPage({ name: '音效设置' })">
            <text class="menu-icon">🎚️</text>
            <text class="menu-label">音效设置</text>
            <text class="menu-desc">均衡器、环绕声</text>
            <text class="menu-arrow">›</text>
          </view>
          <view class="menu-item" @click="goToPage({ name: '歌词设置' })">
            <text class="menu-icon">📝</text>
            <text class="menu-label">歌词设置</text>
            <text class="menu-desc">卡拉OK、翻译</text>
            <text class="menu-arrow">›</text>
          </view>
        </view>
      </view>

      <view class="section">
        <view class="section-title">社交互动</view>
        <view class="menu-list">
          <view class="menu-item" @click="goToPage({ name: '好友动态' })">
            <text class="menu-icon">💬</text>
            <text class="menu-label">好友动态</text>
            <text class="menu-desc">查看好友分享</text>
            <text class="menu-arrow">›</text>
          </view>
          <view class="menu-item" @click="goToPage({ name: '附近的人' })">
            <text class="menu-icon">📍</text>
            <text class="menu-label">附近的人</text>
            <text class="menu-desc">发现身边的音乐爱好者</text>
            <text class="menu-arrow">›</text>
          </view>
          <view class="menu-item" @click="goToPage({ name: '云村' })">
            <text class="menu-icon">🏠</text>
            <text class="menu-label">云村</text>
            <text class="menu-desc">音乐爱好者社区</text>
            <text class="menu-arrow">›</text>
          </view>
        </view>
      </view>

      <view class="section">
        <view class="section-title">其他功能</view>
        <view class="menu-list">
          <view class="menu-item" @click="goToPage({ name: '音乐闹钟' })">
            <text class="menu-icon">⏰</text>
            <text class="menu-label">音乐闹钟</text>
            <text class="menu-desc">用音乐唤醒每一天</text>
            <text class="menu-arrow">›</text>
          </view>
          <view class="menu-item" @click="goToPage({ name: '驾驶模式' })">
            <text class="menu-icon">🚗</text>
            <text class="menu-label">驾驶模式</text>
            <text class="menu-desc">更安全的驾车体验</text>
            <text class="menu-arrow">›</text>
          </view>
          <view class="menu-item" @click="goToPage({ name: '车载互联' })">
            <text class="menu-icon">🔗</text>
            <text class="menu-label">车载互联</text>
            <text class="menu-desc">连接车载设备</text>
            <text class="menu-arrow">›</text>
          </view>
          <view class="menu-item" @click="goToPage({ name: '亲子模式' })">
            <text class="menu-icon">👨‍👩‍👧</text>
            <text class="menu-label">亲子模式</text>
            <text class="menu-desc">专为儿童打造</text>
            <text class="menu-arrow">›</text>
          </view>
        </view>
      </view>

      <view class="section">
        <view class="section-title">工具</view>
        <view class="menu-list">
          <view class="menu-item" @click="goToPage({ name: '音乐转码' })">
            <text class="menu-icon">🔄</text>
            <text class="menu-label">音乐转码</text>
            <text class="menu-desc">转换音频格式</text>
            <text class="menu-arrow">›</text>
          </view>
          <view class="menu-item" @click="goToPage({ name: '文件扫描' })">
            <text class="menu-icon">🔍</text>
            <text class="menu-label">文件扫描</text>
            <text class="menu-desc">扫描本地音乐</text>
            <text class="menu-arrow">›</text>
          </view>
          <view class="menu-item" @click="goToPage({ name: '歌词编辑器' })">
            <text class="menu-icon">✏️</text>
            <text class="menu-label">歌词编辑器</text>
            <text class="menu-desc">编辑歌词内容</text>
            <text class="menu-arrow">›</text>
          </view>
        </view>
      </view>

      <view class="footer-space"></view>
    </scroll-view>
  </view>
</template>

<script>
export default {
  name: 'More',
  data() {
    return {
      statusBarHeight: 0,
      scrollHeight: 0,
      features: [
        { id: 1, name: '音乐云盘', icon: '☁️', bgColor: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' },
        { id: 2, name: '听歌识曲', icon: '🎶', bgColor: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)' },
        { id: 3, name: '音效设置', icon: '🎚️', bgColor: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)' },
        { id: 4, name: '歌词设置', icon: '📝', bgColor: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)' },
        { id: 5, name: '好友动态', icon: '💬', bgColor: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)' },
        { id: 6, name: '附近的人', icon: '📍', bgColor: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)' },
        { id: 7, name: '音乐闹钟', icon: '⏰', bgColor: 'linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)' },
        { id: 8, name: '驾驶模式', icon: '🚗', bgColor: 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)' },
        { id: 9, name: '车载互联', icon: '🔗', bgColor: 'linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)' },
        { id: 10, name: '亲子模式', icon: '👨‍👩‍👧', bgColor: 'linear-gradient(135deg, #a18cd1 0%, #fbc2eb 100%)' },
        { id: 11, name: '音乐转码', icon: '🔄', bgColor: 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)' },
        { id: 12, name: '云村', icon: '🏠', bgColor: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)' }
      ]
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
    goToPage(item) {
      uni.showToast({ title: item.name + '（功能待实现）', icon: 'none' });
    }
  }
};
</script>

<style lang="scss" scoped>
.more-page {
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

.feature-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 12px;
  margin-bottom: 16px;
}

.feature-item {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.feature-icon-wrap {
  width: 60px;
  height: 60px;
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 8px;
}

.feature-icon {
  font-size: 28px;
}

.feature-name {
  font-size: 11px;
  color: #333;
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
  height: 60px;
  border-bottom: 1px solid #f5f5f5;
}

.menu-item:last-child {
  border-bottom: none;
}

.menu-icon {
  font-size: 20px;
  margin-right: 12px;
}

.menu-label {
  flex: 1;
  font-size: 15px;
  color: #333;
}

.menu-desc {
  font-size: 12px;
  color: #999;
  margin-right: 8px;
}

.menu-arrow {
  font-size: 18px;
  color: #ccc;
}

.footer-space {
  height: 30px;
}
</style>