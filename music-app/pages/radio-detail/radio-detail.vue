<template>
  <view class="page">
    <view class="header" :style="{ paddingTop: statusBarHeight + 'px' }">
      <view class="header-content">
        <view class="back-btn" @click="goBack">
          <text class="back-icon">‹</text>
        </view>
        <text class="header-title">电台详情</text>
        <view class="header-actions">
          <text class="action-icon">⋯</text>
        </view>
      </view>
    </view>

    <scroll-view class="content" scroll-y :style="{ height: scrollHeight + 'px' }">
      <view class="cover-section">
        <image class="cover-bg" :src="radio.coverUrl" mode="aspectFill" />
        <view class="cover-overlay"></view>
        <view class="cover-content">
          <image class="cover-image" :src="radio.coverUrl" mode="aspectFill" />
          <text class="radio-title">{{ radio.name }}</text>
          <text class="radio-desc">{{ radio.desc }}</text>
          <view class="radio-tags">
            <text v-for="tag in radio.tags" :key="tag" class="tag">{{ tag }}</text>
          </view>
          <view class="radio-stats">
            <text class="stat-item">{{ radio.subscribers }} 订阅</text>
            <text class="stat-item">{{ radio.playCount }} 播放</text>
          </view>
        </view>
      </view>

      <view class="play-section">
        <view class="play-btn" @click="playRadio">
          <text class="play-icon">▶</text>
          <text class="play-text">播放</text>
        </view>
        <view class="subscribe-btn" @click="toggleSubscribe">
          <text class="subscribe-icon">{{ isSubscribed ? '✓' : '+' }}</text>
          <text class="subscribe-text">{{ isSubscribed ? '已订阅' : '订阅' }}</text>
        </view>
      </view>

      <view class="section">
        <view class="section-header">
          <text class="section-title">最新节目</text>
          <text class="section-more">查看全部 ›</text>
        </view>
        <view class="program-list">
          <view v-for="(program, index) in programs" :key="program.id" class="program-item" @click="playProgram(program)">
            <view class="program-index">{{ index + 1 }}</view>
            <view class="program-info">
              <text class="program-title">{{ program.title }}</text>
              <text class="program-duration">{{ program.duration }}</text>
            </view>
            <view class="program-play">
              <text class="play-icon-small">▶</text>
            </view>
          </view>
        </view>
      </view>

      <view class="section">
        <view class="section-header">
          <text class="section-title">简介</text>
        </view>
        <view class="intro-content">
          <text class="intro-text">{{ radio.intro }}</text>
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
      isSubscribed: false,
      radio: {
        id: 1,
        name: '深夜电台',
        desc: '夜深了，来听一首温柔的歌',
        tags: ['治愈', '深夜'],
        coverUrl: 'https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=400&h=400&fit=crop',
        subscribers: '12.5万',
        playCount: '320万',
        intro: '在寂静的夜晚，让音乐陪伴你度过每一个难眠的时刻。这里有最温柔的旋律，最治愈的歌声，让你在深夜中找到心灵的慰藉。每晚10点，与你不见不散。'
      },
      programs: [
        { id: 1, title: '第128期：月光下的思念', duration: '32:15' },
        { id: 2, title: '第127期：深夜咖啡馆', duration: '28:42' },
        { id: 3, title: '第126期：星空下的告白', duration: '35:08' },
        { id: 4, title: '第125期：雨夜的回忆', duration: '29:33' },
        { id: 5, title: '第124期：晚安，陌生人', duration: '31:20' }
      ]
    };
  },
  onLoad(options) {
    const sys = uni.getSystemInfoSync();
    this.statusBarHeight = sys.statusBarHeight || 20;
    this.scrollHeight = sys.windowHeight - 44 - this.statusBarHeight;
    
    if (options && options.id) {
      this.loadRadioDetail(options.id);
    }
  },
  methods: {
    goBack() {
      uni.navigateBack();
    },
    loadRadioDetail(id) {
      const radioData = [
        {
          id: 1,
          name: '深夜电台',
          desc: '夜深了，来听一首温柔的歌',
          tags: ['治愈', '深夜'],
          coverUrl: 'https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=400&h=400&fit=crop',
          subscribers: '12.5万',
          playCount: '320万',
          intro: '在寂静的夜晚，让音乐陪伴你度过每一个难眠的时刻。这里有最温柔的旋律，最治愈的歌声，让你在深夜中找到心灵的慰藉。每晚10点，与你不见不散。',
          programs: [
            { id: 101, title: '月光下的思念', duration: '32:15', desc: '今夜月色很美，思念如潮水般涌来' },
            { id: 102, title: '深夜咖啡馆', duration: '28:42', desc: '想象在深夜的咖啡馆里，听一首老歌' },
            { id: 103, title: '星空下的告白', duration: '35:08', desc: '对着星空说出心里的话' },
            { id: 104, title: '雨夜的回忆', duration: '29:33', desc: '窗外下雨了，想起了那年的夏天' },
            { id: 105, title: '晚安，陌生人', duration: '31:20', desc: '晚安，愿你有个好梦' }
          ]
        },
        {
          id: 2,
          name: '民谣与诗',
          desc: '用民谣讲述生活的故事',
          tags: ['民谣', '故事'],
          coverUrl: 'https://images.unsplash.com/photo-1507838153414-b4b713384a76?w=400&h=400&fit=crop',
          subscribers: '8.3万',
          playCount: '210万',
          intro: '民谣是生活的诗，每一首歌都讲述着一个动人的故事。在这里，我们用吉他和歌声，带你走进那些平凡而又温暖的生活瞬间。',
          programs: [
            { id: 201, title: '南方的冬天', duration: '26:18', desc: '南方的冬天没有雪，却有温暖的阳光' },
            { id: 202, title: '那年的情书', duration: '30:45', desc: '翻开泛黄的信纸，回忆涌上心头' },
            { id: 203, title: '乡间小路', duration: '24:32', desc: '走在乡间的小路上，听虫鸣鸟叫' },
            { id: 204, title: '远方的信', duration: '28:15', desc: '收到一封来自远方的信，字里行间都是思念' },
            { id: 205, title: '岁月如歌', duration: '32:00', desc: '岁月匆匆，歌声依旧' }
          ]
        },
        {
          id: 3,
          name: '古典音乐之旅',
          desc: '穿越时空的经典旋律',
          tags: ['古典', '高雅'],
          coverUrl: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=400&h=400&fit=crop',
          subscribers: '6.7万',
          playCount: '156万',
          intro: '从巴赫到贝多芬，从莫扎特到肖邦，让我们一起穿越时空，聆听那些流传百年的经典旋律，感受古典音乐的永恒魅力。',
          programs: [
            { id: 301, title: '贝多芬月光奏鸣曲', duration: '35:20', desc: '月光如水，琴声如诉' },
            { id: 302, title: '莫扎特第40交响曲', duration: '28:45', desc: '感受古典主义的辉煌' },
            { id: 303, title: '肖邦夜曲精选', duration: '32:10', desc: '夜的钢琴曲，浪漫至极' },
            { id: 304, title: '巴赫G弦上的咏叹调', duration: '26:30', desc: '极简中的极致美' },
            { id: 305, title: '维瓦尔第四季', duration: '42:15', desc: '春夏秋冬，音乐如画' }
          ]
        },
        {
          id: 4,
          name: '早安音乐',
          desc: '每天早上用音乐唤醒你',
          tags: ['清晨', '正能量'],
          coverUrl: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=400&h=400&fit=crop',
          subscribers: '15.2万',
          playCount: '420万',
          intro: '每天清晨，用最美好的音乐唤醒你的耳朵，给你满满的正能量，让新的一天充满活力！',
          programs: [
            { id: 401, title: '清晨的阳光', duration: '25:10', desc: '第一缕阳光照进窗户，新的一天开始了' },
            { id: 402, title: '早安，世界', duration: '28:35', desc: '向世界道一声早安，充满希望' },
            { id: 403, title: '晨跑时光', duration: '30:20', desc: '迎着微风，奔跑在晨光中' },
            { id: 404, title: '咖啡与音乐', duration: '26:45', desc: '一杯咖啡，一首好歌，开启美好一天' },
            { id: 405, title: '清晨的鸟鸣', duration: '24:15', desc: '听，鸟儿在歌唱' }
          ]
        },
        {
          id: 5,
          name: '影视金曲',
          desc: '重温那些经典影视歌曲',
          tags: ['影视', '经典'],
          coverUrl: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400&h=400&fit=crop',
          subscribers: '9.8万',
          playCount: '280万',
          intro: '那些年我们追过的剧，那些感动过我们的旋律，让我们一起重温经典，回忆青春。',
          programs: [
            { id: 501, title: '80年代经典电影金曲', duration: '38:20', desc: '重温那个年代的经典银幕旋律' },
            { id: 502, title: '武侠影视音乐精选', duration: '32:45', desc: '刀光剑影中的侠骨柔情' },
            { id: 503, title: '爱情电影主题曲', duration: '35:10', desc: '那些让我们心动的爱情旋律' },
            { id: 504, title: '动画电影原声', duration: '29:30', desc: '童年的回忆，纯真的旋律' },
            { id: 505, title: '经典港片配乐', duration: '33:15', desc: '香港电影黄金时代的声音' }
          ]
        },
        {
          id: 6,
          name: '旅行音乐日记',
          desc: '带上音乐去旅行',
          tags: ['旅行', '放松'],
          coverUrl: 'https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=400&h=400&fit=crop',
          subscribers: '7.4万',
          playCount: '198万',
          intro: '人生就是一场旅行，带上音乐，让每一段旅程都充满美好。这里有最适合旅行的音乐，陪你走过每一个风景。',
          programs: [
            { id: 601, title: '海岛风情', duration: '30:25', desc: '海浪、沙滩、阳光，还有动听的旋律' },
            { id: 602, title: '山间小路', duration: '27:40', desc: '走在山间小路上，感受大自然的宁静' },
            { id: 603, title: '城市漫步', duration: '29:15', desc: '漫步在陌生的城市，发现美好' },
            { id: 604, title: '草原之歌', duration: '32:30', desc: '风吹草低见牛羊，草原上的歌声' },
            { id: 605, title: '星空下的露营', duration: '31:00', desc: '篝火旁，星空下，听一首安静的歌' }
          ]
        },
        {
          id: 201,
          name: '华语流行',
          desc: '最新华语流行音乐',
          tags: ['流行', '华语'],
          coverUrl: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=400&fit=crop',
          subscribers: '25.8万',
          playCount: '560万',
          intro: '汇聚华语乐坛最热门的流行歌曲，感受华语音乐的独特魅力。从周杰伦到林俊杰，从邓紫棋到薛之谦，带你领略华语流行的无限精彩。',
          programs: [
            { id: 2011, title: '2024华语新歌榜', duration: '45:30', desc: '2024年度最火华语新歌合集' },
            { id: 2012, title: '周杰伦经典回顾', duration: '52:15', desc: '周杰伦历年经典歌曲精选' },
            { id: 2013, title: '情歌对唱合集', duration: '38:45', desc: '甜蜜情歌对唱，感受爱情的美好' },
            { id: 2014, title: '影视OST精选', duration: '42:20', desc: '热门影视剧主题曲合集' },
            { id: 2015, title: '抖音热门歌曲', duration: '35:10', desc: '抖音爆款音乐合集' }
          ]
        },
        {
          id: 202,
          name: '欧美金曲',
          desc: '欧美经典与流行',
          tags: ['欧美', '经典'],
          coverUrl: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=400&h=400&fit=crop',
          subscribers: '18.6万',
          playCount: '420万',
          intro: '从经典老歌到最新流行，带你感受欧美音乐的魅力。Michael Jackson、Adele、Taylor Swift，每一首都是永恒的经典。',
          programs: [
            { id: 2021, title: '80年代迪斯科', duration: '40:25', desc: 'Disco时代的经典舞曲' },
            { id: 2022, title: 'Billboard冠军单曲', duration: '48:15', desc: '公告牌排行榜冠军歌曲合集' },
            { id: 2023, title: '奥斯卡电影金曲', duration: '36:30', desc: '奥斯卡获奖电影主题曲' },
            { id: 2024, title: '摇滚传奇', duration: '45:00', desc: '滚石、皇后乐队经典作品' },
            { id: 2025, title: '流行天后精选', duration: '42:45', desc: 'Madonna、Whitney、Mariah经典' }
          ]
        },
        {
          id: 203,
          name: '电子音乐',
          desc: '律动的电子节拍',
          tags: ['电子', '舞曲'],
          coverUrl: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400&h=400&fit=crop',
          subscribers: '12.3万',
          playCount: '280万',
          intro: '感受电子音乐的震撼力量，从House到Techno，从Trance到Dubstep，让电子节拍带你进入另一个世界。',
          programs: [
            { id: 2031, title: '电音派对精选', duration: '55:30', desc: '派对必备电子舞曲' },
            { id: 2032, title: 'Chill电子氛围', duration: '48:20', desc: '放松身心的电子氛围音乐' },
            { id: 2033, title: 'EDM音乐节', duration: '60:00', desc: '大型音乐节现场精选' },
            { id: 2034, title: 'Dubstep重低音', duration: '42:15', desc: '震撼的低音轰炸' },
            { id: 2035, title: 'Future Bass', duration: '38:45', desc: '未来贝斯风格精选' }
          ]
        },
        {
          id: 204,
          name: '摇滚殿堂',
          desc: '热血摇滚现场',
          tags: ['摇滚', '现场'],
          coverUrl: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=400&fit=crop',
          subscribers: '15.7万',
          playCount: '340万',
          intro: '摇滚不死，经典永存。从枪炮玫瑰到涅槃，从Linkin Park到Foo Fighters，感受摇滚的热血与激情。',
          programs: [
            { id: 2041, title: '经典摇滚现场', duration: '58:30', desc: '摇滚乐队经典现场演出' },
            { id: 2042, title: '重金属盛宴', duration: '46:20', desc: 'Metallica、Slayer等重金属乐队' },
            { id: 2043, title: '朋克摇滚', duration: '38:15', desc: 'Green Day、Blink-182朋克经典' },
            { id: 2044, title: '另类摇滚', duration: '44:45', desc: 'Radiohead、Coldplay等另类摇滚' },
            { id: 2045, title: '摇滚情歌', duration: '40:00', desc: '摇滚乐队的柔情一面' }
          ]
        },
        {
          id: 205,
          name: '独立音乐',
          desc: '独立音乐人作品',
          tags: ['独立', '原创'],
          coverUrl: 'https://images.unsplash.com/photo-1507838153414-b4b713384a76?w=400&h=400&fit=crop',
          subscribers: '9.2万',
          playCount: '180万',
          intro: '独立音乐人的原创作品，不受主流束缚，展现最真实的音乐表达。每一首歌都是音乐人用心创作的艺术品。',
          programs: [
            { id: 2051, title: '独立民谣', duration: '42:30', desc: '独立民谣歌手原创作品' },
            { id: 2052, title: '独立摇滚', duration: '46:15', desc: '独立摇滚乐队精选' },
            { id: 2053, title: '独立电子', duration: '38:45', desc: '独立电子音乐制作人作品' },
            { id: 2054, title: '独立女声', duration: '40:20', desc: '优秀独立女声作品' },
            { id: 2055, title: '独立现场', duration: '48:30', desc: '独立音乐人现场演出' }
          ]
        },
        {
          id: 206,
          name: 'R&B节奏',
          desc: '节奏布鲁斯精选',
          tags: ['R&B', '节奏'],
          coverUrl: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=400&h=400&fit=crop',
          subscribers: '11.4万',
          playCount: '250万',
          intro: '感受R&B的独特节奏与韵律，从Stevie Wonder到Beyoncé，从Usher到The Weeknd，带你领略节奏布鲁斯的魅力。',
          programs: [
            { id: 2061, title: '经典R&B', duration: '45:30', desc: '90年代经典R&B歌曲' },
            { id: 2062, title: '当代R&B', duration: '42:15', desc: 'The Weeknd、SZA等当代R&B' },
            { id: 2063, title: 'Neo-Soul', duration: '38:45', desc: '新灵魂乐风格精选' },
            { id: 2064, title: 'R&B情歌', duration: '40:00', desc: '深情R&B情歌合集' },
            { id: 2065, title: 'R&B派对', duration: '44:30', desc: '适合派对的R&B舞曲' }
          ]
        },
        {
          id: 301,
          name: '情感治愈',
          desc: '温暖治愈的心灵之声',
          tags: ['治愈', '心灵'],
          coverUrl: 'https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=400&h=400&fit=crop',
          subscribers: '18.9万',
          playCount: '380万',
          intro: '在这个快节奏的时代，让我们一起放慢脚步，聆听内心的声音。这里有最温暖的旋律，最治愈的故事，陪伴你度过每一个孤独的时刻。',
          programs: [
            { id: 3011, title: '治愈系轻音乐', duration: '45:30', desc: '放松身心的轻音乐合集' },
            { id: 3012, title: '心灵独白', duration: '38:15', desc: '那些触动心灵的独白' },
            { id: 3013, title: '晚安治愈曲', duration: '42:20', desc: '助你入眠的温柔旋律' },
            { id: 3014, title: '自然之声', duration: '36:45', desc: '雨声、风声、海浪声' },
            { id: 3015, title: '治愈故事', duration: '40:00', desc: '温暖人心的小故事' }
          ]
        },
        {
          id: 302,
          name: '爱情故事',
          desc: '那些关于爱的故事',
          tags: ['爱情', '故事'],
          coverUrl: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=400&fit=crop',
          subscribers: '15.6万',
          playCount: '320万',
          intro: '爱情是人类永恒的主题，这里有关于爱情的点点滴滴。从初恋的羞涩到热恋的甜蜜，从分手的痛苦到重逢的喜悦，让我们一起感受爱情的美好。',
          programs: [
            { id: 3021, title: '初恋的回忆', duration: '42:15', desc: '那些年我们的初恋故事' },
            { id: 3022, title: '热恋进行时', duration: '38:45', desc: '正在热恋中的甜蜜瞬间' },
            { id: 3023, title: '异地恋心声', duration: '40:00', desc: '异地恋情侣的心声' },
            { id: 3024, title: '失恋疗伤', duration: '44:30', desc: '治愈失恋的心灵鸡汤' },
            { id: 3025, title: '爱情箴言', duration: '36:15', desc: '关于爱情的经典语录' }
          ]
        },
        {
          id: 303,
          name: '心灵鸡汤',
          desc: '每天一点正能量',
          tags: ['励志', '正能量'],
          coverUrl: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=400&h=400&fit=crop',
          subscribers: '22.3万',
          playCount: '450万',
          intro: '生活不易，但请相信，每一个努力的人都值得被温柔以待。在这里，每天给你一点正能量，让你充满动力地迎接每一天。',
          programs: [
            { id: 3031, title: '励志演讲', duration: '48:30', desc: '激励人心的励志演讲' },
            { id: 3032, title: '成功故事', duration: '42:15', desc: '成功者背后的故事' },
            { id: 3033, title: '正能量语录', duration: '35:45', desc: '充满力量的正能量语句' },
            { id: 3034, title: '自我提升', duration: '40:00', desc: '提升自我的方法与技巧' },
            { id: 3035, title: '心灵成长', duration: '46:20', desc: '心灵成长的旅程' }
          ]
        },
        {
          id: 304,
          name: '解忧杂货铺',
          desc: '倾听你的烦恼',
          tags: ['倾诉', '解忧'],
          coverUrl: 'https://images.unsplash.com/photo-1507838153414-b4b713384a76?w=400&h=400&fit=crop',
          subscribers: '13.8万',
          playCount: '280万',
          intro: '生活中总有一些烦恼无处诉说，来这里吧，我们愿意倾听你的故事，为你排忧解难。每个人都需要一个可以倾诉的地方。',
          programs: [
            { id: 3041, title: '职场烦恼', duration: '42:30', desc: '职场中的困惑与烦恼' },
            { id: 3042, title: '人际关系', duration: '38:15', desc: '处理人际关系的技巧' },
            { id: 3043, title: '家庭矛盾', duration: '44:45', desc: '家庭中的矛盾与和解' },
            { id: 3044, title: '情感困惑', duration: '40:20', desc: '情感上的迷茫与困惑' },
            { id: 3045, title: '人生选择', duration: '46:00', desc: '面对人生重大选择时' }
          ]
        },
        {
          id: 305,
          name: '深夜情感电台',
          desc: '深夜陪伴你的心声',
          tags: ['深夜', '陪伴'],
          coverUrl: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400&h=400&fit=crop',
          subscribers: '16.2万',
          playCount: '340万',
          intro: '夜深了，你还没睡吗？让我们一起在深夜里，聊聊那些白天不敢说的话。这里有温暖的声音，陪伴你度过每一个孤独的夜晚。',
          programs: [
            { id: 3051, title: '深夜独白', duration: '48:30', desc: '深夜里的心灵独白' },
            { id: 3052, title: '失眠夜话', duration: '42:15', desc: '睡不着的时候听听' },
            { id: 3053, title: '深夜故事', duration: '38:45', desc: '适合深夜听的故事' },
            { id: 3054, title: '晚安曲', duration: '44:00', desc: '陪你入睡的晚安曲' },
            { id: 3055, title: '深夜电台', duration: '50:00', desc: '深夜电台特别节目' }
          ]
        },
        {
          id: 306,
          name: '幸福人生',
          desc: '分享幸福的故事',
          tags: ['幸福', '生活'],
          coverUrl: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=400&h=400&fit=crop',
          subscribers: '11.5万',
          playCount: '220万',
          intro: '幸福其实很简单，它藏在生活的点点滴滴中。让我们一起分享幸福的故事，感受生活中的小确幸，让幸福成为一种习惯。',
          programs: [
            { id: 3061, title: '幸福瞬间', duration: '40:30', desc: '生活中的幸福时刻' },
            { id: 3062, title: '暖心故事', duration: '36:15', desc: '温暖人心的小故事' },
            { id: 3063, title: '感恩生活', duration: '42:20', desc: '学会感恩，珍惜当下' },
            { id: 3064, title: '幸福秘诀', duration: '38:45', desc: '获得幸福的小秘诀' },
            { id: 3065, title: '美好生活', duration: '44:00', desc: '如何过上美好生活' }
          ]
        },
        {
          id: 501,
          name: '睡前故事',
          desc: '睡前听一个小故事',
          tags: ['睡前', '童话'],
          coverUrl: 'https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=400&h=400&fit=crop',
          subscribers: '19.4万',
          playCount: '390万',
          intro: '在睡前听一个小故事，让美好的故事伴随你进入梦乡。无论是童话、寓言还是原创故事，都能带给你一个美好的夜晚。',
          programs: [
            { id: 5011, title: '经典童话', duration: '45:30', desc: '安徒生童话精选' },
            { id: 5012, title: '寓言故事', duration: '38:15', desc: '伊索寓言故事集' },
            { id: 5013, title: '原创故事', duration: '42:20', desc: '原创睡前小故事' },
            { id: 5014, title: '神话传说', duration: '40:45', desc: '中国神话传说' },
            { id: 5015, title: '晚安童话', duration: '36:00', desc: '适合晚安的童话' }
          ]
        },
        {
          id: 502,
          name: '历史故事',
          desc: '重温历史的精彩瞬间',
          tags: ['历史', '文化'],
          coverUrl: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=400&h=400&fit=crop',
          subscribers: '14.7万',
          playCount: '290万',
          intro: '历史是一面镜子，它反映着人类的过去，也照亮着我们的未来。让我们一起重温历史的精彩瞬间，感受历史的厚重与魅力。',
          programs: [
            { id: 5021, title: '中国历史', duration: '52:30', desc: '中国上下五千年' },
            { id: 5022, title: '世界历史', duration: '48:15', desc: '世界历史大事件' },
            { id: 5023, title: '历史人物', duration: '42:20', desc: '著名历史人物故事' },
            { id: 5024, title: '历史谜团', duration: '44:45', desc: '未解的历史谜团' },
            { id: 5025, title: '历史趣闻', duration: '38:00', desc: '有趣的历史小故事' }
          ]
        },
        {
          id: 503,
          name: '名人传记',
          desc: '名人背后的故事',
          tags: ['名人', '传记'],
          coverUrl: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=400&fit=crop',
          subscribers: '12.8万',
          playCount: '250万',
          intro: '每一个名人背后都有一段不平凡的故事。让我们一起走进名人的世界，了解他们的成长历程、奋斗故事和人生智慧。',
          programs: [
            { id: 5031, title: '商业巨头', duration: '45:30', desc: '商业巨头的成功之路' },
            { id: 5032, title: '科技先驱', duration: '42:15', desc: '科技领域的先驱者' },
            { id: 5033, title: '文化名人', duration: '38:45', desc: '文化艺术界名人' },
            { id: 5034, title: '体育明星', duration: '40:20', desc: '体育界明星故事' },
            { id: 5035, title: '历史伟人', duration: '46:00', desc: '改变世界的伟人' }
          ]
        },
        {
          id: 504,
          name: '民间传说',
          desc: '口口相传的民间故事',
          tags: ['传说', '民俗'],
          coverUrl: 'https://images.unsplash.com/photo-1507838153414-b4b713384a76?w=400&h=400&fit=crop',
          subscribers: '10.5万',
          playCount: '200万',
          intro: '民间传说是劳动人民智慧的结晶，它们口口相传，承载着人们的美好愿望和朴素的价值观。让我们一起聆听这些古老的故事。',
          programs: [
            { id: 5041, title: '神话传说', duration: '42:30', desc: '中国神话故事' },
            { id: 5042, title: '民间故事', duration: '38:15', desc: '各地民间故事' },
            { id: 5043, title: '鬼怪传说', duration: '44:45', desc: '神秘的鬼怪故事' },
            { id: 5044, title: '地方传说', duration: '40:00', desc: '各地的地方传说' },
            { id: 5045, title: '民俗故事', duration: '36:20', desc: '民俗相关的故事' }
          ]
        },
        {
          id: 505,
          name: '科幻故事',
          desc: '探索未知的世界',
          tags: ['科幻', '未来'],
          coverUrl: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400&h=400&fit=crop',
          subscribers: '13.2万',
          playCount: '260万',
          intro: '科幻故事带领我们探索未知的世界，感受科技的魅力。从星际旅行到人工智能，让我们一起畅想未来的无限可能。',
          programs: [
            { id: 5051, title: '星际探险', duration: '48:30', desc: '探索宇宙的奥秘' },
            { id: 5052, title: '未来世界', duration: '42:15', desc: '未来世界的想象' },
            { id: 5053, title: '人工智能', duration: '38:45', desc: 'AI的未来发展' },
            { id: 5054, title: '科幻经典', duration: '44:00', desc: '经典科幻故事' },
            { id: 5055, title: '时空穿越', duration: '40:30', desc: '关于时空旅行' }
          ]
        },
        {
          id: 506,
          name: '悬疑推理',
          desc: '烧脑的推理故事',
          tags: ['悬疑', '推理'],
          coverUrl: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=400&h=400&fit=crop',
          subscribers: '11.9万',
          playCount: '230万',
          intro: '悬疑推理故事让我们一起挑战智力极限，解开一个个谜团。每一个细节都可能是关键，让我们一起寻找真相。',
          programs: [
            { id: 5061, title: '侦探故事', duration: '45:30', desc: '经典侦探推理' },
            { id: 5062, title: '悬疑小说', duration: '42:15', desc: '悬疑小说解读' },
            { id: 5063, title: '推理谜题', duration: '38:45', desc: '烧脑推理谜题' },
            { id: 5064, title: '案件分析', duration: '40:20', desc: '著名案件分析' },
            { id: 5065, title: '悬疑剧场', duration: '46:00', desc: '悬疑故事剧场' }
          ]
        }
      ];
      
      const found = radioData.find(r => r.id == id);
      if (found) {
        this.radio = found;
        this.programs = found.programs || this.programs;
      }
    },
    playRadio() {
      uni.showToast({ title: `正在播放 ${this.radio.name}`, icon: 'none' });
    },
    toggleSubscribe() {
      this.isSubscribed = !this.isSubscribed;
      uni.showToast({ 
        title: this.isSubscribed ? '订阅成功' : '已取消订阅', 
        icon: 'none' 
      });
    },
    playProgram(program) {
      uni.navigateTo({
        url: `/pages/program-detail/program-detail?programId=${program.id}`
      });
    }
  }
};
</script>

<style lang="scss" scoped>
$red: #ec4141;

.page {
  min-height: 100vh;
  background: #f5f5f5;
}

.header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
  background: rgba(236, 65, 65, 0.95);
}
.header-content {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 44px;
  padding: 0 12px;
}
.back-btn {
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 50%;
}
.back-icon {
  font-size: 22px;
  color: #fff;
  font-weight: bold;
}
.header-title {
  font-size: 16px;
  font-weight: 600;
  color: #fff;
}
.header-actions {
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.action-icon {
  font-size: 20px;
  color: #fff;
}

.content {
  padding-top: calc(var(--status-bar-height, 20px) + 44px);
}

.cover-section {
  position: relative;
  height: 280px;
  overflow: hidden;
}
.cover-bg {
  position: absolute;
  width: 100%;
  height: 100%;
  filter: blur(20px);
  transform: scale(1.1);
}
.cover-overlay {
  position: absolute;
  width: 100%;
  height: 100%;
  background: linear-gradient(to bottom, rgba(0, 0, 0, 0.3), rgba(0, 0, 0, 0.6));
}
.cover-content {
  position: relative;
  z-index: 10;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding-top: 40px;
}
.cover-image {
  width: 120px;
  height: 120px;
  border-radius: 12px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.3);
}
.radio-title {
  font-size: 22px;
  font-weight: bold;
  color: #fff;
  margin-top: 16px;
}
.radio-desc {
  font-size: 13px;
  color: rgba(255, 255, 255, 0.8);
  margin-top: 6px;
}
.radio-tags {
  display: flex;
  gap: 8px;
  margin-top: 12px;
}
.tag {
  font-size: 11px;
  color: #fff;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 12px;
  padding: 4px 12px;
}
.radio-stats {
  display: flex;
  gap: 24px;
  margin-top: 16px;
}
.stat-item {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.7);
}

.play-section {
  display: flex;
  gap: 12px;
  padding: 16px;
  margin: -30px 12px 12px;
  background: #fff;
  border-radius: 16px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
  position: relative;
  z-index: 20;
}
.play-btn {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  height: 48px;
  background: linear-gradient(135deg, $red, #d93636);
  border-radius: 24px;
  box-shadow: 0 4px 12px rgba(236, 65, 65, 0.35);
}
.play-icon {
  font-size: 18px;
  color: #fff;
  margin-right: 6px;
}
.play-text {
  font-size: 15px;
  font-weight: 600;
  color: #fff;
}
.subscribe-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 24px;
  height: 48px;
  background: #f5f5f5;
  border-radius: 24px;
}
.subscribe-icon {
  font-size: 16px;
  color: $red;
  margin-right: 4px;
}
.subscribe-text {
  font-size: 14px;
  color: #333;
}

.section {
  margin: 0 12px 16px;
  background: #fff;
  border-radius: 16px;
  padding: 16px;
}
.section-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
}
.section-title {
  font-size: 15px;
  font-weight: 600;
  color: #1a1a1a;
}
.section-more {
  font-size: 12px;
  color: #999;
}

.program-list {
  display: flex;
  flex-direction: column;
}
.program-item {
  display: flex;
  align-items: center;
  padding: 12px 0;
  border-bottom: 1px solid #f5f5f5;
}
.program-item:last-child {
  border-bottom: none;
}
.program-index {
  width: 28px;
  height: 28px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #f5f5f5;
  border-radius: 50%;
  font-size: 12px;
  color: #999;
  margin-right: 12px;
}
.program-info {
  flex: 1;
  overflow: hidden;
}
.program-title {
  font-size: 14px;
  color: #222;
  display: block;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.program-duration {
  font-size: 11px;
  color: #999;
  margin-top: 4px;
  display: block;
}
.program-play {
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #f5f5f5;
  border-radius: 50%;
}
.play-icon-small {
  font-size: 14px;
  color: $red;
  margin-left: 2px;
}

.intro-content {
  padding-top: 8px;
}
.intro-text {
  font-size: 13px;
  color: #666;
  line-height: 1.6;
}
</style>