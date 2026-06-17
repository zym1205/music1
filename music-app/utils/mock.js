// ===== 模拟数据 =====

// 首页顶部标签
export const homeTabs = [
  { id: 1, name: '心动' },
  { id: 2, name: '推荐' },
  { id: 3, name: '音乐' },
  { id: 4, name: '播客' },
  { id: 5, name: '听书' },
  { id: 6, name: '午夜飞行' }
];

// 首页顶部卡片区（每日推荐 / 雷达歌单）
export const homeCards = [
  {
    id: 1,
    type: 'daily',
    title: '每日推荐',
    desc: '今日限定好歌推荐',
    icon: 'calendar',
    coverUrl: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=400&h=500&fit=crop'
  },
  {
    id: 2,
    type: 'radar',
    title: '雷达歌单',
    desc: '反复聆听你爱的歌',
    icon: 'radio',
    coverUrl: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=400&h=500&fit=crop'
  },
  {
    id: 3,
    type: 'heartmode',
    title: '心动模式',
    desc: '从你喜欢的歌手出发',
    icon: 'heart',
    coverUrl: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400&h=500&fit=crop'
  },
  {
    id: 4,
    type: 'roam',
    title: '漫游',
    desc: '探索你的音乐光谱',
    icon: 'radio',
    coverUrl: 'https://images.unsplash.com/photo-1507838153414-b4b713384a76?w=400&h=500&fit=crop'
  }
];

// 首页轮播图
export const banners = [
  {
    id: 1,
    title: '新歌推荐 | 本周最热单曲合集',
    bgColor: '#2c3e50',
    tag: '新歌'
  },
  {
    id: 2,
    title: '宝藏歌单 | 发现属于你的小众音乐',
    bgColor: '#8e44ad',
    tag: '歌单'
  },
  {
    id: 3,
    title: '热门推荐 | 全网最火歌曲都在这里',
    bgColor: '#c0392b',
    tag: '热门'
  },
  {
    id: 4,
    title: '官方歌单 | 编辑精选每日更新',
    bgColor: '#2980b9',
    tag: '精选'
  },
  {
    id: 5,
    title: '原创音乐 | 独立音乐人作品展',
    bgColor: '#27ae60',
    tag: '原创'
  }
];

// 首页快捷入口
export const quickEntries = [
  { id: 1, name: '每日推荐', icon: 'calendar', color: '#ec4141' },
  { id: 2, name: '歌单', icon: 'music', color: '#e85343' },
  { id: 3, name: '排行榜', icon: 'trophy', color: '#d6336c' },
  { id: 4, name: '电台', icon: 'radio', color: '#7048e8' },
  { id: 5, name: '直播', icon: 'radio', color: '#f76707' }
];

// 推荐歌单（真实 Unsplash 音乐主题图片）
export const recommendPlaylists = [
  {
    id: 1,
    name: '华语精选｜经典流行歌曲合集',
    coverUrl: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop',
    playCount: '2856万',
    trackCount: 48
  },
  {
    id: 2,
    name: '电音潮流｜最燃电子音乐精选',
    coverUrl: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=300&h=300&fit=crop',
    playCount: '1832万',
    trackCount: 36
  },
  {
    id: 3,
    name: '轻音乐｜安静治愈的钢琴曲',
    coverUrl: 'https://images.unsplash.com/photo-1507838153414-b4b713384a76?w=300&h=300&fit=crop',
    playCount: '962万',
    trackCount: 52
  },
  {
    id: 4,
    name: '摇滚力量｜释放你的激情',
    coverUrl: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=300&h=300&fit=crop',
    playCount: '756万',
    trackCount: 40
  },
  {
    id: 5,
    name: '民谣集｜温暖人心的故事',
    coverUrl: 'https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=300&h=300&fit=crop',
    playCount: '1288万',
    trackCount: 30
  },
  {
    id: 6,
    name: '说唱新世代｜中文说唱力量',
    coverUrl: 'https://images.unsplash.com/photo-1487180144351-b8472da7d491?w=300&h=300&fit=crop',
    playCount: '2105万',
    trackCount: 44
  }
];

// 猜你喜欢 — 华语好歌列表（真实歌曲数据）
export const guessYouLikeSongs = [
  {
    id: 101,
    name: '平行线',
    artist: '郑润泽',
    album: '平行线',
    albumCover: 'https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?w=200&h=200&fit=crop',
    duration: '04:12',
    tags: ['超76%人播放'],
    isVip: false
  },
  {
    id: 102,
    name: '我不难过',
    artist: '孙燕姿',
    album: '未完成',
    albumCover: 'https://images.unsplash.com/photo-1504898770365-14faca6a7320?w=200&h=200&fit=crop',
    duration: '04:35',
    tags: ['万人评论'],
    isVip: false
  },
  {
    id: 103,
    name: '阴天',
    artist: '莫文蔚',
    album: '你可以',
    albumCover: 'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=200&h=200&fit=crop',
    duration: '04:22',
    tags: ['VIP'],
    isVip: true
  }
];

// 推荐歌曲
export const recommendSongs = [
  {
    id: 1,
    name: '晴天',
    artist: '周杰伦',
    album: '叶惠美',
    albumBg: '#3498db',
    isVip: false,
    isExclusive: false,
    duration: '04:29'
  },
  {
    id: 2,
    name: '错位时空',
    artist: '艾辰',
    album: '错位时空',
    albumBg: '#e74c3c',
    isVip: true,
    isExclusive: false,
    duration: '03:23'
  },
  {
    id: 3,
    name: '夜曲',
    artist: '周杰伦',
    album: '十一月的萧邦',
    albumBg: '#8e44ad',
    isVip: false,
    isExclusive: false,
    duration: '03:51'
  },
  {
    id: 4,
    name: '孤勇者',
    artist: '陈奕迅',
    album: '孤勇者',
    albumBg: '#c0392b',
    isVip: false,
    isExclusive: true,
    duration: '04:17'
  },
  {
    id: 5,
    name: '起风了',
    artist: '买辣椒也用券',
    album: '起风了',
    albumBg: '#27ae60',
    isVip: false,
    isExclusive: false,
    duration: '05:13'
  },
  {
    id: 6,
    name: '稻香',
    artist: '周杰伦',
    album: '魔杰座',
    albumBg: '#f39c12',
    isVip: false,
    isExclusive: false,
    duration: '03:43'
  },
  {
    id: 7,
    name: '告白气球',
    artist: '周杰伦',
    album: '周杰伦的床边故事',
    albumBg: '#e91e63',
    isVip: true,
    isExclusive: false,
    duration: '03:35'
  },
  {
    id: 8,
    name: '年少有为',
    artist: '李荣浩',
    album: '耳朵',
    albumBg: '#607d8b',
    isVip: false,
    isExclusive: false,
    duration: '04:39'
  },
  {
    id: 9,
    name: '素颜',
    artist: '许嵩 / 何曼婷',
    album: '素颜',
    albumBg: '#00bcd4',
    isVip: false,
    isExclusive: false,
    duration: '04:08'
  },
  {
    id: 10,
    name: '光年之外',
    artist: '邓紫棋',
    album: '光年之外',
    albumBg: '#ff5722',
    isVip: false,
    isExclusive: true,
    duration: '03:56'
  }
];

// 排行榜数据
export const rankList = [
  { id: 1, name: '热歌榜', coverBg: '#ec4141', updateTime: '刚刚更新' },
  { id: 2, name: '新歌榜', coverBg: '#e85343', updateTime: '今日更新' },
  { id: 3, name: '原创榜', coverBg: '#d6336c', updateTime: '本周更新' },
  { id: 4, name: '飙升榜', coverBg: '#7048e8', updateTime: '每日更新' },
  { id: 5, name: '说唱榜', coverBg: '#f76707', updateTime: '刚刚更新' }
];

// 歌单详情 - 歌曲列表
export const playlistSongs = [
  {
    id: 1, name: '晴天', artist: '周杰伦', album: '叶惠美',
    albumBg: '#3498db', duration: '04:29', isVip: false, quality: 'SQ'
  },
  {
    id: 2, name: '起风了', artist: '买辣椒也用券', album: '起风了',
    albumBg: '#27ae60', duration: '05:13', isVip: false, quality: 'HQ'
  },
  {
    id: 3, name: '夜曲', artist: '周杰伦', album: '十一月的萧邦',
    albumBg: '#8e44ad', duration: '03:51', isVip: false, quality: 'SQ'
  },
  {
    id: 4, name: '稻香', artist: '周杰伦', album: '魔杰座',
    albumBg: '#f39c12', duration: '03:43', isVip: false, quality: 'SQ'
  },
  {
    id: 5, name: '年少有为', artist: '李荣浩', album: '耳朵',
    albumBg: '#607d8b', duration: '04:39', isVip: false, quality: 'HQ'
  },
  {
    id: 6, name: '错位时空', artist: '艾辰', album: '错位时空',
    albumBg: '#e74c3c', duration: '03:23', isVip: true, quality: 'SQ'
  },
  {
    id: 7, name: '素颜', artist: '许嵩 / 何曼婷', album: '素颜',
    albumBg: '#00bcd4', duration: '04:08', isVip: false, quality: 'SQ'
  },
  {
    id: 8, name: '孤勇者', artist: '陈奕迅', album: '孤勇者',
    albumBg: '#c0392b', duration: '04:17', isVip: false, quality: 'HQ'
  },
  {
    id: 9, name: '光年之外', artist: '邓紫棋', album: '光年之外',
    albumBg: '#ff5722', duration: '03:56', isVip: false, quality: 'SQ'
  },
  {
    id: 10, name: '告白气球', artist: '周杰伦', album: '周杰伦的床边故事',
    albumBg: '#e91e63', duration: '03:35', isVip: true, quality: 'HQ'
  },
  {
    id: 11, name: '兰亭序', artist: '周杰伦', album: '魔杰座',
    albumBg: '#9c27b0', duration: '04:13', isVip: false, quality: 'SQ'
  },
  {
    id: 12, name: '起风了 (Live)', artist: '周深', album: '歌手·当打之年',
    albumBg: '#795548', duration: '04:52', isVip: true, quality: 'HQ'
  }
];

// 我的页面 - 创建的歌单
export const myPlaylists = [
  { id: 1, name: '我喜欢的音乐', count: 86, playCount: '328万', coverUrl: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=200&h=200&fit=crop' },
  { id: 2, name: '睡前轻音乐', count: 23, playCount: '156万', coverUrl: 'https://images.unsplash.com/photo-1507838153414-b4b713384a76?w=200&h=200&fit=crop' },
  { id: 3, name: '通勤路上', count: 35, playCount: '89万', coverUrl: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=200&h=200&fit=crop' },
  { id: 4, name: '学习专注', count: 42, playCount: '212万', coverUrl: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=200&h=200&fit=crop' },
  { id: 5, name: '运动必备', count: 28, playCount: '67万', coverUrl: 'https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?w=200&h=200&fit=crop' }
];

// 我的页面 - 收藏的歌单
export const collectedPlaylists = [
  { id: 101, name: '华语精选｜经典流行合集', count: 48, creator: '网易云音乐', playCount: '2856万', coverUrl: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=200&h=200&fit=crop' },
  { id: 102, name: '电音潮流｜最燃电音', count: 36, creator: '电音达人', playCount: '1832万', coverUrl: 'https://images.unsplash.com/photo-1571330735066-03aaa9429d89?w=200&h=200&fit=crop' },
  { id: 103, name: '民谣在路上', count: 52, creator: '民谣故事', playCount: '962万', coverUrl: 'https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=200&h=200&fit=crop' }
];

// 搜索页 — 热搜榜
export const hotSearchList = [
  { id: 301, title: '平行线', subtitle: '郑润泽 - 平行线' },
  { id: 302, title: '我不难过', subtitle: '孙燕姿 - 未完成' },
  { id: 303, title: '阴天', subtitle: '莫文蔚 - 你可以' },
  { id: 304, title: '晴天', subtitle: '周杰伦 - 叶惠美' },
  { id: 305, title: '孤勇者', subtitle: '陈奕迅 - 孤勇者' },
  { id: 306, title: '起风了', subtitle: '买辣椒也用券' },
  { id: 307, title: '夜曲', subtitle: '周杰伦 - 十一月的萧邦' },
  { id: 308, title: '稻香', subtitle: '周杰伦 - 魔杰座' },
  { id: 309, title: '告白气球', subtitle: '周杰伦 - 周杰伦的床边故事' },
  { id: 310, title: '年少有为', subtitle: '李荣浩 - 耳朵' }
];

// 搜索页 — 所有可搜索歌曲
export const allSongs = [
  { id: 1, name: '晴天', artist: '周杰伦', album: '叶惠美' },
  { id: 2, name: '平行线', artist: '郑润泽', album: '平行线' },
  { id: 3, name: '我不难过', artist: '孙燕姿', album: '未完成' },
  { id: 4, name: '阴天', artist: '莫文蔚', album: '你可以' },
  { id: 5, name: '夜曲', artist: '周杰伦', album: '十一月的萧邦' },
  { id: 6, name: '孤勇者', artist: '陈奕迅', album: '孤勇者' },
  { id: 7, name: '起风了', artist: '买辣椒也用券', album: '起风了' },
  { id: 8, name: '稻香', artist: '周杰伦', album: '魔杰座' },
  { id: 9, name: '告白气球', artist: '周杰伦', album: '周杰伦的床边故事' },
  { id: 10, name: '年少有为', artist: '李荣浩', album: '耳朵' },
  { id: 11, name: '素颜', artist: '许嵩 / 何曼婷', album: '素颜' },
  { id: 12, name: '光年之外', artist: '邓紫棋', album: '光年之外' },
  { id: 13, name: '错位时空', artist: '艾辰', album: '错位时空' },
  { id: 14, name: '兰亭序', artist: '周杰伦', album: '魔杰座' },
  { id: 15, name: '七里香', artist: '周杰伦', album: '七里香' }
];

// 播放页 - 歌曲库（多首歌，支持切换，含完整歌词）
export const songLibrary = [
  {
    id: 1,
    name: '晴天',
    artist: '周杰伦',
    album: '叶惠美',
    duration: 269,
    coverUrl: 'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=440&h=440&fit=crop',
    bgUrl: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=600&h=800&fit=crop',
    overlayColor: 'rgba(180,100,30,0.42)',
    lyrics: [
      { time: 0, text: '『 晴天 — 周杰伦 』' },
      { time: 4, text: '作词/作曲：周杰伦' },
      { time: 8, text: '' },
      { time: 12, text: '故事的小黄花' },
      { time: 15, text: '从出生那年就飘着' },
      { time: 18, text: '童年的荡秋千' },
      { time: 21, text: '随记忆一直晃到现在' },
      { time: 24, text: 'Re So So Si Do Si La' },
      { time: 28, text: 'So La Si Si Si Si La Si La So' },
      { time: 31, text: '吹着前奏 望着天空' },
      { time: 34, text: '我想起花瓣试着掉落' },
      { time: 38, text: '为你翘课的那一天' },
      { time: 41, text: '花落的那一天' },
      { time: 44, text: '教室的那一间' },
      { time: 47, text: '我怎么看不见' },
      { time: 50, text: '消失的下雨天' },
      { time: 53, text: '我好想再淋一遍' },
      { time: 57, text: '没想到失去的勇气我还留着' },
      { time: 62, text: '好想再问一遍' },
      { time: 65, text: '你会等待还是离开' },
      { time: 70, text: '刮风这天 我试过握着你手' },
      { time: 75, text: '但偏偏 雨渐渐' },
      { time: 78, text: '大到我看你不见' },
      { time: 82, text: '还要多久 我才能在你身边' },
      { time: 88, text: '等到放晴的那天' },
      { time: 91, text: '也许我会比较好一点' },
      { time: 96, text: '从前从前 有个人爱你很久' },
      { time: 101, text: '但偏偏 风渐渐' },
      { time: 104, text: '把距离吹得好远' },
      { time: 108, text: '好不容易 又能再多爱一天' },
      { time: 114, text: '但故事的最后' },
      { time: 117, text: '你好像还是说了拜拜' },
      { time: 122, text: '' },
      { time: 126, text: '为你翘课的那一天' },
      { time: 129, text: '花落的那一天' },
      { time: 132, text: '教室的那一间' },
      { time: 135, text: '我怎么看不见' },
      { time: 138, text: '消失的下雨天' },
      { time: 141, text: '我好想再淋一遍' },
      { time: 145, text: '没想到失去的勇气我还留着' },
      { time: 150, text: '好想再问一遍' },
      { time: 153, text: '你会等待还是离开' },
      { time: 158, text: '刮风这天 我试过握着你手' },
      { time: 163, text: '但偏偏 雨渐渐' },
      { time: 166, text: '大到我看你不见' },
      { time: 170, text: '还要多久 我才能够在你身边' },
      { time: 176, text: '等到放晴那天' },
      { time: 179, text: '也许我会比较好一点' },
      { time: 184, text: '从前从前 有个人爱你很久' },
      { time: 189, text: '但偏偏 风渐渐' },
      { time: 192, text: '把距离吹得好远' },
      { time: 196, text: '好不容易 又能再多爱一天' },
      { time: 202, text: '但故事的最后' },
      { time: 205, text: '你好像还是说了拜拜' },
      { time: 212, text: '' },
      { time: 218, text: '刮风这天 我试过握着你手' },
      { time: 223, text: '但偏偏 雨渐渐' },
      { time: 226, text: '大到我看你不见' },
      { time: 230, text: '还要多久 我才能够在你身边' },
      { time: 236, text: '等到放晴那天' },
      { time: 239, text: '也许我会比较好一点' },
      { time: 244, text: '从前从前 有个人爱你很久' },
      { time: 249, text: '但偏偏 雨渐渐' },
      { time: 252, text: '把距离吹得好远' },
      { time: 256, text: '好不容易 又能再多爱一天' },
      { time: 262, text: '但故事的最后' },
      { time: 265, text: '你好像还是说了 拜拜' }
    ]
  },
  {
    id: 3,
    name: '夜曲',
    artist: '周杰伦',
    album: '十一月的萧邦',
    duration: 231,
    coverUrl: 'https://images.unsplash.com/photo-1514565131-fce0801e5785?w=440&h=440&fit=crop',
    bgUrl: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=600&h=800&fit=crop',
    overlayColor: 'rgba(10,10,40,0.58)',
    lyrics: [
      { time: 0, text: '『 夜曲 — 周杰伦 』' },
      { time: 4, text: '作词：方文山 / 作曲：周杰伦' },
      { time: 8, text: '' },
      { time: 12, text: '一群嗜血的蚂蚁 被腐肉所吸引' },
      { time: 16, text: '我面无表情 看孤独的风景' },
      { time: 20, text: '失去你 爱恨开始分明' },
      { time: 24, text: '失去你 还有什么事好关心' },
      { time: 28, text: '当鸽子不再象征和平' },
      { time: 32, text: '我终于被提醒 广场上喂食的是秃鹰' },
      { time: 36, text: '我用漂亮的押韵' },
      { time: 39, text: '形容被掠夺一空的爱情' },
      { time: 44, text: '啊 乌云开始遮蔽 夜色不干净' },
      { time: 49, text: '公园里 葬礼的回音 在漫天飞行' },
      { time: 54, text: '送你的 白色玫瑰' },
      { time: 57, text: '在纯黑的环境凋零' },
      { time: 61, text: '乌鸦在树枝上诡异的很安静' },
      { time: 66, text: '静静听 我黑色的大衣' },
      { time: 70, text: '想温暖你 日渐冰冷的回忆' },
      { time: 75, text: '走过的 走过的生命' },
      { time: 79, text: '啊 四周弥漫雾气' },
      { time: 83, text: '我在空旷的墓地 老去后还爱你' },
      { time: 89, text: '' },
      { time: 92, text: '为你弹奏肖邦的夜曲' },
      { time: 96, text: '纪念我死去的爱情' },
      { time: 100, text: '跟夜风一样的声音' },
      { time: 104, text: '心碎的很好听' },
      { time: 108, text: '手在键盘敲很轻' },
      { time: 112, text: '我给的思念很小心' },
      { time: 116, text: '你埋葬的地方叫幽冥' },
      { time: 121, text: '' },
      { time: 124, text: '为你弹奏肖邦的夜曲' },
      { time: 128, text: '纪念我死去的爱情' },
      { time: 132, text: '而我为你隐姓埋名' },
      { time: 136, text: '在月光下弹琴' },
      { time: 140, text: '对你心跳的感应' },
      { time: 144, text: '还是如此温热亲近' },
      { time: 148, text: '怀念你那鲜红的唇印' },
      { time: 154, text: '' },
      { time: 158, text: '那些断翅的蜻蜓 散落在这森林' },
      { time: 163, text: '而我的眼睛 没有丝毫同情' },
      { time: 168, text: '失去你 泪水混浊不清' },
      { time: 172, text: '失去你 我连笑容都有阴影' },
      { time: 177, text: '风在长满青苔的屋顶' },
      { time: 181, text: '嘲笑我的伤心' },
      { time: 185, text: '像一口没有水的枯井' },
      { time: 190, text: '我用凄美的字型' },
      { time: 194, text: '描绘后悔莫及的那爱情' },
      { time: 200, text: '' },
      { time: 204, text: '为你弹奏肖邦的夜曲' },
      { time: 208, text: '纪念我死去的爱情' },
      { time: 212, text: '跟夜风一样的声音' },
      { time: 216, text: '心碎的很好听' },
      { time: 220, text: '手在键盘敲很轻' },
      { time: 224, text: '我给的思念很小心' },
      { time: 228, text: '你埋葬的地方叫幽冥' }
    ]
  },
  {
    id: 4,
    name: '孤勇者',
    artist: '陈奕迅',
    album: '孤勇者',
    duration: 257,
    coverUrl: 'https://images.unsplash.com/photo-1444723121867-7a241cacace9?w=440&h=440&fit=crop',
    bgUrl: 'https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?w=600&h=800&fit=crop',
    overlayColor: 'rgba(25,5,5,0.6)',
    lyrics: [
      { time: 0, text: '『 孤勇者 — 陈奕迅 』' },
      { time: 4, text: '作词：唐恬 / 作曲：钱雷' },
      { time: 8, text: '' },
      { time: 12, text: '都 是勇敢的' },
      { time: 16, text: '你额头的伤口 你的不同 你犯的错' },
      { time: 20, text: '都 不必隐藏' },
      { time: 24, text: '你破旧的玩偶 你的面具 你的自我' },
      { time: 30, text: '他们说 要带着光 驯服每一头怪兽' },
      { time: 36, text: '他们说 要缝好你的伤' },
      { time: 40, text: '没有人爱小丑' },
      { time: 44, text: '为何孤独 不可光荣' },
      { time: 48, text: '人只有不完美 值得歌颂' },
      { time: 53, text: '谁说污泥满身的不算英雄' },
      { time: 58, text: '' },
      { time: 62, text: '爱你孤身走暗巷' },
      { time: 66, text: '爱你不跪的模样' },
      { time: 70, text: '爱你对峙过绝望' },
      { time: 74, text: '不肯哭一场' },
      { time: 78, text: '爱你破烂的衣裳' },
      { time: 82, text: '却敢堵命运的枪' },
      { time: 86, text: '爱你和我那么像' },
      { time: 90, text: '缺口都一样' },
      { time: 94, text: '去吗 配吗 这褴褛的披风' },
      { time: 98, text: '战吗 战啊 以最卑微的梦' },
      { time: 103, text: '致那黑夜中的呜咽与怒吼' },
      { time: 108, text: '谁说站在光里的才算英雄' },
      { time: 115, text: '' },
      { time: 120, text: '他们说 要戒了你的狂' },
      { time: 124, text: '就像擦掉了污垢' },
      { time: 128, text: '他们说 要顺台阶而上' },
      { time: 132, text: '而代价是低头' },
      { time: 136, text: '那就让我 不可乘风' },
      { time: 140, text: '你一样骄傲着 那种孤勇' },
      { time: 146, text: '谁说对弈平凡的不算英雄' },
      { time: 152, text: '' },
      { time: 156, text: '爱你孤身走暗巷' },
      { time: 160, text: '爱你不跪的模样' },
      { time: 164, text: '爱你对峙过绝望' },
      { time: 168, text: '不肯哭一场' },
      { time: 172, text: '爱你破烂的衣裳' },
      { time: 176, text: '却敢堵命运的枪' },
      { time: 180, text: '爱你和我那么像' },
      { time: 184, text: '缺口都一样' },
      { time: 188, text: '去吗 配吗 这褴褛的披风' },
      { time: 192, text: '战吗 战啊 以最卑微的梦' },
      { time: 197, text: '致那黑夜中的呜咽与怒吼' },
      { time: 202, text: '谁说站在光里的才算英雄' },
      { time: 209, text: '' },
      { time: 214, text: '你的斑驳 与众不同' },
      { time: 219, text: '你的沉默 震耳欲聋' },
      { time: 224, text: '爱你来自于蛮荒' },
      { time: 228, text: '一生不借谁的光' },
      { time: 232, text: '你将造你的城邦' },
      { time: 237, text: '在废墟之上' },
      { time: 241, text: '去吗 去啊 以最卑微的梦' },
      { time: 246, text: '战吗 战啊 以最孤高的梦' },
      { time: 251, text: '致那黑夜中的呜咽与怒吼' },
      { time: 256, text: '谁说站在光里的才算英雄' }
    ]
  },
  {
    id: 2,
    name: '错位时空',
    artist: '艾辰',
    album: '错位时空',
    duration: 203,
    coverUrl: 'https://images.unsplash.com/photo-1496568816309-51d7c20e3b21?w=440&h=440&fit=crop',
    bgUrl: 'https://images.unsplash.com/photo-1507838153414-b4b713384a76?w=600&h=800&fit=crop',
    overlayColor: 'rgba(40,20,60,0.48)',
    lyrics: [
      { time: 0, text: '『 错位时空 — 艾辰 』' },
      { time: 4, text: '作词：周仁 / 作曲：张博文' },
      { time: 8, text: '' },
      { time: 12, text: '填不满半排观众的电影' },
      { time: 16, text: '直到散场时突然亮起灯' },
      { time: 20, text: '字幕定格在某某出品和发行' },
      { time: 24, text: '我目送 他们行色匆匆' },
      { time: 28, text: '像个自不量力的复读生' },
      { time: 32, text: '完不成金榜题名的使命' },
      { time: 36, text: '命不是猜剪刀石头布的决定' },
      { time: 40, text: '那么任性' },
      { time: 45, text: '' },
      { time: 48, text: '我吹过你吹过的晚风' },
      { time: 52, text: '那我们算不算 相拥' },
      { time: 56, text: '可如梦初醒般的两手空空' },
      { time: 60, text: '心也空' },
      { time: 64, text: '我吹过你吹过的晚风' },
      { time: 68, text: '是否看过同样 风景' },
      { time: 72, text: '像扰乱时差留在错位时空' },
      { time: 77, text: '终是空 是空' },
      { time: 82, text: '' },
      { time: 86, text: '数不完见证许愿的繁星' },
      { time: 90, text: '没灵验谁来安慰坏心情' },
      { time: 94, text: '十字路口闪烁不停的信号灯' },
      { time: 98, text: '有个人 显然心事重重' },
      { time: 102, text: '三个字 只能说给自己听' },
      { time: 106, text: '仰着头不要让眼泪失控' },
      { time: 111, text: '哪里有可以峰回路转的宿命' },
      { time: 116, text: '我不想听' },
      { time: 121, text: '' },
      { time: 124, text: '我吹过你吹过的晚风' },
      { time: 128, text: '那我们算不算 相拥' },
      { time: 132, text: '可如梦初醒般的两手空空' },
      { time: 136, text: '心也空' },
      { time: 140, text: '我吹过你吹过的晚风' },
      { time: 144, text: '是否看过同样 风景' },
      { time: 148, text: '像扰乱时差留在错位时空' },
      { time: 153, text: '终是空 是空' },
      { time: 158, text: '' },
      { time: 162, text: '我吹过你吹过的晚风' },
      { time: 166, text: '空气里弥漫着 心痛' },
      { time: 171, text: '可我们 最后 在这错位时空' },
      { time: 177, text: '终成空' },
      { time: 181, text: '我吹过你吹过的晚风' },
      { time: 185, text: '空气里弥漫着 心痛' },
      { time: 190, text: '可我们 最后 在这错位时空' },
      { time: 196, text: '终成空 成空' }
    ]
  },
  {
    id: 5,
    name: '起风了',
    artist: '买辣椒也用券',
    album: '起风了',
    duration: 313,
    coverUrl: 'https://images.unsplash.com/photo-1464938050520-ef2270bb8ce8?w=440&h=440&fit=crop',
    bgUrl: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=600&h=800&fit=crop',
    overlayColor: 'rgba(20,55,45,0.45)',
    lyrics: [
      { time: 0, text: '『 起风了 — 买辣椒也用券 』' },
      { time: 4, text: '作词：米果 / 原曲：高橋優' },
      { time: 8, text: '' },
      { time: 12, text: '这一路上走走停停' },
      { time: 16, text: '顺着少年漂流的痕迹' },
      { time: 20, text: '迈出车站的前一刻' },
      { time: 24, text: '竟有些犹豫' },
      { time: 28, text: '不禁笑这近乡情怯' },
      { time: 32, text: '仍无可避免' },
      { time: 36, text: '而长野的天' },
      { time: 40, text: '依旧那么暖' },
      { time: 44, text: '风吹起了从前' },
      { time: 49, text: '' },
      { time: 52, text: '从前初识这世间' },
      { time: 56, text: '万般流连' },
      { time: 60, text: '看着天边似在眼前' },
      { time: 65, text: '也甘愿赴汤蹈火去走它一遍' },
      { time: 70, text: '如今走过这世间' },
      { time: 74, text: '万般流连' },
      { time: 78, text: '翻过岁月不同侧脸' },
      { time: 83, text: '措不及防闯入你的笑颜' },
      { time: 89, text: '' },
      { time: 93, text: '我曾难自拔于世界之大' },
      { time: 98, text: '也沉溺于其中梦话' },
      { time: 103, text: '不得真假 不做挣扎 不惧笑话' },
      { time: 108, text: '我曾将青春翻涌成她' },
      { time: 113, text: '也曾指尖弹出盛夏' },
      { time: 118, text: '心之所动 且就随缘去吧' },
      { time: 124, text: '逆着光行走 任风吹雨打' },
      { time: 130, text: '' },
      { time: 134, text: '短短的路走走停停' },
      { time: 138, text: '也有了几分的距离' },
      { time: 142, text: '不知抚摸的是故事 还是段心情' },
      { time: 148, text: '也许期待的不过是 与时间为敌' },
      { time: 154, text: '再次看到你' },
      { time: 158, text: '微凉晨光里' },
      { time: 162, text: '笑得很甜蜜' },
      { time: 167, text: '' },
      { time: 171, text: '从前初识这世间' },
      { time: 175, text: '万般流连' },
      { time: 179, text: '看着天边似在眼前' },
      { time: 184, text: '也甘愿赴汤蹈火去走它一遍' },
      { time: 189, text: '如今走过这世间' },
      { time: 193, text: '万般流连' },
      { time: 197, text: '翻过岁月不同侧脸' },
      { time: 202, text: '措不及防闯入你的笑颜' },
      { time: 208, text: '' },
      { time: 212, text: '我曾难自拔于世界之大' },
      { time: 217, text: '也沉溺于其中梦话' },
      { time: 222, text: '不得真假 不做挣扎 不惧笑话' },
      { time: 227, text: '我曾将青春翻涌成她' },
      { time: 232, text: '也曾指尖弹出盛夏' },
      { time: 237, text: '心之所动 且就随缘去吧' },
      { time: 244, text: '' },
      { time: 248, text: '晚风吹起你鬓间的白发' },
      { time: 253, text: '抚平回忆留下的疤' },
      { time: 258, text: '你的眼中 明暗交杂 一笑生花' },
      { time: 264, text: '暮色遮住你蹒跚的步伐' },
      { time: 269, text: '走进床头藏起的画' },
      { time: 274, text: '画中的你 低着头说话' },
      { time: 280, text: '' },
      { time: 284, text: '我仍感叹于世界之大' },
      { time: 289, text: '也沉醉于儿时情话' },
      { time: 294, text: '不剩真假 不做挣扎 无谓笑话' },
      { time: 299, text: '我终将青春还给了她' },
      { time: 304, text: '连同指尖弹出的盛夏' },
      { time: 309, text: '心之所动 就随风去了' },
      { time: 314, text: '以爱之名 你还愿意吗' }
    ]
  }
];

// 播放页 - 歌词（保留向后兼容）

// 发现页 — 快捷分类入口
export const discoverQuickEntries = [
  { id: 1, name: '排行榜', icon: 'trophy', bg: '#fef0f0' },
  { id: 2, name: '歌手', icon: 'mic-2', bg: '#f0f4fe' },
  { id: 3, name: '曲风', icon: 'music', bg: '#fef8ee' },
  { id: 4, name: '新歌新碟', icon: 'disc-album', bg: '#f0faf5' },
  { id: 5, name: '听书', icon: 'book-open', bg: '#f5f0fe' }
];

// 发现页 — 频道卡片（2列瀑布流，16张真实Unsplash图片）
export const discoverChannels = [
  {
    id: 1,
    title: '漫游',
    desc: '音乐宇宙漫游指南',
    coverUrl: 'https://images.unsplash.com/photo-1464802686167-b939a6910659?w=400&h=300&fit=crop',
    badge: ''
  },
  {
    id: 2,
    title: '歌单广场',
    desc: '发现宝藏歌单合集',
    coverUrl: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=300&fit=crop',
    badge: ''
  },
  {
    id: 3,
    title: '情歌',
    desc: '最动人的爱情旋律',
    coverUrl: 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?w=400&h=300&fit=crop',
    badge: ''
  },
  {
    id: 4,
    title: '华语',
    desc: '汇聚华语热门好歌',
    coverUrl: 'https://images.unsplash.com/photo-1504898770365-14faca6a7320?w=400&h=300&fit=crop',
    badge: ''
  },
  {
    id: 5,
    title: '说唱',
    desc: '节奏与韵脚的力量',
    coverUrl: 'https://images.unsplash.com/photo-1487180144351-b8472da7d491?w=400&h=300&fit=crop',
    badge: ''
  },
  {
    id: 6,
    title: '热歌榜',
    desc: '最新最热的歌单一网打尽',
    coverUrl: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400&h=300&fit=crop',
    badge: ''
  },
  {
    id: 7,
    title: '新歌推荐',
    desc: '抢先听本周新歌',
    coverUrl: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=400&h=300&fit=crop',
    badge: ''
  },
  {
    id: 8,
    title: '电音',
    desc: '全方位电子音乐盛宴',
    coverUrl: 'https://images.unsplash.com/photo-1571330735066-03aaa9429d89?w=400&h=300&fit=crop',
    badge: ''
  },
  {
    id: 9,
    title: '摇滚',
    desc: '摇滚精神永不熄灭',
    coverUrl: 'https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?w=400&h=300&fit=crop',
    badge: ''
  },
  {
    id: 10,
    title: '民谣',
    desc: '温暖人心的民谣故事',
    coverUrl: 'https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=400&h=300&fit=crop',
    badge: ''
  },
  {
    id: 11,
    title: '古风',
    desc: '走进古风音乐的意境',
    coverUrl: 'https://images.unsplash.com/photo-1533575770077-052fa2c609fc?w=400&h=300&fit=crop',
    badge: ''
  },
  {
    id: 12,
    title: '轻音乐',
    desc: '宁静治愈的纯音乐',
    coverUrl: 'https://images.unsplash.com/photo-1507838153414-b4b713384a76?w=400&h=300&fit=crop',
    badge: ''
  },
  {
    id: 13,
    title: 'R&B',
    desc: '律动迷人的R&B世界',
    coverUrl: 'https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?w=400&h=300&fit=crop',
    badge: ''
  },
  {
    id: 14,
    title: '欧美',
    desc: '精选欧美热门金曲',
    coverUrl: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=400&h=300&fit=crop',
    badge: ''
  },
  {
    id: 15,
    title: '日语',
    desc: '日系流行音乐精选',
    coverUrl: 'https://images.unsplash.com/photo-1492571350019-22de08371fd3?w=400&h=300&fit=crop',
    badge: ''
  },
  {
    id: 16,
    title: '韩语',
    desc: 'K-pop韩语热门歌曲',
    coverUrl: 'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=400&h=300&fit=crop',
    badge: ''
  }
];

// 笔记页 — 瀑布流数据（小红书风格）
export const notesList = [
  {
    id: 1,
    title: '🎵 今日推荐 | 那些单曲循环的宝藏歌曲',
    imageUrl: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=500&h=700&fit=crop',
    avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop&crop=face',
    author: '音乐小达人',
    likes: 2340
  },
  {
    id: 2,
    title: '耳机里的秘密 🎧 小众民谣推荐',
    imageUrl: 'https://images.unsplash.com/photo-1507838153414-b4b713384a76?w=500&h=500&fit=crop',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face',
    author: '民谣故事馆',
    likes: 1890
  },
  {
    id: 3,
    title: '学习必备轻音乐合集 📚',
    imageUrl: 'https://images.unsplash.com/photo-1507838153414-b4b713384a76?w=500&h=650&fit=crop',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80&h=80&fit=crop&crop=face',
    author: '自习室歌单',
    likes: 5600
  },
  {
    id: 4,
    title: '这十首说唱太上头了！🔥',
    imageUrl: 'https://images.unsplash.com/photo-1487180144351-b8472da7d491?w=500&h=600&fit=crop',
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&h=80&fit=crop&crop=face',
    author: '嘻哈公园',
    likes: 3210
  },
  {
    id: 5,
    title: '周杰伦老歌回顾，每一首都是青春',
    imageUrl: 'https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?w=500&h=750&fit=crop',
    avatarUrl: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop&crop=face',
    author: 'Jay迷俱乐部',
    likes: 8900
  },
  {
    id: 6,
    title: '深夜emo必听歌单 🌙',
    imageUrl: 'https://images.unsplash.com/photo-1504898770365-14faca6a7320?w=500&h=520&fit=crop',
    avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=80&h=80&fit=crop&crop=face',
    author: '深夜电台',
    likes: 4320
  },
  {
    id: 7,
    title: 'K-pop女团回归新歌速递 💃',
    imageUrl: 'https://images.unsplash.com/photo-1571330735066-03aaa9429d89?w=500&h=680&fit=crop',
    avatarUrl: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=80&h=80&fit=crop&crop=face',
    author: '韩流音乐',
    likes: 6780
  },
  {
    id: 8,
    title: '摇滚不止是音乐，是一种态度 🤘',
    imageUrl: 'https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?w=500&h=580&fit=crop',
    avatarUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop&crop=face',
    author: '摇滚青年',
    likes: 1560
  },
  {
    id: 9,
    title: '清晨第一首歌，唤醒你的耳朵 ☀️',
    imageUrl: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=500&h=640&fit=crop',
    avatarUrl: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=80&h=80&fit=crop&crop=face',
    author: '早安音乐',
    likes: 2890
  },
  {
    id: 10,
    title: '车载必备｜长途驾驶最佳歌单 🚗',
    imageUrl: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=500&h=720&fit=crop',
    avatarUrl: 'https://images.unsplash.com/photo-1463453091185-61582044d556?w=80&h=80&fit=crop&crop=face',
    author: '公路歌单',
    likes: 4100
  }
];

// 播放页 — 当前播放列表
export const nowPlayingList = [
  { id: 1, name: '晴天', artist: '周杰伦', coverUrl: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=120&h=120&fit=crop' },
  { id: 2, name: '平行线', artist: '郑润泽', coverUrl: 'https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?w=120&h=120&fit=crop' },
  { id: 3, name: '我不难过', artist: '孙燕姿', coverUrl: 'https://images.unsplash.com/photo-1504898770365-14faca6a7320?w=120&h=120&fit=crop' },
  { id: 4, name: '阴天', artist: '莫文蔚', coverUrl: 'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=120&h=120&fit=crop' }
];

// ===== 首页模块数据 =====

// 模块1 — 根据你喜爱的歌曲推荐（Stitches / 冷空气 / 没曾想 / 这么久没见）
export const recommendedForYou = [
  {
    id: 201,
    name: 'Stitches',
    artist: 'Shawn Mendes',
    album: 'Handwritten',
    coverUrl: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=200&h=200&fit=crop',
    tags: ['红心'],
    quality: 'SQ',
    isVip: false
  },
  {
    id: 202,
    name: '冷空气',
    artist: '陈奕迅',
    album: '？',
    coverUrl: 'https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?w=200&h=200&fit=crop',
    tags: ['悲伤联盟'],
    quality: '',
    isVip: false
  },
  {
    id: 203,
    name: '没曾想',
    artist: '张碧晨',
    album: '没曾想',
    coverUrl: 'https://images.unsplash.com/photo-1507838153414-b4b713384a76?w=200&h=200&fit=crop',
    tags: ['昨日十万播放'],
    quality: 'SQ',
    isVip: false
  },
  {
    id: 204,
    name: '这么久没见',
    artist: '薛之谦',
    album: '尘',
    coverUrl: 'https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=200&h=200&fit=crop',
    tags: ['红心'],
    quality: 'SQ',
    isVip: true
  }
];

// 模块2 — 推荐歌单（简约设计，无播放量标签）
export const curatedPlaylists = [
  {
    id: 701,
    name: '华语精选',
    coverUrl: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=300&h=300&fit=crop'
  },
  {
    id: 702,
    name: '电音潮流',
    coverUrl: 'https://images.unsplash.com/photo-1571330735066-03aaa9429d89?w=300&h=300&fit=crop'
  },
  {
    id: 703,
    name: '轻音乐疗愈',
    coverUrl: 'https://images.unsplash.com/photo-1507838153414-b4b713384a76?w=300&h=300&fit=crop'
  },
  {
    id: 704,
    name: '摇滚力量',
    coverUrl: 'https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?w=300&h=300&fit=crop'
  },
  {
    id: 705,
    name: '民谣在路上',
    coverUrl: 'https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=300&h=300&fit=crop'
  },
  {
    id: 706,
    name: '说唱新时代',
    coverUrl: 'https://images.unsplash.com/photo-1487180144351-b8472da7d491?w=300&h=300&fit=crop'
  }
];

// 模块3 — 你订阅的播客更新了
export const subscribedPodcasts = [
  {
    id: 801,
    title: '故事FM',
    subtitle: '在这里，用你的声音，讲述你的故事',
    coverUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face',
    tag: '粉丝应援',
    updateDate: '今天更新'
  },
  {
    id: 802,
    title: '八分',
    subtitle: '梁文道的独家文化评论',
    coverUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face',
    tag: '粉丝应援',
    updateDate: '昨天更新'
  },
  {
    id: 803,
    title: '大内密谈',
    subtitle: '独立音乐与青年文化杂谈',
    coverUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&h=200&fit=crop&crop=face',
    tag: '粉丝应援',
    updateDate: '2天前'
  }
];

// 模块4 — 从你喜欢的音乐听播客
export const podcastFromMusic = [
  {
    id: 901,
    title: '周杰伦：从《Jay》到《最伟大的作品》',
    subtitle: '深度解析周杰伦音乐历程',
    songCount: 26,
    coverUrl: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=300&h=300&fit=crop'
  },
  {
    id: 902,
    title: '独立音乐人访谈录',
    subtitle: '带你了解独立音乐背后的故事',
    songCount: 18,
    coverUrl: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=300&h=300&fit=crop'
  },
  {
    id: 903,
    title: '民谣在路上：城市与远方的歌',
    subtitle: '那些唱进心里的民谣故事',
    songCount: 32,
    coverUrl: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop'
  }
];

// ===== 首页新增模块 =====

// 心动模式 — 基于你红心歌曲生成的专属歌单
export const heartModePlaylists = [
  {
    id: 2001,
    name: '心动模式 · 周杰伦',
    desc: '根据你喜欢的周杰伦歌曲推荐',
    coverUrl: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=300&h=300&fit=crop',
    icon: 'heart'
  },
  {
    id: 2002,
    name: '心动模式 · 陈奕迅',
    desc: '从孤勇者出发的私藏推荐',
    coverUrl: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop',
    icon: 'heart'
  },
  {
    id: 2003,
    name: '心动模式 · 孙燕姿',
    desc: '冷门好歌与经典交织',
    coverUrl: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=300&h=300&fit=crop',
    icon: 'heart'
  },
  {
    id: 2004,
    name: '心动模式 · 华语经典',
    desc: '重温那些年的心动旋律',
    coverUrl: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=300&h=300&fit=crop',
    icon: 'heart'
  },
  {
    id: 2005,
    name: '心动模式 · 民谣特辑',
    desc: '安静治愈的私房民谣',
    coverUrl: 'https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=300&h=300&fit=crop',
    icon: 'heart'
  }
];

// 漫游 — 音乐探索主题卡片
export const roamCards = [
  {
    id: 3001,
    title: '沉浸式听歌',
    desc: '按心情随机漫步',
    coverUrl: 'https://images.unsplash.com/photo-1507838153414-b4b713384a76?w=400&h=300&fit=crop',
    tag: '心情'
  },
  {
    id: 3002,
    title: '风格探索',
    desc: '发现你的音乐光谱',
    coverUrl: 'https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?w=400&h=300&fit=crop',
    tag: '曲风'
  },
  {
    id: 3003,
    title: '年代漫游',
    desc: '穿越时光的声音',
    coverUrl: 'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=400&h=300&fit=crop',
    tag: '年代'
  },
  {
    id: 3004,
    title: '地域漫游',
    desc: '从华语到世界的旋律',
    coverUrl: 'https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?w=400&h=300&fit=crop',
    tag: '地域'
  }
];

// 每日播客 — 今日推荐播客节目
export const dailyPodcasts = [
  {
    id: 4001,
    title: '为什么周杰伦的歌百听不厌？',
    podcast: '音乐解码',
    duration: '32:18',
    coverUrl: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=200&h=200&fit=crop',
    tag: '今日精选'
  },
  {
    id: 4002,
    title: '独立音乐人的生存现状',
    podcast: '小声喧哗',
    duration: '45:06',
    coverUrl: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=200&h=200&fit=crop',
    tag: '深度'
  },
  {
    id: 4003,
    title: '从民谣到摇滚：中国独立音乐简史',
    podcast: '文化土豆',
    duration: '58:22',
    coverUrl: 'https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?w=200&h=200&fit=crop',
    tag: '历史'
  }
];

// ===== 支持新增页面的共享数据 =====

// 卡片详情
export const cardDetailData = {
  id: 1,
  title: '每日推荐',
  date: '12/06',
  desc: '根据你的口味为你精心推荐每日专属好歌',
  coverUrl: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=600&h=400&fit=crop',
  songs: [
    { id: 1, name: '晴天', artist: '周杰伦', album: '叶惠美' },
    { id: 2, name: '平行线', artist: '郑润泽', album: '平行线' },
    { id: 3, name: '我不难过', artist: '孙燕姿', album: '未完成' },
    { id: 4, name: '阴天', artist: '莫文蔚', album: '你可以' },
    { id: 5, name: '夜曲', artist: '周杰伦', album: '十一月的萧邦' }
  ]
};

// 直播分类与数据
export const liveCategories = [
  { id: 1, name: '推荐' },
  { id: 2, name: '唱歌' },
  { id: 3, name: '聊天' },
  { id: 4, name: '乐器' },
  { id: 5, name: 'DJ' }
];

export const liveData = [
  {
    id: 1,
    title: '今晚一起听周杰伦',
    host: '音乐达人小明',
    viewers: 12580,
    coverUrl: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=300&fit=crop',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face',
    category: '唱歌'
  },
  {
    id: 2,
    title: '民谣吉他弹唱',
    host: '流浪歌手小芳',
    viewers: 8930,
    coverUrl: 'https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=400&h=300&fit=crop',
    avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop&crop=face',
    category: '乐器'
  },
  {
    id: 3,
    title: '深夜电台情感故事',
    host: '温暖主播阿瑶',
    viewers: 15600,
    coverUrl: 'https://images.unsplash.com/photo-1504898770365-14faca6a7320?w=400&h=300&fit=crop',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80&h=80&fit=crop&crop=face',
    category: '聊天'
  },
  {
    id: 4,
    title: '电音打碟现场',
    host: 'DJ Alex',
    viewers: 22100,
    coverUrl: 'https://images.unsplash.com/photo-1571330735066-03aaa9429d89?w=400&h=300&fit=crop',
    avatarUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop&crop=face',
    category: 'DJ'
  }
];

// 热门歌单 & 新歌单 & 收藏歌单
export const hotPlaylists = [
  { id: 301, name: '热歌榜TOP100', coverUrl: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=200&h=200&fit=crop', count: 100 },
  { id: 302, name: '说唱新势力', coverUrl: 'https://images.unsplash.com/photo-1487180144351-b8472da7d491?w=200&h=200&fit=crop', count: 44 },
  { id: 303, name: '情歌精选', coverUrl: 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?w=200&h=200&fit=crop', count: 60 }
];

export const newPlaylists = [
  { id: 401, name: '本周新歌速递', coverUrl: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=200&h=200&fit=crop', count: 30 },
  { id: 402, name: '新碟上架', coverUrl: 'https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?w=200&h=200&fit=crop', count: 25 }
];

export const favoritePlaylists = [
  { id: 501, name: '我喜欢的音乐', coverUrl: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=200&h=200&fit=crop', count: 86 },
  { id: 502, name: '睡前轻音乐', coverUrl: 'https://images.unsplash.com/photo-1507838153414-b4b713384a76?w=200&h=200&fit=crop', count: 23 }
];

// 排行榜详情数据
export const rankData = {
  id: 1,
  name: '热歌榜',
  coverBg: '#ec4141',
  updateTime: '刚刚更新',
  coverUrl: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop',
  songs: [
    { id: 1, name: '晴天', artist: '周杰伦', album: '叶惠美', duration: '04:29' },
    { id: 2, name: '孤勇者', artist: '陈奕迅', album: '孤勇者', duration: '04:17' },
    { id: 3, name: '起风了', artist: '买辣椒也用券', album: '起风了', duration: '05:13' },
    { id: 4, name: '错位时空', artist: '艾辰', album: '错位时空', duration: '03:23' },
    { id: 5, name: '夜曲', artist: '周杰伦', album: '十一月的萧邦', duration: '03:51' },
    { id: 6, name: '稻香', artist: '周杰伦', album: '魔杰座', duration: '03:43' },
    { id: 7, name: '告白气球', artist: '周杰伦', album: '周杰伦的床边故事', duration: '03:35' },
    { id: 8, name: '年少有为', artist: '李荣浩', album: '耳朵', duration: '04:39' },
    { id: 9, name: '光年之外', artist: '邓紫棋', album: '光年之外', duration: '03:56' },
    { id: 10, name: '素颜', artist: '许嵩 / 何曼婷', album: '素颜', duration: '04:08' }
  ]
};

// 心动频道数据
export const heartChannelData = {
  banner: {
    title: '24 Hours',
    desc: 'Anthony Russo',
    coverUrl: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=200&h=200&fit=crop',
    bgColor: '#000000'
  },
  sections: [
    {
      id: 'heart-playlists',
      title: '心动歌单',
      playlists: [
        { id: 1, name: '心动模式 · 周杰伦', coverUrl: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=200&h=200&fit=crop', songCount: 32 },
        { id: 2, name: '心动模式 · 陈奕迅', coverUrl: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=200&h=200&fit=crop', songCount: 28 },
        { id: 3, name: '心动模式 · 孙燕姿', coverUrl: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=200&h=200&fit=crop', songCount: 24 },
        { id: 4, name: '心动模式 · 华语经典', coverUrl: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=200&h=200&fit=crop', songCount: 40 }
      ]
    },
    {
      id: 'heart-songs',
      title: '为你心动',
      songs: [
        { id: 1, name: '晴天', artist: '周杰伦', coverUrl: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=120&h=120&fit=crop' },
        { id: 2, name: '起风了', artist: '买辣椒也用券', coverUrl: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=120&h=120&fit=crop' },
        { id: 3, name: '孤勇者', artist: '陈奕迅', coverUrl: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=120&h=120&fit=crop' },
        { id: 4, name: '夜曲', artist: '周杰伦', coverUrl: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=120&h=120&fit=crop' }
      ]
    }
  ]
};

// 音乐频道数据
export const musicChannelData = {
  banners: [
    {
      id: 1,
      title: '鳥 - Raven',
      artist: '米津玄師',
      tag: '最新单曲',
      badge: '新歌首发',
      coverUrl: '/static/images/danqu.jpg',
      bgColor: '#2196f3'
    },
    {
      id: 2,
      title: 'Heat Waves',
      artist: 'Glass Animals',
      tag: '热曲推荐',
      badge: '',
      coverUrl: '/static/images/danqu1.jpg',
      bgColor: '#e91e63'
    },
    {
      id: 3,
      title: '晴天',
      artist: '周杰伦',
      tag: '经典老歌',
      badge: '',
      coverUrl: '/static/images/danqu2.jpg',
      bgColor: '#ff9800'
    }
  ],
  categories: [
    { id: 1, name: '排行榜', icon: 'trophy', color: '#ec4141', filled: false },
    { id: 2, name: '歌单', icon: 'music-note', color: '#2196f3', filled: false },
    { id: 3, name: '情歌', icon: 'heart-love', color: '#e91e63', filled: true },
    { id: 4, name: '欧美', icon: 'en-text', color: '#607d8b', filled: false },
    { id: 5, name: '原创', icon: 'refresh-cw', color: '#4caf50', filled: false },
    { id: 6, name: 'VIP', icon: 'vip-badge', color: '#ffd700', filled: true },
    { id: 7, name: '出行', icon: 'car', color: '#9c27b0', filled: false },
    { id: 8, name: '说唱', icon: 'rich-tag', color: '#795548', filled: true }
  ],
  sections: [
    {
      id: 'curated-playlists',
      title: '甄选歌单',
      playlists: [
        { id: 1, name: '新生代|不能错过的欧美新人', coverUrl: '/static/images/gedan.jpg', playCount: '1905' },
        { id: 2, name: 'Electro Pop | 怦然心动的浪漫旋律', coverUrl: '/static/images/gedan1.jpg', playCount: '7.8万' },
        { id: 3, name: '腹肌塑造指南元气满满的动感...', coverUrl: '/static/images/gedan2.jpg', playCount: '13.9万' },
        { id: 4, name: '欧美流行精选', coverUrl: '/static/images/gedan3.jpg', playCount: '25万' }
      ]
    },
    {
      id: 'new-albums',
      title: '新歌新碟',
      albums: [
        { id: 1001, name: 'Crazy Love', artist: '王以太/艾热', coverUrl: '/static/images/xinge.jpg' },
        { id: 1002, name: 'Tell Me Why', artist: '周渝民', coverUrl: '/static/images/xinge1.jpg' },
        { id: 1003, name: '浮尘几章', artist: '任素汐', coverUrl: '/static/images/xinge2.jpg' },
        { id: 1004, name: '阴天', artist: 'en', coverUrl: '/static/images/xinge3.jpg' }
      ]
    }
  ]
};

// 播客频道数据
export const podcastChannelData = {
  recommended: [
    { id: 1, name: '跟随音乐', tag: '收听更新', desc: '旅途聆听有趣灵魂', coverUrl: '/static/images/2.jpg' },
    { id: 2, name: '思绪洪流', tag: '宝藏歌单', desc: '（非助眠向）', coverUrl: '/static/images/3.jpg' },
    { id: 3, name: '一首歌一个故事', tag: '宝藏歌单', desc: '', coverUrl: '/static/images/4.jpg' },
    { id: 4, name: '音乐听我的', tag: '音乐故事', desc: '', coverUrl: '/static/images/5.jpg' },
    { id: 5, name: '优质【FUNK「2.0」...', tag: '宝藏歌单', desc: '', coverUrl: '/static/images/6.jpg' },
    { id: 6, name: '听一张CD，讲一段故事', tag: '音乐故事', desc: '', coverUrl: '/static/images/7.jpg' }
  ]
};

// 听书频道数据
export const audiobookChannelData = {
  rankBooks: [
    { id: 1, title: '人生哲理枕边书', desc: '碎片时间，拿来听听', score: '', category: '成长励志', plays: '36166次播放', coverUrl: '/static/images/8.jpg' },
    { id: 2, title: '自控力', desc: '斯坦福大学广受欢迎的心理学课程', score: '9.3', category: '成长励志', plays: '24万次播放', coverUrl: '/static/images/9.jpg' },
    { id: 3, title: '撒哈拉的眼泪：三毛传', desc: '奇女子的流离和繁华落尽的人世沧桑', score: '8.9', category: '人物传记', plays: '10万次播放', coverUrl: '/static/images/10.jpg' }
  ],
  newbieBooks: [
    { id: 1, title: '蛤蟆先生去看心理医生', desc: '心理学启蒙，畅销500万册纸书', score: '9.2', category: '畅销书', plays: '81万次播放', tag: '限免', coverUrl: '/static/images/0.jpg' },
    { id: 2, title: '且听风吟 | 村上春树成名作 | c...', desc: '村上春树成名处女作，发行量逾百万册', score: '9.4', category: '畅销书', plays: '58万次播放', tag: '', coverUrl: '/static/images/01.jpg' },
    { id: 3, title: '跟《黄帝内经》学养生', desc: '不生病的养生智慧', score: '9.0', category: '生活百科', plays: '30万次播放', tag: '', coverUrl: '/static/images/02.jpg' }
  ]
};

// 午夜飞行频道数据
export const midnightChannelData = {
  banner: {
    title: '午夜飞行',
    desc: '深夜陪伴',
    coverUrl: 'https://images.unsplash.com/photo-1504898770365-14faca6a7320?w=400&h=200&fit=crop',
    bgColor: '#1a237e'
  },
  sections: [
    {
      id: 'night-playlists',
      title: '深夜歌单',
      playlists: [
        { id: 1, name: '深夜emo', coverUrl: 'https://images.unsplash.com/photo-1504898770365-14faca6a7320?w=150&h=150&fit=crop', songCount: 28 },
        { id: 2, name: '失眠治愈', coverUrl: 'https://images.unsplash.com/photo-1507838153414-b4b713384a76?w=150&h=150&fit=crop', songCount: 35 },
        { id: 3, name: '睡前轻音乐', coverUrl: 'https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=150&h=150&fit=crop', songCount: 42 },
        { id: 4, name: '深夜电台', coverUrl: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=150&h=150&fit=crop', songCount: 25 }
      ]
    },
    {
      id: 'night-podcasts',
      title: '睡前播客',
      podcasts: [
        { id: 1, title: '深夜故事集', host: '温暖主播', duration: '45:00', coverUrl: 'https://images.unsplash.com/photo-1504898770365-14faca6a7320?w=120&h=120&fit=crop' },
        { id: 2, title: '助眠白噪音', host: '自然之声', duration: '60:00', coverUrl: 'https://images.unsplash.com/photo-1507838153414-b4b713384a76?w=120&h=120&fit=crop' },
        { id: 3, title: '晚安电台', host: '晚安主播', duration: '30:00', coverUrl: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=120&h=120&fit=crop' }
      ]
    }
  ]
};
