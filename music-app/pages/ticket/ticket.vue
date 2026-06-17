<template>
  <view class="page-container">
    <view class="nav-bar" :style="{ paddingTop: statusBarHeight + 'px' }">
      <view class="nav-content">
        <view class="nav-back" @click="goBack">
          <text class="back-icon">‹</text>
        </view>
        <text class="nav-title">云村有票</text>
        <view class="nav-action">
          <text class="action-icon">📅</text>
        </view>
      </view>
    </view>
    <view class="content">
      <view class="banner-section">
        <image class="banner-img" src="https://picsum.photos/600/200?random=1" mode="aspectFill" />
      </view>
      <view class="tabs-bar">
        <view :class="['tab-item', { active: activeTab === 'all' }]" @click="activeTab = 'all'">
          <text>全部</text>
        </view>
        <view :class="['tab-item', { active: activeTab === 'music' }]" @click="activeTab = 'music'">
          <text>演唱会</text>
        </view>
        <view :class="['tab-item', { active: activeTab === 'live' }]" @click="activeTab = 'live'">
          <text>现场</text>
        </view>
        <view :class="['tab-item', { active: activeTab === 'comedy' }]" @click="activeTab = 'comedy'">
          <text>话剧</text>
        </view>
      </view>
      <view class="events-list">
        <view v-for="event in events" :key="event.id" class="event-item">
          <image class="event-img" :src="event.image" mode="aspectFill" />
          <view class="event-info">
            <text class="event-title">{{ event.title }}</text>
            <text class="event-artist">{{ event.artist }}</text>
            <view class="event-meta">
              <text class="event-location">{{ event.location }}</text>
              <text class="event-time">{{ event.time }}</text>
            </view>
            <view class="event-bottom">
              <text class="event-price">¥{{ event.price }}起</text>
              <view class="event-btn">
                <text>购票</text>
              </view>
            </view>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script>
export default {
  name: 'Ticket',
  data() {
    return {
      statusBarHeight: 0,
      activeTab: 'all',
      events: [
        { id: 1, title: '李荣浩「纵横四海」世界巡回演唱会', artist: '李荣浩', location: '北京 · 凯迪拉克中心', time: '2024-08-15', price: 380, image: 'https://picsum.photos/200/300?random=1' },
        { id: 2, title: '周杰伦「嘉年华」世界巡回演唱会', artist: '周杰伦', location: '上海 · 梅赛德斯奔驰文化中心', time: '2024-09-20', price: 580, image: 'https://picsum.photos/200/300?random=2' },
        { id: 3, title: '林俊杰「JJ20」世界巡回演唱会', artist: '林俊杰', location: '广州 · 天河体育中心', time: '2024-10-01', price: 480, image: 'https://picsum.photos/200/300?random=3' },
        { id: 4, title: '草莓音乐节', artist: '众多艺人', location: '成都 · 西部国际博览城', time: '2024-10-15', price: 320, image: 'https://picsum.photos/200/300?random=4' },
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
.action-icon {
  font-size: 20px;
}
.content {
  padding: 16px;
}
.banner-section {
  margin-bottom: 16px;
}
.banner-img {
  width: 100%;
  height: 140px;
  border-radius: 12px;
}
.tabs-bar {
  display: flex;
  background: #fff;
  border-radius: 12px;
  padding: 8px;
  margin-bottom: 16px;
}
.tab-item {
  flex: 1;
  text-align: center;
  padding: 10px;
  border-radius: 8px;
}
.tab-item text {
  font-size: 14px;
  color: #666;
}
.tab-item.active {
  background: #fef3f3;
}
.tab-item.active text {
  color: #d43535;
  font-weight: bold;
}
.events-list {
  padding: 0;
}
.event-item {
  display: flex;
  background: #fff;
  border-radius: 12px;
  padding: 12px;
  margin-bottom: 12px;
}
.event-img {
  width: 100px;
  height: 120px;
  border-radius: 8px;
}
.event-info {
  flex: 1;
  margin-left: 12px;
}
.event-title {
  font-size: 15px;
  font-weight: bold;
  color: #333;
  display: block;
}
.event-artist {
  font-size: 13px;
  color: #999;
  margin-top: 6px;
  display: block;
}
.event-meta {
  display: flex;
  margin-top: 8px;
}
.event-location {
  font-size: 12px;
  color: #666;
  margin-right: 12px;
}
.event-time {
  font-size: 12px;
  color: #666;
}
.event-bottom {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 12px;
}
.event-price {
  font-size: 16px;
  color: #d43535;
  font-weight: bold;
}
.event-btn {
  background: linear-gradient(135deg, #d43535, #b82525);
  padding: 6px 16px;
  border-radius: 16px;
}
.event-btn text {
  font-size: 13px;
  color: #fff;
}
</style>