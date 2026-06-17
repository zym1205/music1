<template>
  <!-- 侧边栏抽屉 — 从左侧滑入，覆盖主页 -->
  <view class="sidebar-root" v-if="visible">
    <!-- 半透明遮罩层，点击关闭 -->
    <view class="sidebar-overlay" :class="{ show: animating }" @click="close"></view>
    <!-- 侧边栏主体 -->
    <view class="sidebar-panel" :class="{ show: animating }">
      <!-- 用户信息区 -->
      <view class="sidebar-user">
        <image class="user-avatar"
          src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120&h=120&fit=crop&crop=face"
          mode="aspectFill" />
        <view class="user-text">
          <view class="user-name-row">
            <text class="user-nickname">老干妈 yeah</text>
            <view class="user-vip-badge"><text>黑胶VIP</text></view>
          </view>
          <view class="user-meta">
            <text class="user-follow">25 关注</text>
            <text class="user-divider">|</text>
            <text class="user-fans">72 粉丝</text>
            <text class="user-divider">|</text>
            <text class="user-level">Lv.6</text>
          </view>
        </view>
        <!-- 会员中心按钮 -->
        <view class="vip-center-btn"><text class="vip-center-text">会员中心</text></view>
      </view>

      <!-- 双人空间入口 -->
      <view class="sidebar-pair">
        <view class="pair-icon-wrap"><SvgIcon name="user" :size="16" color="#ec4141" /></view>
        <text class="pair-label">双人空间</text>
        <SvgIcon name="chevron-right" :size="18" color="#ccc" />
      </view>

      <!-- VIP 促销 Banner -->
      <view class="sidebar-vip-banner">
        <view class="vip-banner-content">
          <text class="vip-banner-title">全年底价！VIP 超值买 1 得 8</text>
          <text class="vip-banner-sub">黑胶VIP + 优酷 + 淘宝 + 网易严选等</text>
        </view>
        <view class="vip-banner-btn"><text>立即开通</text></view>
      </view>

      <!-- 菜单列表 -->
      <view class="sidebar-menu">
        <view v-for="item in menuItems" :key="item.id" class="menu-item" hover-class="menu-item-active" @click="onMenuClick(item)">
          <image v-if="item.iconUrl" class="menu-icon-img" :src="item.iconUrl" mode="aspectFit" />
          <SvgIcon v-else :name="item.icon" :size="18" color="#555" />
          <text class="menu-label">{{ item.label }}</text>
          <view class="menu-right">
            <text v-if="item.badge" class="menu-badge">{{ item.badge }}</text>
            <text v-if="item.desc" class="menu-desc">{{ item.desc }}</text>
            <SvgIcon name="chevron-right" :size="18" color="#d0d0d0" />
          </view>
        </view>
      </view>

      <!-- 底部分割 -->
      <view class="sidebar-divider"></view>

      <!-- 底部设置 / 更多 -->
      <view class="sidebar-bottom">
        <view class="bottom-item" hover-class="menu-item-active" @click="onMenuClick({ id:'settings', label:'设置' })">
          <SvgIcon name="settings" :size="17" color="#555" />
          <text class="bottom-label">设置</text>
          <SvgIcon name="chevron-right" :size="18" color="#d0d0d0" />
        </view>
        <view class="bottom-item" hover-class="menu-item-active" @click="onMenuClick({ id:'more', label:'更多' })">
          <SvgIcon name="ellipsis" :size="17" color="#555" />
          <text class="bottom-label">更多</text>
          <SvgIcon name="chevron-right" :size="18" color="#d0d0d0" />
        </view>
      </view>
    </view>
  </view>
</template>

<script>
import SvgIcon from '@/components/icons/SvgIcon.vue';

export default {
  name: 'Sidebar',
  components: { SvgIcon },
  props: {
    visible: { type: Boolean, default: false }
  },
  data() {
    return {
      // 动画由 visible → animating 的延迟触发
      animating: false,
      animTimer: null,
      menuItems: [
        { id: 'msg',     label: '我的消息',    icon: 'message-circle', badge: '37', desc: '',   iconUrl: '' },
        { id: 'cloud-bean', label: '我的云贝',  icon: 'hard-drive', badge: '',  desc: '前往云贝商城', iconUrl: '' },
        { id: 'dress',   label: '装扮中心',    icon: 'sparkles', badge: '',  desc: '全新上线', iconUrl: '' },
        { id: 'creator', label: '创作者中心',  icon: 'mic-2', badge: '',  desc: '查看创作数据', iconUrl: '' },
        { id: 'recent',  label: '最近播放',    icon: 'disc-album', badge: '',  desc: '共328首', iconUrl: '' },
        { id: 'timer',   label: '定时关闭',    icon: 'timer', badge: '',  desc: '',   iconUrl: '' },
        { id: 'shop',    label: '商城',        icon: 'music', badge: '',  desc: '新品首发', iconUrl: '' },
        { id: 'ticket',  label: '云村有票',    icon: 'trophy', badge: '',  desc: '李荣浩演唱会', iconUrl: '' },
        { id: 'push-song', label: '云推歌',    icon: 'radio', badge: '',  desc: '推广你的歌曲', iconUrl: '' }
      ]
    };
  },
  watch: {
    visible(val) {
      if (val) {
        // 下一帧触发CSS过渡
        this.$nextTick(() => {
          this.animTimer = setTimeout(() => { this.animating = true; }, 16);
        });
      } else {
        this.animating = false;
        if (this.animTimer) clearTimeout(this.animTimer);
      }
    }
  },
  methods: {
    close() {
      this.$emit('close');
    },
    onMenuClick(item) {
      uni.showToast({ title: item.label + '（功能待实现）', icon: 'none' });
    }
  },
  beforeUnmount() {
    if (this.animTimer) clearTimeout(this.animTimer);
  }
};
</script>

<style lang="scss" scoped>
/* 根容器 — 固定覆盖全屏 */
.sidebar-root {
  position: fixed; top: 0; left: 0; right: 0; bottom: 0;
  z-index: 999;
}

/* 遮罩层 — 淡入 */
.sidebar-overlay {
  position: absolute; top: 0; left: 0; right: 0; bottom: 0;
  background: rgba(0,0,0,0);
  transition: background 0.3s ease;
}
.sidebar-overlay.show { background: rgba(0,0,0,0.5); }

/* 面板 — 从左侧滑入 */
.sidebar-panel {
  position: absolute; top: 0; left: 0; bottom: 0;
  width: 300px;
  background: #f9f9f9;
  transform: translateX(-100%);
  transition: transform 0.28s cubic-bezier(0.4, 0, 0.2, 1);
  display: flex; flex-direction: column;
  overflow-y: auto;
}
.sidebar-panel.show { transform: translateX(0); }

/* 用户信息 */
.sidebar-user {
  display: flex; align-items: center;
  padding: 40px 16px 16px;
  background: linear-gradient(135deg, #413e3e, #413d3d);
}
.user-avatar {
  width: 48px; height: 48px; border-radius: 50%;
  border: 2px solid rgba(255,255,255,0.4); flex-shrink: 0;
  background: #ccc;
}
.user-text { flex: 1; margin-left: 10px; }
.user-name-row { display: flex; align-items: center; }
.user-nickname { font-size: 15px; font-weight: bold; color: #fff; max-width: 100px; }
.user-vip-badge {
  background: linear-gradient(135deg, #f5d98e, #e8c34b);
  border-radius: 2px; padding: 1px 6px; margin-left: 6px;
}
.user-vip-badge text { font-size: 9px; color: #5d3a1a; font-weight: bold; }
.user-meta { margin-top: 4px; display: flex; align-items: center; }
.user-follow, .user-fans, .user-level { font-size: 10px; color: rgba(255,255,255,0.7); }
.user-divider { font-size: 10px; color: rgba(255,255,255,0.3); margin: 0 5px; }
.vip-center-btn {
  background: rgba(255,255,255,0.15); border-radius: 12px;
  padding: 5px 10px; flex-shrink: 0;
}
.vip-center-btn:active { opacity: 0.7; }
.vip-center-text { font-size: 10px; color: #f5d98e; }

/* 双人空间 */
.sidebar-pair {
  display: flex; align-items: center;
  padding: 12px 16px; background: #fff;
}
.pair-icon-wrap { width: 32px; height: 32px; border-radius: 50%; background: #fef3f3; display: flex; align-items: center; justify-content: center; }
/* .pair-icon { font-size: 16px; } */
.pair-label { flex: 1; margin-left: 10px; font-size: 13px; color: #333; }
.pair-arrow { font-size: 18px; color: #ccc; }

/* VIP Banner */
.sidebar-vip-banner {
  display: flex; align-items: center;
  margin: 8px 12px; padding: 10px 14px;
  background: linear-gradient(135deg, #fef7e0, #fdf0c2);
  border-radius: 8px;
}
.vip-banner-content { flex: 1; }
.vip-banner-title { font-size: 12px; font-weight: bold; color: #7a5c00; display: block; }
.vip-banner-sub { font-size: 10px; color: #9e7d30; margin-top: 2px; display: block; }
.vip-banner-btn {
  background: linear-gradient(135deg, #f5d98e, #e8c34b);
  border-radius: 12px; padding: 5px 12px; flex-shrink: 0;
}
.vip-banner-btn:active { opacity: 0.75; }
.vip-banner-btn text { font-size: 10px; color: #5d3a1a; font-weight: bold; }

/* 菜单 */
.sidebar-menu {
  background: #fff; margin-top: 6px;
}
.menu-item {
  display: flex; align-items: center;
  padding: 13px 16px; border-bottom: 1px solid #f5f5f5;
}
.menu-item-active { background: #f5f5f5; }
/* .menu-icon-text { font-size: 18px; width: 28px; text-align: center; } */
.menu-icon-img { width: 22px; height: 22px; margin-right: 6px; }
.menu-label { flex: 1; font-size: 14px; color: #222; margin-left: 10px; }
.menu-right { display: flex; align-items: center; }
.menu-desc { font-size: 11px; color: #bbb; margin-right: 2px; }
.menu-badge {
  background: #ec4141; color: #fff; font-size: 10px;
  border-radius: 9px; padding: 2px 7px; margin-right: 4px; min-width: 16px; text-align: center;
}
/* .menu-arrow { font-size: 18px; color: #d0d0d0; margin-left: 2px; } */

/* 分割线 */
.sidebar-divider { height: 6px; background: #f0f0f0; }

/* 底部 */
.sidebar-bottom {
  background: #fff; display: flex; justify-content: space-around; padding: 12px 0;
}
.bottom-item { display: flex; align-items: center; padding: 8px 20px; }
.bottom-item:active { opacity: 0.6; }
/* .bottom-icon { font-size: 17px; color: #555; margin-right: 6px; } */
.bottom-label { font-size: 13px; color: #333; }
</style>
