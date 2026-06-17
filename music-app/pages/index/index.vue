<template>
  <view class="home-page" :class="{ 'home-page-dark': activeTab === 1 }">
    <!-- 顶部导航栏：汉堡菜单 + 标签 + 搜索图标 -->
    <view class="nav-bar" :class="{ 'nav-bar-dark': activeTab === 1 }">
      <view class="nav-content">
        <view class="nav-left" @click="showSidebar = true">
          <SvgIcon name="menu" :size="20" :color="activeTab === 1 ? '#fff' : '#222'" />
        </view>
        <view class="nav-tabs">
          <scroll-view class="tabs-scroll" scroll-x :show-scrollbar="false">
            <view
              v-for="tab in homeTabs"
              :key="tab.id"
              class="tab-item"
              :class="{ active: activeTab === tab.id, 'tab-item-dark': activeTab === 1 }"
              @click="switchTab(tab)"
            >
              <text class="tab-text">{{ tab.name }}</text>
              <view v-if="activeTab === tab.id" class="tab-indicator"></view>
            </view>
          </scroll-view>
        </view>
        <view class="nav-right" @click="goSearch">
          <SvgIcon name="search" :size="20" :color="activeTab === 1 ? '#fff' : '#222'" />
        </view>
      </view>
    </view>

    <!-- 主内容滚动区 -->
    <scroll-view class="page-scroll" scroll-y :style="{ height: scrollHeight + 'px' }">
      <!-- ===== 心动页面 ===== -->
      <view v-if="activeTab === 1" class="heart-page">
        <view class="heart-vinyl-container">
          <view class="heart-vinyl-record" :class="{ 'heart-vinyl-paused': !isPlaying }">
            <image class="heart-vinyl-cover" src="/static/images/24.jpg" mode="aspectFill" />
          </view>
          <view class="heart-vinyl-arm"></view>
        </view>
        <view class="heart-song-info">
          <view class="heart-song-title-row">
            <text class="heart-song-title">24 Hours</text>
            <text class="heart-vip-tag">VIP</text>
          </view>
          <text class="heart-song-artist">Anthony Russo</text>
          <view class="heart-song-actions">
            <view class="heart-action-item">
              <SvgIcon name="heart" :size="16" color="#ff4757" filled />
              <text class="heart-action-count">91w+</text>
            </view>
            <view class="heart-action-item">
              <SvgIcon name="message-circle" :size="16" color="#fff" />
              <text class="heart-action-count">999+</text>
            </view>
            <view class="heart-action-item">
              <SvgIcon name="more-horizontal" :size="16" color="#fff" />
            </view>
          </view>
        </view>
        <view class="heart-progress-bar">
          <text class="heart-progress-time">00:06</text>
          <view class="heart-progress-track">
            <view class="heart-progress-fill"></view>
            <view class="heart-progress-thumb"></view>
          </view>
          <text class="heart-progress-time">02:36</text>
        </view>
        <text class="heart-audio-quality">高清臻音·高解析人声</text>
        <view class="heart-controls">
          <view class="heart-control-btn">
            <SvgIcon name="skip-back" :size="24" color="#fff" />
          </view>
          <view class="heart-control-btn heart-play-btn" @click="toggleHeartPlay">
            <SvgIcon v-if="isPlaying" name="pause" :size="32" color="#fff" />
            <SvgIcon v-else name="play" :size="32" color="#fff" />
          </view>
          <view class="heart-control-btn">
            <SvgIcon name="skip-forward" :size="24" color="#fff" />
          </view>
        </view>
      </view>

      <!-- ===== 推荐页面（不做改动） ===== -->
      <view v-if="activeTab === 2">
        <!-- 卡片轮播：每日推荐 / 雷达歌单 -->
        <view class="card-carousel">
          <scroll-view class="card-scroll" scroll-x :show-scrollbar="false">
            <view class="card-track">
              <view
                v-for="card in homeCards"
                :key="card.id"
                class="home-card"
                @click="onCardClick(card)"
              >
                <image class="card-bg-img" :src="card.coverUrl" mode="aspectFill" />
                <view class="card-overlay"></view>
                <view class="card-content">
                  <text class="card-title">{{ card.title }}</text>
                  <text class="card-desc">{{ card.desc }}</text>
                </view>
                <view class="card-play-btn">
                  <SvgIcon name="play" :size="12" color="#fff" />
                </view>
              </view>
            </view>
          </scroll-view>
        </view>

        <!-- 每日播客 -->
        <view class="section">
          <view class="section-header">
            <text class="section-title">每日播客</text>
            <view class="section-more" @click="onMore('每日播客')">
              <text class="more-text">更多</text>
              <SvgIcon name="chevron-right" :size="16" color="#999" />
            </view>
          </view>
          <view class="daily-podcast-list">
            <view
              v-for="pod in dailyPodcasts"
              :key="pod.id"
              class="dp-item"
              hover-class="item-active"
              @click="onPodcastClick(pod)"
            >
              <image class="dp-cover" :src="pod.coverUrl" mode="aspectFill" />
              <view class="dp-info">
                <view class="dp-title-row">
                  <text class="dp-tag">{{ pod.tag }}</text>
                  <text class="dp-title">{{ pod.title }}</text>
                </view>
                <text class="dp-meta">{{ pod.podcast }} · {{ pod.duration }}</text>
              </view>
              <view class="dp-play-btn">
                <SvgIcon name="play" :size="14" color="#666" />
              </view>
            </view>
          </view>
        </view>

        <!-- 模块1：根据你喜爱的歌曲推荐 -->
        <view class="section">
          <view class="section-header">
            <text class="section-title">根据你喜爱的歌曲推荐</text>
          </view>
          <view class="rec-song-list">
            <view
              v-for="song in recommendedForYou"
              :key="song.id"
              class="rec-song-item"
              hover-class="item-active"
              @click="goPlayer(song)"
            >
              <image class="rec-cover" :src="song.coverUrl" mode="aspectFill" />
              <view class="rec-info">
                <view class="rec-name-row">
                  <text class="rec-name">{{ song.name }}</text>
                  <text v-if="song.quality" class="quality-tag">{{ song.quality }}</text>
                  <text v-if="song.isVip" class="vip-tag">VIP</text>
                </view>
                <text class="rec-artist">{{ song.artist }} - {{ song.album }}</text>
                <view class="rec-tags">
                  <text v-for="tag in song.tags" :key="tag" class="rec-tag">{{ tag }}</text>
                </view>
              </view>
              <view class="rec-play-circle">
                <SvgIcon name="play" :size="14" color="#666" />
              </view>
            </view>
          </view>
        </view>

        <!-- 模块2：推荐歌单 -->
        <view class="section">
          <view class="section-header">
            <text class="section-title">推荐歌单</text>
            <view class="section-more" @click="onMore('推荐歌单')">
              <text class="more-text">更多</text>
              <SvgIcon name="chevron-right" :size="16" color="#999" />
            </view>
          </view>
          <scroll-view class="playlist-scroll" scroll-x :show-scrollbar="false">
            <view
              v-for="item in curatedPlaylists"
              :key="item.id"
              class="playlist-card"
              @click="goPlaylist(item)"
            >
              <view class="pl-cover-wrap">
                <image class="pl-cover-img" :src="item.coverUrl" mode="aspectFill" />
                <view class="pl-play-mini">
                  <SvgIcon name="play" :size="8" color="#fff" />
                </view>
              </view>
              <text class="pl-name">{{ item.name }}</text>
            </view>
          </scroll-view>
        </view>

        <!-- 模块3：你订阅的播客更新了 -->
        <view class="section">
          <view class="section-header">
            <text class="section-title">你订阅的播客更新了</text>
          </view>
          <view class="podcast-list">
            <view
              v-for="pod in subscribedPodcasts"
              :key="pod.id"
              class="podcast-item"
              hover-class="item-active"
              @click="onPodcastClick(pod)"
            >
              <image class="pod-cover-round" :src="pod.coverUrl" mode="aspectFill" />
              <view class="pod-info">
                <text class="pod-title">{{ pod.title }}</text>
                <text class="pod-subtitle">{{ pod.subtitle }}</text>
                <view class="pod-meta">
                  <text class="pod-tag">{{ pod.tag }}</text>
                  <text class="pod-divider">·</text>
                  <text class="pod-date">{{ pod.updateDate }}</text>
                </view>
              </view>
              <view class="pod-play-btn">
                <SvgIcon name="play" :size="14" color="#666" />
              </view>
            </view>
          </view>
        </view>

        <!-- 模块4：从你喜欢的音乐听播客 -->
        <view class="section">
          <view class="section-header">
            <text class="section-title">从你喜欢的音乐听播客</text>
          </view>
          <view class="podcast-music-list">
            <view
              v-for="pod in podcastFromMusic"
              :key="pod.id"
              class="pm-item"
              hover-class="item-active"
              @click="onPodcastClick(pod)"
            >
              <image class="pm-cover" :src="pod.coverUrl" mode="aspectFill" />
              <view class="pm-info">
                <text class="pm-title">{{ pod.title }}</text>
                <text class="pm-subtitle">{{ pod.subtitle }}</text>
                <text class="pm-count">包含 {{ pod.songCount }} 首歌曲</text>
              </view>
              <view class="pm-play-btn">
                <SvgIcon name="play" :size="14" color="#666" />
              </view>
            </view>
          </view>
        </view>
      </view>

      <!-- ===== 音乐页面 ===== -->
      <view v-if="activeTab === 3" class="channel-page">
        <swiper class="music-swiper" circular :indicator-dots="false" :autoplay="true" @change="onBannerChange">
          <swiper-item v-for="banner in musicChannelData.banners" :key="banner.id">
            <view class="music-banner">
              <image class="music-banner-img" :src="banner.coverUrl" mode="aspectFill" />
            </view>
          </swiper-item>
        </swiper>
        <view class="music-dots">
          <view class="music-dot" v-for="(_, i) in musicChannelData.banners" :key="i" :class="{ active: currentBannerIndex === i }"></view>
        </view>
        <view class="music-categories">
          <view class="music-cat-item" v-for="cat in musicChannelData.categories" :key="cat.id">
            <view class="music-cat-icon" :style="{ background: cat.color + '20', color: cat.color }">
              <SvgIcon :name="cat.icon" :size="16" :filled="cat.filled" />
            </view>
            <text class="music-cat-name">{{ cat.name }}</text>
          </view>
        </view>
        <view class="ch-section" v-for="sec in musicChannelData.sections" :key="sec.id">
          <view class="ch-section-title">{{ sec.title }}</view>
          <scroll-view v-if="sec.playlists" class="ch-scroll" scroll-x :show-scrollbar="false">
            <view class="ch-card" v-for="pl in sec.playlists" :key="pl.id" @click="goPlaylist(pl)">
              <image class="ch-card-cover" :src="pl.coverUrl" mode="aspectFill" />
              <text class="ch-card-name">{{ pl.name }}</text>
              <text class="ch-card-meta">{{ pl.playCount }}</text>
            </view>
          </scroll-view>
          <view v-if="sec.albums" class="ch-song-list">
            <view class="ch-song-item" v-for="al in sec.albums" :key="al.id" @click="goPlayer(al)">
              <image class="ch-song-cover" :src="al.coverUrl" mode="aspectFill" />
              <view class="ch-song-info">
                <text class="ch-song-name">{{ al.name }}</text>
                <text class="ch-song-artist">{{ al.artist }}</text>
              </view>
              <SvgIcon name="play" :size="14" color="#999" />
            </view>
          </view>
        </view>
      </view>

      <!-- ===== 播客页面 ===== -->
      <view v-if="activeTab === 4" class="channel-page podcast-page">
        <scroll-view class="podcast-tabs" scroll-x :show-scrollbar="false">
          <view class="podcast-tab-item active">我的播客</view>
          <view class="podcast-tab-item">全部分类</view>
          <view class="podcast-tab-item">排行榜</view>
          <view class="podcast-tab-item">音乐百科</view>
        </scroll-view>
        <view class="fm-section">
          <view class="fm-header-row">
            <view class="fm-dots-left"></view>
            <text class="fm-title-text">随心听 FM</text>
            <view class="fm-dots-right"></view>
          </view>
          <view class="fm-cards">
            <view class="fm-card">
              <image class="fm-cover" src="/static/images/1.jpg" mode="aspectFill" />
              <view class="fm-info">
                <text class="fm-song-title">风吹麦浪（原唱：李健）</text>
                <text class="fm-play-count">12422次播放</text>
                <text class="fm-host">小伙和粥粥</text>
              </view>
              <view class="fm-play-btn">
                <SvgIcon name="play" :size="16" color="#999" />
              </view>
            </view>
          </view>
        </view>
        <scroll-view class="podcast-channels" scroll-x :show-scrollbar="false">
          <view class="channel-item">娱乐</view>
          <view class="channel-item">悬疑罪案</view>
          <view class="channel-item active">热门翻唱</view>
          <view class="channel-item">听见好书</view>
          <view class="channel-item">新闻</view>
        </scroll-view>
        <view class="podcast-recommend">
          <view class="recommend-header">
            <text class="recommend-title">为你推荐的专属播客</text>
            <text class="recommend-action">兴趣定制</text>
          </view>
          <view class="recommend-grid">
            <view class="recommend-item" v-for="pod in podcastChannelData.recommended" :key="pod.id">
              <image class="recommend-cover" :src="pod.coverUrl" mode="widthFix" />
              <view class="recommend-tag">{{ pod.tag }}</view>
              <text class="recommend-name">{{ pod.name }}</text>
              <text class="recommend-desc">{{ pod.desc }}</text>
            </view>
          </view>
        </view>
      </view>

      <!-- ===== 听书页面 ===== -->
      <view v-if="activeTab === 5" class="channel-page audiobook-page">
        <scroll-view class="audiobook-tabs" scroll-x :show-scrollbar="false">
          <view class="audiobook-tab-item active">
            <SvgIcon name="trophy" :size="14" color="#d4a373" />
            <text>排行榜</text>
          </view>
          <view class="audiobook-tab-item">
            <SvgIcon name="grid-3x3" :size="14" color="#6699ff" />
            <text>全部分类</text>
          </view>
          <view class="audiobook-tab-item">
            <SvgIcon name="theater" :size="14" color="#333" />
            <text>奇想剧场</text>
          </view>
          <view class="audiobook-tab-item">
            <SvgIcon name="heart" :size="14" color="#333" />
            <text>漫剧</text>
          </view>
        </scroll-view>
        <view class="book-rank-tabs">
          <text class="rank-tab active">推荐榜</text>
          <text class="rank-tab">免费榜</text>
          <text class="rank-tab">新品榜</text>
          <text class="rank-tab vip-tab">VIP榜</text>
          <text class="rank-more">更多 ></text>
        </view>
        <view class="book-rank-list">
          <view class="book-rank-item" v-for="(book, idx) in audiobookChannelData.rankBooks" :key="book.id">
            <text class="book-rank-num" :class="'rank-' + (idx + 1)">{{ idx + 1 }}</text>
            <image class="book-rank-cover" :src="book.coverUrl" mode="aspectFit" />
            <view class="book-rank-info">
              <text class="book-rank-title">{{ book.title }}</text>
              <text class="book-rank-desc">{{ book.desc }}</text>
              <view class="book-rank-meta">
                <text class="book-rank-score" v-if="book.score">{{ book.score }}</text>
                <text class="book-rank-category">{{ book.category }}</text>
                <text class="book-rank-plays">{{ book.plays }}</text>
              </view>
            </view>
            <view class="book-rank-play">
              <SvgIcon name="play" :size="18" color="#999" />
            </view>
          </view>
        </view>
        <view class="newbie-section">
          <text class="newbie-title">新人都爱听</text>
          <view class="newbie-list">
            <view class="newbie-item" v-for="(book, idx) in audiobookChannelData.newbieBooks" :key="book.id">
              <text class="newbie-num" :class="'num-' + (idx + 1)">{{ idx + 1 }}</text>
              <image class="newbie-cover" :src="book.coverUrl" mode="aspectFit" />
              <view class="newbie-info">
                <text class="newbie-title-text">{{ book.title }}</text>
                <text class="newbie-desc">{{ book.desc }}</text>
                <view class="newbie-meta">
                  <text class="newbie-tag" v-if="book.tag">{{ book.tag }}</text>
                  <text class="newbie-score">{{ book.score }}</text>
                  <text class="newbie-category">{{ book.category }}</text>
                  <text class="newbie-plays">{{ book.plays }}</text>
                </view>
              </view>
              <view class="newbie-play">
                <SvgIcon name="play" :size="18" color="#999" />
              </view>
            </view>
          </view>
        </view>
      </view>

      <!-- ===== 午夜飞行页面 ===== -->
      <view v-if="activeTab === 6" class="channel-page">
        <view class="ch-banner" :style="{ background: midnightChannelData.banner.bgColor }">
          <image class="ch-banner-img" :src="midnightChannelData.banner.coverUrl" mode="aspectFill" />
          <view class="ch-banner-overlay"></view>
          <view class="ch-banner-text">
            <text class="ch-banner-title">{{ midnightChannelData.banner.title }}</text>
            <text class="ch-banner-desc">{{ midnightChannelData.banner.desc }}</text>
          </view>
        </view>
        <view class="ch-section" v-for="sec in midnightChannelData.sections" :key="sec.id">
          <view class="ch-section-title">{{ sec.title }}</view>
          <scroll-view v-if="sec.playlists" class="ch-scroll" scroll-x :show-scrollbar="false">
            <view class="ch-card" v-for="pl in sec.playlists" :key="pl.id" @click="goPlaylist(pl)">
              <image class="ch-card-cover" :src="pl.coverUrl" mode="aspectFill" />
              <text class="ch-card-name">{{ pl.name }}</text>
              <text class="ch-card-meta">{{ pl.songCount }}首</text>
            </view>
          </scroll-view>
          <view v-if="sec.podcasts" class="ch-song-list">
            <view class="ch-song-item" v-for="pod in sec.podcasts" :key="pod.id" @click="onPodcastClick(pod)">
              <image class="ch-song-cover" :src="pod.coverUrl" mode="aspectFill" />
              <view class="ch-song-info">
                <text class="ch-song-name">{{ pod.title }}</text>
                <text class="ch-song-artist">{{ pod.host }} · {{ pod.duration }}</text>
              </view>
              <SvgIcon name="play" :size="14" color="#999" />
            </view>
          </view>
        </view>
      </view>

      <view class="bottom-placeholder" v-if="activeTab !== 1"></view>
    </scroll-view>

    <!-- 侧边栏 -->
    <Sidebar :visible="showSidebar" @close="showSidebar = false" />
    <!-- 底部固定播放栏 -->
    <PlayerBar v-if="activeTab !== 1" />
    <!-- 自定义底部导航栏 -->
    <CustomTabBar :currentIndex="0" :darkMode="activeTab === 1" v-if="!showSidebar" />
  </view>
</template>

<script>
import {
  homeTabs, homeCards, recommendedForYou, curatedPlaylists,
  subscribedPodcasts, podcastFromMusic,
  dailyPodcasts,
  heartChannelData, musicChannelData, podcastChannelData,
  audiobookChannelData, midnightChannelData
} from '@/utils/mock.js';
import Sidebar from '@/components/Sidebar.vue';
import PlayerBar from '@/components/PlayerBar.vue';
import SvgIcon from '@/components/icons/SvgIcon.vue';
import CustomTabBar from '@/components/CustomTabBar.vue';

export default {
  components: { Sidebar, PlayerBar, SvgIcon, CustomTabBar },
  data() {
    return {
      showSidebar: false,
      activeTab: 2,
      scrollHeight: 500,
      homeTabs,
      homeCards,
      recommendedForYou,
      curatedPlaylists,
      subscribedPodcasts,
      podcastFromMusic,
      dailyPodcasts,
      heartChannelData,
      musicChannelData,
      podcastChannelData,
      audiobookChannelData,
      midnightChannelData,
      currentBannerIndex: 0,
      isPlaying: true
    };
  },
  onLoad() {
    const isLogin = uni.getStorageSync('isLogin');
    if (!isLogin) {
      uni.reLaunch({ url: '/pages/login/login' });
      return;
    }
    this.calcScrollHeight();
    uni.hideTabBar();
  },
  methods: {
    calcScrollHeight() {
      const info = uni.getSystemInfoSync();
      this.scrollHeight = info.windowHeight - 44 - 50;
    },
    switchTab(tab) {
      this.activeTab = tab.id;
    },
    toggleHeartPlay() {
      this.isPlaying = !this.isPlaying;
    },
    onBannerChange(e) {
      this.currentBannerIndex = e.detail.current;
    },
    goSearch() {
      uni.switchTab({ url: '/pages/discover/discover' });
    },
    onCardClick(card) {
      uni.showToast({ title: card.title, icon: 'none' });
    },
    onMore(what) {
      uni.showToast({ title: '更多' + what, icon: 'none' });
    },
    goPlayer(s) {
      uni.navigateTo({
        url: '/pages/player/player?id=' + s.id + '&name=' + encodeURIComponent(s.name) + '&artist=' + encodeURIComponent(s.artist) + '&coverUrl=' + encodeURIComponent(s.coverUrl)
      });
    },
    goPlaylist(item) {
      uni.navigateTo({
        url: '/pages/playlist-detail/playlist-detail?id=' + item.id + '&name=' + encodeURIComponent(item.name)
      });
    },
    onPodcastClick(pod) {
      uni.showToast({ title: pod.title, icon: 'none' });
    }
  }
};
</script>

<style lang="scss" scoped>
$red: #ec4141;
$txt: #1a1a1a;
$sub: #888;

.home-page {
  min-height: 100vh;
  background: #fff;
  padding-bottom: 60px;
}

.home-page-dark {
  background: #000;
}

/* 顶部导航 */
.nav-bar {
  position: sticky;
  top: 0;
  z-index: 100;
  background: #fff;
  border-bottom: 1px solid #f0f0f0;
}
.nav-content {
  height: 44px;
  display: flex;
  align-items: center;
  padding: 0 8px;
}
.nav-left {
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.nav-right {
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.nav-tabs {
  flex: 1;
  overflow: hidden;
}
.tabs-scroll {
  white-space: nowrap;
}
.tab-item {
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 40px;
  padding: 0 12px;
  position: relative;
}
.tab-text {
  font-size: 14px;
  color: #666;
}
.tab-item.active .tab-text {
  color: $red;
  font-weight: bold;
  font-size: 15px;
}
.tab-indicator {
  position: absolute;
  bottom: 3px;
  width: 18px;
  height: 3px;
  background: $red;
  border-radius: 2px;
}

.nav-bar-dark {
  background: #000;
  border-bottom: none;
}

.tab-item-dark .tab-text {
  color: rgba(255,255,255,0.6);
}

.tab-item-dark.active .tab-text {
  color: #fff;
}

.tab-item-dark .tab-indicator {
  background: #fff;
}

/* 卡片轮播 */
.card-carousel {
  padding: 12px 14px 0;
}
.card-scroll {
  white-space: nowrap;
}
.card-track {
  display: inline-flex;
  gap: 10px;
}
.home-card {
  width: 155px;
  height: 185px;
  border-radius: 10px;
  display: inline-flex;
  flex-direction: column;
  justify-content: flex-end;
  overflow: hidden;
  position: relative;
}
.card-bg-img {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
}
.card-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(180deg, transparent 40%, rgba(0,0,0,0.55) 100%);
}
.card-content {
  position: relative;
  z-index: 2;
  padding: 0 12px 8px;
}
.card-title {
  font-size: 16px;
  font-weight: bold;
  color: #fff;
  display: block;
}
.card-desc {
  font-size: 10px;
  color: rgba(255,255,255,0.85);
  margin-top: 3px;
  display: block;
}
.card-play-btn {
  position: absolute;
  right: 8px;
  bottom: 8px;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: rgba(255,255,255,0.3);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 3;
}

/* 通用 section */
.section {
  margin-top: 20px;
  padding: 0 14px;
}
.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
}
.section-title {
  font-size: 16px;
  font-weight: bold;
  color: $txt;
  padding-left: 8px;
  position: relative;
}
.section-title::before {
  content: '';
  position: absolute;
  left: 0;
  top: 3px;
  bottom: 3px;
  width: 3px;
  background: $red;
  border-radius: 2px;
}
.section-more {
  display: flex;
  align-items: center;
}
.more-text {
  font-size: 12px;
  color: $sub;
}

/* 每日播客 */
.daily-podcast-list {
  background: #fafafa;
  border-radius: 8px;
  overflow: hidden;
}
.dp-item {
  display: flex;
  align-items: center;
  padding: 10px 12px;
  border-bottom: 1px solid #f0f0f0;
}
.dp-item:last-child {
  border-bottom: none;
}
.dp-cover {
  width: 52px;
  height: 52px;
  border-radius: 6px;
  flex-shrink: 0;
  background: #eee;
}
.dp-info {
  flex: 1;
  margin-left: 10px;
  overflow: hidden;
}
.dp-title-row {
  display: flex;
  align-items: center;
  gap: 5px;
}
.dp-tag {
  font-size: 9px;
  color: $red;
  border: 1px solid $red;
  border-radius: 2px;
  padding: 0 3px;
  flex-shrink: 0;
}
.dp-title {
  font-size: 14px;
  color: $txt;
  font-weight: 500;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.dp-meta {
  font-size: 11px;
  color: $sub;
  margin-top: 3px;
  display: block;
}
.dp-play-btn {
  width: 30px;
  height: 30px;
  border-radius: 50%;
  background: #f0f0f0;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  margin-left: 8px;
}

/* 模块1 — 歌曲条目 */
.rec-song-list {
  background: #fafafa;
  border-radius: 8px;
  overflow: hidden;
}
.rec-song-item {
  display: flex;
  align-items: center;
  padding: 10px 12px;
  border-bottom: 1px solid #f0f0f0;
}
.rec-song-item:last-child {
  border-bottom: none;
}
.item-active {
  background: #f3f3f3;
}
.rec-cover {
  width: 48px;
  height: 48px;
  border-radius: 4px;
  flex-shrink: 0;
  background: #eee;
}
.rec-info {
  flex: 1;
  margin-left: 10px;
  overflow: hidden;
}
.rec-name-row {
  display: flex;
  align-items: center;
  gap: 5px;
}
.rec-name {
  font-size: 14px;
  color: $txt;
  font-weight: 500;
}
.quality-tag {
  font-size: 8px;
  color: $red;
  border: 1px solid $red;
  border-radius: 2px;
  padding: 0 3px;
  flex-shrink: 0;
}
.vip-tag {
  font-size: 8px;
  color: #e8a64b;
  border: 1px solid #e8a64b;
  border-radius: 2px;
  padding: 0 3px;
  flex-shrink: 0;
}
.rec-artist {
  font-size: 11px;
  color: $sub;
  margin-top: 2px;
  display: block;
}
.rec-tags {
  display: flex;
  gap: 5px;
  margin-top: 3px;
}
.rec-tag {
  font-size: 9px;
  color: #888;
  background: #f0f0f0;
  border-radius: 3px;
  padding: 1px 5px;
}
.rec-play-circle {
  width: 30px;
  height: 30px;
  border-radius: 50%;
  background: #f0f0f0;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  margin-left: 8px;
}

/* 模块2 — 推荐歌单 */
.playlist-scroll {
  white-space: nowrap;
}
.playlist-card {
  width: 105px;
  display: inline-block;
  margin-right: 10px;
}
.pl-cover-wrap {
  width: 105px;
  height: 105px;
  border-radius: 6px;
  overflow: hidden;
  position: relative;
  background: #eee;
}
.pl-cover-img {
  width: 100%;
  height: 100%;
}
.pl-play-mini {
  position: absolute;
  right: 5px;
  bottom: 5px;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: rgba(0,0,0,0.35);
  display: flex;
  align-items: center;
  justify-content: center;
}
.pl-name {
  font-size: 12px;
  color: $txt;
  margin-top: 5px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  line-height: 1.4;
}

/* 模块3 — 播客（圆形头像） */
.podcast-list {
  background: #fafafa;
  border-radius: 8px;
  overflow: hidden;
}
.podcast-item {
  display: flex;
  align-items: center;
  padding: 10px 12px;
  border-bottom: 1px solid #f0f0f0;
}
.podcast-item:last-child {
  border-bottom: none;
}
.pod-cover-round {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  flex-shrink: 0;
  background: #eee;
}
.pod-info {
  flex: 1;
  margin-left: 10px;
  overflow: hidden;
}
.pod-title {
  font-size: 14px;
  color: $txt;
  font-weight: 500;
  display: block;
}
.pod-subtitle {
  font-size: 11px;
  color: $sub;
  margin-top: 2px;
  display: block;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.pod-meta {
  display: flex;
  align-items: center;
  margin-top: 4px;
}
.pod-tag {
  font-size: 10px;
  color: $red;
}
.pod-divider {
  font-size: 10px;
  color: #ddd;
  margin: 0 4px;
}
.pod-date {
  font-size: 10px;
  color: $sub;
}
.pod-play-btn {
  width: 30px;
  height: 30px;
  border-radius: 50%;
  background: #f0f0f0;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  margin-left: 8px;
}

/* 模块4 — 播客（方形封面） */
.podcast-music-list {
  background: #fafafa;
  border-radius: 8px;
  overflow: hidden;
}
.pm-item {
  display: flex;
  align-items: center;
  padding: 10px 12px;
  border-bottom: 1px solid #f0f0f0;
}
.pm-item:last-child {
  border-bottom: none;
}
.pm-cover {
  width: 52px;
  height: 52px;
  border-radius: 4px;
  flex-shrink: 0;
  background: #eee;
}
.pm-info {
  flex: 1;
  margin-left: 10px;
  overflow: hidden;
}
.pm-title {
  font-size: 14px;
  color: $txt;
  font-weight: 500;
  display: block;
}
.pm-subtitle {
  font-size: 11px;
  color: $sub;
  margin-top: 2px;
  display: block;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.pm-count {
  font-size: 10px;
  color: $sub;
  margin-top: 3px;
  display: block;
}
.pm-play-btn {
  width: 30px;
  height: 30px;
  border-radius: 50%;
  background: #f0f0f0;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  margin-left: 8px;
}

/* ===== 频道页面通用样式 ===== */
.channel-page {
  padding-bottom: 10px;
}

/* ===== 播客页面样式 ===== */
.podcast-tabs {
  white-space: nowrap;
  padding: 12px 16px;
  background: #f5f5f5;
}
.podcast-tab-item {
  display: inline-block;
  padding: 8px 20px;
  background: #fff;
  border-radius: 20px;
  font-size: 13px;
  color: #333;
  margin-right: 12px;
  box-shadow: 0 1px 2px rgba(0,0,0,0.05);
}
.podcast-tab-item.active {
  background: #fff;
  font-weight: 600;
}
.fm-section {
  background: #e8e8e8;
  padding: 16px 0;
}
.fm-header-row {
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 12px;
}
.fm-dots-left, .fm-dots-right {
  width: 100px;
  height: 4px;
  background-image: radial-gradient(circle, #ccc 2px, transparent 2px);
  background-size: 8px 8px;
  background-repeat: repeat-x;
  background-position: center;
}
.fm-title-text {
  font-size: 13px;
  color: #999;
  margin: 0 10px;
}
.fm-cards {
  width: 100%;
}
.fm-card {
  display: flex;
  align-items: center;
  background: #fff;
  border-radius: 0;
  padding: 12px 16px;
  width: 100%;
}
.fm-cover {
  width: 70px;
  height: 70px;
  border-radius: 8px;
  flex-shrink: 0;
}
.fm-info {
  flex: 1;
  margin-left: 12px;
  text-align: left;
}
.fm-song-title {
  font-size: 15px;
  font-weight: 600;
  color: #333;
  display: block;
}
.fm-play-count {
  font-size: 11px;
  color: #999;
  margin-top: 6px;
  display: block;
}
.fm-host {
  font-size: 11px;
  color: #666;
  margin-top: 4px;
  display: block;
}
.fm-play-btn {
  width: 36px;
  height: 36px;
  background: #f0f0f0;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.podcast-channels {
  white-space: nowrap;
  padding: 14px 16px;
  border-bottom: 1px solid #f0f0f0;
}
.channel-item {
  display: inline-block;
  font-size: 14px;
  color: #999;
  margin-right: 24px;
  position: relative;
}
.channel-item.active {
  color: #333;
  font-weight: 600;
}
.channel-item.active::after {
  content: '';
  position: absolute;
  bottom: -14px;
  left: 50%;
  transform: translateX(-50%);
  width: 30px;
  height: 3px;
  background: #ec4141;
  border-radius: 2px;
}
.podcast-recommend {
  padding: 16px;
}
.recommend-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 14px;
}
.recommend-title {
  font-size: 16px;
  font-weight: 600;
  color: #333;
}
.recommend-action {
  font-size: 12px;
  color: #4caf50;
}
.recommend-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}
.recommend-item {
  width: calc(33.33% - 8px);
}
.recommend-cover {
  width: 100%;
  height: auto;
  border-radius: 10px;
  display: block;
}
.recommend-tag {
  display: inline-block;
  font-size: 10px;
  color: #6699ff;
  background: rgba(102,153,255,0.1);
  padding: 1px 6px;
  border-radius: 4px;
  margin-top: 6px;
  margin-right: 4px;
}
.recommend-name {
  font-size: 13px;
  color: #333;
  display: inline;
  font-weight: 500;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.recommend-desc {
  font-size: 11px;
  color: #999;
  display: block;
  margin-top: 4px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* ===== 听书页面样式 ===== */
.audiobook-tabs {
  white-space: nowrap;
  padding: 12px 16px;
}
.audiobook-tab-item {
  display: inline-flex;
  align-items: center;
  padding: 8px 18px;
  background: #fff;
  border-radius: 20px;
  font-size: 13px;
  color: #333;
  margin-right: 12px;
  box-shadow: 0 1px 2px rgba(0,0,0,0.05);
}
.audiobook-tab-item text {
  margin-left: 5px;
}
.audiobook-tab-item.active {
  background: #fff;
  font-weight: 600;
}
.book-rank-tabs {
  display: flex;
  align-items: center;
  padding: 0 16px;
  border-bottom: 1px solid #f0f0f0;
}
.rank-tab {
  font-size: 15px;
  color: #999;
  padding: 14px 16px 14px 0;
}
.rank-tab.active {
  color: #333;
  font-weight: 700;
}
.rank-tab.vip-tab {
  color: #999;
}
.rank-more {
  font-size: 13px;
  color: #999;
  margin-left: auto;
}
.book-rank-list {
  padding: 16px;
}
.book-rank-item {
  display: flex;
  align-items: center;
  padding: 12px 0;
  border-bottom: 1px solid #f5f5f5;
}
.book-rank-item:last-child {
  border-bottom: none;
}
.book-rank-num {
  font-size: 20px;
  font-weight: bold;
  color: #ccc;
  width: 24px;
  text-align: center;
  flex-shrink: 0;
}
.book-rank-num.rank-1 { color: #f29c4a; }
.book-rank-num.rank-2 { color: #71a8d9; }
.book-rank-num.rank-3 { color: #b9955c; }
.book-rank-cover {
  width: 80px;
  height: 100px;
  border-radius: 6px;
  flex-shrink: 0;
}
.book-rank-info {
  flex: 1;
  margin-left: 14px;
}
.book-rank-title {
  font-size: 15px;
  font-weight: 600;
  color: #333;
  display: block;
}
.book-rank-desc {
  font-size: 12px;
  color: #666;
  margin-top: 6px;
  display: block;
}
.book-rank-meta {
  display: flex;
  align-items: center;
  margin-top: 8px;
}
.book-rank-score {
  font-size: 11px;
  color: #666;
  background: #f0f0f0;
  padding: 2px 6px;
  border-radius: 4px;
}
.book-rank-category {
  font-size: 11px;
  color: #999;
  margin-left: 10px;
}
.book-rank-plays {
  font-size: 11px;
  color: #999;
  margin-left: 4px;
}
.book-rank-play {
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.newbie-section {
  padding: 16px;
}
.newbie-title {
  font-size: 15px;
  font-weight: 600;
  color: #333;
  display: block;
  margin-bottom: 14px;
}
.newbie-list {
  padding-top: 4px;
}
.newbie-item {
  display: flex;
  align-items: center;
  padding: 12px 0;
  border-bottom: 1px solid #f5f5f5;
}
.newbie-item:last-child {
  border-bottom: none;
}
.newbie-num {
  font-size: 20px;
  font-weight: bold;
  color: #ccc;
  width: 24px;
  text-align: center;
  flex-shrink: 0;
}
.newbie-num.num-1 { color: #f29c4a; }
.newbie-num.num-2 { color: #71a8d9; }
.newbie-num.num-3 { color: #b9955c; }
.newbie-cover {
  width: 80px;
  height: 100px;
  border-radius: 6px;
  flex-shrink: 0;
}
.newbie-info {
  flex: 1;
  margin-left: 14px;
}
.newbie-title-text {
  font-size: 15px;
  font-weight: 600;
  color: #333;
  display: block;
}
.newbie-desc {
  font-size: 12px;
  color: #666;
  margin-top: 6px;
  display: block;
}
.newbie-meta {
  display: flex;
  align-items: center;
  margin-top: 8px;
}
.newbie-tag {
  font-size: 11px;
  color: #fff;
  background: #6699ff;
  padding: 2px 6px;
  border-radius: 4px;
}
.newbie-score {
  font-size: 11px;
  color: #666;
  background: #f0f0f0;
  padding: 2px 6px;
  border-radius: 4px;
  margin-left: 6px;
}
.newbie-category {
  font-size: 11px;
  color: #999;
  margin-left: 10px;
}
.newbie-plays {
  font-size: 11px;
  color: #999;
  margin-left: 4px;
}
.newbie-play {
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* Banner */
.ch-banner {
  position: relative;
  width: 100%;
  height: 180px;
  overflow: hidden;
}
.ch-banner-img {
  position: absolute;
  top: 0; left: 0; right: 0; bottom: 0;
  width: 100%;
  height: 100%;
  opacity: 0.4;
}
.ch-banner-overlay {
  position: absolute;
  top: 0; left: 0; right: 0; bottom: 0;
  background: linear-gradient(180deg, transparent 30%, rgba(0,0,0,0.4) 100%);
}
.ch-banner-text {
  position: absolute;
  bottom: 20px;
  left: 16px;
  z-index: 2;
}
.ch-banner-title {
  font-size: 22px;
  font-weight: bold;
  color: #fff;
  display: block;
  text-shadow: 0 2px 4px rgba(0,0,0,0.3);
}
.ch-banner-desc {
  font-size: 13px;
  color: rgba(255,255,255,0.9);
  margin-top: 4px;
  display: block;
}

/* ===== 心动页面样式 ===== */
.heart-page {
  background: #000;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding-top: 40px;
  padding-bottom: 120px;
  box-sizing: border-box;
}

.heart-vinyl-container {
  position: relative;
  width: 280px;
  height: 280px;
  margin-bottom: 30px;
}

.heart-vinyl-record {
  width: 280px;
  height: 280px;
  border-radius: 50%;
  background: radial-gradient(circle, #1a1a1a 30%, #000 32%, #1a1a1a 100%);
  position: relative;
  display: flex;
  align-items: center;
  animation: vinyl-spin 8s linear infinite;
  justify-content: center;
  box-shadow: 0 0 30px rgba(186, 37, 255, 0.3);
}

.heart-vinyl-record::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  border-radius: 50%;
  background: repeating-radial-gradient(circle at center, transparent 0px, transparent 2px, rgba(255,255,255,0.03) 2px, rgba(255,255,255,0.03) 4px);
}

.heart-vinyl-cover {
  width: 120px;
  height: 120px;
  border-radius: 50%;
  position: relative;
  z-index: 2;
}

.heart-vinyl-center {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: #000;
  position: absolute;
  z-index: 3;
}

.heart-vinyl-arm {
  position: absolute;
  top: -10px;
  right: 20px;
  width: 80px;
  height: 80px;
}

.heart-vinyl-arm::before {
  content: '';
  position: absolute;
  top: 5px;
  right: 5px;
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: #fff;
}

.heart-vinyl-arm::after {
  content: '';
  position: absolute;
  top: 12px;
  right: 12px;
  width: 60px;
  height: 4px;
  background: #fff;
  transform: rotate(-45deg);
  transform-origin: right center;
}

.heart-song-info {
  width: 100%;
  padding: 0 40px;
  text-align: center;
  margin-bottom: 20px;
}

.heart-song-title-row {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

.heart-song-title {
  font-size: 22px;
  font-weight: bold;
  color: #fff;
}

.heart-vip-tag {
  font-size: 10px;
  color: #fff;
  background: linear-gradient(135deg, #ff4757, #ffa502);
  padding: 2px 6px;
  border-radius: 4px;
}

.heart-song-artist {
  font-size: 15px;
  color: rgba(255,255,255,0.7);
  display: block;
  margin-top: 6px;
}

.heart-song-actions {
  display: flex;
  justify-content: center;
  gap: 40px;
  margin-top: 16px;
}

.heart-action-item {
  display: flex;
  align-items: center;
  gap: 6px;
}

.heart-action-count {
  font-size: 12px;
  color: rgba(255,255,255,0.7);
}

.heart-progress-bar {
  width: 100%;
  padding: 0 30px;
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 10px;
}

.heart-progress-time {
  font-size: 11px;
  color: rgba(255,255,255,0.5);
  width: 40px;
}

.heart-progress-track {
  flex: 1;
  height: 3px;
  background: rgba(255,255,255,0.2);
  border-radius: 2px;
  position: relative;
}

.heart-progress-fill {
  width: 20%;
  height: 100%;
  background: #fff;
  border-radius: 2px;
}

.heart-progress-thumb {
  position: absolute;
  left: 20%;
  top: 50%;
  transform: translate(-50%, -50%);
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: #fff;
  box-shadow: 0 0 8px rgba(255,255,255,0.5);
}

.heart-audio-quality {
  font-size: 11px;
  color: rgba(255,255,255,0.4);
  margin-bottom: 30px;
}

.heart-controls {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 50px;
}

.heart-control-btn {
  width: 50px;
  height: 50px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
}

.heart-play-btn {
  width: 65px;
  height: 65px;
  background: rgba(255,255,255,0.1);
}

.heart-vinyl-paused {
  animation-play-state: paused;
}

@keyframes vinyl-spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

/* Section */
.ch-section {
  margin-top: 20px;
  padding: 0 14px;
}
.ch-section-title {
  font-size: 16px;
  font-weight: bold;
  color: $txt;
  margin-bottom: 12px;
  padding-left: 8px;
  position: relative;
}
.ch-section-title::before {
  content: '';
  position: absolute;
  left: 0;
  top: 3px;
  bottom: 3px;
  width: 3px;
  background: $red;
  border-radius: 2px;
}

/* 横向滚动卡片 */
.ch-scroll {
  white-space: nowrap;
}
.ch-card {
  width: 120px;
  display: inline-block;
  margin-right: 10px;
  vertical-align: top;
}
.ch-card-cover {
  width: 120px;
  height: 120px;
  border-radius: 8px;
  background: #eee;
}
.ch-card-name {
  font-size: 12px;
  color: $txt;
  margin-top: 6px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  line-height: 1.4;
  white-space: normal;
}
.ch-card-meta {
  font-size: 11px;
  color: $sub;
  margin-top: 2px;
  display: block;
}

/* 歌曲列表 */
.ch-song-list {
  background: #fafafa;
  border-radius: 8px;
  overflow: hidden;
}
.ch-song-item {
  display: flex;
  align-items: center;
  padding: 10px 12px;
  border-bottom: 1px solid #f0f0f0;
}
.ch-song-item:last-child {
  border-bottom: none;
}
.ch-song-cover {
  width: 48px;
  height: 48px;
  border-radius: 4px;
  flex-shrink: 0;
  background: #eee;
}
.ch-song-info {
  flex: 1;
  margin-left: 10px;
  overflow: hidden;
}
.ch-song-name {
  font-size: 14px;
  color: $txt;
  font-weight: 500;
  display: block;
}
.ch-song-artist {
  font-size: 11px;
  color: $sub;
  margin-top: 2px;
  display: block;
}

/* ===== 音乐频道样式 ===== */
.music-swiper {
  width: 100%;
  height: 200px;
}
.music-banner {
  width: 100%;
  height: 100%;
}
.music-banner-img {
  width: 100%;
  height: 100%;
}
.music-dots {
  display: flex;
  justify-content: center;
  gap: 6px;
  margin-top: 10px;
}
.music-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #ddd;
}
.music-dot.active {
  background: $red;
}
.music-categories {
  display: flex;
  flex-wrap: wrap;
  padding: 12px 14px 0;
  gap: 8px;
}
.music-cat-item {
  flex: 1;
  min-width: calc(25% - 6px);
  display: flex;
  flex-direction: row;
  align-items: center;
  padding: 8px 10px;
  background: #fff;
  border-radius: 6px;
  box-shadow: 0 1px 2px rgba(0,0,0,0.03);
}
.music-cat-icon {
  width: 22px;
  height: 22px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 6px;
}
.music-cat-name {
  font-size: 12px;
  color: #333;
  font-weight: 500;
}

/* ===== 播客频道样式 ===== */
.ch-podcast-list {
  background: #fafafa;
  border-radius: 8px;
  overflow: hidden;
}
.ch-podcast-item {
  display: flex;
  align-items: center;
  padding: 12px;
  border-bottom: 1px solid #f0f0f0;
}
.ch-podcast-item:last-child {
  border-bottom: none;
}
.ch-podcast-cover {
  width: 60px;
  height: 60px;
  border-radius: 8px;
  flex-shrink: 0;
  background: #eee;
}
.ch-podcast-info {
  flex: 1;
  margin-left: 12px;
  overflow: hidden;
}
.ch-podcast-name {
  font-size: 15px;
  color: $txt;
  font-weight: 500;
  display: block;
}
.ch-podcast-host {
  font-size: 12px;
  color: $sub;
  margin-top: 4px;
  display: block;
}

/* ===== 听书频道样式 ===== */
.book-categories {
  display: flex;
  flex-wrap: wrap;
  padding: 16px 14px 0;
  gap: 10px;
}
.book-cat-item {
  flex: 1;
  min-width: calc(33% - 7px);
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 12px 0;
  background: #fff;
  border-radius: 10px;
  box-shadow: 0 1px 4px rgba(0,0,0,0.04);
}
.book-cat-icon {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 6px;
}
.book-cat-name {
  font-size: 12px;
  color: #333;
}
.ch-book-list {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}
.ch-book-item {
  width: calc(33% - 8px);
}
.ch-book-cover {
  width: 100%;
  height: 110px;
  border-radius: 6px;
  background: #eee;
}
.ch-book-name {
  font-size: 13px;
  color: $txt;
  margin-top: 6px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  line-height: 1.3;
}
.ch-book-author {
  font-size: 11px;
  color: $sub;
  margin-top: 2px;
  display: block;
}
.ch-book-duration {
  font-size: 10px;
  color: #999;
  margin-top: 2px;
  display: block;
}

.bottom-placeholder {
  height: 62px;
}
</style>
