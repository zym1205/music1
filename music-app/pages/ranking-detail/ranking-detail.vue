<template>
  <view class="rank-detail-page">
    <!-- 顶部导航栏 -->
    <view class="nav-bar" :style="{ paddingTop: statusBarHeight + 'px', background: rankBg }">
      <view class="nav-content">
        <view class="nav-back" @click="goBack">
          <text class="back-icon">‹</text>
        </view>
        <text class="nav-title">{{ currentRank.name }}</text>
        <view class="nav-right">
          <text class="nav-icon">⋯</text>
        </view>
      </view>
    </view>

    <!-- 榜单头部 -->
    <view class="rank-header" :style="{ background: rankBg }">
      <view class="header-content">
        <view class="rank-icon-large" :style="{ backgroundColor: currentRank.coverBg }">
          <text class="icon-text">🏆</text>
        </view>
        <view class="rank-header-info">
          <text class="rank-title">{{ currentRank.name }}</text>
          <text class="rank-subtitle">{{ currentRank.description }}</text>
          <view class="rank-stats">
            <text class="stat-item">{{ currentRank.songCount }}首歌曲</text>
            <text class="stat-divider">|</text>
            <text class="stat-item">{{ currentRank.playCount }}次播放</text>
          </view>
        </view>
      </view>
      <view class="header-bottom"></view>
    </view>

    <!-- 歌曲列表 -->
    <scroll-view class="song-scroll" scroll-y :style="{ height: scrollHeight + 'px' }">
      <view
        v-for="(song, index) in rankSongs"
        :key="song.id"
        class="song-item"
        :class="{ 'top-rank': index < 3 }"
        @click="goPlayer(song)"
      >
        <view class="song-rank" :class="getRankClass(index)">
          {{ index + 1 }}
        </view>
        <image class="song-cover" :src="song.coverUrl" mode="aspectFill" />
        <view class="song-info">
          <text class="song-name">{{ song.name }}</text>
          <text class="song-artist">{{ song.artist }}</text>
        </view>
        <view class="song-actions">
          <text class="play-icon">▶</text>
        </view>
      </view>
    </scroll-view>
  </view>
</template>

<script>
import { rankData } from '@/utils/mock.js';

export default {
  data() {
    return {
      statusBarHeight: 20,
      scrollHeight: 500,
      rankId: 1,
      currentRank: {},
      rankSongs: [],
      rankBg: 'linear-gradient(135deg, #ec4141 0%, #d43535 100%)'
    };
  },
  onLoad(options) {
    this.init(options);
  },
  methods: {
    init(options) {
      const sys = uni.getSystemInfoSync();
      this.statusBarHeight = sys.statusBarHeight || 20;
      this.scrollHeight = sys.windowHeight - 44 - 170 - this.statusBarHeight;
      
      this.rankId = parseInt(options.id) || 1;
      this.currentRank = rankData.find(r => r.id === this.rankId) || rankData[0];
      this.rankSongs = this.currentRank.songs || [];
      this.rankBg = this.currentRank.gradient || 'linear-gradient(135deg, #ec4141 0%, #d43535 100%)';
    },
    goBack() {
      uni.navigateBack();
    },
    getRankClass(index) {
      if (index === 0) return 'rank-one';
      if (index === 1) return 'rank-two';
      if (index === 2) return 'rank-three';
      return '';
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
$red: #ec4141;

.rank-detail-page {
  min-height: 100vh;
  background: #f5f5f5;
}

.nav-bar {
  position: relative;
  z-index: 10;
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

.rank-header {
  padding: 20px 16px 0;
  position: relative;
}
.header-content {
  display: flex;
  padding-bottom: 20px;
}
.rank-icon-large {
  width: 80px;
  height: 80px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.icon-text {
  font-size: 36px;
}
.rank-header-info {
  flex: 1;
  margin-left: 16px;
  display: flex;
  flex-direction: column;
  justify-content: center;
}
.rank-title {
  font-size: 20px;
  font-weight: bold;
  color: #fff;
}
.rank-subtitle {
  font-size: 12px;
  color: rgba(255,255,255,0.7);
  margin-top: 6px;
}
.rank-stats {
  display: flex;
  align-items: center;
  margin-top: 10px;
}
.stat-item {
  font-size: 11px;
  color: rgba(255,255,255,0.8);
}
.stat-divider {
  margin: 0 8px;
  color: rgba(255,255,255,0.5);
}
.header-bottom {
  height: 20px;
  background: #f5f5f5;
  border-radius: 20px 20px 0 0;
  margin-top: -20px;
}

.song-scroll {
  padding: 0 12px;
}
.song-item {
  display: flex;
  align-items: center;
  padding: 10px 0;
  border-bottom: 1px solid #f5f5f5;
}
.song-rank {
  width: 32px;
  font-size: 15px;
  font-weight: bold;
  color: #999;
  text-align: center;
}
.song-rank.rank-one {
  color: #f5a623;
  font-size: 18px;
}
.song-rank.rank-two {
  color: #b8b8b8;
  font-size: 18px;
}
.song-rank.rank-three {
  color: #c4986c;
  font-size: 18px;
}
.song-cover {
  width: 40px;
  height: 40px;
  border-radius: 4px;
  background: #eee;
}
.song-info {
  flex: 1;
  margin-left: 12px;
  overflow: hidden;
}
.song-name {
  font-size: 14px;
  color: #222;
}
.song-artist {
  font-size: 11px;
  color: #999;
  margin-top: 4px;
}
.song-actions {
  padding-right: 8px;
}
.play-icon {
  font-size: 16px;
  color: #ccc;
}
.play-icon:active {
  color: $red;
}
</style>