<template>
  <view class="discover-page">
    <!-- 顶部导航栏 -->
    <view class="nav-bar" :style="{ paddingTop: statusBarHeight + 'px' }">
      <view class="nav-content">
        <view class="nav-left" @click="showSidebar = true">
          <SvgIcon name="menu" :size="20" color="#333" />
        </view>
        <view class="search-bar">
          <SvgIcon name="search" :size="14" color="#999" />
          <input
            class="search-input"
            v-model="keyword"
            type="text"
            placeholder="Doja Cat 新歌发布文案"
            confirm-type="search"
            @confirm="doSearch"
          />
        </view>
        <view class="nav-right">
          <SvgIcon name="mic-2" :size="18" color="#333" />
        </view>
      </view>
    </view>

    <!-- 快捷分类入口 -->
    <view class="quick-entries">
      <view
        v-for="entry in quickEntries"
        :key="entry.id"
        class="entry-item"
        @click="onEntryClick(entry)"
      >
        <view class="entry-icon-wrap" :style="{ background: entry.bg || '#f5f5f5' }">
          <SvgIcon :name="entry.icon" :size="20" color="#ec4141" />
        </view>
        <text class="entry-name">{{ entry.name }}</text>
      </view>
    </view>

    <!-- 频道卡片瀑布流 -->
    <scroll-view
      class="channel-scroll"
      scroll-y
      :style="{ height: scrollHeight + 'px' }"
      :show-scrollbar="false"
    >
      <view class="channel-grid">
        <view
          v-for="channel in channels"
          :key="channel.id"
          class="channel-card"
          @click="onChannelClick(channel)"
        >
          <image
            class="channel-cover"
            :src="channel.coverUrl"
            mode="aspectFill"
            lazy-load
          />
          <view class="channel-overlay">
            <text class="channel-title">{{ channel.title }}</text>
            <text class="channel-desc">{{ channel.desc }}</text>
          </view>
        </view>
      </view>
      <view class="scroll-bottom-placeholder"></view>
    </scroll-view>

    <!-- 底部固定播放栏 -->
    <PlayerBar />

    <!-- 侧边栏 -->
    <Sidebar :visible="showSidebar" @close="showSidebar = false" />
    <!-- 自定义 tabbar -->
    <CustomTabBar :currentIndex="1" />
  </view>
</template>

<script>
import { discoverQuickEntries, discoverChannels } from '@/utils/mock.js';
import Sidebar from '@/components/Sidebar.vue';
import PlayerBar from '@/components/PlayerBar.vue';
import SvgIcon from '@/components/icons/SvgIcon.vue';
import CustomTabBar from '@/components/CustomTabBar.vue';

export default {
  components: { Sidebar, PlayerBar, SvgIcon, CustomTabBar },
  data() {
    return {
      statusBarHeight: 0,
      scrollHeight: 400,
      showSidebar: false,
      keyword: '',
      quickEntries: discoverQuickEntries,
      channels: discoverChannels
    };
  },
  onLoad() {
    const sys = uni.getSystemInfoSync();
    this.statusBarHeight = sys.statusBarHeight || 0;
    const otherHeight = 44 + 80;
    this.scrollHeight = sys.windowHeight - this.statusBarHeight - otherHeight;
  },
  methods: {
    doSearch() {
      const kw = this.keyword.trim();
      if (!kw) return;
      uni.showToast({ title: '搜索: ' + kw, icon: 'none' });
    },
    onEntryClick(entry) {
      uni.showToast({ title: entry.name, icon: 'none' });
    },
    onChannelClick(channel) {
      uni.showToast({ title: channel.title, icon: 'none' });
    }
  }
};
</script>

<style lang="scss" scoped>
$txt: #222;
$sub: #999;
$red: #ec4141;

.discover-page {
  min-height: 100vh;
  background: #f5f5f5;
  display: flex;
  flex-direction: column;
}

/* ===== 顶部导航栏 ===== */
.nav-bar {
  background: #fff;
  border-bottom: 1px solid #f0f0f0;
}
.nav-content {
  height: 44px;
  display: flex;
  align-items: center;
  padding: 0 12px;
  gap: 10px;
}
.nav-left {
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
// nav-icon replaced by SvgIcon

/* 搜索框 */
.search-bar {
  flex: 1;
  height: 32px;
  display: flex;
  align-items: center;
  background: #f5f5f5;
  border-radius: 16px;
  padding: 0 12px;
}
.search-icon {
  margin-right: 6px;
  flex-shrink: 0;
}
.search-input {
  flex: 1;
  height: 100%;
  font-size: 13px;
  color: #222;
}
.search-input::placeholder {
  color: #999;
}

.nav-right {
  display: flex;
  align-items: center;
  flex-shrink: 0;
}

/* ===== 快捷分类入口 ===== */
.quick-entries {
  display: flex;
  justify-content: space-around;
  padding: 14px 8px 10px;
  background: #fff;
}
.entry-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
}
.entry-icon-wrap {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: #fef0f0;
  display: flex;
  align-items: center;
  justify-content: center;
}
.entry-name {
  font-size: 11px;
  color: #666;
}

/* ===== 频道卡片瀑布流 ===== */
.channel-scroll {
  flex: 1;
  padding: 0 10px;
  background: #f5f5f5;
}
.channel-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}
.channel-card {
  width: calc(50% - 5px);
  height: 130px;
  border-radius: 8px;
  overflow: hidden;
  position: relative;
  background: #e8e8e8;
}
.channel-cover {
  width: 100%;
  height: 100%;
}
.channel-overlay {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  padding: 10px 10px 8px;
  background: linear-gradient(transparent, rgba(0,0,0,0.55));
}
.channel-title {
  font-size: 15px;
  font-weight: bold;
  color: #fff;
  display: block;
}
.channel-desc {
  font-size: 10px;
  color: rgba(255,255,255,0.75);
  margin-top: 3px;
  display: block;
}
.scroll-bottom-placeholder {
  height: 62px;
}

</style>
