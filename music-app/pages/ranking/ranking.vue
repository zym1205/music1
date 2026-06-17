<template>
  <view class="ranking-page">
    <!-- 顶部导航栏 -->
    <view class="nav-bar" :style="{ paddingTop: statusBarHeight + 'px' }">
      <view class="nav-content">
        <view class="nav-back" @click="goBack">
          <text class="back-icon">‹</text>
        </view>
        <text class="nav-title">排行榜</text>
        <view class="nav-right">
          <text class="nav-icon">⋯</text>
        </view>
      </view>
    </view>

    <!-- 排行榜列表 -->
    <scroll-view class="rank-scroll" scroll-y :style="{ height: scrollHeight + 'px' }">
      <view
        v-for="rank in rankList"
        :key="rank.id"
        class="rank-item"
        @click="goRankDetail(rank)"
      >
        <view class="rank-cover" :style="{ backgroundColor: rank.coverBg }">
          <text class="rank-icon">🏆</text>
        </view>
        <view class="rank-info">
          <text class="rank-name">{{ rank.name }}</text>
          <text class="rank-update">{{ rank.updateTime }}</text>
        </view>
        <view class="rank-arrow">›</view>
      </view>

      <!-- 前三名歌曲展示 -->
      <view class="top-songs-section">
        <view class="section-header">
          <text class="section-title">热歌榜 TOP 3</text>
        </view>
        <view class="top-songs">
          <view
            v-for="(song, index) in topSongs"
            :key="song.id"
            class="top-song-item"
            :class="{ 'top-one': index === 0, 'top-two': index === 1, 'top-three': index === 2 }"
            @click="goPlayer(song)"
          >
            <view class="top-rank">{{ index + 1 }}</view>
            <image class="top-cover" :src="song.coverUrl" mode="aspectFill" />
            <view class="top-info">
              <text class="top-name">{{ song.name }}</text>
              <text class="top-artist">{{ song.artist }}</text>
            </view>
            <text class="top-play">▶</text>
          </view>
        </view>
      </view>
    </scroll-view>
  </view>
</template>

<script>
import { rankList, recommendSongs } from '@/utils/mock.js';

export default {
  data() {
    return {
      statusBarHeight: 20,
      scrollHeight: 500,
      rankList,
      topSongs: []
    };
  },
  onLoad() {
    this.init();
  },
  methods: {
    init() {
      const sys = uni.getSystemInfoSync();
      this.statusBarHeight = sys.statusBarHeight || 20;
      this.scrollHeight = sys.windowHeight - 44 - this.statusBarHeight;
      this.topSongs = recommendSongs.slice(0, 3).map((s, i) => ({
        ...s,
        coverUrl: `https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=100&h=100&fit=crop&crop=${['top', 'center', 'bottom'][i]}`
      }));
    },
    goBack() {
      uni.navigateBack();
    },
    goRankDetail(rank) {
      uni.navigateTo({
        url: '/pages/ranking-detail/ranking-detail?id=' + rank.id + '&name=' + encodeURIComponent(rank.name)
      });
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

.ranking-page {
  min-height: 100vh;
  background: #f5f5f5;
}

.nav-bar {
  background: linear-gradient(135deg, $red 0%, #d43535 100%);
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

.rank-scroll {
  padding: 12px;
}
.rank-item {
  display: flex;
  align-items: center;
  background: #fff;
  border-radius: 10px;
  padding: 14px;
  margin-bottom: 10px;
}
.rank-cover {
  width: 60px;
  height: 60px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.rank-icon {
  font-size: 28px;
}
.rank-info {
  flex: 1;
  margin-left: 14px;
}
.rank-name {
  font-size: 15px;
  font-weight: bold;
  color: #222;
}
.rank-update {
  font-size: 11px;
  color: #999;
  margin-top: 4px;
}
.rank-arrow {
  font-size: 20px;
  color: #ccc;
}

.top-songs-section {
  margin-top: 16px;
}
.section-header {
  padding: 0 6px;
  margin-bottom: 10px;
}
.section-title {
  font-size: 16px;
  font-weight: bold;
  color: #222;
}
.top-songs {
  background: #fff;
  border-radius: 10px;
  padding: 12px;
}
.top-song-item {
  display: flex;
  align-items: center;
  padding: 10px 6px;
}
.top-rank {
  width: 28px;
  font-size: 18px;
  font-weight: bold;
  color: #999;
  text-align: center;
}
.top-song-item.top-one .top-rank {
  color: #f5a623;
}
.top-song-item.top-two .top-rank {
  color: #b8b8b8;
}
.top-song-item.top-three .top-rank {
  color: #c4986c;
}
.top-cover {
  width: 44px;
  height: 44px;
  border-radius: 4px;
  margin-left: 8px;
  background: #eee;
}
.top-info {
  flex: 1;
  margin-left: 10px;
  overflow: hidden;
}
.top-name {
  font-size: 14px;
  color: #222;
}
.top-artist {
  font-size: 11px;
  color: #999;
  margin-top: 3px;
}
.top-play {
  color: #ccc;
  font-size: 14px;
}
.top-play:active {
  color: $red;
}
</style>