<template>
  <view class="page">
    <view class="header" :style="{ paddingTop: statusBarHeight + 'px' }">
      <view class="header-content">
        <view class="back-btn" @click="goBack">
          <text class="back-icon">‹</text>
        </view>
        <text class="header-title">节目详情</text>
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
          <text class="radio-name">{{ radio.name }}</text>
          <text class="program-title">{{ program.title }}</text>
          <text class="program-desc">{{ program.desc }}</text>
        </view>
      </view>

      <view class="player-section">
        <view class="player-progress">
          <view class="progress-bar">
            <view class="progress-fill" :style="{ width: progressPercent + '%' }"></view>
            <view class="progress-thumb" :style="{ left: progressPercent + '%' }"></view>
          </view>
          <view class="progress-time">
            <text class="current-time">{{ currentTime }}</text>
            <text class="total-time">{{ program.duration }}</text>
          </view>
        </view>
        
        <view class="player-controls">
          <view class="control-btn" @click="prevProgram">
            <text class="control-icon">‹‹</text>
          </view>
          <view class="play-btn" :class="{ playing: isPlaying }" @click="togglePlay">
            <text class="play-icon">{{ isPlaying ? '❚❚' : '▶' }}</text>
          </view>
          <view class="control-btn" @click="nextProgram">
            <text class="control-icon">››</text>
          </view>
        </view>
      </view>

      <view class="section">
        <view class="section-header">
          <text class="section-title">节目简介</text>
        </view>
        <view class="intro-content">
          <text class="intro-text">{{ program.desc }}</text>
        </view>
      </view>

      <view class="section">
        <view class="section-header">
          <text class="section-title">更多节目</text>
        </view>
        <view class="program-list">
          <view 
            v-for="item in relatedPrograms" 
            :key="item.id" 
            class="program-item"
            :class="{ active: item.id === program.id }"
            @click="goProgramDetail(item)"
          >
            <view class="item-index">{{ item.index }}</view>
            <view class="item-info">
              <text class="item-title">{{ item.title }}</text>
              <text class="item-duration">{{ item.duration }}</text>
            </view>
            <view v-if="item.id === program.id && isPlaying" class="item-playing">
              <text class="playing-icon">◉</text>
            </view>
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
      isPlaying: false,
      currentTime: '00:00',
      progressPercent: 0,
      radio: {
        id: 1,
        name: '深夜电台',
        coverUrl: 'https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=400&h=400&fit=crop'
      },
      program: {
        id: 101,
        title: '月光下的思念',
        duration: '32:15',
        desc: '今夜月色很美，思念如潮水般涌来'
      },
      relatedPrograms: []
    };
  },
  onLoad(options) {
    const sys = uni.getSystemInfoSync();
    this.statusBarHeight = sys.statusBarHeight || 20;
    this.scrollHeight = sys.windowHeight - 44 - this.statusBarHeight;
    
    if (options && options.programId) {
      this.loadProgramDetail(options.programId);
    }
  },
  methods: {
    goBack() {
      uni.navigateBack();
    },
    loadProgramDetail(programId) {
      const programData = {
        // 推荐分类 - 深夜电台
        101: { id: 101, radioId: 1, radioName: '深夜电台', radioCover: 'https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=400&h=400&fit=crop', title: '月光下的思念', duration: '32:15', desc: '今夜月色很美，思念如潮水般涌来。在这样一个安静的夜晚，让我们一起聆听那些温柔的旋律，回忆那些美好的时光。' },
        102: { id: 102, radioId: 1, radioName: '深夜电台', radioCover: 'https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=400&h=400&fit=crop', title: '深夜咖啡馆', duration: '28:42', desc: '想象在深夜的咖啡馆里，昏黄的灯光，香浓的咖啡，还有一首老歌陪伴着你。' },
        103: { id: 103, radioId: 1, radioName: '深夜电台', radioCover: 'https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=400&h=400&fit=crop', title: '星空下的告白', duration: '35:08', desc: '对着星空说出心里的话，让星星见证你的心声。' },
        104: { id: 104, radioId: 1, radioName: '深夜电台', radioCover: 'https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=400&h=400&fit=crop', title: '雨夜的回忆', duration: '29:33', desc: '窗外下雨了，想起了那年的夏天，那些一起躲雨的时光。' },
        105: { id: 105, radioId: 1, radioName: '深夜电台', radioCover: 'https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=400&h=400&fit=crop', title: '晚安，陌生人', duration: '31:20', desc: '晚安，愿你有个好梦。无论你在哪里，愿温暖伴你入眠。' },
        // 推荐分类 - 民谣与诗
        201: { id: 201, radioId: 2, radioName: '民谣与诗', radioCover: 'https://images.unsplash.com/photo-1507838153414-b4b713384a76?w=400&h=400&fit=crop', title: '南方的冬天', duration: '26:18', desc: '南方的冬天没有雪，却有温暖的阳光和悠扬的民谣。' },
        202: { id: 202, radioId: 2, radioName: '民谣与诗', radioCover: 'https://images.unsplash.com/photo-1507838153414-b4b713384a76?w=400&h=400&fit=crop', title: '那年的情书', duration: '30:45', desc: '翻开泛黄的信纸，回忆涌上心头。那些年的青涩时光，那些年的美好回忆。' },
        203: { id: 203, radioId: 2, radioName: '民谣与诗', radioCover: 'https://images.unsplash.com/photo-1507838153414-b4b713384a76?w=400&h=400&fit=crop', title: '乡间小路', duration: '24:32', desc: '走在乡间的小路上，听虫鸣鸟叫，感受大自然的美好。' },
        204: { id: 204, radioId: 2, radioName: '民谣与诗', radioCover: 'https://images.unsplash.com/photo-1507838153414-b4b713384a76?w=400&h=400&fit=crop', title: '远方的信', duration: '28:15', desc: '收到一封来自远方的信，字里行间都是思念。' },
        205: { id: 205, radioId: 2, radioName: '民谣与诗', radioCover: 'https://images.unsplash.com/photo-1507838153414-b4b713384a76?w=400&h=400&fit=crop', title: '岁月如歌', duration: '32:00', desc: '岁月匆匆，歌声依旧。有些旋律永远不会老去。' },
        // 推荐分类 - 古典音乐之旅
        301: { id: 301, radioId: 3, radioName: '古典音乐之旅', radioCover: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=400&h=400&fit=crop', title: '贝多芬月光奏鸣曲', duration: '35:20', desc: '月光如水，琴声如诉。贝多芬的经典之作，带你走进古典音乐的世界。' },
        302: { id: 302, radioId: 3, radioName: '古典音乐之旅', radioCover: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=400&h=400&fit=crop', title: '莫扎特第40交响曲', duration: '28:45', desc: '感受古典主义的辉煌，莫扎特的天才之作。' },
        303: { id: 303, radioId: 3, radioName: '古典音乐之旅', radioCover: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=400&h=400&fit=crop', title: '肖邦夜曲精选', duration: '32:10', desc: '夜的钢琴曲，浪漫至极。肖邦用音乐诉说着夜的温柔。' },
        304: { id: 304, radioId: 3, radioName: '古典音乐之旅', radioCover: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=400&h=400&fit=crop', title: '巴赫G弦上的咏叹调', duration: '26:30', desc: '极简中的极致美。巴赫用最纯粹的音乐语言触动人心。' },
        305: { id: 305, radioId: 3, radioName: '古典音乐之旅', radioCover: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=400&h=400&fit=crop', title: '维瓦尔第四季', duration: '42:15', desc: '春夏秋冬，音乐如画。感受四季变换的美好旋律。' },
        // 推荐分类 - 早安音乐
        401: { id: 401, radioId: 4, radioName: '早安音乐', radioCover: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=400&h=400&fit=crop', title: '清晨的阳光', duration: '25:10', desc: '第一缕阳光照进窗户，新的一天开始了。让美好的音乐陪伴你开启新的一天。' },
        402: { id: 402, radioId: 4, radioName: '早安音乐', radioCover: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=400&h=400&fit=crop', title: '早安，世界', duration: '28:35', desc: '向世界道一声早安，充满希望地迎接新的一天。' },
        403: { id: 403, radioId: 4, radioName: '早安音乐', radioCover: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=400&h=400&fit=crop', title: '晨跑时光', duration: '30:20', desc: '迎着微风，奔跑在晨光中。音乐让你更有动力。' },
        404: { id: 404, radioId: 4, radioName: '早安音乐', radioCover: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=400&h=400&fit=crop', title: '咖啡与音乐', duration: '26:45', desc: '一杯咖啡，一首好歌，开启美好一天。' },
        405: { id: 405, radioId: 4, radioName: '早安音乐', radioCover: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=400&h=400&fit=crop', title: '清晨的鸟鸣', duration: '24:15', desc: '听，鸟儿在歌唱。大自然的交响乐唤醒新的一天。' },
        // 推荐分类 - 影视金曲
        501: { id: 501, radioId: 5, radioName: '影视金曲', radioCover: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400&h=400&fit=crop', title: '80年代经典电影金曲', duration: '38:20', desc: '重温那个年代的经典银幕旋律，回忆那些美好的电影时光。' },
        502: { id: 502, radioId: 5, radioName: '影视金曲', radioCover: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400&h=400&fit=crop', title: '武侠影视音乐精选', duration: '32:45', desc: '刀光剑影中的侠骨柔情，那些经典武侠剧的配乐让人心潮澎湃。' },
        503: { id: 503, radioId: 5, radioName: '影视金曲', radioCover: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400&h=400&fit=crop', title: '爱情电影主题曲', duration: '35:10', desc: '那些让我们心动的爱情旋律，那些刻骨铭心的台词。' },
        504: { id: 504, radioId: 5, radioName: '影视金曲', radioCover: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400&h=400&fit=crop', title: '动画电影原声', duration: '29:30', desc: '童年的回忆，纯真的旋律。那些年我们一起追的动画。' },
        505: { id: 505, radioId: 5, radioName: '影视金曲', radioCover: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400&h=400&fit=crop', title: '经典港片配乐', duration: '33:15', desc: '香港电影黄金时代的声音，那些难忘的经典片段。' },
        // 推荐分类 - 旅行音乐日记
        601: { id: 601, radioId: 6, radioName: '旅行音乐日记', radioCover: 'https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=400&h=400&fit=crop', title: '海岛风情', duration: '30:25', desc: '海浪、沙滩、阳光，还有动听的旋律，带你走进热带海岛的世界。' },
        602: { id: 602, radioId: 6, radioName: '旅行音乐日记', radioCover: 'https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=400&h=400&fit=crop', title: '山间小路', duration: '27:40', desc: '走在山间小路上，感受大自然的宁静与美好。' },
        603: { id: 603, radioId: 6, radioName: '旅行音乐日记', radioCover: 'https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=400&h=400&fit=crop', title: '城市漫步', duration: '29:15', desc: '漫步在陌生的城市，发现美好。每一座城都有它的故事。' },
        604: { id: 604, radioId: 6, radioName: '旅行音乐日记', radioCover: 'https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=400&h=400&fit=crop', title: '草原之歌', duration: '32:30', desc: '风吹草低见牛羊，草原上的歌声。一望无际的绿色世界。' },
        605: { id: 605, radioId: 6, radioName: '旅行音乐日记', radioCover: 'https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=400&h=400&fit=crop', title: '星空下的露营', duration: '31:00', desc: '篝火旁，星空下，听一首安静的歌。这就是旅行的意义。' },
        // 音乐分类 - 华语流行
        2011: { id: 2011, radioId: 201, radioName: '华语流行', radioCover: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=400&fit=crop', title: '2024华语新歌榜', duration: '45:30', desc: '2024年度最火华语新歌合集，汇集当下最热门的华语流行音乐。' },
        2012: { id: 2012, radioId: 201, radioName: '华语流行', radioCover: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=400&fit=crop', title: '周杰伦经典回顾', duration: '52:15', desc: '周杰伦历年经典歌曲精选，从《晴天》到《稻香》，那些年的青春回忆。' },
        2013: { id: 2013, radioId: 201, radioName: '华语流行', radioCover: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=400&fit=crop', title: '情歌对唱合集', duration: '38:45', desc: '甜蜜情歌对唱，感受爱情的美好。经典男女对唱精选。' },
        2014: { id: 2014, radioId: 201, radioName: '华语流行', radioCover: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=400&fit=crop', title: '影视OST精选', duration: '42:20', desc: '热门影视剧主题曲合集，从《延禧攻略》到《狂飙》。' },
        2015: { id: 2015, radioId: 201, radioName: '华语流行', radioCover: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=400&fit=crop', title: '抖音热门歌曲', duration: '35:10', desc: '抖音爆款音乐合集，那些洗脑的神曲都在这里。' },
        // 音乐分类 - 欧美金曲
        2021: { id: 2021, radioId: 202, radioName: '欧美金曲', radioCover: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=400&h=400&fit=crop', title: '80年代迪斯科', duration: '40:25', desc: 'Disco时代的经典舞曲，迪斯科球下的疯狂岁月。' },
        2022: { id: 2022, radioId: 202, radioName: '欧美金曲', radioCover: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=400&h=400&fit=crop', title: 'Billboard冠军单曲', duration: '48:15', desc: '公告牌排行榜冠军歌曲合集，见证流行音乐的风向标。' },
        2023: { id: 2023, radioId: 202, radioName: '欧美金曲', radioCover: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=400&h=400&fit=crop', title: '奥斯卡电影金曲', duration: '36:30', desc: '奥斯卡获奖电影主题曲，每一首都触动人心的经典。' },
        2024: { id: 2024, radioId: 202, radioName: '欧美金曲', radioCover: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=400&h=400&fit=crop', title: '摇滚传奇', duration: '45:00', desc: '滚石、皇后乐队经典作品，永不褪色的摇滚精神。' },
        2025: { id: 2025, radioId: 202, radioName: '欧美金曲', radioCover: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=400&h=400&fit=crop', title: '流行天后精选', duration: '42:45', desc: 'Madonna、Whitney、Mariah经典，天后的魅力无人能挡。' },
        // 音乐分类 - 电子音乐
        2031: { id: 2031, radioId: 203, radioName: '电子音乐', radioCover: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400&h=400&fit=crop', title: '电音派对精选', duration: '55:30', desc: '派对必备电子舞曲，让你的心跳与节拍同步。' },
        2032: { id: 2032, radioId: 203, radioName: '电子音乐', radioCover: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400&h=400&fit=crop', title: 'Chill电子氛围', duration: '48:20', desc: '放松身心的电子氛围音乐，适合独处时聆听。' },
        2033: { id: 2033, radioId: 203, radioName: '电子音乐', radioCover: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400&h=400&fit=crop', title: 'EDM音乐节', duration: '60:00', desc: '大型音乐节现场精选，身临其境的狂欢体验。' },
        2034: { id: 2034, radioId: 203, radioName: '电子音乐', radioCover: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400&h=400&fit=crop', title: 'Dubstep重低音', duration: '42:15', desc: '震撼的低音轰炸，让你的身体感受音乐的冲击。' },
        2035: { id: 2035, radioId: 203, radioName: '电子音乐', radioCover: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400&h=400&fit=crop', title: 'Future Bass', duration: '38:45', desc: '未来贝斯风格精选，清新又充满活力的电子音色。' },
        // 音乐分类 - 摇滚殿堂
        2041: { id: 2041, radioId: 204, radioName: '摇滚殿堂', radioCover: 'https://images.unsplash.com/photo-1513407030348-c983a97b98d8?w=400&h=400&fit=crop', title: '经典摇滚现场', duration: '58:30', desc: '摇滚乐队经典现场演出，感受摇滚的力量与激情。' },
        2042: { id: 2042, radioId: 204, radioName: '摇滚殿堂', radioCover: 'https://images.unsplash.com/photo-1513407030348-c983a97b98d8?w=400&h=400&fit=crop', title: '重金属盛宴', duration: '46:20', desc: 'Metallica、Slayer等重金属乐队，极限音量的震撼体验。' },
        2043: { id: 2043, radioId: 204, radioName: '摇滚殿堂', radioCover: 'https://images.unsplash.com/photo-1513407030348-c983a97b98d8?w=400&h=400&fit=crop', title: '朋克摇滚', duration: '38:15', desc: 'Green Day、Blink-182朋克经典，反叛精神的音乐表达。' },
        2044: { id: 2044, radioId: 204, radioName: '摇滚殿堂', radioCover: 'https://images.unsplash.com/photo-1513407030348-c983a97b98d8?w=400&h=400&fit=crop', title: '另类摇滚', duration: '44:45', desc: 'Radiohead、Coldplay等另类摇滚，打破常规的音乐创新。' },
        2045: { id: 2045, radioId: 204, radioName: '摇滚殿堂', radioCover: 'https://images.unsplash.com/photo-1513407030348-c983a97b98d8?w=400&h=400&fit=crop', title: '摇滚情歌', duration: '40:00', desc: '摇滚乐队的柔情一面，用摇滚的方式唱出爱。' },
        // 音乐分类 - 独立音乐
        2051: { id: 2051, radioId: 205, radioName: '独立音乐', radioCover: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400&h=400&fit=crop', title: '独立民谣', duration: '42:30', desc: '独立民谣歌手原创作品，用音乐诉说生活。' },
        2052: { id: 2052, radioId: 205, radioName: '独立音乐', radioCover: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400&h=400&fit=crop', title: '独立摇滚', duration: '46:15', desc: '独立摇滚乐队精选，不被定义的音乐态度。' },
        2053: { id: 2053, radioId: 205, radioName: '独立音乐', radioCover: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400&h=400&fit=crop', title: '独立电子', duration: '38:45', desc: '独立电子音乐制作人作品，实验性的音乐探索。' },
        2054: { id: 2054, radioId: 205, radioName: '独立音乐', radioCover: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400&h=400&fit=crop', title: '独立女声', duration: '40:20', desc: '优秀独立女声作品，她们的音乐有自己的声音。' },
        2055: { id: 2055, radioId: 205, radioName: '独立音乐', radioCover: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400&h=400&fit=crop', title: '独立现场', duration: '48:30', desc: '独立音乐人现场演出，真实而动人的音乐时刻。' },
        // 音乐分类 - R&B节奏
        2061: { id: 2061, radioId: 206, radioName: 'R&B节奏', radioCover: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=400&h=400&fit=crop', title: '经典R&B', duration: '45:30', desc: '90年代经典R&B歌曲，那些年我们一起听的节奏布鲁斯。' },
        2062: { id: 2062, radioId: 206, radioName: 'R&B节奏', radioCover: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=400&h=400&fit=crop', title: '当代R&B', duration: '42:15', desc: 'The Weeknd、SZA等当代R&B，感受现代节奏的魅力。' },
        2063: { id: 2063, radioId: 206, radioName: 'R&B节奏', radioCover: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=400&h=400&fit=crop', title: 'Neo-Soul', duration: '38:45', desc: '新灵魂乐风格精选，复古与现代的完美融合。' },
        2064: { id: 2064, radioId: 206, radioName: 'R&B节奏', radioCover: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=400&h=400&fit=crop', title: 'R&B情歌', duration: '40:00', desc: '深情R&B情歌合集，用节奏唱出爱意。' },
        2065: { id: 2065, radioId: 206, radioName: 'R&B节奏', radioCover: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=400&h=400&fit=crop', title: 'R&B派对', duration: '44:30', desc: '适合派对的R&B舞曲，让舞池热起来。' },
        // 情感分类 - 情感治愈
        3011: { id: 3011, radioId: 301, radioName: '情感治愈', radioCover: 'https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=400&h=400&fit=crop', title: '治愈系轻音乐', duration: '45:30', desc: '放松身心的轻音乐合集，让音乐抚平你的疲惫。' },
        3012: { id: 3012, radioId: 301, radioName: '情感治愈', radioCover: 'https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=400&h=400&fit=crop', title: '心灵独白', duration: '38:15', desc: '那些触动心灵的独白，说出你心中想说却没说出口的话。' },
        3013: { id: 3013, radioId: 301, radioName: '情感治愈', radioCover: 'https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=400&h=400&fit=crop', title: '晚安治愈曲', duration: '42:20', desc: '助你入眠的温柔旋律，伴你进入甜美的梦乡。' },
        3014: { id: 3014, radioId: 301, radioName: '情感治愈', radioCover: 'https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=400&h=400&fit=crop', title: '自然之声', duration: '36:45', desc: '雨声、风声、海浪声，大自然最温柔的交响乐。' },
        3015: { id: 3015, radioId: 301, radioName: '情感治愈', radioCover: 'https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=400&h=400&fit=crop', title: '治愈故事', duration: '40:00', desc: '温暖人心的小故事，治愈你心中的小伤口。' },
        // 情感分类 - 爱情故事
        3021: { id: 3021, radioId: 302, radioName: '爱情故事', radioCover: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=400&fit=crop', title: '初恋的回忆', duration: '42:15', desc: '那些年我们的初恋故事，青春里最美好的悸动。' },
        3022: { id: 3022, radioId: 302, radioName: '爱情故事', radioCover: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=400&fit=crop', title: '热恋进行时', duration: '38:45', desc: '正在热恋中的甜蜜瞬间，让爱情充满你的生活。' },
        3023: { id: 3023, radioId: 302, radioName: '爱情故事', radioCover: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=400&fit=crop', title: '异地恋心声', duration: '40:00', desc: '异地恋情侣的心声，距离不是问题，心在一起就好。' },
        3024: { id: 3024, radioId: 302, radioName: '爱情故事', radioCover: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=400&fit=crop', title: '失恋疗伤', duration: '44:30', desc: '治愈失恋的心灵鸡汤，时间会治愈一切。' },
        3025: { id: 3025, radioId: 302, radioName: '爱情故事', radioCover: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=400&fit=crop', title: '爱情箴言', duration: '36:15', desc: '关于爱情的经典语录，关于爱的智慧结晶。' },
        // 情感分类 - 心灵鸡汤
        3031: { id: 3031, radioId: 303, radioName: '心灵鸡汤', radioCover: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=400&h=400&fit=crop', title: '励志演讲', duration: '48:30', desc: '激励人心的励志演讲，充满力量的声音。' },
        3032: { id: 3032, radioId: 303, radioName: '心灵鸡汤', radioCover: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=400&h=400&fit=crop', title: '成功故事', duration: '42:15', desc: '成功者背后的故事，他们的坚持铸就了辉煌。' },
        3033: { id: 3033, radioId: 303, radioName: '心灵鸡汤', radioCover: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=400&h=400&fit=crop', title: '正能量语录', duration: '35:45', desc: '充满力量的正能量语句，每一句都直击心灵。' },
        3034: { id: 3034, radioId: 303, radioName: '心灵鸡汤', radioCover: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=400&h=400&fit=crop', title: '自我提升', duration: '40:00', desc: '提升自我的方法与技巧，成为更好的自己。' },
        3035: { id: 3035, radioId: 303, radioName: '心灵鸡汤', radioCover: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=400&h=400&fit=crop', title: '心灵成长', duration: '46:20', desc: '心灵成长的旅程，每一步都是进步。' },
        // 情感分类 - 解忧杂货铺
        3041: { id: 3041, radioId: 304, radioName: '解忧杂货铺', radioCover: 'https://images.unsplash.com/photo-1507838153414-b4b713384a76?w=400&h=400&fit=crop', title: '职场烦恼', duration: '42:30', desc: '职场中的困惑与烦恼，让我们一起找到答案。' },
        3042: { id: 3042, radioId: 304, radioName: '解忧杂货铺', radioCover: 'https://images.unsplash.com/photo-1507838153414-b4b713384a76?w=400&h=400&fit=crop', title: '人际关系', duration: '38:15', desc: '处理人际关系的技巧，让社交不再困难。' },
        3043: { id: 3043, radioId: 304, radioName: '解忧杂货铺', radioCover: 'https://images.unsplash.com/photo-1507838153414-b4b713384a76?w=400&h=400&fit=crop', title: '家庭矛盾', duration: '44:45', desc: '家庭中的矛盾与和解，家和万事兴。' },
        3044: { id: 3044, radioId: 304, radioName: '解忧杂货铺', radioCover: 'https://images.unsplash.com/photo-1507838153414-b4b713384a76?w=400&h=400&fit=crop', title: '情感困惑', duration: '40:20', desc: '情感上的迷茫与困惑，让心灵找到方向。' },
        3045: { id: 3045, radioId: 304, radioName: '解忧杂货铺', radioCover: 'https://images.unsplash.com/photo-1507838153414-b4b713384a76?w=400&h=400&fit=crop', title: '人生选择', duration: '46:00', desc: '面对人生重大选择时，给自己一些思考的空间。' },
        // 情感分类 - 深夜情感电台
        3051: { id: 3051, radioId: 305, radioName: '深夜情感电台', radioCover: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400&h=400&fit=crop', title: '深夜独白', duration: '48:30', desc: '深夜里的心灵独白，说给懂你的人听。' },
        3052: { id: 3052, radioId: 305, radioName: '深夜情感电台', radioCover: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400&h=400&fit=crop', title: '失眠夜话', duration: '42:15', desc: '睡不着的时候听听，也许能帮你找到答案。' },
        3053: { id: 3053, radioId: 305, radioName: '深夜情感电台', radioCover: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400&h=400&fit=crop', title: '深夜故事', duration: '38:45', desc: '适合深夜听的故事，每一个都是一段人生。' },
        3054: { id: 3054, radioId: 305, radioName: '深夜情感电台', radioCover: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400&h=400&fit=crop', title: '晚安曲', duration: '44:00', desc: '陪你入睡的晚安曲，温柔地对你说晚安。' },
        3055: { id: 3055, radioId: 305, radioName: '深夜情感电台', radioCover: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400&h=400&fit=crop', title: '深夜电台', duration: '50:00', desc: '深夜电台特别节目，陪伴每一个孤独的灵魂。' },
        // 情感分类 - 幸福人生
        3061: { id: 3061, radioId: 306, radioName: '幸福人生', radioCover: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=400&h=400&fit=crop', title: '幸福瞬间', duration: '40:30', desc: '生活中的幸福时刻，珍惜当下的美好。' },
        3062: { id: 3062, radioId: 306, radioName: '幸福人生', radioCover: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=400&h=400&fit=crop', title: '暖心故事', duration: '36:15', desc: '温暖人心的小故事，让人相信世界的美好。' },
        3063: { id: 3063, radioId: 306, radioName: '幸福人生', radioCover: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=400&h=400&fit=crop', title: '感恩生活', duration: '42:20', desc: '学会感恩，珍惜当下的一切，心怀感恩每一天。' },
        3064: { id: 3064, radioId: 306, radioName: '幸福人生', radioCover: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=400&h=400&fit=crop', title: '幸福秘诀', duration: '38:45', desc: '获得幸福的小秘诀，简单却有效的方法。' },
        3065: { id: 3065, radioId: 306, radioName: '幸福人生', radioCover: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=400&h=400&fit=crop', title: '美好生活', duration: '44:00', desc: '如何过上美好生活，从心开始的改变。' },
        // 故事分类 - 睡前故事
        5011: { id: 5011, radioId: 501, radioName: '睡前故事', radioCover: 'https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=400&h=400&fit=crop', title: '经典童话', duration: '45:30', desc: '安徒生童话精选，伴随几代人成长的经典故事。' },
        5012: { id: 5012, radioId: 501, radioName: '睡前故事', radioCover: 'https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=400&h=400&fit=crop', title: '寓言故事', duration: '38:15', desc: '伊索寓言故事集，小故事大道理。' },
        5013: { id: 5013, radioId: 501, radioName: '睡前故事', radioCover: 'https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=400&h=400&fit=crop', title: '原创故事', duration: '42:20', desc: '原创睡前小故事，给你一个甜甜的梦。' },
        5014: { id: 5014, radioId: 501, radioName: '睡前故事', radioCover: 'https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=400&h=400&fit=crop', title: '神话传说', duration: '40:45', desc: '中国神话传说，追寻古老的故事。' },
        5015: { id: 5015, radioId: 501, radioName: '睡前故事', radioCover: 'https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=400&h=400&fit=crop', title: '晚安童话', duration: '36:00', desc: '适合晚安的童话，让梦境充满美好。' },
        // 故事分类 - 历史故事
        5021: { id: 5021, radioId: 502, radioName: '历史故事', radioCover: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=400&h=400&fit=crop', title: '中国历史', duration: '52:30', desc: '中国上下五千年，精彩的历史瞬间。' },
        5022: { id: 5022, radioId: 502, radioName: '历史故事', radioCover: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=400&h=400&fit=crop', title: '世界历史', duration: '48:15', desc: '世界历史大事件，了解世界的过去。' },
        5023: { id: 5023, radioId: 502, radioName: '历史故事', radioCover: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=400&h=400&fit=crop', title: '历史人物', duration: '42:20', desc: '著名历史人物故事，他们的传奇人生。' },
        5024: { id: 5024, radioId: 502, radioName: '历史故事', radioCover: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=400&h=400&fit=crop', title: '历史谜团', duration: '44:45', desc: '未解的历史谜团，那些尘封的秘密。' },
        5025: { id: 5025, radioId: 502, radioName: '历史故事', radioCover: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=400&h=400&fit=crop', title: '历史趣闻', duration: '38:00', desc: '有趣的历史小故事，让历史不再枯燥。' },
        // 故事分类 - 名人传记
        5031: { id: 5031, radioId: 503, radioName: '名人传记', radioCover: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=400&fit=crop', title: '商业巨头', duration: '45:30', desc: '商业巨头的成功之路，马云、比尔盖茨们的故事。' },
        5032: { id: 5032, radioId: 503, radioName: '名人传记', radioCover: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=400&fit=crop', title: '科技先驱', duration: '42:15', desc: '科技领域的先驱者，乔布斯、爱因斯坦的传奇。' },
        5033: { id: 5033, radioId: 503, radioName: '名人传记', radioCover: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=400&fit=crop', title: '文化名人', duration: '38:45', desc: '文化艺术界名人，鲁迅、张爱玲的人生。' },
        5034: { id: 5034, radioId: 503, radioName: '名人传记', radioCover: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=400&fit=crop', title: '体育明星', duration: '40:20', desc: '体育界明星故事，姚明、梅西的奋斗历程。' },
        5035: { id: 5035, radioId: 503, radioName: '名人传记', radioCover: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=400&fit=crop', title: '历史伟人', duration: '46:00', desc: '改变世界的伟人，他们的故事激励后人。' },
        // 故事分类 - 民间传说
        5041: { id: 5041, radioId: 504, radioName: '民间传说', radioCover: 'https://images.unsplash.com/photo-1507838153414-b4b713384a76?w=400&h=400&fit=crop', title: '神话传说', duration: '42:30', desc: '中国神话故事，盘古开天、女娲造人的传说。' },
        5042: { id: 5042, radioId: 504, radioName: '民间传说', radioCover: 'https://images.unsplash.com/photo-1507838153414-b4b713384a76?w=400&h=400&fit=crop', title: '民间故事', duration: '38:15', desc: '各地民间故事，老一辈人口中的智慧。' },
        5043: { id: 5043, radioId: 504, radioName: '民间传说', radioCover: 'https://images.unsplash.com/photo-1507838153414-b4b713384a76?w=400&h=400&fit=crop', title: '鬼怪传说', duration: '44:45', desc: '神秘的鬼怪故事，聊斋志异的奇妙世界。' },
        5044: { id: 5044, radioId: 504, radioName: '民间传说', radioCover: 'https://images.unsplash.com/photo-1507838153414-b4b713384a76?w=400&h=400&fit=crop', title: '地方传说', duration: '40:00', desc: '各地的地方传说，每个地方都有自己的故事。' },
        5045: { id: 5045, radioId: 504, radioName: '民间传说', radioCover: 'https://images.unsplash.com/photo-1507838153414-b4b713384a76?w=400&h=400&fit=crop', title: '民俗故事', duration: '36:20', desc: '民俗相关的故事，传统文化的魅力。' },
        // 故事分类 - 科幻故事
        5051: { id: 5051, radioId: 505, radioName: '科幻故事', radioCover: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400&h=400&fit=crop', title: '星际探险', duration: '48:30', desc: '探索宇宙的奥秘，人类对星辰大海的向往。' },
        5052: { id: 5052, radioId: 505, radioName: '科幻故事', radioCover: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400&h=400&fit=crop', title: '未来世界', duration: '42:15', desc: '未来世界的想象，2050年的生活会是什么样？' },
        5053: { id: 5053, radioId: 505, radioName: '科幻故事', radioCover: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400&h=400&fit=crop', title: '人工智能', duration: '38:45', desc: 'AI的未来发展，机器人会取代人类吗？' },
        5054: { id: 5054, radioId: 505, radioName: '科幻故事', radioCover: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400&h=400&fit=crop', title: '科幻经典', duration: '44:00', desc: '经典科幻故事，三体、基地的宏大世界。' },
        5055: { id: 5055, radioId: 505, radioName: '科幻故事', radioCover: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400&h=400&fit=crop', title: '时空穿越', duration: '40:30', desc: '关于时空旅行，如果可以回到过去。' },
        // 故事分类 - 悬疑推理
        5061: { id: 5061, radioId: 506, radioName: '悬疑推理', radioCover: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=400&h=400&fit=crop', title: '侦探故事', duration: '45:30', desc: '经典侦探推理，福尔摩斯、波洛的智慧。' },
        5062: { id: 5062, radioId: 506, radioName: '悬疑推理', radioCover: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=400&h=400&fit=crop', title: '悬疑小说', duration: '42:15', desc: '悬疑小说解读，那些让人欲罢不能的故事。' },
        5063: { id: 5063, radioId: 506, radioName: '悬疑推理', radioCover: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=400&h=400&fit=crop', title: '推理谜题', duration: '38:45', desc: '烧脑推理谜题，挑战你的逻辑思维。' },
        5064: { id: 5064, radioId: 506, radioName: '悬疑推理', radioCover: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=400&h=400&fit=crop', title: '案件分析', duration: '40:20', desc: '著名案件分析，抽丝剥茧寻找真相。' },
        5065: { id: 5065, radioId: 506, radioName: '悬疑推理', radioCover: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=400&h=400&fit=crop', title: '悬疑剧场', duration: '46:00', desc: '悬疑故事剧场，身临其境的推理体验。' }
      };
      
      const found = programData[programId];
      if (found) {
        this.program = found;
        this.radio.name = found.radioName;
        this.radio.coverUrl = found.radioCover;
        this.loadRelatedPrograms(found.radioId);
      }
    },
    loadRelatedPrograms(radioId) {
      const relatedData = {
        1: [
          { id: 101, title: '月光下的思念', duration: '32:15' },
          { id: 102, title: '深夜咖啡馆', duration: '28:42' },
          { id: 103, title: '星空下的告白', duration: '35:08' },
          { id: 104, title: '雨夜的回忆', duration: '29:33' },
          { id: 105, title: '晚安，陌生人', duration: '31:20' }
        ],
        2: [
          { id: 201, title: '南方的冬天', duration: '26:18' },
          { id: 202, title: '那年的情书', duration: '30:45' },
          { id: 203, title: '乡间小路', duration: '24:32' },
          { id: 204, title: '远方的信', duration: '28:15' },
          { id: 205, title: '岁月如歌', duration: '32:00' }
        ],
        3: [
          { id: 301, title: '贝多芬月光奏鸣曲', duration: '35:20' },
          { id: 302, title: '莫扎特第40交响曲', duration: '28:45' },
          { id: 303, title: '肖邦夜曲精选', duration: '32:10' },
          { id: 304, title: '巴赫G弦上的咏叹调', duration: '26:30' },
          { id: 305, title: '维瓦尔第四季', duration: '42:15' }
        ],
        4: [
          { id: 401, title: '清晨的阳光', duration: '25:10' },
          { id: 402, title: '早安，世界', duration: '28:35' },
          { id: 403, title: '晨跑时光', duration: '30:20' },
          { id: 404, title: '咖啡与音乐', duration: '26:45' },
          { id: 405, title: '清晨的鸟鸣', duration: '24:15' }
        ],
        5: [
          { id: 501, title: '80年代经典电影金曲', duration: '38:20' },
          { id: 502, title: '武侠影视音乐精选', duration: '32:45' },
          { id: 503, title: '爱情电影主题曲', duration: '35:10' },
          { id: 504, title: '动画电影原声', duration: '29:30' },
          { id: 505, title: '经典港片配乐', duration: '33:15' }
        ],
        6: [
          { id: 601, title: '海岛风情', duration: '30:25' },
          { id: 602, title: '山间小路', duration: '27:40' },
          { id: 603, title: '城市漫步', duration: '29:15' },
          { id: 604, title: '草原之歌', duration: '32:30' },
          { id: 605, title: '星空下的露营', duration: '31:00' }
        ],
        201: [
          { id: 2011, title: '2024华语新歌榜', duration: '45:30' },
          { id: 2012, title: '周杰伦经典回顾', duration: '52:15' },
          { id: 2013, title: '情歌对唱合集', duration: '38:45' },
          { id: 2014, title: '影视OST精选', duration: '42:20' },
          { id: 2015, title: '抖音热门歌曲', duration: '35:10' }
        ],
        202: [
          { id: 2021, title: '80年代迪斯科', duration: '40:25' },
          { id: 2022, title: 'Billboard冠军单曲', duration: '48:15' },
          { id: 2023, title: '奥斯卡电影金曲', duration: '36:30' },
          { id: 2024, title: '摇滚传奇', duration: '45:00' },
          { id: 2025, title: '流行天后精选', duration: '42:45' }
        ],
        203: [
          { id: 2031, title: '电音派对精选', duration: '55:30' },
          { id: 2032, title: 'Chill电子氛围', duration: '48:20' },
          { id: 2033, title: 'EDM音乐节', duration: '60:00' },
          { id: 2034, title: 'Dubstep重低音', duration: '42:15' },
          { id: 2035, title: 'Future Bass', duration: '38:45' }
        ],
        204: [
          { id: 2041, title: '经典摇滚现场', duration: '58:30' },
          { id: 2042, title: '重金属盛宴', duration: '46:20' },
          { id: 2043, title: '朋克摇滚', duration: '38:15' },
          { id: 2044, title: '另类摇滚', duration: '44:45' },
          { id: 2045, title: '摇滚情歌', duration: '40:00' }
        ],
        205: [
          { id: 2051, title: '独立民谣', duration: '42:30' },
          { id: 2052, title: '独立摇滚', duration: '46:15' },
          { id: 2053, title: '独立电子', duration: '38:45' },
          { id: 2054, title: '独立女声', duration: '40:20' },
          { id: 2055, title: '独立现场', duration: '48:30' }
        ],
        206: [
          { id: 2061, title: '经典R&B', duration: '45:30' },
          { id: 2062, title: '当代R&B', duration: '42:15' },
          { id: 2063, title: 'Neo-Soul', duration: '38:45' },
          { id: 2064, title: 'R&B情歌', duration: '40:00' },
          { id: 2065, title: 'R&B派对', duration: '44:30' }
        ],
        301: [
          { id: 3011, title: '治愈系轻音乐', duration: '45:30' },
          { id: 3012, title: '心灵独白', duration: '38:15' },
          { id: 3013, title: '晚安治愈曲', duration: '42:20' },
          { id: 3014, title: '自然之声', duration: '36:45' },
          { id: 3015, title: '治愈故事', duration: '40:00' }
        ],
        302: [
          { id: 3021, title: '初恋的回忆', duration: '42:15' },
          { id: 3022, title: '热恋进行时', duration: '38:45' },
          { id: 3023, title: '异地恋心声', duration: '40:00' },
          { id: 3024, title: '失恋疗伤', duration: '44:30' },
          { id: 3025, title: '爱情箴言', duration: '36:15' }
        ],
        303: [
          { id: 3031, title: '励志演讲', duration: '48:30' },
          { id: 3032, title: '成功故事', duration: '42:15' },
          { id: 3033, title: '正能量语录', duration: '35:45' },
          { id: 3034, title: '自我提升', duration: '40:00' },
          { id: 3035, title: '心灵成长', duration: '46:20' }
        ],
        304: [
          { id: 3041, title: '职场烦恼', duration: '42:30' },
          { id: 3042, title: '人际关系', duration: '38:15' },
          { id: 3043, title: '家庭矛盾', duration: '44:45' },
          { id: 3044, title: '情感困惑', duration: '40:20' },
          { id: 3045, title: '人生选择', duration: '46:00' }
        ],
        305: [
          { id: 3051, title: '深夜独白', duration: '48:30' },
          { id: 3052, title: '失眠夜话', duration: '42:15' },
          { id: 3053, title: '深夜故事', duration: '38:45' },
          { id: 3054, title: '晚安曲', duration: '44:00' },
          { id: 3055, title: '深夜电台', duration: '50:00' }
        ],
        306: [
          { id: 3061, title: '幸福瞬间', duration: '40:30' },
          { id: 3062, title: '暖心故事', duration: '36:15' },
          { id: 3063, title: '感恩生活', duration: '42:20' },
          { id: 3064, title: '幸福秘诀', duration: '38:45' },
          { id: 3065, title: '美好生活', duration: '44:00' }
        ],
        501: [
          { id: 5011, title: '经典童话', duration: '45:30' },
          { id: 5012, title: '寓言故事', duration: '38:15' },
          { id: 5013, title: '原创故事', duration: '42:20' },
          { id: 5014, title: '神话传说', duration: '40:45' },
          { id: 5015, title: '晚安童话', duration: '36:00' }
        ],
        502: [
          { id: 5021, title: '中国历史', duration: '52:30' },
          { id: 5022, title: '世界历史', duration: '48:15' },
          { id: 5023, title: '历史人物', duration: '42:20' },
          { id: 5024, title: '历史谜团', duration: '44:45' },
          { id: 5025, title: '历史趣闻', duration: '38:00' }
        ],
        503: [
          { id: 5031, title: '商业巨头', duration: '45:30' },
          { id: 5032, title: '科技先驱', duration: '42:15' },
          { id: 5033, title: '文化名人', duration: '38:45' },
          { id: 5034, title: '体育明星', duration: '40:20' },
          { id: 5035, title: '历史伟人', duration: '46:00' }
        ],
        504: [
          { id: 5041, title: '神话传说', duration: '42:30' },
          { id: 5042, title: '民间故事', duration: '38:15' },
          { id: 5043, title: '鬼怪传说', duration: '44:45' },
          { id: 5044, title: '地方传说', duration: '40:00' },
          { id: 5045, title: '民俗故事', duration: '36:20' }
        ],
        505: [
          { id: 5051, title: '星际探险', duration: '48:30' },
          { id: 5052, title: '未来世界', duration: '42:15' },
          { id: 5053, title: '人工智能', duration: '38:45' },
          { id: 5054, title: '科幻经典', duration: '44:00' },
          { id: 5055, title: '时空穿越', duration: '40:30' }
        ],
        506: [
          { id: 5061, title: '侦探故事', duration: '45:30' },
          { id: 5062, title: '悬疑小说', duration: '42:15' },
          { id: 5063, title: '推理谜题', duration: '38:45' },
          { id: 5064, title: '案件分析', duration: '40:20' },
          { id: 5065, title: '悬疑剧场', duration: '46:00' }
        ]
      };
      
      this.relatedPrograms = (relatedData[radioId] || []).map((item, index) => ({
        ...item,
        index: index + 1
      }));
    },
    togglePlay() {
      this.isPlaying = !this.isPlaying;
      if (this.isPlaying) {
        uni.showToast({ title: `正在播放：${this.program.title}`, icon: 'none' });
      } else {
        uni.showToast({ title: '已暂停', icon: 'none' });
      }
    },
    prevProgram() {
      const currentIndex = this.relatedPrograms.findIndex(p => p.id === this.program.id);
      if (currentIndex > 0) {
        const prev = this.relatedPrograms[currentIndex - 1];
        this.goProgramDetail(prev);
      } else {
        uni.showToast({ title: '已经是第一首', icon: 'none' });
      }
    },
    nextProgram() {
      const currentIndex = this.relatedPrograms.findIndex(p => p.id === this.program.id);
      if (currentIndex < this.relatedPrograms.length - 1) {
        const next = this.relatedPrograms[currentIndex + 1];
        this.goProgramDetail(next);
      } else {
        uni.showToast({ title: '已经是最后一首', icon: 'none' });
      }
    },
    goProgramDetail(program) {
      uni.redirectTo({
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
  height: 320px;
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
  background: linear-gradient(to bottom, rgba(0, 0, 0, 0.3), rgba(0, 0, 0, 0.7));
}
.cover-content {
  position: relative;
  z-index: 10;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding-top: 60px;
}
.cover-image {
  width: 140px;
  height: 140px;
  border-radius: 16px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.4);
}
.radio-name {
  font-size: 14px;
  color: rgba(255, 255, 255, 0.8);
  margin-top: 12px;
}
.program-title {
  font-size: 24px;
  font-weight: bold;
  color: #fff;
  margin-top: 8px;
}
.program-desc {
  font-size: 13px;
  color: rgba(255, 255, 255, 0.7);
  margin-top: 8px;
  text-align: center;
  padding: 0 24px;
}

.player-section {
  background: #fff;
  margin: -30px 12px 12px;
  border-radius: 16px;
  padding: 20px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
  position: relative;
  z-index: 20;
}
.player-progress {
  margin-bottom: 20px;
}
.progress-bar {
  position: relative;
  height: 4px;
  background: #f0f0f0;
  border-radius: 2px;
}
.progress-fill {
  position: absolute;
  left: 0;
  top: 0;
  height: 100%;
  background: $red;
  border-radius: 2px;
}
.progress-thumb {
  position: absolute;
  top: 50%;
  width: 12px;
  height: 12px;
  background: #fff;
  border-radius: 50%;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
  transform: translate(-50%, -50%);
}
.progress-time {
  display: flex;
  justify-content: space-between;
  margin-top: 8px;
}
.current-time, .total-time {
  font-size: 11px;
  color: #999;
}
.player-controls {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 32px;
}
.control-btn {
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.control-icon {
  font-size: 20px;
  color: #666;
}
.play-btn {
  width: 64px;
  height: 64px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, $red, #d93636);
  border-radius: 50%;
  box-shadow: 0 6px 20px rgba(236, 65, 65, 0.4);
}
.play-btn.playing {
  background: $red;
}
.play-icon {
  font-size: 20px;
  color: #fff;
  margin-left: 2px;
}

.section {
  margin: 0 12px 16px;
  background: #fff;
  border-radius: 16px;
  padding: 16px;
}
.section-header {
  margin-bottom: 12px;
}
.section-title {
  font-size: 15px;
  font-weight: 600;
  color: #1a1a1a;
}

.intro-content {
  padding-top: 8px;
}
.intro-text {
  font-size: 13px;
  color: #666;
  line-height: 1.6;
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
.program-item.active {
  background: rgba(236, 65, 65, 0.05);
  margin: 0 -16px;
  padding: 12px 16px;
  border-radius: 8px;
}
.item-index {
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
.program-item.active .item-index {
  background: $red;
  color: #fff;
}
.item-info {
  flex: 1;
  overflow: hidden;
}
.item-title {
  font-size: 14px;
  color: #222;
  display: block;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.item-duration {
  font-size: 11px;
  color: #999;
  margin-top: 4px;
  display: block;
}
.item-playing {
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.playing-icon {
  font-size: 16px;
  color: $red;
  animation: pulse 1s infinite;
}

@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
}
</style>