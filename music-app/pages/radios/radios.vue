<template>
  <view class="radios-page">
    <!-- 顶部导航栏 -->
    <view class="nav-bar" :style="{ paddingTop: statusBarHeight + 'px' }">
      <view class="nav-content">
        <view class="nav-back" @click="goBack">
          <text class="back-icon">‹</text>
        </view>
        <text class="nav-title">电台</text>
        <view class="nav-right">
          <text class="nav-icon">⋯</text>
        </view>
      </view>
    </view>

    <!-- 分类标签 -->
    <view class="category-wrapper">
      <view class="category-arrow category-prev" @click="prevCategory">
        <text class="arrow-icon">‹</text>
      </view>
      <scroll-view class="category-scroll" scroll-x :show-scrollbar="false">
        <view
          v-for="cat in categories"
          :key="cat.id"
          class="category-item"
          :class="{ active: activeCategory === cat.id }"
          @click="activeCategory = cat.id"
        >
          {{ cat.name }}
        </view>
      </scroll-view>
      <view class="category-arrow category-next" @click="nextCategory">
        <text class="arrow-icon">›</text>
      </view>
    </view>

    <!-- 电台列表 -->
    <scroll-view class="radio-scroll" scroll-y :style="{ height: scrollHeight + 'px' }">
      <view class="radio-list">
        <view
          v-for="radio in currentRadios"
          :key="radio.id"
          class="radio-item"
          @click="goRadioDetail(radio)"
        >
          <image class="radio-cover" :src="radio.coverUrl" mode="aspectFill" />
          <view class="radio-info">
            <text class="radio-name">{{ radio.name }}</text>
            <text class="radio-desc">{{ radio.desc }}</text>
            <view class="radio-tags">
              <text v-for="tag in radio.tags" :key="tag" class="radio-tag">{{ tag }}</text>
            </view>
          </view>
          <view class="radio-play">
            <text class="play-icon">▶</text>
          </view>
        </view>
      </view>
    </scroll-view>
  </view>
</template>

<script>
export default {
  data() {
    return {
      statusBarHeight: 20,
      scrollHeight: 500,
      activeCategory: 1,
      categories: [
        { id: 1, name: '推荐' },
        { id: 2, name: '音乐' },
        { id: 3, name: '情感' },
        { id: 5, name: '故事' }
      ],
      radioData: {
        1: [
          {
            id: 1,
            name: '深夜电台',
            desc: '夜深了，来听一首温柔的歌',
            tags: ['治愈', '深夜'],
            coverUrl: 'https://images.unsplash.com/photo-1507838153414-b4b713384a76?w=120&h=120&fit=crop'
          },
          {
            id: 2,
            name: '民谣与诗',
            desc: '用民谣讲述生活的故事',
            tags: ['民谣', '故事'],
            coverUrl: 'https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=120&h=120&fit=crop'
          },
          {
            id: 3,
            name: '古典音乐之旅',
            desc: '穿越时空的经典旋律',
            tags: ['古典', '高雅'],
            coverUrl: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=120&h=120&fit=crop'
          },
          {
            id: 4,
            name: '早安音乐',
            desc: '每天早上用音乐唤醒你',
            tags: ['清晨', '正能量'],
            coverUrl: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=120&h=120&fit=crop'
          },
          {
            id: 5,
            name: '影视金曲',
            desc: '重温那些经典影视歌曲',
            tags: ['影视', '经典'],
            coverUrl: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=120&h=120&fit=crop'
          },
          {
            id: 6,
            name: '旅行音乐日记',
            desc: '带上音乐去旅行',
            tags: ['旅行', '放松'],
            coverUrl: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=120&h=120&fit=crop'
          }
        ],
        2: [
          {
            id: 201,
            name: '华语流行',
            desc: '最新华语流行音乐',
            tags: ['流行', '华语'],
            coverUrl: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=120&h=120&fit=crop'
          },
          {
            id: 202,
            name: '欧美金曲',
            desc: '欧美经典与流行',
            tags: ['欧美', '经典'],
            coverUrl: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=120&h=120&fit=crop'
          },
          {
            id: 203,
            name: '电子音乐',
            desc: '律动的电子节拍',
            tags: ['电子', '舞曲'],
            coverUrl: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=120&h=120&fit=crop'
          },
          {
            id: 204,
            name: '摇滚殿堂',
            desc: '热血摇滚现场',
            tags: ['摇滚', '现场'],
            coverUrl: 'https://images.unsplash.com/photo-1513407030348-c983a97b98d8?w=120&h=120&fit=crop'
          },
          {
            id: 205,
            name: '独立音乐',
            desc: '独立音乐人作品',
            tags: ['独立', '原创'],
            coverUrl: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=120&h=120&fit=crop'
          },
          {
            id: 206,
            name: 'R&B节奏',
            desc: '节奏布鲁斯精选',
            tags: ['R&B', '节奏'],
            coverUrl: 'https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=120&h=120&fit=crop'
          }
        ],
        3: [
          {
            id: 301,
            name: '情感治愈',
            desc: '温暖治愈的心灵之声',
            tags: ['治愈', '心灵'],
            coverUrl: 'https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=120&h=120&fit=crop'
          },
          {
            id: 302,
            name: '爱情故事',
            desc: '那些关于爱的故事',
            tags: ['爱情', '故事'],
            coverUrl: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=120&h=120&fit=crop'
          },
          {
            id: 303,
            name: '心灵鸡汤',
            desc: '每天一点正能量',
            tags: ['励志', '正能量'],
            coverUrl: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=120&h=120&fit=crop'
          },
          {
            id: 304,
            name: '解忧杂货铺',
            desc: '倾听你的烦恼',
            tags: ['倾诉', '解忧'],
            coverUrl: 'https://images.unsplash.com/photo-1507838153414-b4b713384a76?w=120&h=120&fit=crop'
          },
          {
            id: 305,
            name: '深夜情感电台',
            desc: '深夜陪伴你的心声',
            tags: ['深夜', '陪伴'],
            coverUrl: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=120&h=120&fit=crop'
          },
          {
            id: 306,
            name: '幸福人生',
            desc: '分享幸福的故事',
            tags: ['幸福', '生活'],
            coverUrl: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=120&h=120&fit=crop'
          }
        ],
        5: [
          {
            id: 501,
            name: '睡前故事',
            desc: '睡前听一个小故事',
            tags: ['睡前', '童话'],
            coverUrl: 'https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=120&h=120&fit=crop'
          },
          {
            id: 502,
            name: '历史故事',
            desc: '重温历史的精彩瞬间',
            tags: ['历史', '文化'],
            coverUrl: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=120&h=120&fit=crop'
          },
          {
            id: 503,
            name: '名人传记',
            desc: '名人背后的故事',
            tags: ['名人', '传记'],
            coverUrl: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=120&h=120&fit=crop'
          },
          {
            id: 504,
            name: '民间传说',
            desc: '口口相传的民间故事',
            tags: ['传说', '民俗'],
            coverUrl: 'https://images.unsplash.com/photo-1507838153414-b4b713384a76?w=120&h=120&fit=crop'
          },
          {
            id: 505,
            name: '科幻故事',
            desc: '探索未知的世界',
            tags: ['科幻', '未来'],
            coverUrl: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=120&h=120&fit=crop'
          },
          {
            id: 506,
            name: '悬疑推理',
            desc: '烧脑的推理故事',
            tags: ['悬疑', '推理'],
            coverUrl: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=120&h=120&fit=crop'
          }
        ]
      }
    };
  },
  computed: {
    currentRadios() {
      return this.radioData[this.activeCategory] || [];
    }
  },
  onLoad() {
    const sys = uni.getSystemInfoSync();
    this.statusBarHeight = sys.statusBarHeight || 20;
    this.scrollHeight = sys.windowHeight - 44 - 40 - this.statusBarHeight;
  },
  methods: {
    goBack() {
      uni.navigateBack();
    },
    prevCategory() {
      const index = this.categories.findIndex(c => c.id === this.activeCategory);
      if (index > 0) {
        this.activeCategory = this.categories[index - 1].id;
      } else {
        this.activeCategory = this.categories[this.categories.length - 1].id;
      }
    },
    nextCategory() {
      const index = this.categories.findIndex(c => c.id === this.activeCategory);
      if (index < this.categories.length - 1) {
        this.activeCategory = this.categories[index + 1].id;
      } else {
        this.activeCategory = this.categories[0].id;
      }
    },
    goRadioDetail(radio) {
      uni.navigateTo({
        url: `/pages/radio-detail/radio-detail?id=${radio.id}`
      });
    }
  }
};
</script>

<style lang="scss" scoped>
$red: #ec4141;

.radios-page {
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

.category-wrapper {
  position: relative;
  display: flex;
  align-items: center;
  background: #fff;
  border-bottom: 1px solid #f0f0f0;
  padding: 10px 0;
}
.category-arrow {
  position: absolute;
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(255, 255, 255, 0.95);
  border-radius: 50%;
  flex-shrink: 0;
  z-index: 10;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}
.category-arrow.category-prev {
  left: 6px;
}
.category-arrow.category-next {
  right: 6px;
}
.category-arrow:active {
  background: #e5e5e5;
}
.arrow-icon {
  font-size: 20px;
  color: #666;
  font-weight: bold;
}
.category-scroll {
  width: 100%;
  white-space: nowrap;
  padding: 0 40px;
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

.radio-scroll {
  padding: 12px;
}
.radio-list {
  background: #fff;
  border-radius: 16px;
  overflow: hidden;
  margin: 12px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.06);
}
.radio-item {
  display: flex;
  align-items: center;
  padding: 16px;
  border-bottom: 1px solid #f8f8f8;
}
.radio-item:last-child {
  border-bottom: none;
}
.radio-item:active {
  background: #fafafa;
}
.radio-cover {
  width: 64px;
  height: 64px;
  border-radius: 12px;
  background: #f5f5f5;
  flex-shrink: 0;
}
.radio-info {
  flex: 1;
  margin-left: 16px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}
.radio-name {
  font-size: 15px;
  font-weight: 600;
  color: #1a1a1a;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.radio-desc {
  font-size: 12px;
  color: #999;
  margin-top: 4px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.radio-tags {
  display: flex;
  gap: 6px;
  margin-top: 8px;
}
.radio-tag {
  font-size: 10px;
  color: $red;
  background: rgba(236, 65, 65, 0.08);
  border-radius: 10px;
  padding: 3px 10px;
}
.radio-play {
  width: 40px;
  height: 40px;
  background: $red;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  box-shadow: 0 4px 12px rgba(236, 65, 65, 0.35);
}
.radio-play:active {
  transform: scale(0.95);
  opacity: 0.9;
}
.play-icon {
  font-size: 16px;
  color: #fff;
  margin-left: 2px;
}
</style>