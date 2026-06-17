<template>
  <view class="play-all-page">
    <view class="player-section">
      <image class="player-cover" :src="currentSong.coverUrl" mode="aspectFill" />
      <view class="player-info">
        <text class="player-song">{{ currentSong.name }}</text>
        <text class="player-artist">{{ currentSong.artist }}</text>
      </view>
      <view class="player-controls">
        <view class="control-btn" @click="prevSong">
          <text class="control-icon">⏮</text>
        </view>
        <view class="play-btn" @click="togglePlay">
          <text class="play-icon">{{ isPlaying ? '⏸' : '▶' }}</text>
        </view>
        <view class="control-btn" @click="nextSong">
          <text class="control-icon">⏭</text>
        </view>
      </view>
      <view class="progress-bar">
        <view class="progress-fill" :style="{ width: progress + '%' }"></view>
      </view>
      <view class="time-info">
        <text class="current-time">{{ formatTime(currentTime) }}</text>
        <text class="total-time">{{ formatTime(totalTime) }}</text>
      </view>
    </view>
    
    <scroll-view class="song-list" scroll-y>
      <view class="list-header">
        <text class="list-title">播放列表</text>
        <text class="list-count">{{ songs.length }}首歌曲</text>
      </view>
      <view v-for="(song, index) in songs" :key="song.id" class="song-item" :class="{ active: index === currentIndex }" @click="playSong(index)">
        <text class="song-index">{{ currentIndex === index ? '▶' : index + 1 }}</text>
        <image class="song-cover" :src="song.coverUrl" mode="aspectFill" />
        <view class="song-info">
          <text class="song-name">{{ song.name }}</text>
          <text class="song-artist">{{ song.artist }}</text>
        </view>
      </view>
    </scroll-view>
  </view>
</template>

<script>
export default {
  data() {
    return {
      playlistName: '',
      songs: [],
      currentIndex: 0,
      isPlaying: true,
      currentTime: 120,
      totalTime: 245,
      progress: 48.9
    };
  },
  computed: {
    currentSong() {
      return this.songs[this.currentIndex] || { name: '', artist: '', coverUrl: '' };
    }
  },
  onLoad(options) {
    this.playlistName = options.name || '播放列表';
    this.songs = JSON.parse(options.songs || '[]');
    if (this.songs.length === 0) {
      this.songs = [
        { id: 1, name: 'Show Me Love', artist: 'WizTheMC/bees & honey', coverUrl: 'https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=150&h=150&fit=crop' },
        { id: 2, name: 'Where Is Your Love', artist: 'J. Lisk', coverUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=150&h=150&fit=crop' },
        { id: 3, name: 'ITS OKAY NOW', artist: 'TheReal FatBoi/TheReal Lil Kush', coverUrl: 'https://images.unsplash.com/photo-1543950757-b20497f05099?w=150&h=150&fit=crop' },
        { id: 4, name: 'Love Me Like You Do', artist: 'Ellie Goulding', coverUrl: 'https://images.unsplash.com/photo-1507838153414-b4b713384a76?w=150&h=150&fit=crop' },
        { id: 5, name: 'Blinding Lights', artist: 'The Weeknd', coverUrl: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=150&h=150&fit=crop' }
      ];
    }
  },
  methods: {
    togglePlay() {
      this.isPlaying = !this.isPlaying;
      uni.showToast({ title: this.isPlaying ? '继续播放' : '暂停播放', icon: 'none' });
    },
    prevSong() {
      if (this.currentIndex > 0) {
        this.currentIndex--;
      } else {
        this.currentIndex = this.songs.length - 1;
      }
      this.currentTime = 0;
      this.progress = 0;
    },
    nextSong() {
      if (this.currentIndex < this.songs.length - 1) {
        this.currentIndex++;
      } else {
        this.currentIndex = 0;
      }
      this.currentTime = 0;
      this.progress = 0;
    },
    playSong(index) {
      this.currentIndex = index;
      this.currentTime = 0;
      this.progress = 0;
      this.isPlaying = true;
    },
    formatTime(seconds) {
      const mins = Math.floor(seconds / 60);
      const secs = Math.floor(seconds % 60);
      return `${mins}:${secs.toString().padStart(2, '0')}`;
    }
  }
};
</script>

<style lang="scss" scoped>
.play-all-page {
  min-height: 100vh;
  background: #000;
}

.player-section {
  padding: 40rpx 30rpx;
  background: linear-gradient(180deg, #1a1a1a 0%, #000 100%);
}

.player-cover {
  width: 400rpx;
  height: 400rpx;
  border-radius: 16rpx;
  margin: 0 auto;
  display: block;
}

.player-info {
  text-align: center;
  margin-top: 30rpx;
}

.player-song {
  display: block;
  font-size: 32rpx;
  font-weight: bold;
  color: #fff;
  margin-bottom: 10rpx;
}

.player-artist {
  font-size: 24rpx;
  color: rgba(255,255,255,0.6);
}

.player-controls {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 40rpx;
  margin-top: 40rpx;
}

.control-btn {
  width: 80rpx;
  height: 80rpx;
  display: flex;
  align-items: center;
  justify-content: center;
}

.control-icon {
  font-size: 36rpx;
  color: rgba(255,255,255,0.8);
}

.play-btn {
  width: 100rpx;
  height: 100rpx;
  background: linear-gradient(135deg, #e85343 0%, #ec4141 100%);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.play-icon {
  font-size: 40rpx;
  color: #fff;
  margin-left: 5rpx;
}

.progress-bar {
  height: 6rpx;
  background: rgba(255,255,255,0.2);
  border-radius: 3rpx;
  margin-top: 30rpx;
}

.progress-fill {
  height: 100%;
  background: linear-gradient(90deg, #e85343 0%, #ec4141 100%);
  border-radius: 3rpx;
}

.time-info {
  display: flex;
  justify-content: space-between;
  margin-top: 10rpx;
}

.current-time, .total-time {
  font-size: 22rpx;
  color: rgba(255,255,255,0.5);
}

.song-list {
  height: calc(100vh - 800rpx);
}

.list-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20rpx 30rpx;
  border-bottom: 1px solid rgba(255,255,255,0.1);
}

.list-title {
  font-size: 28rpx;
  font-weight: bold;
  color: #fff;
}

.list-count {
  font-size: 24rpx;
  color: rgba(255,255,255,0.5);
}

.song-item {
  display: flex;
  align-items: center;
  padding: 20rpx 30rpx;
  border-bottom: 1px solid rgba(255,255,255,0.05);
}

.song-item.active {
  background: rgba(236, 65, 65, 0.1);
}

.song-index {
  width: 40rpx;
  font-size: 26rpx;
  color: rgba(255,255,255,0.5);
  text-align: center;
}

.song-item.active .song-index {
  color: #ec4141;
}

.song-cover {
  width: 80rpx;
  height: 80rpx;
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
  margin-bottom: 6rpx;
}

.song-artist {
  font-size: 24rpx;
  color: rgba(255,255,255,0.6);
}
</style>