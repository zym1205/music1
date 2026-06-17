<template>
  <view class="daily-recommend-page">
    <view class="header">
      <view class="header-bg">
        <image class="bg-image" src="https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=400&h=200&fit=crop" mode="aspectFill" />
        <view class="bg-overlay"></view>
      </view>
      <view class="header-content">
        <text class="date-text">6月15日 星期日</text>
        <text class="title">每日推荐</text>
        <text class="desc">根据你的口味为你精心推荐</text>
      </view>
    </view>
    
    <view class="play-all-btn" @click="playAll">
      <text class="play-icon">▶</text>
      <text class="play-text">播放全部</text>
      <text class="song-count">(30首)</text>
    </view>
    
    <scroll-view class="song-list" scroll-y>
      <view v-for="(song, index) in dailySongs" :key="song.id" class="song-item" @click="playSong(song, index)">
        <text class="song-index">{{ index + 1 }}</text>
        <image class="song-cover" :src="song.coverUrl" mode="aspectFill" />
        <view class="song-info">
          <text class="song-name">{{ song.name }}</text>
          <text class="song-artist">{{ song.artist }}</text>
        </view>
        <view class="song-action" @click.stop="showMore(song)">
          <text class="more-icon">⋯</text>
        </view>
      </view>
    </scroll-view>
  </view>
</template>

<script>
export default {
  data() {
    return {
      dailySongs: [
        { id: 1, name: 'Show Me Love', artist: 'WizTheMC/bees & honey', coverUrl: 'https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=60&h=60&fit=crop' },
        { id: 2, name: 'Where Is Your Love', artist: 'J. Lisk', coverUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=60&h=60&fit=crop' },
        { id: 3, name: 'ITS OKAY NOW', artist: 'TheReal FatBoi/TheReal Lil Kush', coverUrl: 'https://images.unsplash.com/photo-1543950757-b20497f05099?w=60&h=60&fit=crop' },
        { id: 4, name: 'Love Me Like You Do', artist: 'Ellie Goulding', coverUrl: 'https://images.unsplash.com/photo-1507838153414-b4b713384a76?w=60&h=60&fit=crop' },
        { id: 5, name: 'Blinding Lights', artist: 'The Weeknd', coverUrl: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=60&h=60&fit=crop' },
        { id: 6, name: 'Shape of You', artist: 'Ed Sheeran', coverUrl: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=60&h=60&fit=crop' },
        { id: 7, name: 'Bad Guy', artist: 'Billie Eilish', coverUrl: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=60&h=60&fit=crop' },
        { id: 8, name: 'Someone Like You', artist: 'Adele', coverUrl: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=60&h=60&fit=crop' }
      ]
    };
  },
  methods: {
    playAll() {
      uni.navigateTo({
        url: `/pages/play-all/index?name=每日推荐&songs=${encodeURIComponent(JSON.stringify(this.dailySongs))}`
      });
    },
    playSong(song, index) {
      uni.showToast({ title: `播放: ${song.name}`, icon: 'none' });
    },
    showMore(song) {
      uni.showActionSheet({
        itemList: ['添加到歌单', '收藏', '分享', '下载'],
        success: (res) => {
          const actions = ['添加到歌单', '收藏', '分享', '下载'];
          uni.showToast({ title: actions[res.tapIndex] + '成功', icon: 'none' });
        }
      });
    }
  }
};
</script>

<style lang="scss" scoped>
.daily-recommend-page {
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
  background: linear-gradient(180deg, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0.8) 100%);
}

.header-content {
  position: relative;
  z-index: 1;
  padding: 30rpx;
}

.date-text {
  display: block;
  font-size: 24rpx;
  color: rgba(255,255,255,0.7);
  margin-bottom: 10rpx;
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

.play-all-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10rpx;
  margin: 20rpx 30rpx;
  padding: 20rpx;
  background: linear-gradient(135deg, #e85343 0%, #ec4141 100%);
  border-radius: 40rpx;
}

.play-icon {
  color: #fff;
  font-size: 28rpx;
}

.play-text {
  color: #fff;
  font-size: 28rpx;
  font-weight: bold;
}

.song-count {
  color: rgba(255,255,255,0.8);
  font-size: 24rpx;
}

.song-list {
  height: calc(100vh - 450rpx);
  padding: 0 20rpx;
}

.song-item {
  display: flex;
  align-items: center;
  padding: 20rpx 0;
  border-bottom: 1px solid rgba(255,255,255,0.1);
}

.song-index {
  width: 40rpx;
  font-size: 26rpx;
  color: rgba(255,255,255,0.5);
  text-align: center;
}

.song-cover {
  width: 100rpx;
  height: 100rpx;
  border-radius: 8rpx;
  margin: 0 20rpx;
}

.song-info {
  flex: 1;
}

.song-name {
  display: block;
  font-size: 28rpx;
  color: #fff;
  margin-bottom: 8rpx;
}

.song-artist {
  font-size: 24rpx;
  color: rgba(255,255,255,0.6);
}

.song-action {
  width: 60rpx;
  height: 60rpx;
  display: flex;
  align-items: center;
  justify-content: center;
}

.more-icon {
  font-size: 36rpx;
  color: rgba(255,255,255,0.5);
}
</style>