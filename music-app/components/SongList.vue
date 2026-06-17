<template>
  <view class="song-list">
    <view
      v-for="(song, index) in songs"
      :key="song.id"
      class="song-item"
      @click="handlePlay(song, index)"
    >
      <!-- 序号 -->
      <view class="song-index" :class="{ 'top-three': index < 3 }">
        <text>{{ index + 1 }}</text>
      </view>

      <!-- 歌曲信息 -->
      <view class="song-info">
        <view class="song-name text-ellipsis">
          <text>{{ song.name }}</text>
          <text v-if="song.isExclusive" class="tag-exclusive">独家</text>
          <text v-if="song.isVip" class="tag-vip">VIP</text>
        </view>
        <view class="song-meta text-ellipsis">
          <text class="artist">{{ song.artist }}</text>
          <text class="separator"> - </text>
          <text class="album">{{ song.album }}</text>
        </view>
      </view>

      <!-- 播放按钮 -->
      <view class="song-action">
        <SvgIcon name="play" :size="14" color="#999" />
      </view>
    </view>
  </view>
</template>

<script>
import SvgIcon from '@/components/icons/SvgIcon.vue';

export default {
  name: 'SongList',
  components: { SvgIcon },
  props: {
    songs: {
      type: Array,
      default: () => []
    }
  },
  emits: ['play'],
  methods: {
    handlePlay(song, index) {
      this.$emit('play', { song, index });
    }
  }
};
</script>

<style lang="scss" scoped>
.song-list {
  padding: 0 $spacing-base;
}

.song-item {
  display: flex;
  align-items: center;
  padding: 9px 0;
  border-bottom: 1px solid #f0f0f0;

  &:last-child {
    border-bottom: none;
  }
}

.song-index {
  width: 28px;
  font-size: $font-size-lg;
  color: $text-light;
  text-align: center;
  flex-shrink: 0;

  &.top-three {
    color: $primary-color;
    font-weight: bold;
  }
}

.song-info {
  flex: 1;
  margin-left: $spacing-sm;
  overflow: hidden;
}

.song-name {
  font-size: $font-size-base;
  color: $text-primary;
  display: flex;
  align-items: center;
}

.tag-exclusive {
  display: inline-block;
  font-size: 9px;
  color: $primary-color;
  border: 1px solid $primary-color;
  border-radius: 2px;
  padding: 0 3px;
  margin-left: 4px;
  line-height: 1.4;
}

.tag-vip {
  display: inline-block;
  font-size: 9px;
  color: #e8a64b;
  border: 1px solid #e8a64b;
  border-radius: 2px;
  padding: 0 3px;
  margin-left: 4px;
  line-height: 1.4;
}

.song-meta {
  font-size: $font-size-xs;
  color: $text-light;
  margin-top: 3px;
}

.separator {
  margin: 0 2px;
}

.song-action {
  width: 30px;
  height: 30px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

/* play-icon is now rendered by SvgIcon component */
</style>
