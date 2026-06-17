<template>
  <view class="page-container">
    <view class="nav-bar" :style="{ paddingTop: statusBarHeight + 'px' }">
      <view class="nav-content">
        <view class="nav-back" @click="goBack">
          <text class="back-icon">‹</text>
        </view>
        <text class="nav-title">云推歌</text>
        <view class="nav-placeholder"></view>
      </view>
    </view>
    <view class="content">
      <view class="intro-card">
        <view class="intro-icon">📢</view>
        <text class="intro-title">推广你的歌曲</text>
        <text class="intro-desc">让更多人听到你的音乐作品</text>
      </view>
      <view class="section">
        <view class="section-title">选择歌曲</view>
        <view class="song-select">
          <view v-for="song in mySongs" :key="song.id" :class="['song-option', { selected: selectedSong === song.id }]" @click="selectSong(song.id)">
            <image class="song-cover" :src="song.cover" mode="aspectFill" />
            <view class="song-info">
              <text class="song-name">{{ song.name }}</text>
              <text class="song-artist">{{ song.artist }}</text>
            </view>
            <view v-if="selectedSong === song.id" class="selected-mark">✓</view>
          </view>
        </view>
      </view>
      <view class="section">
        <view class="section-title">推广方式</view>
        <view class="promotion-options">
          <view v-for="option in promotionOptions" :key="option.id" :class="['option-item', { selected: selectedOption === option.id }]" @click="selectOption(option.id)">
            <text class="option-icon">{{ option.icon }}</text>
            <text class="option-name">{{ option.name }}</text>
            <text class="option-price">{{ option.price }}</text>
          </view>
        </view>
      </view>
      <view class="submit-btn">
        <text>立即推广</text>
      </view>
    </view>
  </view>
</template>

<script>
export default {
  name: 'PushSong',
  data() {
    return {
      statusBarHeight: 0,
      selectedSong: null,
      selectedOption: null,
      mySongs: [
        { id: 1, name: '原创歌曲Demo', artist: '老干妈 yeah', cover: 'https://picsum.photos/200/200?random=1' },
        { id: 2, name: '翻唱合集', artist: '老干妈 yeah', cover: 'https://picsum.photos/200/200?random=2' },
        { id: 3, name: '音乐分享', artist: '老干妈 yeah', cover: 'https://picsum.photos/200/200?random=3' },
      ],
      promotionOptions: [
        { id: 1, icon: '🌟', name: '精选推荐', price: '¥99' },
        { id: 2, icon: '🔥', name: '热门推广', price: '¥199' },
        { id: 3, icon: '💎', name: '尊享包', price: '¥499' },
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
    selectSong(id) {
      this.selectedSong = id;
    },
    selectOption(id) {
      this.selectedOption = id;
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
.nav-placeholder {
  width: 44px;
}
.content {
  padding: 16px;
}
.intro-card {
  background: linear-gradient(135deg, #d43535, #b82525);
  border-radius: 16px;
  padding: 24px;
  text-align: center;
  margin-bottom: 16px;
}
.intro-icon {
  font-size: 48px;
  margin-bottom: 12px;
}
.intro-title {
  font-size: 18px;
  font-weight: bold;
  color: #fff;
  display: block;
}
.intro-desc {
  font-size: 13px;
  color: rgba(255,255,255,0.8);
  margin-top: 8px;
  display: block;
}
.section {
  background: #fff;
  border-radius: 12px;
  padding: 16px;
  margin-bottom: 12px;
}
.section-title {
  font-size: 15px;
  font-weight: bold;
  color: #333;
  margin-bottom: 12px;
}
.song-select {
  padding: 0;
}
.song-option {
  display: flex;
  align-items: center;
  padding: 12px 0;
  border-bottom: 1px solid #f5f5f5;
  position: relative;
}
.song-option:last-child {
  border-bottom: none;
}
.song-option.selected {
  background: #fef3f3;
  margin: 0 -16px;
  padding: 12px 16px;
  border-radius: 8px;
}
.song-cover {
  width: 50px;
  height: 50px;
  border-radius: 8px;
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
  margin-top: 4px;
  display: block;
}
.selected-mark {
  width: 24px;
  height: 24px;
  background: #d43535;
  color: #fff;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
}
.promotion-options {
  display: flex;
  justify-content: space-between;
}
.option-item {
  width: 31%;
  text-align: center;
  padding: 16px 8px;
  background: #f5f5f5;
  border-radius: 12px;
}
.option-item.selected {
  background: #fef3f3;
  border: 2px solid #d43535;
}
.option-icon {
  font-size: 28px;
  display: block;
}
.option-name {
  font-size: 13px;
  color: #333;
  margin-top: 8px;
  display: block;
}
.option-price {
  font-size: 14px;
  color: #d43535;
  font-weight: bold;
  margin-top: 4px;
  display: block;
}
.submit-btn {
  background: linear-gradient(135deg, #d43535, #b82525);
  border-radius: 30px;
  padding: 16px;
  text-align: center;
  margin-top: 16px;
}
.submit-btn text {
  font-size: 16px;
  color: #fff;
  font-weight: bold;
}
</style>