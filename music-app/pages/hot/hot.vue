<template>
  <view class="hot-page">
    <!-- 顶部导航栏 -->
    <view class="nav-bar" :style="{ paddingTop: statusBarHeight + 'px' }">
      <view class="nav-content">
        <view class="nav-back" @click="goBack">
          <text class="back-icon">‹</text>
        </view>
        <text class="nav-title">热歌推荐</text>
        <view class="nav-right">
          <text class="nav-icon">⋯</text>
        </view>
      </view>
    </view>

    <!-- 描述 -->
    <view class="hot-header">
      <view class="hot-icon">🔥</view>
      <view class="hot-desc">全网最热歌曲，实时更新中</view>
    </view>

    <!-- 歌曲列表 -->
    <scroll-view class="song-scroll" scroll-y :style="{ height: scrollHeight + 'px' }">
      <view class="song-list">
        <view
          v-for="(song, index) in hotSongs"
          :key="song.id"
          class="song-item"
          :class="{ 'top-one': index === 0, 'top-two': index === 1, 'top-three': index === 2 }"
          hover-class="song-item-active"
          @click="goPlayer(song)"
        >
          <view class="song-index">{{ index + 1 }}</view>
          <view class="song-info">
            <view class="song-name-row">
              <text class="song-name">{{ song.name }}</text>
              <text v-if="song.isVip" class="tag-vip">VIP</text>
            </view>
            <text class="song-meta">{{ song.artist }} - {{ song.album }}</text>
          </view>
          <view class="song-duration">{{ song.duration }}</view>
          <text class="play-icon">▶</text>
        </view>
      </view>
    </scroll-view>
  </view>
</template>

<script>
import { recommendSongs } from '@/utils/mock.js';

export default {
  data() {
    return {
      statusBarHeight: 20,
      scrollHeight: 500,
      hotSongs: []
    };
  },
  onLoad() {
    this.init();
  },
  methods: {
    init() {
      const sys = uni.getSystemInfoSync();
      this.statusBarHeight = sys.statusBarHeight || 20;
      this.scrollHeight = sys.windowHeight - 44 - this.statusBarHeight - 100;
      
      this.hotSongs = recommendSongs;
    },
    goBack() {
      uni.navigateBack();
    },
    goPlayer(song) {
      uni.navigateTo({
        url: `/pages/player/player?id=${song.id}&name=${encodeURIComponent(song.name)}&artist=${encodeURIComponent(song.artist)}&album=${encodeURIComponent(song.album || '')}&duration=${encodeURIComponent(song.duration || '')}`
      });
    },
  }
};
</script>

<style lang="scss" scoped>
$orange: #e67e22;

.hot-page {
  min-height: 100vh;
  background: #f5f5f5;
}

.nav-bar {
  background: linear-gradient(135deg, $orange 0%, #d35400 100%);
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
  color: rgba(255,255,255,0.8);
}

.hot-header {
  background: linear-gradient(135deg, $orange 0%, #d35400 100%);
  padding: 30px 20px 40px;
  text-align: center;
}
.hot-icon {
  font-size: 48px;
  margin-bottom: 12px;
}
.hot-desc {
  font-size: 13px;
  color: rgba(255,255,255,0.8);
}

.song-scroll {
  margin-top: -20px;
  background: #f5f5f5;
  border-radius: 16px 16px 0 0;
}

.song-list {
  padding: 16px 12px;
  background: #fff;
  margin: 0 12px;
  border-radius: 12px;
}
.song-item {
  display: flex;
  align-items: center;
  padding: 10px 8px;
  border-bottom: 1px solid #f5f5f5;
}
.song-item:last-child {
  border-bottom: none;
}
.song-item-active {
  background: #fafafa;
}
.song-index {
  width: 28px;
  font-size: 15px;
  color: #999;
  text-align: center;
}
.song-item.top-one .song-index {
  color: #f5a623;
  font-weight: bold;
}
.song-item.top-two .song-index {
  color: #b8b8b8;
  font-weight: bold;
}
.song-item.top-three .song-index {
  color: #c4986c;
  font-weight: bold;
}
.song-info {
  flex: 1;
  margin-left: 8px;
  overflow: hidden;
}
.song-name-row {
  display: flex;
  align-items: center;
}
.song-name {
  font-size: 14px;
  color: #222;
}
.tag-vip {
  font-size: 9px;
  color: #e8a64b;
  border: 1px solid #e8a64b;
  border-radius: 2px;
  padding: 0 3px;
  margin-left: 5px;
}
.song-meta {
  font-size: 11px;
  color: #999;
  margin-top: 3px;
}
.song-duration {
  font-size: 11px;
  color: #999;
  margin-right: 10px;
}
.play-icon {
  color: #ccc;
  font-size: 14px;
}
.play-icon:active {
  color: $orange;
}
</style>