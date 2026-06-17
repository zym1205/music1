<template>
  <view class="card-detail-page">
    <view class="nav-bar" :style="{ paddingTop: statusBarHeight + 'px', background: cardData.bgGradient }">
      <view class="nav-content">
        <view class="nav-back" @click="goBack">
          <text class="back-icon">‹</text>
        </view>
        <text class="nav-title">{{ cardData.title }}</text>
        <view class="nav-right">
          <text class="nav-icon">⋮</text>
        </view>
      </view>
    </view>

    <scroll-view class="content-scroll" scroll-y :style="{ height: scrollHeight + 'px' }">
      <view class="cover-section" :style="{ background: cardData.bgGradient }">
        <image class="cover-img" :src="cardData.coverUrl" mode="aspectFill" />
        <view class="cover-info">
          <text class="cover-title">{{ cardData.title }}</text>
          <text class="cover-subtitle">{{ cardData.subtitle }}</text>
          <text class="cover-desc">{{ cardData.description }}</text>
        </view>
      </view>

      <view class="section">
        <view class="section-header">
          <text class="section-title">歌曲列表</text>
          <view class="section-more" @click="playAll">
            <text class="more-text">播放全部</text>
            <text class="more-arrow">›</text>
          </view>
        </view>
        <view class="song-list">
          <view
            v-for="(s, i) in cardData.songs"
            :key="s.id"
            class="song-item"
            hover-class="song-item-active"
            @click="goPlayer(s)"
          >
            <view class="song-index">{{ i + 1 }}</view>
            <view class="song-info">
              <view class="song-name">
                <text>{{ s.name }}</text>
                <text v-if="s.isVip" class="tag-vip">VIP</text>
              </view>
              <view class="song-meta">
                <text>{{ s.artist }} - {{ s.album }}</text>
              </view>
            </view>
            <text class="song-duration">{{ s.duration }}</text>
            <text class="play-icon">▶</text>
          </view>
        </view>
      </view>
    </scroll-view>
  </view>
</template>

<script>
import { cardDetailData } from '@/utils/mock.js';

export default {
  data() {
    return {
      statusBarHeight: 20,
      scrollHeight: 500,
      cardData: {}
    };
  },
  onLoad(options) {
    const sys = uni.getSystemInfoSync();
    this.statusBarHeight = sys.statusBarHeight || 20;
    this.scrollHeight = sys.windowHeight - 44 - this.statusBarHeight;
    
    const cardId = options.id || 'r1';
    this.cardData = cardDetailData[cardId] || {};
    
    if (!this.cardData.id) {
      this.cardData = {
        id: cardId,
        title: '暂无内容',
        subtitle: '',
        description: '',
        bgGradient: 'linear-gradient(135deg, #ec4141 0%, #d43535 100%)',
        coverUrl: 'https://picsum.photos/400/300?random=default',
        songs: []
      };
    }
  },
  methods: {
    goBack() {
      uni.navigateBack();
    },
    goPlayer(song) {
      uni.navigateTo({
        url: `/pages/player/player?id=${song.id}&name=${encodeURIComponent(song.name)}&artist=${encodeURIComponent(song.artist)}&album=${encodeURIComponent(song.album || '')}&duration=${encodeURIComponent(song.duration || '')}`
      });
    },
    playAll() {
      uni.showToast({
        title: '开始播放全部',
        icon: 'none'
      });
    }
  }
};
</script>

<style lang="scss" scoped>
$red: #ec4141;

.card-detail-page {
  min-height: 100vh;
  background: #f5f5f5;
}

.nav-bar {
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
  color: rgba(255,255,255,0.8);
}

.content-scroll {
  padding-top: 44px;
}
.cover-section {
  padding: 20px 15px;
  display: flex;
  gap: 15px;
}
.cover-img {
  width: 120px;
  height: 120px;
  border-radius: 12px;
  flex-shrink: 0;
}
.cover-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
}
.cover-title {
  font-size: 20px;
  font-weight: bold;
  color: #fff;
  margin-bottom: 8px;
}
.cover-subtitle {
  font-size: 14px;
  color: rgba(255,255,255,0.9);
  margin-bottom: 8px;
}
.cover-desc {
  font-size: 12px;
  color: rgba(255,255,255,0.7);
  line-height: 1.5;
}

.section {
  background: #fff;
  margin-top: 10px;
  padding: 15px;
}
.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 15px;
}
.section-title {
  font-size: 16px;
  font-weight: bold;
  color: #222;
}
.section-more {
  display: flex;
  align-items: center;
  color: #999;
}
.more-text {
  font-size: 13px;
}
.more-arrow {
  font-size: 16px;
}

.song-list {
  display: flex;
  flex-direction: column;
}
.song-item {
  display: flex;
  align-items: center;
  padding: 12px 0;
  border-bottom: 1px solid #f5f5f5;
}
.song-item:last-child {
  border-bottom: none;
}
.song-item-active {
  background: #f9f9f9;
}
.song-index {
  width: 24px;
  font-size: 14px;
  color: #999;
  text-align: center;
}
.song-info {
  flex: 1;
  margin-left: 12px;
}
.song-name {
  display: flex;
  align-items: center;
  gap: 6px;
}
.song-name text {
  font-size: 15px;
  color: #222;
}
.tag-vip {
  font-size: 10px;
  color: #ff9800;
  background: rgba(255,152,0,0.1);
  padding: 2px 4px;
  border-radius: 2px;
}
.song-meta {
  margin-top: 4px;
}
.song-meta text {
  font-size: 12px;
  color: #999;
}
.song-duration {
  font-size: 12px;
  color: #999;
  margin-right: 10px;
}
.play-icon {
  font-size: 18px;
  color: $red;
  padding: 8px;
}
</style>