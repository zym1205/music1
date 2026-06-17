<template>
  <view class="page-container">
    <view class="nav-bar" :style="{ paddingTop: statusBarHeight + 'px' }">
      <view class="nav-content">
        <view class="nav-back" @click="goBack">
          <text class="back-icon">‹</text>
        </view>
        <text class="nav-title">定时关闭</text>
        <view class="nav-placeholder"></view>
      </view>
    </view>
    <view class="content">
      <view class="timer-card">
        <view class="timer-display">
          <text class="timer-time">{{ formatTime(timerSeconds) }}</text>
          <text class="timer-label">后关闭</text>
        </view>
        <view class="timer-controls">
          <view class="control-btn" @click="decreaseTime">
            <text class="control-icon">−</text>
          </view>
          <view class="time-selector">
            <view class="time-option" v-for="opt in timeOptions" :key="opt.value" :class="{ active: timerSeconds === opt.value }" @click="setTime(opt.value)">
              <text class="option-label">{{ opt.label }}</text>
            </view>
          </view>
          <view class="control-btn" @click="increaseTime">
            <text class="control-icon">+</text>
          </view>
        </view>
        <view :class="['timer-toggle', { active: isEnabled }]" @click="toggleTimer">
          <text class="toggle-text">{{ isEnabled ? '关闭定时' : '开启定时' }}</text>
        </view>
      </view>
      <view class="tips-card">
        <text class="tips-title">💡 使用提示</text>
        <text class="tips-content">开启定时关闭后，音乐将在设定时间后自动停止播放。</text>
      </view>
    </view>
  </view>
</template>

<script>
export default {
  name: 'Timer',
  data() {
    return {
      statusBarHeight: 0,
      timerSeconds: 30 * 60,
      isEnabled: false,
      timeOptions: [
        { label: '10分钟', value: 10 * 60 },
        { label: '20分钟', value: 20 * 60 },
        { label: '30分钟', value: 30 * 60 },
        { label: '45分钟', value: 45 * 60 },
        { label: '60分钟', value: 60 * 60 },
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
    formatTime(seconds) {
      const mins = Math.floor(seconds / 60);
      const secs = seconds % 60;
      return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    },
    setTime(value) {
      this.timerSeconds = value;
    },
    increaseTime() {
      if (this.timerSeconds < 60 * 60) {
        this.timerSeconds += 10 * 60;
      }
    },
    decreaseTime() {
      if (this.timerSeconds > 10 * 60) {
        this.timerSeconds -= 10 * 60;
      }
    },
    toggleTimer() {
      this.isEnabled = !this.isEnabled;
      if (this.isEnabled) {
        uni.showToast({ title: `定时已开启，${Math.floor(this.timerSeconds / 60)}分钟后关闭`, icon: 'none' });
      } else {
        uni.showToast({ title: '定时已关闭', icon: 'none' });
      }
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
.timer-card {
  background: #fff;
  border-radius: 16px;
  padding: 32px 16px;
  text-align: center;
  margin-bottom: 16px;
}
.timer-display {
  margin-bottom: 24px;
}
.timer-time {
  font-size: 56px;
  font-weight: bold;
  color: #333;
}
.timer-label {
  font-size: 16px;
  color: #999;
  margin-left: 8px;
}
.timer-controls {
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 24px;
}
.control-btn {
  width: 48px;
  height: 48px;
  background: #f5f5f5;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}
.control-icon {
  font-size: 32px;
  color: #666;
}
.time-selector {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  margin: 0 16px;
  gap: 8px;
}
.time-option {
  padding: 8px 16px;
  background: #f5f5f5;
  border-radius: 20px;
}
.time-option.active {
  background: #d43535;
}
.option-label {
  font-size: 14px;
  color: #666;
}
.time-option.active .option-label {
  color: #fff;
}
.timer-toggle {
  background: #f5f5f5;
  border-radius: 30px;
  padding: 14px;
}
.timer-toggle.active {
  background: linear-gradient(135deg, #d43535, #b82525);
}
.toggle-text {
  font-size: 16px;
  color: #666;
}
.timer-toggle.active .toggle-text {
  color: #fff;
}
.tips-card {
  background: linear-gradient(135deg, #fff3e0, #ffe0b2);
  border-radius: 12px;
  padding: 16px;
}
.tips-title {
  font-size: 14px;
  font-weight: bold;
  color: #e65100;
  display: block;
  margin-bottom: 8px;
}
.tips-content {
  font-size: 13px;
  color: #bf360c;
  line-height: 1.5;
}
</style>