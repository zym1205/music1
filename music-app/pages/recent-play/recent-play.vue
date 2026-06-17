<template>
  <view class="page-container">
    <view class="nav-bar" :style="{ paddingTop: statusBarHeight + 'px' }">
      <view class="nav-content">
        <view class="nav-back" @click="goBack">
          <text class="back-icon">‹</text>
        </view>
        <text class="nav-title">最近播放</text>
        <view class="nav-action">
          <text class="action-text">清空</text>
        </view>
      </view>
    </view>
    <view class="content">
      <view class="song-list">
        <view v-for="(song, index) in recentSongs" :key="song.id" class="song-item" @click="playSong(song)">
          <view class="song-index">{{ index + 1 }}</view>
          <image class="song-cover" :src="song.cover" mode="aspectFill" />
          <view class="song-info">
            <text class="song-name">{{ song.name }}</text>
            <text class="song-artist">{{ song.artist }}</text>
          </view>
          <view class="song-action">
            <text class="play-icon">▶</text>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script>
export default {
  name: 'RecentPlay',
  data() {
    return {
      statusBarHeight: 0,
      recentSongs: [
        { id: 1, name: '晴天', artist: '周杰伦', cover: 'https://picsum.photos/200/200?random=1' },
        { id: 2, name: '起风了', artist: '买辣椒也用券', cover: 'https://picsum.photos/200/200?random=2' },
        { id: 3, name: '夜曲', artist: '周杰伦', cover: 'https://picsum.photos/200/200?random=3' },
        { id: 4, name: '稻香', artist: '周杰伦', cover: 'https://picsum.photos/200/200?random=4' },
        { id: 5, name: '年少有为', artist: '李荣浩', cover: 'https://picsum.photos/200/200?random=5' },
        { id: 6, name: '错位时空', artist: '艾辰', cover: 'https://picsum.photos/200/200?random=6' },
        { id: 7, name: '素颜', artist: '许嵩/何曼婷', cover: 'https://picsum.photos/200/200?random=7' },
        { id: 8, name: '孤勇者', artist: '陈奕迅', cover: 'https://picsum.photos/200/200?random=8' },
      ]
    };
  },
  onLoad() {
    const sysInfo = uni.getSystemInfoSync();
    this.statusBarHeight = sysInfo.statusBarHeight || 20;
  },
  methods: {
    goBack() {
      uni.navigateBack();
    },
    playSong(song) {
      uni.navigateTo({ url: `/pages/player/player?name=${encodeURIComponent(song.name)}&artist=${encodeURIComponent(song.artist)}` });
    }
  }
};
</script>

<style lang="scss" scoped>
.page-container {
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
  display: flex;
  align-items: center;
  justify-content: center;
}
.action-text {
  font-size: 14px;
  color: #fff;
}
.content {
  padding: 16px;
}
.song-list {
  background: #fff;
  border-radius: 12px;
  padding: 8px 0;
}
.song-item {
  display: flex;
  align-items: center;
  padding: 12px 16px;
}
.song-index {
  font-size: 14px;
  color: #999;
  width: 24px;
  text-align: center;
}
.song-cover {
  width: 40px;
  height: 40px;
  border-radius: 4px;
  margin-left: 8px;
}
.song-info {
  flex: 1;
  margin-left: 12px;
}
.song-name {
  font-size: 14px;
  color: #333;
  display: block;
}
.song-artist {
  font-size: 12px;
  color: #999;
  margin-top: 2px;
  display: block;
}
.song-action {
  width: 32px;
  text-align: center;
}
.play-icon {
  font-size: 16px;
  color: #d43535;
}
</style>