<template>
  <view class="notes-page">
    <!-- 顶部导航栏 -->
    <view class="nav-bar" :style="{ paddingTop: statusBarHeight + 'px' }">
      <view class="nav-content">
        <view class="nav-left" @click="showSidebar = true">
          <SvgIcon name="menu" :size="20" color="#333" />
        </view>

        <!-- 关注 / 推荐 标签 -->
        <view class="nav-tabs">
          <view
            class="nav-tab"
            :class="{ active: activeTab === 'follow' }"
            @click="switchTab('follow')"
          >
            <text class="tab-text">关注</text>
          </view>
          <view
            class="nav-tab"
            :class="{ active: activeTab === 'recommend' }"
            @click="switchTab('recommend')"
          >
            <text class="tab-text">推荐</text>
            <view v-if="activeTab === 'recommend'" class="tab-indicator"></view>
          </view>
        </view>

        <view class="nav-right">
          <view class="nav-btn" @click="onSearch">
            <SvgIcon name="search" :size="18" color="#333" />
          </view>
          <view class="nav-btn nav-plus" @click="onAddNote">
            <SvgIcon name="plus" :size="18" color="#fff" />
          </view>
        </view>
      </view>
    </view>

    <!-- 笔记瀑布流 -->
    <scroll-view
      class="notes-scroll"
      scroll-y
      :style="{ height: scrollHeight + 'px' }"
      :show-scrollbar="false"
    >
      <view class="waterfall">
        <view class="waterfall-col">
          <view
            v-for="note in leftNotes"
            :key="note.id"
            class="note-card"
            @click="onNoteClick(note)"
          >
            <image
              class="note-image"
              :src="note.imageUrl"
              mode="widthFix"
              lazy-load
            />
            <view class="note-body">
              <text class="note-title">{{ note.title }}</text>
              <view class="note-footer">
                <view class="note-author">
                  <image
                    class="author-avatar"
                    :src="note.avatarUrl"
                    mode="aspectFill"
                  />
                  <text class="author-name">{{ note.author }}</text>
                </view>
                <view class="note-like" @click.stop="toggleLike(note)">
                  <text class="like-icon"><SvgIcon name="heart" :size="14" :color="note.liked ? '#ec4141' : '#ccc'" :filled="note.liked" /></text>
                  <text class="like-count">{{ formatLikes(note.likes) }}</text>
                </view>
              </view>
            </view>
          </view>
        </view>
        <view class="waterfall-col">
          <view
            v-for="note in rightNotes"
            :key="note.id"
            class="note-card"
            @click="onNoteClick(note)"
          >
            <image
              class="note-image"
              :src="note.imageUrl"
              mode="widthFix"
              lazy-load
            />
            <view class="note-body">
              <text class="note-title">{{ note.title }}</text>
              <view class="note-footer">
                <view class="note-author">
                  <image
                    class="author-avatar"
                    :src="note.avatarUrl"
                    mode="aspectFill"
                  />
                  <text class="author-name">{{ note.author }}</text>
                </view>
                <view class="note-like" @click.stop="toggleLike(note)">
                  <text class="like-icon"><SvgIcon name="heart" :size="14" :color="note.liked ? '#ec4141' : '#ccc'" :filled="note.liked" /></text>
                  <text class="like-count">{{ formatLikes(note.likes) }}</text>
                </view>
              </view>
            </view>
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
    <CustomTabBar :currentIndex="2" />
  </view>
</template>

<script>
import { notesList } from '@/utils/mock.js';
import Sidebar from '@/components/Sidebar.vue';
import PlayerBar from '@/components/PlayerBar.vue';
import SvgIcon from '@/components/icons/SvgIcon.vue';
import CustomTabBar from '@/components/CustomTabBar.vue';

export default {
  components: { Sidebar, PlayerBar, SvgIcon, CustomTabBar },
  data() {
    const notes = notesList.map(n => ({ ...n, liked: false }));
    return {
      statusBarHeight: 0,
      scrollHeight: 400,
      showSidebar: false,
      activeTab: 'recommend',
      allNotes: notes
    };
  },
  computed: {
    leftNotes() {
      return this.allNotes.filter((_, i) => i % 2 === 0);
    },
    rightNotes() {
      return this.allNotes.filter((_, i) => i % 2 === 1);
    }
  },
  onLoad() {
    const sys = uni.getSystemInfoSync();
    this.statusBarHeight = sys.statusBarHeight || 0;
    const otherHeight = 44;
    this.scrollHeight = sys.windowHeight - this.statusBarHeight - otherHeight;
  },
  methods: {
    switchTab(tab) {
      this.activeTab = tab;
    },
    onSearch() {
      uni.switchTab({ url: '/pages/discover/discover' });
    },
    onAddNote() {
      uni.showToast({ title: '发布笔记', icon: 'none' });
    },
    onNoteClick(note) {
      uni.showToast({ title: note.title, icon: 'none' });
    },
    toggleLike(note) {
      note.liked = !note.liked;
      if (note.liked) {
        note.likes++;
      } else {
        note.likes--;
      }
    },
    formatLikes(num) {
      if (num >= 10000) return (num / 10000).toFixed(1) + 'w';
      if (num >= 1000) return (num / 1000).toFixed(1) + 'k';
      return String(num);
    }
  }
};
</script>

<style lang="scss" scoped>
$txt: #222;
$sub: #999;
$red: #ec4141;

.notes-page {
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
  padding: 0 10px;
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

/* 中间标签 */
.nav-tabs {
  flex: 1;
  display: flex;
  justify-content: center;
  gap: 28px;
}
.nav-tab {
  position: relative;
  padding: 4px 0;
}
.tab-text {
  font-size: 16px;
  color: #999;
  font-weight: 400;
}
.nav-tab.active .tab-text {
  color: $txt;
  font-weight: bold;
}
.tab-indicator {
  position: absolute;
  bottom: -2px;
  left: 50%;
  transform: translateX(-50%);
  width: 20px;
  height: 3px;
  background: $red;
  border-radius: 2px;
}

.nav-right {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-shrink: 0;
}
.nav-btn {
  width: 30px;
  height: 30px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.nav-icon-sm {
  color: #333;
}
.nav-plus {
  background: $red;
  border-radius: 50%;
  width: 26px;
  height: 26px;
}
.plus-icon {
  color: #fff;
  line-height: 1;
}

/* ===== 瀑布流 ===== */
.notes-scroll {
  flex: 1;
  background: #f5f5f5;
  padding: 8px 8px 0;
}
.waterfall {
  display: flex;
  gap: 8px;
}
.waterfall-col {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

/* 笔记卡片 */
.note-card {
  background: #fff;
  border-radius: 8px;
  overflow: hidden;
}
.note-image {
  width: 100%;
  display: block;
  background: #eee;
}
.note-body {
  padding: 10px;
}
.note-title {
  font-size: 13px;
  color: $txt;
  line-height: 1.5;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.note-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 8px;
}
.note-author {
  display: flex;
  align-items: center;
  gap: 6px;
  flex: 1;
  overflow: hidden;
}
.author-avatar {
  width: 20px;
  height: 20px;
  border-radius: 50%;
  flex-shrink: 0;
  background: #eee;
}
.author-name {
  font-size: 11px;
  color: $sub;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.note-like {
  display: flex;
  align-items: center;
  gap: 3px;
  flex-shrink: 0;
}
.like-icon {
}
.like-count {
  font-size: 11px;
  color: $sub;
}
.scroll-bottom-placeholder {
  height: 62px;
}

</style>
