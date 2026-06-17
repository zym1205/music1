# Design: Unicode Emoji → Lucide SVG Icons

**Date:** 2026-06-15
**Status:** Approved

## Goal

Replace all Unicode emoji and text-symbol icons across the uni-app with Lucide-style SVG outline icons using a unified `<SvgIcon>` component.

## Architecture

```
components/icons/
  SvgIcon.vue   ← Unified icon component (name + size + color + filled props)
  icons.js      ← Lucide SVG path data, keyed by name
```

### Component Interface

| Prop     | Type    | Default | Description                            |
|----------|---------|---------|----------------------------------------|
| `name`   | String  | —       | Icon key from icons.js                 |
| `size`   | Number  | 24      | Width/height in px                     |
| `color`  | String  | '#333'  | Stroke color (and fill color when filled) |
| `filled` | Boolean | false   | When true, sets `fill="currentColor"`  |

### Stroke Spec

- `stroke-width: 2` — unified 2px weight
- `stroke-linecap: round` — rounded endpoints
- `stroke-linejoin: round` — rounded corners
- `fill: none` by default, `currentColor` when `filled: true`

### SVG Template

```html
<svg :width="size" :height="size" viewBox="0 0 24 24"
     :fill="filled ? 'currentColor' : 'none'"
     :stroke="color" :stroke-width="2"
     stroke-linecap="round" stroke-linejoin="round">
  <path :d="path" />
</svg>
```

## Icon Mapping

### Navigation

| Current | Lucide         | Context          |
|---------|----------------|------------------|
| `☰`     | `menu`         | Hamburger        |
| `🔍`    | `search`       | Search           |
| `‹`     | `chevron-left` | Back             |
| `›`     | `chevron-right`| More/arrow       |
| `↓`     | `chevron-down` | Player back      |

### Playback Controls

| Current | Lucide          | Fillable |
|---------|-----------------|----------|
| `▶`     | `play`          | ✓        |
| `⏸`     | `pause`         | —        |
| `⏮`     | `skip-back`     | —        |
| `⏭`     | `skip-forward`  | —        |
| `↻`     | `repeat`        | —        |
| `⇄`     | `shuffle`       | —        |
| `☰`     | `list`          | —        |

### Like/Favorite

| Current   | Lucide  | Fillable |
|-----------|---------|----------|
| `♡` `🤍` | `heart` | ✓        |
| `♥` `❤️` | `heart` | filled   |

### Profile/Settings

| Current | Lucide       |
|---------|-------------|
| `⚙`     | `settings`  |
| `☾`     | `moon`      |
| `⏾`     | `timer`     |
| `⏰`     | `alarm-clock`|
| `⛟`     | `car`       |
| `⊙`     | `disc-album`|
| `⇩`     | `download`  |
| `☍`     | `hard-drive`|
| `✦`     | `sparkles`  |
| `⋯`     | `ellipsis`  |

### Discover/Cards

| Current      | Lucide       |
|--------------|-------------|
| `📅`         | `calendar`  |
| `🔥`         | `flame`     |
| `🎵`         | `music`     |
| `🏆`         | `trophy`    |
| `📻` `📡`   | `radio`     |
| `💿`         | `disc-album`|
| `📖` `📚`   | `book-open` |
| `🎧`         | `headphones`|
| `🎤`         | `mic-2`     |

### Other

| Current | Lucide              | Context  |
|---------|---------------------|----------|
| `👤`    | `user`              | Login    |
| `🔒`    | `lock`              | Password |
| `🔗`    | `link`              | Share    |
| `◎`    | `message-circle`    | Comment  |
| `▼`    | `chevron-down`      | Sort     |
| `+`     | `plus`              | Add note |

## Migration Scope

### New Files

- `components/icons/SvgIcon.vue` — component
- `components/icons/icons.js` — SVG path data

### Pages to Update

- `pages/index/index.vue` — nav, playback, search icons
- `pages/discover/discover.vue` — nav, search icons
- `pages/cloud/cloud.vue` — nav, search, add, like icons
- `pages/profile/profile.vue` — 6 settings row icons
- `pages/player/player.vue` — playback controls, like, loop (most complex)
- `pages/playlist-detail/playlist-detail.vue` — back, favorite, play icons
- `pages/login/login.vue` — user, password icons

### Components to Update

- `components/PlayerBar.vue` — play/pause, list icons
- `components/Sidebar.vue` — menu item icons
- `components/PlaylistCard.vue` — cover placeholder icon
- `components/SongList.vue` — play action icon

### Mock Data to Update

- `utils/mock.js` — card `icon` fields, quick-entry `icon` fields, note `icon` fields

### Dynamic Icon Handling

Mock data that passes icon values via data (e.g., `card.icon`) will switch from emoji strings to Lucide name strings (e.g., `'📅'` → `'calendar'`). Components render the appropriate SVG based on the name value.

### Like/Favorite State

Switching between active/inactive heart states is driven by the `filled` prop on `<SvgIcon>`. Logic for determining liked state remains unchanged; only the rendering changes.

## Non-Goals

- No icon library dependency (no npm install). SVG paths are inlined.
- No theme/token system changes. Colors remain as currently defined.
- No layout or sizing changes. Icon dimensions match current emoji text sizes.
