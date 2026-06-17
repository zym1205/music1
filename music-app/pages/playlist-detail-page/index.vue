<template>
  <view class="playlist-detail-page">
    <view class="playlist-header">
      <image class="playlist-cover" :src="playlist.coverUrl" mode="aspectFill" />
      <view class="playlist-info">
        <text class="playlist-name">{{ playlist.name }}</text>
        <text class="playlist-desc">{{ playlist.desc }}</text>
        <view class="playlist-stats">
          <text class="stat-item">{{ playlist.songCount }}首歌曲</text>
          <text class="stat-item">{{ playlist.playCount }}播放</text>
        </view>
      </view>
    </view>
    
    <view class="playlist-actions">
      <view class="action-btn primary" @click="playAll">
        <text class="action-icon">▶</text>
        <text class="action-text">播放全部</text>
      </view>
      <view class="action-btn" @click="collect">
        <text class="action-icon">{{ isCollected ? '★' : '☆' }}</text>
        <text class="action-text">{{ isCollected ? '已收藏' : '收藏' }}</text>
      </view>
      <view class="action-btn" @click="share">
        <text class="action-icon">↗</text>
        <text class="action-text">分享</text>
      </view>
    </view>
    
    <scroll-view class="song-list" scroll-y>
      <view class="list-header">
        <text class="list-title">歌曲列表</text>
        <text class="list-count">{{ playlist.songCount }}首</text>
      </view>
      <view v-for="(song, index) in songs" :key="song.id" class="song-item" @click="playSong(index)">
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
      playlist: {
        name: '',
        desc: '',
        songCount: 0,
        playCount: 0,
        coverUrl: ''
      },
      isCollected: false,
      songs: []
    };
  },
  onLoad(options) {
    const playlistId = options.id;
    const playlists = [
      { id: 1, name: '夏日限定', desc: '夏日专属，清凉一夏', songCount: 32, playCount: '128万', coverUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=200&h=200&fit=crop' },
      { id: 2, name: '治愈系BGM', desc: '放松心情，舒缓压力', songCount: 45, playCount: '256万', coverUrl: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=200&h=200&fit=crop' },
      { id: 3, name: '公路旅行', desc: '开车必备，一路向西', songCount: 28, playCount: '89万', coverUrl: 'https://images.unsplash.com/photo-1507838153414-b4b713384a76?w=200&h=200&fit=crop' },
      { id: 4, name: '深夜食堂', desc: '深夜陪伴，温暖心灵', songCount: 38, playCount: '167万', coverUrl: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=200&h=200&fit=crop' },
      { id: 5, name: '运动燃曲', desc: '挥洒汗水，释放激情', songCount: 25, playCount: '98万', coverUrl: 'https://images.unsplash.com/photo-1543950757-b20497f05099?w=200&h=200&fit=crop' },
      { id: 6, name: '经典老歌', desc: '时光倒流，重温经典', songCount: 50, playCount: '312万', coverUrl: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=200&h=200&fit=crop' }
    ];
    
    this.playlist = playlists.find(p => p.id == playlistId) || playlists[0];
    
    this.songs = [
      { id: 1, name: 'Summertime', artist: 'K-391', coverUrl: 'https://images.unsplash.com/photo-1507838153414-b4b713384a76?w=60&h=60&fit=crop' },
      { id: 2, name: 'Heat Waves', artist: 'Glass Animals', coverUrl: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=60&h=60&fit=crop' },
      { id: 3, name: 'Good 4 U', artist: 'Olivia Rodrigo', coverUrl: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=60&h=60&fit=crop' },
      { id: 4, name: 'positions', artist: 'Ariana Grande', coverUrl: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=60&h=60&fit=crop' },
      { id: 5, name: 'Levitating', artist: 'Dua Lipa', coverUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=60&h=60&fit=crop' }
    ];
  },
  methods: {
    playAll() {
      uni.navigateTo({
        url: `/pages/play-all/index?name=${encodeURIComponent(this.playlist.name)}&songs=${encodeURIComponent(JSON.stringify(this.songs))}`
      });
    },
    collect() {
      this.isCollected = !this.isCollected;
      uni.showToast({ title: this.isCollected ? '已收藏' : '取消收藏', icon: 'none' });
    },
    share() {
      uni.showToast({ title: '分享功能', icon: 'none' });
    },
    playSong(index) {
      uni.showToast({ title: `播放: ${this.songs[index].name}`, icon: 'none' });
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
.playlist-detail-page {
  min-height: 100vh;
  background: #000;
}

.playlist-header {
  display: flex;
  gap: 30rpx;
  padding: 30rpx;
  background: linear-gradient(180deg, #1a1a1a 0%, #000 100%);
}

.playlist-cover {
  width: 200rpx;
  height: 200rpx;
  border-radius: 12rpx;
  flex-shrink: 0;
}

.playlist-info {
  flex: 1;
}

.playlist-name {
  display: block;
  font-size: 36rpx;
  font-weight: bold;
  color: #fff;
  margin-bottom: 15rpx;
}

.playlist-desc {
  display: block;
  font-size: 26rpx;
  color: rgba(255,255,255,0.6);
  margin-bottom: 15rpx;
}

.playlist-stats {
  display: flex;
  gap: 30rpx;
}

.stat-item {
  font-size: 24rpx;
  color: rgba(255,255,255,0.5);
}

.playlist-actions {
  display: flex;
  gap: 20rpx;
  padding: 20rpx 30rpx;
}

.action-btn {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10rpx;
  padding: 20rpx;
  background: #1a1a1a;
  border-radius: 40rpx;
}

.action-btn.primary {
  background: linear-gradient(135deg, #e85343 0%, #ec4141 100%);
}

.action-icon {
  font-size: 28rpx;
  color: #fff;
}

.action-text {
  font-size: 26rpx;
  color: #fff;
}

.song-list {
  height: calc(100vh - 550rpx);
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

.song-index {
  width: 40rpx;
  font-size: 26rpx;
  color: rgba(255,255,255,0.5);
  text-align: center;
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