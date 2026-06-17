<template>
  <view class="live-page">
    <view class="nav-bar" :style="{ paddingTop: statusBarHeight + 'px' }">
      <view class="nav-content">
        <view class="nav-back" @click="goBack">
          <text class="back-icon">‹</text>
        </view>
        <text class="nav-title">直播</text>
        <view class="nav-right">
          <text class="nav-icon">🔍</text>
        </view>
      </view>
    </view>

    <scroll-view class="category-scroll" scroll-x :show-scrollbar="false">
      <view
        v-for="cat in categories"
        :key="cat.id"
        class="category-item"
        :class="{ active: activeCategory === cat.id }"
        @click="switchCategory(cat.id)"
      >
        {{ cat.name }}
      </view>
    </scroll-view>

    <scroll-view class="live-scroll" scroll-y :style="{ height: scrollHeight + 'px' }">
      <view class="live-grid">
        <view
          v-for="live in currentLives"
          :key="live.id"
          class="live-card"
          @click="goLiveDetail(live)"
        >
          <view class="live-cover-wrap">
            <image class="live-cover" :src="live.coverUrl" mode="aspectFill" />
            <view class="live-badge">LIVE</view>
            <view class="live-viewers">
              <text class="viewer-icon">👥</text>
              <text class="viewer-count">{{ live.viewers }}</text>
            </view>
            <view class="live-tags">
              <text class="tag" v-for="(tag, idx) in live.tags" :key="idx">{{ tag }}</text>
            </view>
          </view>
          <view class="live-info">
            <image class="live-avatar" :src="live.avatarUrl" mode="aspectFill" />
            <view class="live-text">
              <text class="live-title">{{ live.title }}</text>
              <text class="live-host">{{ live.host }}</text>
            </view>
          </view>
        </view>
      </view>
    </scroll-view>
  </view>
</template>

<script>
import { liveCategories, liveData } from '@/utils/mock.js';

export default {
  data() {
    return {
      statusBarHeight: 20,
      scrollHeight: 500,
      activeCategory: 1,
      categories: liveCategories,
      currentLives: []
    };
  },
  onLoad() {
    const sys = uni.getSystemInfoSync();
    this.statusBarHeight = sys.statusBarHeight || 20;
    this.scrollHeight = sys.windowHeight - 44 - 40 - this.statusBarHeight;
    this.currentLives = liveData[this.activeCategory] || [];
  },
  methods: {
    goBack() {
      uni.navigateBack();
    },
    switchCategory(id) {
      this.activeCategory = id;
      this.currentLives = liveData[id] || [];
    },
    goLiveDetail(live) {
      uni.navigateTo({
        url: `/pages/live-detail/live-detail?id=${live.id}&category=${this.activeCategory}`
      });
    }
  }
};
</script>

<style lang="scss" scoped>
$red: #ec4141;

.live-page {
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

.category-scroll {
  background: #fff;
  white-space: nowrap;
  padding: 10px 12px;
  border-bottom: 1px solid #f0f0f0;
}
.category-item {
  display: inline-block;
  padding: 6px 16px;
  font-size: 13px;
  color: #666;
  background: #f5f5f5;
  border-radius: 16px;
  margin-right: 8px;
  transition: all 0.3s;
}
.category-item.active {
  background: $red;
  color: #fff;
}

.live-scroll {
  padding: 12px;
}
.live-grid {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
}
.live-card {
  width: calc(50% - 6px);
  margin-bottom: 12px;
  background: #fff;
  border-radius: 10px;
  overflow: hidden;
}
.live-cover-wrap {
  position: relative;
}
.live-cover {
  width: 100%;
  height: 120px;
}
.live-badge {
  position: absolute;
  top: 8px;
  left: 8px;
  background: $red;
  color: #fff;
  font-size: 10px;
  font-weight: bold;
  padding: 2px 8px;
  border-radius: 4px;
}
.live-viewers {
  position: absolute;
  bottom: 8px;
  right: 8px;
  background: rgba(0,0,0,0.6);
  color: #fff;
  font-size: 10px;
  padding: 2px 6px;
  border-radius: 10px;
  display: flex;
  align-items: center;
}
.viewer-icon {
  font-size: 10px;
  margin-right: 3px;
}
.live-tags {
  position: absolute;
  bottom: 8px;
  left: 8px;
  display: flex;
  gap: 4px;
}
.tag {
  font-size: 9px;
  color: #fff;
  background: rgba(236, 65, 65, 0.8);
  padding: 2px 6px;
  border-radius: 3px;
}
.live-info {
  display: flex;
  align-items: center;
  padding: 10px;
}
.live-avatar {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: #eee;
}
.live-text {
  flex: 1;
  margin-left: 10px;
  overflow: hidden;
}
.live-title {
  font-size: 13px;
  color: #222;
  display: block;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.live-host {
  font-size: 11px;
  color: #999;
  margin-top: 2px;
}
</style>