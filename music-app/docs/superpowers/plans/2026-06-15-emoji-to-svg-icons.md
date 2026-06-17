# Unicode Emoji → Lucide SVG Icons — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace all Unicode emoji/text-symbol icons with Lucide SVG outline icons via a unified `<SvgIcon>` component.

**Architecture:** Add `components/icons/SvgIcon.vue` (component) and `components/icons/icons.js` (SVG path data). All pages and components replace `<text>` icon nodes with `<SvgIcon>` calls. Mock data icon fields switch from emoji strings to Lucide name strings.

**Tech Stack:** uni-app (Vue 3), SVG inline paths, no external dependencies.

---

### Task 1: Create the SVG path data file

**Files:**
- Create: `components/icons/icons.js`

- [ ] **Step 1: Write icons.js with all Lucide SVG paths**

```js
// Lucide SVG icon paths (24x24 viewBox). MIT-licensed.
export const icons = {
  // Navigation
  'menu': 'M4 6h16M4 12h16M4 18h16',
  'search': 'M11 17.25a6.25 6.25 0 1 1 0-12.5 6.25 6.25 0 0 1 0 12.5zM21 21l-4.35-4.35',
  'chevron-left': 'M15 18l-6-6 6-6',
  'chevron-right': 'M9 18l6-6-6-6',
  'chevron-down': 'M6 9l6 6 6-6',
  // Playback
  'play': 'M6 4l12 8-12 8z',
  'pause': 'M6 4h4v16H6zM14 4h4v16h-4z',
  'skip-back': 'M19 20L9 12l10-8v16zM5 19V5',
  'skip-forward': 'M5 4l10 8-10 8V4zM19 5v14',
  'repeat': 'M17 2l4 4-4 4M3 11v-1a4 4 0 0 1 4-4h14M7 22l-4-4 4-4M21 13v1a4 4 0 0 1-4 4H3',
  'shuffle': 'M16 3h5v5M4 20L21 3M21 16v5h-5M15 15l6 6M4 4l5 5',
  'list': 'M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01',
  // Heart
  'heart': 'M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7z',
  // Profile / Settings
  'settings': 'M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2zM12 15a3 3 0 1 1 0-6 3 3 0 0 1 0 6z',
  'moon': 'M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z',
  'timer': 'M12 13V9M10 2h4M12 22a8 8 0 1 0 0-16 8 8 0 0 0 0 16z',
  'alarm-clock': 'M5 3l-3 3M19 3l3 3M12 22a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM12 13V9M12 17h.01',
  'car': 'M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.2c-.9-.8-2.1-1.2-3.5-1.1H7.4c-1.5 0-2.7.4-3.6 1.1-.9.8-2.1 2.1-2.1 2.1s-3 0-4.2.1c-.8.1-1.5 1-1.5 1.9v3c0 .6.4 1 1 1h2M7 17h10M5 17a2 2 0 1 0 4 0M15 17a2 2 0 1 0 4 0',
  'disc-album': 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
  'download': 'M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3',
  'hard-drive': 'M22 12H2M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11zM6 16h.01M10 16h.01',
  'sparkles': 'M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0zM20 3v4M22 5h-4M4 17v2M5 18H3',
  'ellipsis': 'M12 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2zM19 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2zM5 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2z',
  // Discover / Cards
  'calendar': 'M8 2v4M16 2v4M3 10h18M21 8.5V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8.5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z',
  'flame': 'M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z',
  'music': 'M9 18V5l12-2v13M6 21a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM17 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4z',
  'trophy': 'M6 9H4.5a2.5 2.5 0 0 1 0-5H6M18 9h1.5a2.5 2.5 0 0 0 0-5H18M4 22h16M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22M18 4H6a2 2 0 0 0-2 2v5a6 6 0 0 0 6 6h4a6 6 0 0 0 6-6V6a2 2 0 0 0-2-2z',
  'radio': 'M4.9 19.1C1 15.2 1 8.8 4.9 4.9M19.1 4.9C23 8.8 23 15.1 19.1 19M7.7 16.3c-1.8-1.8-1.8-4.7 0-6.6M16.3 7.7c1.8 1.8 1.8 4.7 0 6.6M12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4z',
  'book-open': 'M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2zM22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z',
  'headphones': 'M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3',
  'mic-2': 'M12 2a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3zM19 10v1a7 7 0 0 1-14 0v-1M12 19v3M8 22h8',
  // Other
  'user': 'M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z',
  'lock': 'M7 11V7a5 5 0 0 1 10 0v4M19 11H5a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7a2 2 0 0 0-2-2zM12 15v3',
  'link': 'M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71',
  'message-circle': 'M7.9 20A9 9 0 1 0 4 16.1L2 22z',
  'plus': 'M5 12h14M12 5v14',
  // Player-specific (repeat mode single)
  'repeat-1': 'M17 2l4 4-4 4M3 11v-1a4 4 0 0 1 4-4h14M7 22l-4-4 4-4M21 13v1a4 4 0 0 1-4 4H3M11 10h1v4',
};
```

- [ ] **Step 2: Verify file created**

Run: `wc -l components/icons/icons.js`
Expected: ~65 lines

---

### Task 2: Create the SvgIcon component

**Files:**
- Create: `components/icons/SvgIcon.vue`

- [ ] **Step 1: Write SvgIcon.vue**

```html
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
```

- [ ] **Step 2: Verify component file exists**

Run: `wc -l components/icons/SvgIcon.vue`
Expected: ~45 lines

---

### Task 3: Update mock.js — icon fields to Lucide name strings

**Files:**
- Modify: `utils/mock.js`

- [ ] **Step 1: Update homeCards icons**

Replace at line 21: `icon: '📅',` → `icon: 'calendar',`
Replace at line 29: `icon: '📡',` → `icon: 'radio',`
Replace at line 37: `icon: '🔥',` → `icon: 'flame',`

- [ ] **Step 2: Update quickEntries icons**

Replace lines 78-82:
```js
export const quickEntries = [
  { id: 1, name: '每日推荐', icon: 'calendar', color: '#ec4141' },
  { id: 2, name: '歌单', icon: 'music', color: '#e85343' },
  { id: 3, name: '排行榜', icon: 'trophy', color: '#d6336c' },
  { id: 4, name: '电台', icon: 'radio', color: '#7048e8' },
  { id: 5, name: '直播', icon: 'radio', color: '#f76707' }
];
```

- [ ] **Step 3: Update discoverQuickEntries icons**

Replace lines 742-747:
```js
export const discoverQuickEntries = [
  { id: 1, name: '排行榜', icon: 'trophy' },
  { id: 2, name: '歌手', icon: 'mic-2' },
  { id: 3, name: '曲风', icon: 'music' },
  { id: 4, name: '新歌新碟', icon: 'disc-album' },
  { id: 5, name: '听书', icon: 'book-open' }
];
```

---

### Task 4: Update pages/index/index.vue

**Files:**
- Modify: `pages/index/index.vue`

- [ ] **Step 1: Import SvgIcon**

Add to `<script>` imports (after line 177):
```js
import SvgIcon from '@/components/icons/SvgIcon.vue';
```

Add to components registration (line 180):
```js
components: { Sidebar, PlayerBar, SvgIcon },
```

- [ ] **Step 2: Replace nav-left hamburger icon (line 7)**

Replace:
```html
<text class="nav-icon">☰</text>
```
With:
```html
<SvgIcon name="menu" :size="20" color="#333" />
```

- [ ] **Step 3: Replace search-icon (line 10)**

Replace:
```html
<text class="search-icon">🔍</text>
```
With:
```html
<SvgIcon name="search" :size="14" color="#999" />
```

- [ ] **Step 4: Replace nav-mic icon (line 21)**

Replace:
```html
<text class="nav-icon nav-mic">🎤</text>
```
With:
```html
<SvgIcon name="mic-2" :size="18" color="#333" />
```

- [ ] **Step 5: Replace card-icon (line 60)**

Replace:
```html
<text class="card-icon">{{ card.icon }}</text>
```
With:
```html
<SvgIcon :name="card.icon" :size="28" color="rgba(255,255,255,0.9)" />
```

- [ ] **Step 6: Replace more-arrow icons (lines 72, 108, 133)**

Replace all three:
```html
<text class="more-arrow">›</text>
```
With:
```html
<SvgIcon name="chevron-right" :size="16" color="#999" />
```

- [ ] **Step 7: Replace gsong-play-btn icon (line 97)**

Replace:
```html
<text class="gsong-play-btn">▶</text>
```
With:
```html
<SvgIcon name="play" :size="14" color="#ccc" class="gsong-play-btn" />
```

- [ ] **Step 8: Replace playlist play-count icon (line 120)**

Replace:
```html
<text>▶ {{ item.playCount }}</text>
```
With:
```html
<SvgIcon name="play" :size="8" color="#fff" style="margin-right:2px;vertical-align:middle" /><text>{{ item.playCount }}</text>
```

- [ ] **Step 9: Replace play-icon in song list (line 157)**

Replace:
```html
<text class="play-icon">▶</text>
```
With:
```html
<SvgIcon name="play" :size="14" color="#999" class="play-icon" />
```

- [ ] **Step 10: Update styles — remove nav-icon font-size (lines 267-270)**

Replace:
```scss
.nav-icon {
  font-size: 20px;
  color: #333;
}
```
With:
```scss
// nav-icon replaced by SvgIcon component
```

- [ ] **Step 11: Update styles — remove search-icon (lines 281-285)**

Replace:
```scss
.search-icon {
  font-size: 14px;
  margin-right: 6px;
  flex-shrink: 0;
}
```
With:
```scss
.search-icon {
  margin-right: 6px;
  flex-shrink: 0;
}
```

- [ ] **Step 12: Update styles — adjust more-arrow (lines 420-423)**

Replace:
```scss
.more-arrow {
  font-size: 16px;
  color: $sub;
  margin-left: 1px;
}
```
With:
```scss
.more-arrow {
  margin-left: 1px;
}
```

- [ ] **Step 13: Update styles — adjust play-icon (lines 611-618)**

Replace:
```scss
.play-icon {
  color: $sub;
  font-size: 14px;
  margin-left: 10px;
}
.play-icon:active {
  color: $red;
}
```
With:
```scss
.play-icon {
  margin-left: 10px;
}
.play-icon:active {
  opacity: 0.6;
}
```

- [ ] **Step 14: Remove .nav-mic and .card-icon font rules**

Delete lines 292-294 (`.nav-mic`) and change `.card-icon` (line 375) to remove `font-size: 28px;`.

---

### Task 5: Update pages/discover/discover.vue

**Files:**
- Modify: `pages/discover/discover.vue`

- [ ] **Step 1: Import and register SvgIcon**

Add import after line 81:
```js
import SvgIcon from '@/components/icons/SvgIcon.vue';
```
Change line 84 to:
```js
components: { Sidebar, PlayerBar, SvgIcon },
```

- [ ] **Step 2: Replace hamburger (line 7)**

```html
<SvgIcon name="menu" :size="20" color="#333" />
```

- [ ] **Step 3: Replace search-icon (line 10)**

```html
<SvgIcon name="search" :size="14" color="#999" />
```

- [ ] **Step 4: Replace nav-mic (line 21)**

```html
<SvgIcon name="mic-2" :size="18" color="#333" />
```

- [ ] **Step 5: Replace entry-icon (line 35)**

Replace:
```html
<text class="entry-icon">{{ entry.icon }}</text>
```
With:
```html
<SvgIcon :name="entry.icon" :size="20" color="#ec4141" />
```

- [ ] **Step 6: Update styles**

Remove `.entry-icon` font-size (line 211): delete `font-size: 20px;`
Remove `.nav-icon` font-size (line 150): delete `font-size: 20px; color: #333;`
Remove `.search-icon` font-size (line 165): delete `font-size: 14px;`
Remove `.nav-mic` font-size (line 185): delete `font-size: 18px;`

---

### Task 6: Update pages/cloud/cloud.vue

**Files:**
- Modify: `pages/cloud/cloud.vue`

- [ ] **Step 1: Import and register SvgIcon**

Add import after line 127:
```js
import SvgIcon from '@/components/icons/SvgIcon.vue';
```
Change line 130 to:
```js
components: { Sidebar, PlayerBar, SvgIcon },
```

- [ ] **Step 2: Replace hamburger (line 7)**

```html
<SvgIcon name="menu" :size="20" color="#333" />
```

- [ ] **Step 3: Replace search-icon (line 31)**

```html
<SvgIcon name="search" :size="18" color="#333" />
```

- [ ] **Step 4: Replace plus icon (line 34)**

Replace:
```html
<text class="plus-icon">+</text>
```
With:
```html
<SvgIcon name="plus" :size="18" color="#fff" />
```

- [ ] **Step 5: Replace like icons (lines 73, 105)**

Replace `{{ note.liked ? '❤️' : '🤍' }}` in both places with:
```html
<SvgIcon name="heart" :size="14" :color="note.liked ? '#ec4141' : '#ccc'" :filled="note.liked" />
```

- [ ] **Step 6: Update styles**

Remove `.nav-icon` font-size (line 217), `.nav-icon-sm` font-size (line 266), `.plus-icon` font-size (line 276), `.like-icon` font-size (line 355).

---

### Task 7: Update pages/profile/profile.vue

**Files:**
- Modify: `pages/profile/profile.vue`

- [ ] **Step 1: Import and register SvgIcon**

Add import after line 161:
```js
import SvgIcon from '@/components/icons/SvgIcon.vue';
```
Change line 164 to:
```js
components: { PlayerBar, SvgIcon },
```

- [ ] **Step 2: Update quickActions data icons (lines 178-183)**

Replace:
```js
quickActions: [
  { id: 1, name: '最近', icon: '⊙' },
  { id: 2, name: '本地', icon: '⇩' },
  { id: 3, name: '网盘', icon: '☍' },
  { id: 4, name: '装扮', icon: '✦' },
  { id: 5, name: '更多', icon: '⋯' }
],
```
With:
```js
quickActions: [
  { id: 1, name: '最近', icon: 'disc-album' },
  { id: 2, name: '本地', icon: 'download' },
  { id: 3, name: '网盘', icon: 'hard-drive' },
  { id: 4, name: '装扮', icon: 'sparkles' },
  { id: 5, name: '更多', icon: 'ellipsis' }
],
```

- [ ] **Step 3: Update moreOptions data icons (lines 184-190)**

Replace:
```js
moreOptions: [
  { id: 1, name: '夜间模式', icon: '☾' },
  { id: 2, name: '定时关闭', icon: '⏾' },
  { id: 3, name: '音乐闹钟', icon: '⏰' },
  { id: 4, name: '驾驶模式', icon: '⛟' },
  { id: 5, name: '设置', icon: '⚙' }
]
```
With:
```js
moreOptions: [
  { id: 1, name: '夜间模式', icon: 'moon' },
  { id: 2, name: '定时关闭', icon: 'timer' },
  { id: 3, name: '音乐闹钟', icon: 'alarm-clock' },
  { id: 4, name: '驾驶模式', icon: 'car' },
  { id: 5, name: '设置', icon: 'settings' }
]
```

- [ ] **Step 4: Replace action-icon in quick-actions (line 49)**

Replace:
```html
<text class="action-icon">{{ a.icon }}</text>
```
With:
```html
<SvgIcon :name="a.icon" :size="18" color="#ec4141" />
```

- [ ] **Step 5: Replace heart-icon (lines 88, 117)**

Replace:
```html
<text class="heart-icon">♡</text>
```
With:
```html
<SvgIcon name="heart" :size="12" color="#ec4141" />
```

- [ ] **Step 6: Replace more-dots (lines 92, 121)**

Replace:
```html
<text class="more-dots">⋯</text>
```
With:
```html
<SvgIcon name="ellipsis" :size="16" color="#ccc" />
```

- [ ] **Step 7: Replace setting-icon and setting-arrow (lines 138, 140)**

Replace:
```html
<text class="setting-icon">{{ s.icon }}</text>
```
With:
```html
<SvgIcon :name="s.icon" :size="18" color="#666" />
```

Replace:
```html
<text class="setting-arrow">›</text>
```
With:
```html
<SvgIcon name="chevron-right" :size="18" color="#ccc" />
```

- [ ] **Step 8: Clean up styles**

Remove rules: `.action-icon` font-size/color (lines 348-350), `.heart-icon` font-size/color (lines 466-469), `.more-dots` font-size/color (lines 478-481), `.setting-icon` font-size/color/width (lines 493-498), `.setting-arrow` font-size/color (lines 505-507).

---

### Task 8: Update pages/player/player.vue

**Files:**
- Modify: `pages/player/player.vue`

- [ ] **Step 1: Import and register SvgIcon**

Add import after line 112:
```js
import SvgIcon from '@/components/icons/SvgIcon.vue';
```

Add `components: { SvgIcon }` to the component options.

- [ ] **Step 2: Replace nav-back-icon (line 11)**

Replace:
```html
<text class="nav-back-icon">↓</text>
```
With:
```html
<SvgIcon name="chevron-down" :size="22" color="#c8a060" />
```

Note: Remove the `transform: rotate(90deg)` from CSS — use `chevron-down` icon directly, not needed to rotate.

- [ ] **Step 3: Replace nav-loop-icon (line 17)**

Replace:
```html
<text class="nav-loop-icon">↻</text>
```
With:
```html
<SvgIcon name="repeat" :size="22" color="#c8a060" />
```

- [ ] **Step 4: Replace info-arrow (line 61)**

Replace:
```html
<text class="info-arrow">›</text>
```
With:
```html
<SvgIcon name="chevron-right" :size="18" color="rgba(200,160,120,0.4)" />
```

- [ ] **Step 5: Replace like icons (line 65)**

Replace:
```html
<text :class="isLiked ? 'icon-liked' : 'icon-like'">{{ isLiked ? '♥' : '♡' }}</text>
```
With:
```html
<SvgIcon name="heart" :size="16" :color="isLiked ? '#d4855e' : 'rgba(200,160,120,0.5)'" :filled="isLiked" />
```

- [ ] **Step 6: Replace comment icon (line 69)**

Replace:
```html
<text class="icon-comment">◎</text>
```
With:
```html
<SvgIcon name="message-circle" :size="14" color="rgba(200,160,120,0.5)" />
```

- [ ] **Step 7: Replace modeIcon (line 92)**

Replace:
```html
<text class="ctrl-icon mode-icon">{{ modeIcon }}</text>
```
With:
```html
<SvgIcon :name="modeIcon" :size="18" color="#c8a060" />
```

Update `modeIcon` computed (line 151):
```js
modeIcon() {
  return ['repeat', 'shuffle', 'repeat-1'][this.playMode];
}
```

- [ ] **Step 8: Replace prev/play/next/list icons (lines 95, 98, 101, 104)**

Line 95:
```html
<SvgIcon name="skip-back" :size="20" color="#c8a060" />
```

Line 97-98 — replace play/pause:
```html
<SvgIcon :name="isPlaying ? 'pause' : 'play'" :size="22" color="#c8a060" />
```

Line 101:
```html
<SvgIcon name="skip-forward" :size="20" color="#c8a060" />
```

Line 104:
```html
<SvgIcon name="list" :size="20" color="#c8a060" />
```

- [ ] **Step 9: Clean up styles**

Remove: `.nav-back-icon` rule (lines 305-309), `.nav-loop-icon` rule (lines 311-314), `.info-arrow` (line 538-541), `.icon-liked`/`.icon-like` (lines 552-563), `.icon-comment` (lines 560-562), `.ctrl-icon` font-size/color (lines 635-638), `.mode-icon` (lines 639-641), `.play-icon` (lines 653-655).

---

### Task 9: Update pages/playlist-detail/playlist-detail.vue

**Files:**
- Modify: `pages/playlist-detail/playlist-detail.vue`

- [ ] **Step 1: Import and register SvgIcon**

Add import after line 36:
```js
import SvgIcon from '@/components/icons/SvgIcon.vue';
```
Add to components (line 36): `components: { SvgIcon }`

- [ ] **Step 2: Replace back button (line 5)**

Replace:
```html
<view class="nav-btn" @click="goBack"><text>‹</text></view>
```
With:
```html
<view class="nav-btn" @click="goBack"><SvgIcon name="chevron-left" :size="30" color="#fff" /></view>
```

- [ ] **Step 3: Replace share icon (line 6)**

Replace:
```html
<view class="nav-btn"><text>🔗</text></view>
```
With:
```html
<view class="nav-btn"><SvgIcon name="link" :size="22" color="#fff" /></view>
```

- [ ] **Step 4: Replace cover placeholder (line 9)**

Replace `🎵` with:
```html
<SvgIcon name="music" :size="36" color="#fff" />
```

Replace `▶ {{ playCount }}` with:
```html
<SvgIcon name="play" :size="9" color="#fff" style="margin-right:2px" /><text>{{ playCount }}</text>
```

- [ ] **Step 5: Replace headphones icon (line 10)**

Replace:
```html
<text>🎧</text>
```
With:
```html
<SvgIcon name="headphones" :size="14" color="rgba(255,255,255,0.8)" />
```

- [ ] **Step 6: Replace collect heart (line 13)**

Replace:
```html
<text>{{ isCollected ? '❤️' : '🤍' }}</text>
```
With:
```html
<SvgIcon name="heart" :size="14" :color="isCollected ? '#ec4141' : 'rgba(255,255,255,0.8)'" :filled="isCollected" />
```

- [ ] **Step 7: Replace play-all icon (line 14)**

Replace `▶` with:
```html
<SvgIcon name="play" :size="14" color="#ec4141" />
```

- [ ] **Step 8: Replace sort arrow (line 19)**

Replace `▼` with:
```html
<SvgIcon name="chevron-down" :size="12" color="#999" />
```

- [ ] **Step 9: Replace more-btn (line 26)**

Replace `⋯` with:
```html
<SvgIcon name="ellipsis" :size="18" color="#999" />
```

- [ ] **Step 10: Clean up styles**

Remove `.nav-btn` font-size (line 60) — keep only `color: #fff`, `.cover-wrap` font-size (line 62).

---

### Task 10: Update pages/login/login.vue

**Files:**
- Modify: `pages/login/login.vue`

- [ ] **Step 1: Import and register SvgIcon**

Add after line 76:
```js
import SvgIcon from '@/components/icons/SvgIcon.vue';
```
Add `components: { SvgIcon }` to component options.

- [ ] **Step 2: Replace user icon (line 26)**

Replace:
```html
<text class="input-icon">👤</text>
```
With:
```html
<SvgIcon name="user" :size="18" color="#999" />
```

- [ ] **Step 3: Replace lock icon (line 37)**

Replace:
```html
<text class="input-icon">🔒</text>
```
With:
```html
<SvgIcon name="lock" :size="18" color="#999" />
```

- [ ] **Step 4: Update styles**

Remove `.input-icon` font-size (line 240): delete `font-size: 18px;`, keep `margin-right: 10px; width: 22px; text-align: center;`.

---

### Task 11: Update components/PlayerBar.vue

**Files:**
- Modify: `components/PlayerBar.vue`

- [ ] **Step 1: Import and register SvgIcon**

Add after line 30:
```js
import SvgIcon from '@/components/icons/SvgIcon.vue';
```
Add `components: { SvgIcon }` to component options.

- [ ] **Step 2: Replace play/pause icon (line 19)**

Replace:
```html
<text class="player-play-icon">{{ isPlaying ? '⏸' : '▶' }}</text>
```
With:
```html
<SvgIcon :name="isPlaying ? 'pause' : 'play'" :size="18" color="#222" />
```

- [ ] **Step 3: Replace list icon (line 22)**

Replace:
```html
<text class="player-list-icon">☰</text>
```
With:
```html
<SvgIcon name="list" :size="16" color="#888" />
```

- [ ] **Step 4: Clean up styles**

Remove `.player-play-icon` (lines 144-147) and `.player-list-icon` (lines 148-151).

---

### Task 12: Update components/Sidebar.vue

**Files:**
- Modify: `components/Sidebar.vue`

- [ ] **Step 1: Import and register SvgIcon**

Add after line 81:
```js
import SvgIcon from '@/components/icons/SvgIcon.vue';
```
Add `components: { SvgIcon }` to component options.

- [ ] **Step 2: Update menuItems icons (lines 92-100)**

Replace all emoji icons:
```js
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
```

- [ ] **Step 3: Replace menu-icon-text template (line 50)**

Replace:
```html
<text v-else class="menu-icon-text">{{ item.icon }}</text>
```
With:
```html
<SvgIcon v-else :name="item.icon" :size="18" color="#555" />
```

- [ ] **Step 4: Replace pair-icon (line 32)**

Replace:
```html
<text class="pair-icon">👥</text>
```
With:
```html
<SvgIcon name="user" :size="16" color="#ec4141" />
```

- [ ] **Step 5: Replace pair-arrow (line 34), menu-arrow (lines 54, 68)**

Replace all three `›`:
```html
<SvgIcon name="chevron-right" :size="18" color="#ccc" />
```
(Adjust color: line 34 use `#ccc`, lines 54/68 use `#d0d0d0`)

- [ ] **Step 6: Replace bottom icons (lines 66, 71)**

Line 66 — `⚙`:
```html
<SvgIcon name="settings" :size="17" color="#555" />
```

Line 71 — `⋯`:
```html
<SvgIcon name="ellipsis" :size="17" color="#555" />
```

- [ ] **Step 7: Clean up styles**

Remove: `.pair-icon` font-size (line 193), `.menu-icon-text` font-size/width (line 223), `.menu-arrow` font-size (line 232), `.bottom-icon` font-size (line 243).

---

### Task 13: Update components/PlaylistCard.vue

**Files:**
- Modify: `components/PlaylistCard.vue`

- [ ] **Step 1: Import and register SvgIcon**

Add import after line 24:
```js
import SvgIcon from '@/components/icons/SvgIcon.vue';
```
Add `components: { SvgIcon }` to component options.

- [ ] **Step 2: Replace cover-icon (line 6)**

Replace:
```html
<text class="cover-icon">🎵</text>
```
With:
```html
<SvgIcon name="music" :size="30" color="rgba(0,0,0,0.15)" />
```

- [ ] **Step 3: Replace play-count-icon (line 10)**

Replace:
```html
<text class="play-count-icon">▶</text>
```
With:
```html
<SvgIcon name="play" :size="8" color="#fff" />
```

- [ ] **Step 4: Clean up styles**

Remove `.cover-icon` font-size (line 66), `.play-count-icon` font-size (line 81).

---

### Task 14: Update components/SongList.vue

**Files:**
- Modify: `components/SongList.vue`

- [ ] **Step 1: Import and register SvgIcon**

Add import after line 37:
```js
import SvgIcon from '@/components/icons/SvgIcon.vue';
```
Add `components: { SvgIcon }` to component options.

- [ ] **Step 2: Replace play-icon (line 30)**

Replace:
```html
<text class="play-icon">▶</text>
```
With:
```html
<SvgIcon name="play" :size="14" color="#999" />
```

- [ ] **Step 3: Clean up styles**

Remove `.play-icon` font-size/color (lines 137-140).

---

### Task 15: Verify all changes

- [ ] **Step 1: Check no remaining emoji icons in templates**

Run: `grep -rn "🔍\|🎤\|📅\|📡\|🔥\|🎵\|🏆\|📻\|💿\|📖\|👤\|🔒\|🎧\|🔗\|❤️\|🤍\|♥\|♡\|👥\|💎\|👕\|🕐\|⏰\|🛒\|🎫\|📢\|🌙\|💃\|🤘\|☀️\|🚗\|📚\|◎\|☆\|☰\|›\|‹\|▶\|⏸\|⏮\|⏭\|↻\|⇄\|♡\|♥\|☾\|⚙\|▼\|⋯\|✉\|⇩\|✦\|⊙\|☍\|↓\|⏾\|⛟\|▼\|—\|🕐" pages/ components/ --include="*.vue"`

Expected: No matches (or only data in mock.js strings/text that are NOT icon fields)

- [ ] **Step 2: Verify icon mappings are complete**

Check that every icon name used in templates and mock data has a corresponding SVG path in `icons.js`. Run a mental check: do any icon names used in SvgIcon components NOT exist in the icons.js export? Fix if so.

- [ ] **Step 3: Build/compile check**

Run: `npm run build:mp-weixin` (or appropriate uni-app build for your platform)
Expected: No build errors related to icon components.
