<template>
  <view class="playlist-recommend-page">
    <view class="header">
      <view class="header-bg">
        <image class="bg-image" src="https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=400&h=200&fit=crop" mode="aspectFill" />
        <view class="bg-overlay"></view>
      </view>
      <view class="header-content">
        <text class="title">歌单推荐</text>
        <text class="desc">在夏日邂逅好音乐</text>
      </view>
    </view>
    
    <scroll-view class="playlist-list" scroll-y>
      <view class="section-header">
        <text class="section-title">为你推荐</text>
      </view>
      
      <view v-for="playlist in playlists" :key="playlist.id" class="playlist-item" @click="openPlaylist(playlist)">
        <image class="playlist-cover" :src="playlist.coverUrl" mode="aspectFill" />
        <view class="playlist-info">
          <text class="playlist-name">{{ playlist.name }}</text>
          <text class="playlist-desc">{{ playlist.desc }}</text>
          <text class="playlist-count">{{ playlist.songCount }}首歌曲</text>
        </view>
        <view class="playlist-play" @click.stop="playPlaylist(playlist)">
          <text class="play-icon">▶</text>
        </view>
      </view>
    </scroll-view>
  </view>
</template>

<script>
export default {
  data() {
    return {
      playlists: [
        { id: 1, name: '夏日限定', desc: '夏日专属，清凉一夏', songCount: 32, coverUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=120&h=120&fit=crop' },
        { id: 2, name: '治愈系BGM', desc: '放松心情，舒缓压力', songCount: 45, coverUrl: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=120&h=120&fit=crop' },
        { id: 3, name: '公路旅行', desc: '开车必备，一路向西', songCount: 28, coverUrl: 'https://images.unsplash.com/photo-1507838153414-b4b713384a76?w=120&h=120&fit=crop' },
        { id: 4, name: '深夜食堂', desc: '深夜陪伴，温暖心灵', songCount: 38, coverUrl: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=120&h=120&fit=crop' },
        { id: 5, name: '运动燃曲', desc: '挥洒汗水，释放激情', songCount: 25, coverUrl: 'https://images.unsplash.com/photo-1543950757-b20497f05099?w=120&h=120&fit=crop' },
        { id: 6, name: '经典老歌', desc: '时光倒流，重温经典', songCount: 50, coverUrl: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=120&h=120&fit=crop' }
      ]
    };
  },
  methods: {
    openPlaylist(playlist) {
      uni.navigateTo({ url: `/pages/playlist-detail-page/index?id=${playlist.id}` });
    },
    playPlaylist(playlist) {
      uni.showToast({ title: '播放歌单: ' + playlist.name, icon: 'none' });
    }
  }
};
</script>

<style lang="scss" scoped>
.playlist-recommend-page {
  min-height: 100vh;
  background: #000;
}

.header {
  position: relative;
  height: 280rpx;
  padding-top: 60rpx;
}

.header-bg {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 100%;
}

.bg-image {
  width: 100%;
  height: 100%;
}

.bg-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(180deg, rgba(247, 103, 7, 0.3) 0%, rgba(232, 83, 67, 0.8) 100%);
}

.header-content {
  position: relative;
  z-index: 1;
  padding: 30rpx;
}

.title {
  display: block;
  font-size: 48rpx;
  font-weight: bold;
  color: #fff;
  margin-bottom: 10rpx;
}

.desc {
  font-size: 24rpx;
  color: rgba(255,255,255,0.6);
}

.playlist-list {
  height: calc(100vh - 380rpx);
  padding: 0 20rpx;
}

.section-header {
  padding: 20rpx 0;
}

.section-title {
  font-size: 32rpx;
  font-weight: bold;
  color: #fff;
}

.playlist-item {
  display: flex;
  align-items: center;
  padding: 20rpx 0;
  border-bottom: 1px solid rgba(255,255,255,0.1);
}

.playlist-cover {
  width: 160rpx;
  height: 160rpx;
  border-radius: 12rpx;
  flex-shrink: 0;
}

.playlist-info {
  flex: 1;
  padding: 0 20rpx;
  min-width: 0;
}

.playlist-name {
  display: block;
  font-size: 30rpx;
  font-weight: bold;
  color: #fff;
  margin-bottom: 8rpx;
}

.playlist-desc {
  display: block;
  font-size: 24rpx;
  color: rgba(255,255,255,0.6);
  margin-bottom: 8rpx;
}

.playlist-count {
  font-size: 22rpx;
  color: rgba(255,255,255,0.5);
}

.playlist-play {
  width: 60rpx;
  height: 60rpx;
  background: rgba(247, 103, 7, 0.9);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.play-icon {
  color: #fff;
  font-size: 20rpx;
  margin-left: 3rpx;
}
</style>