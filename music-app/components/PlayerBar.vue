<template>
  <view class="player-bar" :class="{ 'player-bar-dark': darkMode }" :style="{ bottom: barBottom + 'px' }" @click="goPlayer">
    <!-- 旋转封面 -->
    <view class="cover-wrap" :class="{ spinning: isPlaying }">
      <image
        class="player-cover"
        :src="currentCover"
        mode="aspectFill"
      />
    </view>
    <!-- 歌曲信息 -->
    <view class="player-info">
      <text class="player-song">{{ currentSong.name }}</text>
      <text class="player-artist">{{ currentSong.artist }}</text>
    </view>
    <!-- 控制按钮 -->
    <view class="player-controls">
      <view class="player-btn" @click.stop="togglePlay">
        <SvgIcon :name="isPlaying ? 'pause' : 'play'" :size="18" :color="darkMode ? '#fff' : '#222'" />
      </view>
      <view class="player-btn" @click.stop="onPlaylist">
        <SvgIcon name="list" :size="16" :color="darkMode ? 'rgba(255,255,255,0.6)' : '#888'" />
      </view>
    </view>
  </view>
</template>

<script>
import { songLibrary } from '@/utils/mock.js';
import SvgIcon from '@/components/icons/SvgIcon.vue';

export default {
  name: 'PlayerBar',
  components: { SvgIcon },
  props: {
    darkMode: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      isPlaying: false,
      barBottom: 50,
      currentId: 1
    };
  },
  computed: {
    currentSong() {
      const found = songLibrary.find(s => s.id === this.currentId);
      return found || songLibrary[0];
    },
    currentCover() {
      return this.currentSong.coverUrl;
    }
  },
  mounted() {
    const sys = uni.getSystemInfoSync();
    const tabBarH = sys.screenHeight - sys.windowHeight - (sys.statusBarHeight || 0);
    this.barBottom = tabBarH > 0 && tabBarH < 120 ? tabBarH : 50;
  },
  methods: {
    togglePlay() {
      this.isPlaying = !this.isPlaying;
    },
    onPlaylist() {
      uni.showToast({ title: '播放列表', icon: 'none' });
    },
    goPlayer() {
      uni.navigateTo({
        url: '/pages/player/player?id=' + this.currentId
      });
    }
  }
};
</script>

<style lang="scss" scoped>
.player-bar {
  position: fixed;
  left: 0;
  right: 0;
  z-index: 90;
  display: flex;
  align-items: center;
  height: 52px;
  padding: 0 10px;
  background: rgba(255, 255, 255, 0.92);
  backdrop-filter: blur(12px);
  border-top: 1px solid rgba(0, 0, 0, 0.06);
}

.player-bar-dark {
  background: rgba(0, 0, 0, 0.92);
  border-top: 1px solid rgba(255, 255, 255, 0.1);
}

.player-bar-dark .player-song {
  color: #fff;
}

.player-bar-dark .player-artist {
  color: rgba(255, 255, 255, 0.6);
}

/* 旋转封面 */
.cover-wrap {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  overflow: hidden;
  flex-shrink: 0;
  animation: none;
}
.cover-wrap.spinning {
  animation: rotate 8s linear infinite;
}
@keyframes rotate {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}
.player-cover {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  background: #eee;
}

.player-info {
  flex: 1;
  margin-left: 10px;
  overflow: hidden;
}
.player-song {
  font-size: 14px;
  color: #222;
  display: block;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.player-artist {
  font-size: 10px;
  color: #999;
  margin-top: 1px;
  display: block;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.player-controls {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
}
.player-btn {
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
}
/* player-play-icon and player-list-icon replaced by SvgIcon */
</style>
