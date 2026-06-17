<template>
  <view class="svg-icon" :style="iconStyle" @click="$emit('click')">
    <svg
      :width="size"
      :height="size"
      viewBox="0 0 24 24"
      :fill="filled ? 'currentColor' : 'none'"
      :stroke="color"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path :d="d" />
    </svg>
  </view>
</template>

<script>
import { icons } from './icons.js';

export default {
  name: 'SvgIcon',
  props: {
    name: { type: String, required: true },
    size: { type: Number, default: 24 },
    color: { type: String, default: '#333' },
    filled: { type: Boolean, default: false }
  },
  emits: ['click'],
  computed: {
    d() {
      return icons[this.name] || '';
    },
    iconStyle() {
      return {
        width: this.size + 'px',
        height: this.size + 'px',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0
      };
    }
  }
};
</script>
