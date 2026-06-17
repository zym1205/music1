<template>
  <view class="login-page">
    <!-- 顶部品牌区 -->
    <view class="login-header">
      <view class="header-bg">
        <view class="bg-circle circle-1"></view>
        <view class="bg-circle circle-2"></view>
        <view class="bg-circle circle-3"></view>
      </view>
      <view class="header-logo">
        <image
          class="logo-img"
          src="/static/images/tubiao.jpg"
          mode="aspectFill"
        />
        <text class="logo-title">网易云音乐</text>
        <text class="logo-subtitle">音乐的力量</text>
      </view>
    </view>

    <!-- 登录表单 -->
    <view class="login-form">


      <view class="input-group">
        <SvgIcon name="user" :size="18" color="#999" />
        <input
          class="input-field"
          v-model="form.name"
          type="text"
          placeholder="请输入姓名"
          maxlength="20"
        />
      </view>

      <view class="input-group">
        <SvgIcon name="lock" :size="18" color="#999" />
        <input
          class="input-field"
          v-model="form.password"
          :type="passwordVisible ? 'text' : 'password'"
          placeholder="请输入学号"
          maxlength="20"
        />
        <view class="toggle-pwd" @click="passwordVisible = !passwordVisible">
          <SvgIcon :name="passwordVisible ? 'eye' : 'eye-off'" :size="18" color="#999" />
        </view>
      </view>

      <view v-if="errorMsg" class="error-tip">
        <text>{{ errorMsg }}</text>
      </view>

      <button
        class="login-btn"
        :class="{ loading: loading }"
        hover-class="login-btn-active"
        @click="handleLogin"
        :disabled="loading"
      >
        {{ loading ? '登录中...' : '登  录' }}
      </button>

      <view v-if="toast.show" class="toast">{{ toast.msg }}</view>

      <view class="test-tip">
        <text class="test-tip-title">测试账号</text>
        <text class="test-tip-info">用户名：姓名 ｜ 密码：学号</text>
      </view>
    </view>

    <view class="login-footer">
      <text class="footer-text">登录即表示同意《用户协议》和《隐私政策》</text>
    </view>
  </view>
</template>

<script>
import SvgIcon from '@/components/icons/SvgIcon.vue';

export default {
  components: { SvgIcon },
  data() {
    return {
      form: {
        name: '',
        password: ''
      },
      passwordVisible: false,
      errorMsg: '',
      loading: false,
      toast: {
        show: false,
        msg: ''
      }
    };
  },
  methods: {
    showToast(msg) {
      this.toast = { show: true, msg };
      setTimeout(() => {
        this.toast.show = false;
      }, 1500);
    },
    handleLogin() {
      this.errorMsg = '';
      if (!this.form.name.trim()) {
        this.errorMsg = '请输入姓名';
        return;
      }
      if (!this.form.password.trim()) {
        this.errorMsg = '请输入学号';
        return;
      }
      this.loading = true;
      setTimeout(() => {
        this.loading = false;
        const pwd = this.form.password.trim();
        if (!/^\d+$/.test(pwd)) {
          this.errorMsg = '学号必须为纯数字';
          return;
        }
        if (pwd.length > 10) {
          this.errorMsg = '学号不能超过10位数字';
          return;
        }
        uni.setStorageSync('isLogin', true);
        uni.setStorageSync('userInfo', JSON.stringify({
          name: this.form.name.trim()
        }));
        this.showToast('登录成功');
        setTimeout(() => {
          uni.switchTab({ url: '/pages/index/index' });
        }, 800);
      }, 1000);
    }
  }
};
</script>

<style lang="scss" scoped>
$red: #ec4141;

.login-page {
  min-height: 100vh;
  background: #fff;
  display: flex;
  flex-direction: column;
}

/* 头部 */
.login-header {
  height: 240px;
  position: relative;
  overflow: hidden;
}
.header-bg {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(135deg, #ec4141 0%, #d43535 40%, #c62f2f 100%);
}
.bg-circle {
  position: absolute;
  border-radius: 50%;
  background: rgba(255,255,255,0.08);
}
.circle-1 {
  width: 200px;
  height: 200px;
  top: -80px;
  right: -50px;
}
.circle-2 {
  width: 120px;
  height: 120px;
  top: 40px;
  left: -30px;
}
.circle-3 {
  width: 80px;
  height: 80px;
  bottom: 10px;
  right: 60px;
}
.header-logo {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100%;
  padding-top: 20px;
}
.logo-img {
  width: 64px;
  height: 64px;
  border-radius: 50%;
  border: 2px solid rgba(255,255,255,0.4);
  margin-bottom: 10px;
  background: rgba(255,255,255,0.2);
}
.logo-title {
  font-size: 24px;
  font-weight: bold;
  color: #fff;
  letter-spacing: 4px;
}
.logo-subtitle {
  font-size: 12px;
  color: rgba(255,255,255,0.7);
  margin-top: 6px;
  letter-spacing: 3px;
}

/* 表单 */
.login-form {
  flex: 1;
  padding: 30px 30px 20px;
  margin-top: -20px;
  background: #fff;
  border-radius: 20px 20px 0 0;
  position: relative;
  z-index: 2;
}
.form-title {
  font-size: 20px;
  font-weight: bold;
  color: #333;
  margin-bottom: 25px;
  text-align: center;
}
.input-group {
  display: flex;
  align-items: center;
  height: 48px;
  background: #f6f6f6;
  border-radius: 24px;
  padding: 0 18px;
  margin-bottom: 15px;
  border: 1px solid transparent;
  transition: border-color 0.2s;
}
.input-group:focus-within {
  border-color: $red;
  background: #fff;
}
.input-icon {
  margin-right: 10px;
  width: 22px;
  text-align: center;
}
.input-field {
  flex: 1;
  height: 100%;
  font-size: 14px;
  color: #333;
  border: none;
  outline: none;
  background: transparent;
}
.toggle-pwd {
  padding: 4px;
  margin-left: 2px;
  display: flex;
  align-items: center;
}
.error-tip {
  text-align: center;
  padding: 5px 0;
  margin-bottom: 5px;
  color: $red;
  font-size: 12px;
}

/* 按钮 */
.login-btn {
  width: 100%;
  height: 48px;
  background: linear-gradient(135deg, #ec4141, #d43535);
  color: #fff;
  font-size: 16px;
  font-weight: bold;
  border-radius: 24px;
  border: none;
  margin-top: 10px;
  letter-spacing: 4px;
}
.login-btn.loading {
  opacity: 0.7;
}
.login-btn-active {
  opacity: 0.85;
  transform: scale(0.98);
}

/* Toast */
.toast {
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  background: rgba(0,0,0,0.75);
  color: #fff;
  padding: 12px 24px;
  border-radius: 8px;
  font-size: 14px;
  z-index: 9999;
  pointer-events: none;
}

/* 测试提示 */
.test-tip {
  margin-top: 20px;
  text-align: center;
  background: #fdf6f6;
  border-radius: 6px;
  padding: 12px;
  border: 1px solid #fce4e4;
}
.test-tip-title {
  display: block;
  font-size: 12px;
  color: $red;
  font-weight: bold;
  margin-bottom: 5px;
}
.test-tip-info {
  font-size: 10px;
  color: #999;
}

/* 底部 */
.login-footer {
  padding: 10px 30px 30px;
  text-align: center;
}
.footer-text {
  font-size: 10px;
  color: #ccc;
}
</style>
