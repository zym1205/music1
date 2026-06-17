<template>
  <view class="playlist-card" @click="handleClick">
    <!-- 封面图 -->
    <view class="card-cover" :style="{ backgroundColor: playlist.picBg || playlist.coverBg }">
      <view class="cover-pattern">
        <SvgIcon name="music" :size="30" color="rgba(0,0,0,0.15)" />
      </view>
      <!-- 播放量 -->
      <view class="cover-play-count" v-if="playlist.playCount">
        <SvgIcon name="play" :size="8" color="#fff" />
        <text class="play-count-text">{{ playlist.playCount }}</text>
      </view>
    </view>
    <!-- 歌单名 -->
    <view class="card-name text-ellipsis-2">{{ playlist.name }}</view>
    <!-- 歌曲数 -->
    <view class="card-count" v-if="playlist.trackCount || playlist.count">
      {{ playlist.trackCount || playlist.count }}首
    </view>
  </view>
</template>

<script>
import SvgIcon from '@/components/icons/SvgIcon.vue';

export default {
  name: 'PlaylistCard',
  components: { SvgIcon },
  props: {
    playlist: {
      type: Object,
      required: true
    }
  },
  emits: ['click'],
  methods: {
    handleClick() {
      this.$emit('click', this.playlist);
    }
  }
};
</script>

<style lang="scss" scoped>
.playlist-card {
  width: 105px;
  flex-shrink: 0;
  margin-right: $spacing-base;
}

.card-cover {
  width: 105px;
  height: 105px;
  border-radius: $radius-base;
  position: relative;
  overflow: hidden;
}

.cover-pattern {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(0, 0, 0, 0.05);
}

.cover-play-count {
  position: absolute;
  top: 3px;
  right: 4px;
  display: flex;
  align-items: center;
  background: rgba(0, 0, 0, 0.35);
  border-radius: 10px;
  padding: 1px 6px;
}

.play-count-text {
  font-size: 10px;
  color: #fff;
}

.card-name {
  font-size: $font-size-sm;
  color: $text-primary;
  line-height: 1.4;
  margin-top: 5px;
  word-break: break-all;
}

.card-count {
  font-size: $font-size-xs;
  color: $text-light;
  margin-top: 2px;
}
</style>
