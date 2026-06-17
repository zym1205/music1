<template>
  <view class="playlist-page">
    <!-- 顶部导航栏 -->
    <view class="nav-bar" :style="{ paddingTop: statusBarHeight + 'px' }">
      <view class="nav-content">
        <view class="nav-back" @click="goBack">
          <text class="back-icon">‹</text>
        </view>
        <text class="nav-title">歌单</text>
        <view class="nav-right">
          <text class="nav-icon">⋯</text>
        </view>
      </view>
    </view>

    <!-- 搜索框 -->
    <view class="search-section">
      <view class="search-bar">
        <text class="search-icon">🔍</text>
        <input
          class="search-input"
          v-model="keyword"
          type="text"
          placeholder="搜索歌单"
          confirm-type="search"
          @confirm="doSearch"
        />
      </view>
    </view>

    <!-- 分类标签 -->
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

    <!-- 歌单列表 -->
    <scroll-view class="playlist-scroll" scroll-y :style="{ height: scrollHeight + 'px' }">
      <view class="playlist-grid">
        <view
          v-for="item in playlists"
          :key="item.id"
          class="playlist-card"
          @click="goPlaylistDetail(item)"
        >
          <image class="playlist-cover" :src="item.coverUrl" mode="aspectFill" />
          <view class="playlist-play-count">
            <text>▶ {{ item.playCount }}</text>
          </view>
          <text class="playlist-name">{{ item.name }}</text>
          <text class="playlist-count">{{ item.trackCount }}首</text>
        </view>
      </view>
    </scroll-view>
  </view>
</template>

<script>
import { recommendPlaylists, hotPlaylists, newPlaylists, myPlaylists, favoritePlaylists } from '@/utils/mock.js';

export default {
  data() {
    return {
      statusBarHeight: 20,
      scrollHeight: 500,
      keyword: '',
      activeCategory: 1,
      categories: [
        { id: 1, name: '推荐' },
        { id: 2, name: '热门' },
        { id: 3, name: '最新' },
        { id: 4, name: '我的' },
        { id: 5, name: '收藏' }
      ],
      playlists: [],
      playlistData: {
        1: recommendPlaylists,
        2: hotPlaylists,
        3: newPlaylists,
        4: myPlaylists,
        5: favoritePlaylists
      }
    };
  },
  onLoad() {
    this.init();
  },
  methods: {
    init() {
      const sys = uni.getSystemInfoSync();
      this.statusBarHeight = sys.statusBarHeight || 20;
      this.scrollHeight = sys.windowHeight - 44 - 36 - 40 - this.statusBarHeight;
      this.switchCategory(1);
    },
    switchCategory(id) {
      this.activeCategory = id;
      this.playlists = this.playlistData[id] || [];
    },
    goBack() {
      uni.navigateBack();
    },
    doSearch() {
      const kw = this.keyword.trim();
      if (!kw) return;
      uni.showToast({ title: '搜索: ' + kw, icon: 'none' });
    },
    goPlaylistDetail(item) {
      uni.navigateTo({
        url: '/pages/playlist-detail/playlist-detail?id=' + item.id + '&name=' + encodeURIComponent(item.name)
      });
    }
  }
};
</script>

<style lang="scss" scoped>
$red: #ec4141;

.playlist-page {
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

.search-section {
  background: #fff;
  padding: 12px;
}
.search-bar {
  display: flex;
  align-items: center;
  height: 32px;
  background: #f5f5f5;
  border-radius: 16px;
  padding: 0 14px;
}
.search-icon {
  font-size: 14px;
  margin-right: 8px;
}
.search-input {
  flex: 1;
  font-size: 13px;
  color: #333;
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
}
.category-item.active {
  background: $red;
  color: #fff;
}

.playlist-scroll {
  width: 100%;
  padding: 12px;
  box-sizing: border-box;
}
.playlist-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  justify-content: flex-start;
}
.playlist-card {
  width: calc(50% - 5px);
  margin-bottom: 6px;
  box-sizing: border-box;
  flex-shrink: 0;
}
.playlist-cover {
  width: 100%;
  height: 160px;
  border-radius: 8px;
  background: #eee;
}
.playlist-play-count {
  position: relative;
  margin-top: -24px;
  margin-left: 6px;
  background: rgba(0,0,0,0.5);
  border-radius: 10px;
  padding: 2px 8px;
  width: fit-content;
}
.playlist-play-count text {
  font-size: 10px;
  color: #fff;
}
.playlist-name {
  font-size: 13px;
  color: #222;
  line-height: 1.4;
  margin-top: 8px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.playlist-count {
  font-size: 11px;
  color: #999;
  margin-top: 4px;
}
</style>