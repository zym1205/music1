<template>
  <view class="player-page">
    <!-- 深棕暖色渐变背景 + 水面倒影 -->
    <view class="bg-gradient"></view>
    <view class="bg-water-reflection"></view>

    <!-- 顶部导航栏 -->
    <view class="nav-bar">
      <view class="nav-content">
        <view class="nav-left" hover-class="nav-btn-active" @click="goBack">
          <SvgIcon name="chevron-down" :size="22" color="#c8a060" />
        </view>
        <view class="nav-center">
          <text class="nav-title">{{ songName }}</text>
        </view>
        <view class="nav-right" hover-class="nav-btn-active" @click="toggleMode">
          <SvgIcon name="repeat" :size="22" color="#c8a060" />
        </view>
      </view>
    </view>

    <!-- 主视觉：黑胶唱片 + 城市夜景 -->
    <view class="visual-section">
      <!-- 黑胶唱片外圈 -->
      <view class="vinyl-record" :class="{ spinning: isPlaying }">
        <!-- 同心圆纹理 -->
        <view class="vinyl-groove" v-for="g in 8" :key="g" :style="{ width: (88 - g * 4) + '%', height: (88 - g * 4) + '%' }"></view>
        <!-- 唱片中间：城市夜景插画 -->
        <view class="disc-center">
          <image class="disc-artwork" :src="currentSong.coverUrl" mode="aspectFill" />
          <!-- 心跳特效 -->
          <view class="heartbeat-ring" :class="{ pulsing: isPlaying }"></view>
          <!-- 中心孔 -->
          <view class="center-hole"></view>
        </view>
      </view>

      <!-- 心跳光效 -->
      <view class="heartbeat-glow" :class="{ active: isPlaying }"></view>

      <!-- 水面、小船、沙丘 -->
      <view class="scene-bottom">
        <view class="sand-dune"></view>
        <view class="water-area">
          <view class="water-line" v-for="w in 6" :key="'w'+w"></view>
          <view class="boat">
            <view class="boat-body"></view>
            <view class="boat-mast"></view>
          </view>
        </view>
      </view>
    </view>

    <!-- 歌曲信息栏 -->
    <view class="song-info-bar">
      <view class="song-detail">
        <view class="song-text">
          <text class="info-song-name">{{ songName }}</text>
          <text class="info-song-artist">{{ songArtist }}</text>
        </view>
        <SvgIcon name="chevron-right" :size="18" color="rgba(200,160,120,0.4)" />
      </view>
      <view class="info-actions">
        <view class="info-action-btn" @click="isLiked = !isLiked">
          <SvgIcon name="heart" :size="16" :color="isLiked ? '#d4855e' : 'rgba(200,160,120,0.5)'" :filled="isLiked" />
          <text class="action-count">1w+</text>
        </view>
        <view class="info-action-btn" @click="showTip('评论')">
          <SvgIcon name="message-circle" :size="14" color="rgba(200,160,120,0.5)" />
          <text class="action-count">209</text>
        </view>
      </view>
    </view>

    <!-- 进度条 -->
    <view class="progress-section">
      <text class="time-text">{{ formatTime(currentTime) }}</text>
      <view class="progress-bar" @click="seekProgress">
        <view class="progress-track">
          <view class="progress-fill" :style="{ width: progressPercent + '%' }">
            <view class="progress-knob"></view>
          </view>
        </view>
      </view>
      <text class="time-text">{{ formatTime(duration) }}</text>
    </view>

    <!-- 控制按钮 -->
    <view class="control-section">
      <view class="control-buttons">
        <view class="ctrl-btn" hover-class="ctrl-active" @click="toggleMode">
          <SvgIcon :name="modeIcon" :size="18" color="#c8a060" />
        </view>
        <view class="ctrl-btn" hover-class="ctrl-active" @click="prevSong">
          <SvgIcon name="skip-back" :size="20" color="#c8a060" />
        </view>
        <view class="ctrl-btn ctrl-play" hover-class="ctrl-play-active" @click="togglePlay">
          <SvgIcon :name="isPlaying ? 'pause' : 'play'" :size="22" color="#c8a060" />
        </view>
        <view class="ctrl-btn" hover-class="ctrl-active" @click="nextSong">
          <SvgIcon name="skip-forward" :size="20" color="#c8a060" />
        </view>
        <view class="ctrl-btn" hover-class="ctrl-active" @click="onPlaylist">
          <SvgIcon name="list" :size="20" color="#c8a060" />
        </view>
      </view>
    </view>
  </view>
</template>

<script>
import { songLibrary } from '@/utils/mock.js';
import SvgIcon from '@/components/icons/SvgIcon.vue';

const FALLBACK_COVER = 'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=440&h=440&fit=crop';
const FALLBACK_BG = 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=600&h=800&fit=crop';

export default {
  components: { SvgIcon },
  data() {
    return {
      currentSongIndex: 0,
      isPlaying: true,
      isLiked: true,
      currentTime: 45,
      currentLyricIndex: 0,
      playMode: 0,
      timer: null,
      extraSongs: []
    };
  },
  computed: {
    currentSong() {
      if (this.currentSongIndex >= 0) {
        return songLibrary[this.currentSongIndex] || songLibrary[0];
      }
      const extraIdx = -(this.currentSongIndex + 1);
      return this.extraSongs[extraIdx] || songLibrary[0];
    },
    songName() {
      return this.currentSong.name;
    },
    songArtist() {
      return this.currentSong.artist;
    },
    duration() {
      return this.currentSong.duration;
    },
    progressPercent() {
      return this.duration ? (this.currentTime / this.duration) * 100 : 0;
    },
    modeIcon() {
      return ['repeat', 'shuffle', 'repeat-1'][this.playMode];
    }
  },
  onLoad(options) {
    const id = parseInt(options.id) || 1;
    const idx = songLibrary.findIndex(s => s.id === id);
    if (idx >= 0) {
      this.currentSongIndex = idx;
    } else {
      const name = options.name || '未知歌曲';
      const artist = options.artist || '未知歌手';
      const coverUrl = decodeURIComponent(options.coverUrl || FALLBACK_COVER);
      const dyn = {
        id, name, artist, album: '', duration: 240,
        coverUrl: coverUrl, bgUrl: FALLBACK_BG,
        overlayColor: 'rgba(0,0,0,0.55)',
        lyrics: [{ time: 0, text: '『 ' + name + ' — ' + artist + ' 』' }]
      };
      this.extraSongs.push(dyn);
      this.currentSongIndex = -(this.extraSongs.length);
    }
    this.startTimer();
  },
  onUnload() {
    if (this.timer) clearInterval(this.timer);
  },
  methods: {
    startTimer() {
      if (this.timer) clearInterval(this.timer);
      this.timer = setInterval(() => {
        if (this.isPlaying) {
          if (this.currentTime < this.duration) {
            this.currentTime++;
          } else {
            this.currentTime = 0;
          }
        }
      }, 1000);
    },
    switchSong(index) {
      this.currentSongIndex = index;
      this.currentTime = 0;
      this.isPlaying = true;
    },
    prevSong() {
      if (this.currentSongIndex >= 0) {
        const idx = this.currentSongIndex > 0 ? this.currentSongIndex - 1 : songLibrary.length - 1;
        this.switchSong(idx);
      } else {
        this.switchSong(0);
      }
    },
    nextSong() {
      if (this.currentSongIndex >= 0) {
        const idx = this.currentSongIndex < songLibrary.length - 1 ? this.currentSongIndex + 1 : 0;
        this.switchSong(idx);
      } else {
        this.switchSong(0);
      }
    },
    goBack() {
      uni.navigateBack();
    },
    onPlaylist() {
      uni.showToast({ title: '播放列表', icon: 'none' });
    },
    showTip(m) {
      uni.showToast({ title: m + '（功能待实现）', icon: 'none' });
    },
    togglePlay() {
      this.isPlaying = !this.isPlaying;
    },
    toggleMode() {
      this.playMode = (this.playMode + 1) % 3;
    },
    seekProgress(e) {
      uni.showToast({ title: '进度跳转（待实现）', icon: 'none' });
    },
    formatTime(s) {
      const m = Math.floor(s / 60);
      const sec = Math.floor(s % 60);
      return String(m).padStart(2, '0') + ':' + String(sec).padStart(2, '0');
    }
  }
};
</script>

<style lang="scss" scoped>
/* ===== 整体背景 ===== */
.player-page {
  min-height: 100vh;
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  background: linear-gradient(180deg, #3b2210 0%, #2a1508 35%, #1a0c04 60%, #0d0502 100%);
}

/* 深棕暖色渐变层 */
.bg-gradient {
  position: absolute;
  top: 0; left: 0; right: 0; bottom: 0;
  background:
    radial-gradient(ellipse at 50% 35%, rgba(180,120,40,0.18) 0%, transparent 60%),
    radial-gradient(ellipse at 30% 70%, rgba(160,100,30,0.1) 0%, transparent 50%);
  z-index: 0;
}

/* 水面倒影 */
.bg-water-reflection {
  position: absolute;
  bottom: 120px; left: -10%; right: -10%;
  height: 200px;
  background: linear-gradient(180deg,
    transparent 0%,
    rgba(60,30,15,0.3) 20%,
    rgba(40,18,8,0.5) 40%,
    rgba(20,8,3,0.7) 70%,
    rgba(10,3,1,0.9) 100%
  );
  z-index: 1;
  overflow: hidden;
  &::after {
    content: '';
    position: absolute;
    top: 0; left: 0; right: 0; bottom: 0;
    background: repeating-linear-gradient(
      0deg,
      transparent,
      transparent 2px,
      rgba(200,160,80,0.04) 2px,
      rgba(200,160,80,0.04) 3px
    );
  }
}

/* ===== 顶部导航栏 ===== */
.nav-bar {
  position: relative;
  z-index: 10;
  padding-top: 10px;
}
.nav-content {
  height: 44px;
  display: flex;
  align-items: center;
  padding: 0 16px;
}
.nav-left, .nav-right {
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
}
/* replaced by SvgIcon */
/* replaced by SvgIcon */
.nav-center {
  flex: 1;
  text-align: center;
}
.nav-title {
  font-size: 17px;
  font-weight: 600;
  color: #e8d5b0;
  letter-spacing: 1px;
}
.nav-btn-active {
  opacity: 0.5;
}

/* ===== 主视觉区 ===== */
.visual-section {
  flex: 1;
  position: relative;
  z-index: 5;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 380px;
}

/* 黑胶唱片 */
.vinyl-record {
  width: 260px;
  height: 260px;
  border-radius: 50%;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 3;
}
.vinyl-record.spinning {
  animation: vinylSpin 12s linear infinite;
}
@keyframes vinylSpin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

/* 同心圆纹理 */
.vinyl-groove {
  position: absolute;
  border-radius: 50%;
  border: 0.5px solid rgba(200,160,100,0.15);
  pointer-events: none;
  top: 50%; left: 50%;
  transform: translate(-50%, -50%);
}

/* 唱片中心 — 城市夜景 */
.disc-center {
  width: 58%;
  height: 58%;
  border-radius: 50%;
  overflow: hidden;
  position: relative;
  z-index: 2;
  box-shadow: 0 0 30px rgba(200,160,80,0.2), inset 0 0 20px rgba(0,0,0,0.4);
  border: 2px solid rgba(180,140,80,0.35);
}
.disc-artwork {
  width: 100%;
  height: 100%;
  border-radius: 50%;
}

/* 心跳特效环 */
.heartbeat-ring {
  position: absolute;
  top: 50%; left: 50%;
  transform: translate(-50%, -50%);
  width: 100%;
  height: 100%;
  border-radius: 50%;
  border: 1.5px solid rgba(220,180,100,0.3);
  pointer-events: none;
}
.heartbeat-ring.pulsing {
  animation: heartbeat 1.8s ease-in-out infinite;
}
@keyframes heartbeat {
  0%, 100% { transform: translate(-50%, -50%) scale(1); opacity: 0.3; }
  15% { transform: translate(-50%, -50%) scale(1.08); opacity: 0.6; }
  30% { transform: translate(-50%, -50%) scale(1); opacity: 0.3; }
  45% { transform: translate(-50%, -50%) scale(1.05); opacity: 0.5; }
  60% { transform: translate(-50%, -50%) scale(1); opacity: 0.2; }
}

/* 中心孔 */
.center-hole {
  position: absolute;
  top: 50%; left: 50%;
  transform: translate(-50%, -50%);
  width: 14px;
  height: 14px;
  background: #1a0c04;
  border-radius: 50%;
  z-index: 5;
  border: 1px solid rgba(180,140,80,0.3);
}

/* 心跳外发光 */
.heartbeat-glow {
  position: absolute;
  width: 280px;
  height: 280px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(200,150,60,0.08) 0%, transparent 70%);
  pointer-events: none;
  z-index: 2;
  opacity: 0;
}
.heartbeat-glow.active {
  animation: glowPulse 1.8s ease-in-out infinite;
}
@keyframes glowPulse {
  0%, 100% { opacity: 0.2; transform: scale(1); }
  50% { opacity: 0.5; transform: scale(1.06); }
}

/* ===== 场景底部：沙丘、水面、小船 ===== */
.scene-bottom {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 140px;
  z-index: 4;
}

/* 沙丘 */
.sand-dune {
  position: absolute;
  bottom: 50px;
  left: -10%;
  right: -10%;
  height: 50px;
  background: linear-gradient(180deg, #2a1a0a 0%, #1a0e04 100%);
  border-radius: 50% 60% 0 0;
}

/* 水面区域 */
.water-area {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 60px;
  background: linear-gradient(180deg, rgba(40,20,10,0.4) 0%, rgba(20,10,5,0.8) 100%);
}

/* 水面波纹 */
.water-line {
  position: absolute;
  left: 5%;
  right: 5%;
  height: 1px;
  background: rgba(200,160,100,0.12);
}
.water-line:nth-child(1) { top: 8px; }
.water-line:nth-child(2) { top: 16px; left: 10%; right: 10%; }
.water-line:nth-child(3) { top: 24px; }
.water-line:nth-child(4) { top: 32px; left: 8%; right: 8%; }
.water-line:nth-child(5) { top: 40px; }
.water-line:nth-child(6) { top: 48px; left: 12%; right: 12%; }

/* 小船 */
.boat {
  position: absolute;
  bottom: 12px;
  left: 50%;
  transform: translateX(-50%);
}
.boat-body {
  width: 40px;
  height: 12px;
  background: linear-gradient(180deg, #5a3a1a, #3a2010);
  border-radius: 0 0 6px 16px;
  position: relative;
}
.boat-mast {
  width: 1.5px;
  height: 28px;
  background: rgba(180,140,80,0.3);
  position: absolute;
  left: 50%;
  bottom: 10px;
  transform: translateX(-50%);
}

/* ===== 歌曲信息栏 ===== */
.song-info-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px 20px 4px;
  position: relative;
  z-index: 10;
}
.song-detail {
  display: flex;
  align-items: center;
  gap: 6px;
}
.song-text {
  display: flex;
  flex-direction: column;
}
.info-song-name {
  font-size: 15px;
  font-weight: 600;
  color: #e8d5b0;
}
.info-song-artist {
  font-size: 11px;
  color: rgba(200,160,120,0.6);
  margin-top: 1px;
}
/* replaced by SvgIcon */
.info-actions {
  display: flex;
  align-items: center;
  gap: 16px;
}
.info-action-btn {
  display: flex;
  align-items: center;
  gap: 4px;
}
/* replaced by SvgIcon */
/* replaced by SvgIcon */
/* replaced by SvgIcon */
.action-count {
  font-size: 11px;
  color: rgba(200,160,120,0.5);
}

/* ===== 进度条 ===== */
.progress-section {
  display: flex;
  align-items: center;
  padding: 8px 20px 4px;
  position: relative;
  z-index: 10;
}
.time-text {
  font-size: 10px;
  color: rgba(200,160,120,0.5);
  width: 34px;
  text-align: center;
}
.progress-bar {
  flex: 1;
  padding: 10px 0;
  position: relative;
}
.progress-track {
  height: 2.5px;
  background: rgba(200,160,120,0.15);
  border-radius: 2px;
  position: relative;
}
.progress-fill {
  height: 100%;
  background: linear-gradient(90deg, #c8963e, #d4a853);
  border-radius: 2px;
  position: relative;
  transition: width 0.5s ease;
}
.progress-knob {
  position: absolute;
  right: -7px;
  top: 50%;
  transform: translateY(-50%);
  width: 14px;
  height: 14px;
  background: #d4a853;
  border-radius: 50%;
  box-shadow: 0 0 8px rgba(200,150,60,0.5);
}

/* ===== 控制按钮 ===== */
.control-section {
  padding: 8px 20px 30px;
  position: relative;
  z-index: 10;
}
.control-buttons {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 8px;
}
.ctrl-btn {
  width: 44px;
  height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.ctrl-active {
  opacity: 0.4;
}
.ctrl-icon {
}
/* replaced by SvgIcon */
.ctrl-play {
  width: 60px;
  height: 60px;
  background: rgba(200,160,100,0.12);
  border: 1.5px solid rgba(200,160,100,0.35);
  border-radius: 50%;
}
.ctrl-play-active {
  opacity: 0.7;
  transform: scale(0.94);
}
/* replaced by SvgIcon */</style>
