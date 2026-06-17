<template>
  <view class="profile-page">
    <!-- 顶部区域：模糊头像背景 + 用户信息 -->
    <view class="header-section">
      <!-- 头像模糊背景层 -->
      <view class="header-blur-bg">
        <image class="blur-avatar" :src="avatarUrl" mode="aspectFill" />
        <view class="blur-overlay"></view>
      </view>

      <!-- 浮动导航栏 -->
      <view class="float-nav" :style="{ paddingTop: statusBarHeight + 'px' }">
        <view class="nav-content">
          <view class="nav-left" @click="showSidebar = true">
            <SvgIcon name="menu" :size="20" color="rgba(255,255,255,0.85)" />
          </view>
          <view class="nav-right">
            <view class="nav-btn" @click="onAddNote">
              <SvgIcon name="plus" :size="20" color="rgba(255,255,255,0.85)" />
            </view>
            <view class="nav-btn" @click="onSearch">
              <SvgIcon name="search" :size="19" color="rgba(255,255,255,0.85)" />
            </view>
            <view class="nav-btn" @click="onMore">
              <SvgIcon name="ellipsis" :size="19" color="rgba(255,255,255,0.85)" />
            </view>
          </view>
        </view>
      </view>

      <!-- 头像区 -->
      <view class="avatar-section">
        <view class="avatar-ring">
          <image class="user-avatar" :src="avatarUrl" mode="aspectFill" />
        </view>
      </view>

      <!-- 用户名 + VIP -->
      <view class="name-row">
        <text class="nickname">老干妈 yeah</text>
        <view class="vip-record">
          <view class="vip-dot"></view>
          <text class="vip-text">VIP・叁</text>
        </view>
      </view>

      <!-- 徽章 -->
      <view class="badge-row">
        <text class="badge-text">5 枚徽章</text>
      </view>

      <!-- 数据行 -->
      <view class="stats-row">
        <text class="stats-text">25 关注</text>
        <text class="stats-divider">/</text>
        <text class="stats-text">72 粉丝</text>
        <text class="stats-divider">/</text>
        <text class="stats-text">Lv.6</text>
        <text class="stats-divider">/</text>
        <text class="stats-text">530 小时</text>
      </view>

      <!-- 功能按钮区 -->
      <view class="quick-actions">
        <view
          v-for="a in quickActions"
          :key="a.id"
          class="action-item"
          @click="onAction(a.name)"
        >
          <view class="action-icon-box">
            <SvgIcon :name="a.icon" :size="15" color="rgba(255,255,255,0.6)" />
          </view>
          <text class="action-name">{{ a.name }}</text>
        </view>
      </view>
    </view>

    <!-- 滚动内容区 -->
    <scroll-view
      class="page-scroll"
      scroll-y
      :style="{ height: scrollHeight + 'px' }"
      :show-scrollbar="false"
    >
      <!-- 标签栏：音乐 / 播客 / 笔记 -->
      <view class="content-tabs">
        <view
          v-for="tab in contentTabs"
          :key="tab.id"
          class="content-tab"
          :class="{ active: activeContentTab === tab.id }"
          @click="switchContentTab(tab.id)"
        >
          <text class="ctab-text">{{ tab.name }}</text>
          <view v-if="activeContentTab === tab.id" class="ctab-indicator"></view>
        </view>
      </view>

      <!-- 创建的歌单 -->
      <view class="section">
        <view class="section-header">
          <text class="section-title">创建的歌单</text>
          <text class="section-count">{{ myPlaylists.length }}个</text>
        </view>
        <view
          v-for="item in myPlaylists"
          :key="item.id"
          class="playlist-item"
          @click="goPlaylist(item)"
        >
          <image class="pl-cover" :src="item.coverUrl" mode="aspectFill" />
          <view class="pl-info">
            <text class="pl-name">{{ item.name }}</text>
            <text class="pl-desc">{{ item.count }}首 · 播放{{ item.playCount }}</text>
          </view>
          <view class="pl-actions">
            <view class="heart-btn" @click.stop="onHeartMode(item)">
              <SvgIcon name="heart" :size="12" color="#ec4141" />
              <text class="heart-text">心动模式</text>
            </view>
            <view class="pl-more-btn" @click.stop="onPlaylistMore(item)">
              <SvgIcon name="ellipsis" :size="16" color="#ccc" />
            </view>
          </view>
        </view>
      </view>

      <!-- 收藏的歌单 -->
      <view class="section">
        <view class="section-header">
          <text class="section-title">收藏的歌单</text>
          <text class="section-count">{{ collectedPlaylists.length }}个</text>
        </view>
        <view
          v-for="item in collectedPlaylists"
          :key="item.id"
          class="playlist-item"
          @click="goPlaylist(item)"
        >
          <image class="pl-cover" :src="item.coverUrl" mode="aspectFill" />
          <view class="pl-info">
            <text class="pl-name">{{ item.name }}</text>
            <text class="pl-desc">{{ item.count }}首 · {{ item.playCount }} · by {{ item.creator }}</text>
          </view>
          <view class="pl-actions">
            <view class="heart-btn" @click.stop="onHeartMode(item)">
              <SvgIcon name="heart" :size="12" color="#ec4141" />
              <text class="heart-text">心动模式</text>
            </view>
            <view class="pl-more-btn" @click.stop="onPlaylistMore(item)">
              <SvgIcon name="ellipsis" :size="16" color="#ccc" />
            </view>
          </view>
        </view>
      </view>

      <!-- 更多模块 -->
      <view class="section">
        <view class="section-header">
          <text class="section-title">更多</text>
        </view>
        <view
          v-for="s in moreOptions"
          :key="s.id"
          class="setting-item"
          @click="onMoreOption(s)"
        >
          <SvgIcon :name="s.icon" :size="18" color="#666" />
          <text class="setting-name">{{ s.name }}</text>
          <SvgIcon name="chevron-right" :size="18" color="#ccc" />
        </view>
      </view>

      <!-- 退出登录 -->
      <view class="logout-section">
        <view class="logout-btn" @click="handleLogout">
          <text class="logout-text">退出登录</text>
        </view>
      </view>

      <view class="bottom-placeholder"></view>
    </scroll-view>

    <!-- 侧边栏 -->
    <Sidebar :visible="showSidebar" @close="showSidebar = false" />
    <!-- 底部播放栏 -->
    <PlayerBar />
    <!-- 自定义 tabbar -->
    <CustomTabBar :currentIndex="3" />
  </view>
</template>

<script>
import { myPlaylists, collectedPlaylists } from '@/utils/mock.js';
import PlayerBar from '@/components/PlayerBar.vue';
import SvgIcon from '@/components/icons/SvgIcon.vue';
import Sidebar from '@/components/Sidebar.vue';
import CustomTabBar from '@/components/CustomTabBar.vue';

export default {
  components: { PlayerBar, SvgIcon, Sidebar, CustomTabBar },
  data() {
    return {
      statusBarHeight: 0,
      scrollHeight: 400,
      showSidebar: false,
      activeContentTab: 'music',
      avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=240&h=240&fit=crop&crop=face',
      myPlaylists,
      collectedPlaylists,
      contentTabs: [
        { id: 'music', name: '音乐' },
        { id: 'podcast', name: '播客' },
        { id: 'note', name: '笔记' }
      ],
      quickActions: [
        { id: 1, name: '最近', icon: 'disc-album' },
        { id: 2, name: '本地', icon: 'download' },
        { id: 3, name: '网盘', icon: 'hard-drive' },
        { id: 4, name: '装扮', icon: 'sparkles' },
        { id: 5, name: '更多', icon: 'ellipsis' }
      ],
      moreOptions: [
        { id: 1, name: '夜间模式', icon: 'moon' },
        { id: 2, name: '定时关闭', icon: 'timer' },
        { id: 3, name: '音乐闹钟', icon: 'alarm-clock' },
        { id: 4, name: '驾驶模式', icon: 'car' },
        { id: 5, name: '设置', icon: 'settings' }
      ]
    };
  },
  onLoad() {
    const sys = uni.getSystemInfoSync();
    this.statusBarHeight = sys.statusBarHeight || 0;
    const headerH = 400;
    this.scrollHeight = sys.windowHeight - this.statusBarHeight - headerH + 120;
  },
  methods: {
    onAddNote() {
      uni.showToast({ title: '添加笔记', icon: 'none' });
    },
    onSearch() {
      uni.switchTab({ url: '/pages/discover/discover' });
    },
    onMore() {
      uni.showToast({ title: '更多选项', icon: 'none' });
    },
    onAction(name) {
      uni.showToast({ title: name, icon: 'none' });
    },
    switchContentTab(id) {
      this.activeContentTab = id;
    },
    goPlaylist(item) {
      uni.navigateTo({
        url: '/pages/playlist-detail/playlist-detail?id=' + item.id + '&name=' + encodeURIComponent(item.name)
      });
    },
    onHeartMode(item) {
      uni.showToast({ title: item.name + ' 心动模式', icon: 'none' });
    },
    onPlaylistMore(item) {
      uni.showToast({ title: item.name + ' 更多', icon: 'none' });
    },
    onMoreOption(s) {
      uni.showToast({ title: s.name, icon: 'none' });
    },
    handleLogout() {
      uni.showModal({
        title: '提示',
        content: '确定要退出登录吗？',
        success: (res) => {
          if (res.confirm) {
            uni.removeStorageSync('isLogin');
            uni.removeStorageSync('userInfo');
            uni.reLaunch({ url: '/pages/login/login' });
          }
        }
      });
    }
  }
};
</script>

<style lang="scss" scoped>
$red: #ec4141;
$txt: #222;
$sub: #999;
$light-border: #f0f0f0;

.profile-page {
  min-height: 100vh;
  background: #f5f5f5;
  display: flex;
  flex-direction: column;
}

/* ===== 头部区域 ===== */
.header-section {
  flex-shrink: 0;
  position: relative;
  padding-bottom: 20px;
  overflow: hidden;
}

/* 模糊头像背景 */
.header-blur-bg {
  position: absolute;
  top: -60px;
  left: -40px;
  right: -40px;
  bottom: -40px;
  z-index: 0;
}
.blur-avatar {
  width: 100%;
  height: 100%;
  filter: blur(50px);
  transform: scale(1.3);
}
.blur-overlay {
  position: absolute;
  top: 0; left: 0; right: 0; bottom: 0;
  background: rgba(0, 0, 0, 0.45);
}

/* 浮动导航 */
.float-nav {
  position: relative;
  z-index: 10;
}
.nav-content {
  height: 44px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 16px;
}
.nav-left, .nav-right {
  display: flex;
  align-items: center;
}
.nav-right {
  gap: 16px;
}
.nav-btn {
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* 头像区 */
.avatar-section {
  position: relative;
  z-index: 5;
  display: flex;
  justify-content: center;
  padding-top: 10px;
}
.avatar-ring {
  width: 72px;
  height: 72px;
  border-radius: 50%;
  border: 2.5px solid rgba(255,255,255,0.5);
  padding: 3px;
}
.user-avatar {
  width: 100%;
  height: 100%;
  border-radius: 50%;
}

/* 用户名 + VIP */
.name-row {
  position: relative;
  z-index: 5;
  display: flex;
  justify-content: center;
  align-items: center;
  margin-top: 10px;
  gap: 8px;
}
.nickname {
  font-size: 18px;
  font-weight: 700;
  color: #fff;
}
.vip-record {
  display: flex;
  align-items: center;
  background: #2a2a2a;
  border: 1px solid #d4a853;
  border-radius: 10px;
  padding: 2px 8px 2px 6px;
  gap: 4px;
}
.vip-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #d4a853;
  flex-shrink: 0;
}
.vip-text {
  font-size: 9px;
  color: #d4a853;
  font-weight: 600;
}

/* 徽章 */
.badge-row {
  position: relative;
  z-index: 5;
  display: flex;
  justify-content: center;
  margin-top: 8px;
}
.badge-text {
  font-size: 12px;
  color: rgba(255,255,255,0.5);
}

/* 数据行 */
.stats-row {
  position: relative;
  z-index: 5;
  display: flex;
  justify-content: center;
  align-items: center;
  margin-top: 10px;
}
.stats-text {
  font-size: 13px;
  color: rgba(255,255,255,0.8);
}
.stats-divider {
  font-size: 12px;
  color: rgba(255,255,255,0.3);
  margin: 0 8px;
}

/* 功能按钮区 */
.quick-actions {
  position: relative;
  z-index: 5;
  display: flex;
  justify-content: space-around;
  padding: 20px 20px 0;
}
.action-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}
.action-icon-box {
  width: 56px;
  height: 30px;
  border-radius: 15px;
  background: rgba(255,255,255,0.08);
  display: flex;
  align-items: center;
  justify-content: center;
}
.action-name {
  font-size: 11px;
  color: rgba(255,255,255,0.7);
}

/* ===== 滚动内容区 ===== */
.page-scroll {
  flex: 1;
  background: #f5f5f5;
}

/* ===== 内容标签栏 ===== */
.content-tabs {
  display: flex;
  background: #fff;
  margin: 12px 12px 0;
  border-radius: 12px;
  padding: 0 12px;
}
.content-tab {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 44px;
  position: relative;
}
.ctab-text {
  font-size: 15px;
  color: #999;
}
.content-tab.active .ctab-text {
  color: $txt;
  font-weight: 600;
}
.ctab-indicator {
  position: absolute;
  bottom: 4px;
  width: 20px;
  height: 3px;
  background: $red;
  border-radius: 2px;
}

/* ===== 歌单列表 ===== */
.section {
  background: #fff;
  margin: 12px 12px 0;
  border-radius: 12px;
  overflow: hidden;
}
.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 14px 14px;
  border-bottom: 1px solid #f5f5f5;
}
.section-title {
  font-size: 15px;
  font-weight: 700;
  color: $txt;
}
.section-count {
  font-size: 12px;
  color: $sub;
}
.playlist-item {
  display: flex;
  align-items: center;
  padding: 10px 14px;
  border-bottom: 1px solid #f8f8f8;
}
.playlist-item:last-child {
  border-bottom: none;
}
.pl-cover {
  width: 50px;
  height: 50px;
  border-radius: 6px;
  flex-shrink: 0;
  background: #eee;
}
.pl-info {
  flex: 1;
  margin-left: 10px;
  overflow: hidden;
}
.pl-name {
  font-size: 14px;
  color: $txt;
  display: block;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.pl-desc {
  font-size: 10px;
  color: $sub;
  margin-top: 3px;
  display: block;
}
.pl-actions {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
}
.heart-btn {
  display: flex;
  align-items: center;
  gap: 3px;
  border: 1px solid #e8e8e8;
  border-radius: 12px;
  padding: 4px 10px;
}
.heart-btn:active {
  background: #fef5f5;
  border-color: #fcc;
}
.heart-text {
  font-size: 10px;
  color: #666;
}
.pl-more-btn {
  padding: 4px;
}

/* ===== 更多模块 ===== */
.setting-item {
  display: flex;
  align-items: center;
  padding: 14px 14px;
  border-bottom: 1px solid #f8f8f8;
}
.setting-item:last-child {
  border-bottom: none;
}
.setting-name {
  flex: 1;
  font-size: 14px;
  color: $txt;
  margin-left: 10px;
}

/* ===== 退出登录 ===== */
.logout-section {
  padding: 20px 14px;
  display: flex;
  justify-content: center;
}
.logout-btn {
  background: #fff;
  border-radius: 20px;
  padding: 10px 0;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid #fce4e4;
}
.logout-btn:active {
  background: #fef5f5;
}
.logout-text {
  font-size: 14px;
  color: $red;
}

.bottom-placeholder {
  height: 110px;
}
</style>
