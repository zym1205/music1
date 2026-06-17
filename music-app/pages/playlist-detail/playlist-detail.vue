<template>
  <view class="playlist-detail-page">
    <view class="detail-header" :style="{ backgroundColor: headerBgColor }">
      <view class="nav-row">
        <view class="nav-btn" @click="goBack"><SvgIcon name="chevron-left" :size="30" color="#fff" /></view>
        <view class="nav-btn"><SvgIcon name="link" :size="22" color="#fff" /></view>
      </view>
      <view class="header-info">
        <view class="cover-wrap" :style="{ backgroundColor: headerBgColor }"><SvgIcon name="music" :size="36" color="#fff" /><view class="cover-count"><SvgIcon name="play" :size="9" color="#fff" style="margin-right:2px" /><text>{{ playCount }}</text></view></view>
        <view class="info-text"><text class="info-title">{{ playlistName }}</text><view class="info-creator"><SvgIcon name="headphones" :size="14" color="rgba(255,255,255,0.8)" /><text class="creator-name">网易云音乐</text></view><text class="info-desc">歌曲: {{ playlistSongs.length }}首 · {{ totalPlayCount }}</text></view>
      </view>
      <view class="header-actions">
        <view class="action-collect" @click="isCollected=!isCollected"><SvgIcon name="heart" :size="14" :color="isCollected ? '#ec4141' : 'rgba(255,255,255,0.8)'" :filled="isCollected" /><text class="collect-text">{{ isCollected ? '已收藏' : '收藏' }}</text><text class="collect-count">({{ collectCount }})</text></view>
        <view class="action-play-all" @click="showTip('播放全部')"><SvgIcon name="play" :size="14" color="#ec4141" /><text class="play-text">播放全部</text></view>
      </view>
    </view>
    <scroll-view class="page-scroll" scroll-y>
      <view class="song-section">
        <view class="section-header"><text class="section-title">歌曲列表</text><text class="section-sort" @click="showTip('切换排序')">按热度排序 <SvgIcon name="chevron-down" :size="12" color="#999" /></text></view>
        <view v-for="(song, i) in playlistSongs" :key="song.id" class="song-item" @click="goPlayer(song)">
          <view class="song-index" :class="{top:i<3}"><text>{{ i+1 }}</text></view>
          <view class="song-info">
            <view class="song-name-row"><text class="song-name">{{ song.name }}</text><text v-if="song.quality" class="quality-tag">{{ song.quality }}</text><text v-if="song.isVip" class="vip-tag">VIP</text></view>
            <view class="song-meta-row"><text>{{ song.artist }} - {{ song.album }}</text></view>
          </view>
          <view class="song-right"><text class="song-duration">{{ song.duration }}</text><text class="more-btn" @click.stop="showTip(song.name)"><SvgIcon name="ellipsis" :size="18" color="#999" /></text></view>
        </view>
      </view>
      <view class="bottom-placeholder"></view>
    </scroll-view>
  </view>
</template>

<script>
import { playlistSongs } from '@/utils/mock.js';
import SvgIcon from '@/components/icons/SvgIcon.vue';
export default {
  components: { SvgIcon },
  data() {
    const colors = ['#c62f2f','#8e44ad','#2c3e50','#2980b9','#27ae60','#e67e22','#d6336c'];
    return {
      playlistName: '', headerBgColor: colors[Math.floor(Math.random()*colors.length)],
      playlistSongs, playCount: '2856万', totalPlayCount: '78.5万次播放', collectCount: '256万', isCollected: false
    };
  },
  onLoad(options) {
    this.playlistName = options.name || '歌单详情';
  },
  methods: {
    goBack() { uni.navigateBack(); },
    showTip(m) { uni.showToast({ title: m + '（功能待实现）', icon: 'none' }); },
    goPlayer(s) { uni.navigateTo({ url: '/pages/player/player?id='+s.id+'&name='+encodeURIComponent(s.name)+'&artist='+encodeURIComponent(s.artist) }); }
  }
};
</script>

<style lang="scss" scoped>
$red: #ec4141;
.playlist-detail-page { min-height: 100vh; background: #f5f5f5; }
.detail-header { padding-bottom: 15px; border-radius: 0 0 15px 15px; position: sticky; top: 0; z-index: 100; }
.nav-row { display: flex; justify-content: space-between; align-items: center; padding: 0 5px; height: 44px; }
.nav-btn { width: 44px; height: 44px; display: flex; align-items: center; justify-content: center; color: #fff; }
.header-info { display: flex; padding: 10px 12px; }
.cover-wrap { width: 120px; height: 120px; border-radius: 6px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; position: relative; }
.cover-count { position: absolute; top: 4px; right: 4px; background: rgba(0,0,0,0.35); border-radius: 10px; padding: 2px 7px; font-size: 9px; color: #fff; }
.info-text { flex: 1; margin-left: 12px; display: flex; flex-direction: column; justify-content: center; overflow: hidden; }
.info-title { font-size: 17px; font-weight: bold; color: #fff; line-height: 1.3; }
.info-creator { display: flex; align-items: center; margin-top: 8px; font-size: 16px; }
.creator-name { font-size: 12px; color: rgba(255,255,255,0.8); margin-left: 5px; }
.info-desc { font-size: 10px; color: rgba(255,255,255,0.6); margin-top: 6px; }
.header-actions { display: flex; align-items: center; padding: 10px 12px 5px; }
.action-collect { display: flex; align-items: center; padding: 6px 12px; background: rgba(255,255,255,0.15); border-radius: 15px; margin-right: 10px; font-size: 12px; }
.collect-text { color: #fff; margin: 0 4px; }
.collect-count { color: rgba(255,255,255,0.7); font-size: 12px; }
.action-play-all { display: flex; align-items: center; padding: 6px 14px; background: #fff; border-radius: 15px; font-size: 12px; }
.play-text { color: $red; font-weight: bold; margin-left: 4px; }
.page-scroll { overflow-y: auto; }
.song-section { background: #fff; margin: 6px 12px; border-radius: 6px; overflow: hidden; }
.section-header { display: flex; justify-content: space-between; align-items: center; padding: 12px; border-bottom: 1px solid #f0f0f0; }
.section-title { font-size: 16px; font-weight: bold; color: #333; }
.section-sort { font-size: 10px; color: #999; }
.song-item { display: flex; align-items: center; padding: 9px 12px; border-bottom: 1px solid #f8f8f8; }
.song-item:last-child { border-bottom: none; }
.song-index { width: 28px; font-size: 16px; color: #999; text-align: center; flex-shrink: 0; }
.song-index.top { color: $red; font-weight: bold; }
.song-info { flex: 1; margin-left: 8px; overflow: hidden; }
.song-name-row { display: flex; align-items: center; }
.song-name { font-size: 14px; color: #333; }
.quality-tag { font-size: 8px; color: $red; border: 1px solid $red; border-radius: 2px; padding: 0 3px; margin-left: 5px; flex-shrink: 0; }
.vip-tag { font-size: 8px; color: #e8a64b; border: 1px solid #e8a64b; border-radius: 2px; padding: 0 3px; margin-left: 3px; flex-shrink: 0; }
.song-meta-row { font-size: 10px; color: #999; margin-top: 3px; }
.song-right { display: flex; align-items: center; flex-shrink: 0; margin-left: 5px; }
.song-duration { font-size: 10px; color: #999; margin-right: 8px; }
.more-btn { font-size: 18px; color: #999; font-weight: bold; padding: 5px; }
.bottom-placeholder { height: 60px; }
</style>
