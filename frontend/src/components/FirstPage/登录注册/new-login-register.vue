<template>
  <Transition name="fade">
    <div v-if="visible" class="login-modal" @click.self="$emit('close')">
      <div class="login-register-container">
        <div class="form-box">
          <div class="form-header">
            <div class="tab-switch">
              <span :class="{ active: activeTab === 'login' }" @click="switchTab('login')"
                >登录</span
              >
              <span :class="{ active: activeTab === 'register' }" @click="switchTab('register')"
                >注册</span
              >
            </div>
          </div>

          <!-- 登录表单 -->
          <div v-if="activeTab === 'login'" class="form-content">
            <h2>欢迎回来 <span class="wave">👋</span></h2>
            <div class="login-type-switch">
              <span :class="{ active: loginType === 'password' }" @click="loginType = 'password'"
                >密码登录</span
              >
              <span :class="{ active: loginType === 'code' }" @click="loginType = 'code'"
                >验证码登录</span
              >
            </div>

            <div class="form-group" :class="{ 'has-error': loginErrors.email }">
              <div class="input-with-icon">
                <i class="fas fa-envelope"></i>
                <input
                  type="email"
                  v-model="loginForm.email"
                  placeholder="请输入邮箱"
                  @input="validateLoginEmail"
                  style="color: #1a1a1a"
                />
              </div>
              <span class="error-message" v-if="loginErrors.email">{{ loginErrors.email }}</span>
            </div>

            <div
              class="form-group"
              v-if="loginType === 'password'"
              :class="{ 'has-error': loginErrors.password }"
            >
              <div class="input-with-icon">
                <i class="fas fa-lock"></i>
                <input
                  :type="showPassword ? 'text' : 'password'"
                  v-model="loginForm.password"
                  placeholder="请输入密码"
                  @input="validateLoginPassword"
                  style="color: #1a1a1a"
                />
                <i
                  class="password-toggle"
                  :class="showPassword ? 'fas fa-eye-slash' : 'fas fa-eye'"
                  @click="showPassword = !showPassword"
                ></i>
              </div>
              <span class="error-message" v-if="loginErrors.password">{{
                loginErrors.password
              }}</span>
            </div>

            <div
              class="form-group verification-group"
              v-else
              :class="{ 'has-error': loginErrors.verificationCode }"
            >
              <div class="input-with-icon">
                <i class="fas fa-shield-alt"></i>
                <input
                  type="text"
                  v-model="loginForm.verificationCode"
                  placeholder="请输入验证码"
                  @input="validateLoginCode"
                  style="color: #1a1a1a"
                />
              </div>
              <button
                :disabled="isCountingDown || !isLoginEmailValid"
                @click="sendVerificationCode"
                :class="{ counting: isCountingDown }"
              >
                {{ countDownText }}
              </button>
              <span class="error-message" v-if="loginErrors.verificationCode">{{
                loginErrors.verificationCode
              }}</span>
            </div>

            <button class="submit-btn" @click="handleLogin" :disabled="!isLoginFormValid">
              <span>登录</span>
              <i class="fas fa-arrow-right"></i>
            </button>
          </div>

          <!-- 注册表单 -->
          <div v-else class="form-content">
            <h2>创建账号 <span class="sparkle">✨</span></h2>
            <div class="form-group" :class="{ 'has-error': registerErrors.email }">
              <div class="input-with-icon">
                <i class="fas fa-envelope"></i>
                <input
                  type="email"
                  v-model="registerForm.email"
                  placeholder="请输入邮箱"
                  @input="validateRegisterEmail"
                  style="color: #1a1a1a"
                />
              </div>
              <span class="error-message" v-if="registerErrors.email">{{
                registerErrors.email
              }}</span>
            </div>

            <div class="form-group" :class="{ 'has-error': registerErrors.username }">
              <div class="input-with-icon">
                <i class="fas fa-user"></i>
                <input
                  type="text"
                  v-model="registerForm.username"
                  placeholder="请输入用户名"
                  @input="validateUsername"
                  style="color: #1a1a1a"
                />
              </div>
              <span class="error-message" v-if="registerErrors.username">{{
                registerErrors.username
              }}</span>
            </div>

            <div class="form-group" :class="{ 'has-error': registerErrors.password }">
              <div class="input-with-icon">
                <i class="fas fa-lock"></i>
                <input
                  :type="showRegisterPassword ? 'text' : 'password'"
                  v-model="registerForm.password"
                  placeholder="请输入密码"
                  @input="validateRegisterPassword"
                  style="color: #1a1a1a"
                />
                <i
                  class="password-toggle"
                  :class="showRegisterPassword ? 'fas fa-eye-slash' : 'fas fa-eye'"
                  @click="showRegisterPassword = !showRegisterPassword"
                ></i>
              </div>
              <span class="error-message" v-if="registerErrors.password">{{
                registerErrors.password
              }}</span>
            </div>

            <div class="form-group" :class="{ 'has-error': registerErrors.confirmPassword }">
              <div class="input-with-icon">
                <i class="fas fa-lock"></i>
                <input
                  :type="showConfirmPassword ? 'text' : 'password'"
                  v-model="registerForm.confirmPassword"
                  placeholder="请确认密码"
                  @input="validateConfirmPassword"
                  style="color: #1a1a1a"
                />
                <i
                  class="password-toggle"
                  :class="showConfirmPassword ? 'fas fa-eye-slash' : 'fas fa-eye'"
                  @click="showConfirmPassword = !showConfirmPassword"
                ></i>
              </div>
              <span class="error-message" v-if="registerErrors.confirmPassword">{{
                registerErrors.confirmPassword
              }}</span>
            </div>

            <button class="submit-btn" @click="handleRegister" :disabled="!isRegisterFormValid">
              <span>注册</span>
              <i class="fas fa-arrow-right"></i>
            </button>
          </div>
        </div>
      </div>
    </div>
  </Transition>
</template>

<script setup>
import { ref, computed } from 'vue'
import {ElNotification} from "element-plus";
import {useUserStore} from "@/stores/useUserStore.js";

// 添加 visible prop
const props = defineProps({
  visible: {
    type: Boolean,
    default: false,
  },
})

// 添加 close 事件
const emit = defineEmits(['close'])

// 表单状态
const activeTab = ref('login')
const loginType = ref('password')
const countdown = ref(0)
const showPassword = ref(false)
const showRegisterPassword = ref(false)
const showConfirmPassword = ref(false)

// 登录表单数据
const loginForm = ref({
  email: '',
  password: '',
  verificationCode: '',
})

// 注册表单数据
const registerForm = ref({
  email: '',
  username: '',
  password: '',
  confirmPassword: '',
})

// 错误信息
const loginErrors = ref({
  email: '',
  password: '',
  verificationCode: '',
})

const registerErrors = ref({
  email: '',
  username: '',
  password: '',
  confirmPassword: '',
})

// 验证规则
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d]{8,}$/

// 验证方法
const validateLoginEmail = () => {
  if (!loginForm.value.email) {
    loginErrors.value.email = '请输入邮箱'
  } else if (!emailRegex.test(loginForm.value.email)) {
    loginErrors.value.email = '请输入有效的邮箱地址'
  } else {
    loginErrors.value.email = ''
  }
}

const validateLoginPassword = () => {
  if (!loginForm.value.password) {
    loginErrors.value.password = '请输入密码'
  } else if (loginForm.value.password.length < 6) {
    loginErrors.value.password = '密码长度至少为6位'
  } else {
    loginErrors.value.password = ''
  }
}

const validateLoginCode = () => {
  if (!loginForm.value.verificationCode) {
    loginErrors.value.verificationCode = '请输入验证码'
  } else if (loginForm.value.verificationCode.length !== 6) {
    loginErrors.value.verificationCode = '验证码应为6位'
  } else {
    loginErrors.value.verificationCode = ''
  }
}

const validateRegisterEmail = () => {
  if (!registerForm.value.email) {
    registerErrors.value.email = '请输入邮箱'
  } else if (!emailRegex.test(registerForm.value.email)) {
    registerErrors.value.email = '请输入有效的邮箱地址'
  } else {
    registerErrors.value.email = ''
  }
}

const validateUsername = () => {
  if (!registerForm.value.username) {
    registerErrors.value.username = '请输入用户名'
  } else if (registerForm.value.username.length < 2) {
    registerErrors.value.username = '用户名长度至少为2位'
  } else {
    registerErrors.value.username = ''
  }
}

const validateRegisterPassword = () => {
  if (!registerForm.value.password) {
    registerErrors.value.password = '请输入密码'
  } else if (!passwordRegex.test(registerForm.value.password)) {
    registerErrors.value.password = '密码至少8位，包含大小写字母和数字'
  } else {
    registerErrors.value.password = ''
  }
  // 当密码改变时，重新验证确认密码
  if (registerForm.value.confirmPassword) {
    validateConfirmPassword()
  }
}

const validateConfirmPassword = () => {
  if (!registerForm.value.confirmPassword) {
    registerErrors.value.confirmPassword = '请确认密码'
  } else if (registerForm.value.confirmPassword !== registerForm.value.password) {
    registerErrors.value.confirmPassword = '两次输入的密码不一致'
  } else {
    registerErrors.value.confirmPassword = ''
  }
}

// 表单验证状态
const isLoginEmailValid = computed(() => {
  return loginForm.value.email && !loginErrors.value.email
})

const isLoginFormValid = computed(() => {
  if (loginType.value === 'password') {
    return isLoginEmailValid.value && loginForm.value.password && !loginErrors.value.password
  } else {
    return (
      isLoginEmailValid.value &&
      loginForm.value.verificationCode &&
      !loginErrors.value.verificationCode
    )
  }
})

const isRegisterFormValid = computed(() => {
  return (
    !Object.values(registerErrors.value).some((error) => error) &&
    Object.values(registerForm.value).every((value) => value)
  )
})

// 倒计时相关
const isCountingDown = computed(() => countdown.value > 0)
const countDownText = computed(() => {
  return isCountingDown.value ? `${countdown.value}秒后重试` : '发送验证码'
})

// 切换表单时重置数据
const switchTab = (tab) => {
  activeTab.value = tab
  loginForm.value = { email: '', password: '', verificationCode: '' }
  registerForm.value = { email: '', username: '', password: '', confirmPassword: '' }
  loginErrors.value = { email: '', password: '', verificationCode: '' }
  registerErrors.value = { email: '', username: '', password: '', confirmPassword: '' }
  showPassword.value = false
  showRegisterPassword.value = false
  showConfirmPassword.value = false
}

// 发送验证码
const sendVerificationCode = () => {
  if (isCountingDown.value || !isLoginEmailValid.value) return

  console.log('发送验证码到邮箱：', loginForm.value.email)
  fetch('http://localhost:5000/auth/send-code', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      email: loginForm.value.email,
      passWord:null,
      verificationCode: null
    }),
  }).then(response => response.json())
  .then(data => {
    console.log(data);
    if (data.code===200)
    {
      ElNotification.success({
        title: '验证码发送成功',
        message: '验证码已发送到您的邮箱，请查收。',
        duration: 1000,
      })
      countdown.value = 30
      const timer = setInterval(() => {
        countdown.value--
        if (countdown.value <= 0) {
          clearInterval(timer)
        }
      }, 1000)
    }
    else
    {
      ElNotification.error({
        title: '验证码发送失败',
        message: '验证码发送失败，请稍后再试。',
        duration: 1000,
      })
    }
  })

}

// 登录处理
const handleLogin = () => {
  if (!isLoginFormValid.value) return

  console.log('登录表单数据：', loginForm.value)
  console.log('登录方式：', loginType.value)
  if (loginType.value === 'password') {
    fetch('http://localhost:5000/auth/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email: loginForm.value.email,
        passWord: loginForm.value.password,
        verificationCode: null,
      }),
    })
    .then(response => response.json())
    .then(data => {
      console.log(data);
      if (data.code===200){
        useUserStore().setUserInfo(data.data.user)
        console.log(localStorage.getItem( 'token'),"zhiqiande")
        localStorage.removeItem('token')
        localStorage.setItem('token', JSON.stringify(data.data.token))
        console.log(localStorage.getItem('token'),"xianzaide")
        ElNotification.success({
          title: '登录成功',
          message: '您已成功登录。',
          duration: 500,
        })
        emit('close')
      }else{
        ElNotification.error({
          title: '登录失败',
          message: '用户名或密码错误，请重新输入。',
          duration: 1000,
        })
      }
    })
  }
  if  (loginType.value === 'code') {
    fetch('http://localhost:5000/auth/verify-code', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email: loginForm.value.email,
        passWord: null,
        verificationCode: loginForm.value.verificationCode,
      })
    }).then(response => response.json())
      .then(data => {
        if (data.code===200){
          useUserStore().setUserInfo(data.data.user)
           localStorage.removeItem('token')
          localStorage.setItem('token', JSON.stringify(data.data.token))
          ElNotification.success({
            title: '登录成功',
            message: '您已成功登录。',
            duration: 1000,
          })
          emit('close')
        }else{
          ElNotification.error({
            title: '登录失败',
            message: '验证码错误，请重新输入。',
            duration: 1000,
          })
        }
      })
    }
}

// 注册处理
const handleRegister = () => {
  if (!isRegisterFormValid.value) return

  // TODO: 实现注册逻辑
  console.log('注册表单数据：', registerForm.value)
  fetch('http://localhost:5000/auth/register', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      email: registerForm.value.email,
      userName: registerForm.value.username,
      passWord: registerForm.value.password,
    }),
  }).then(response => response.json())
  .then(data => {
    if (data.code===200){
      useUserStore().setUserInfo(data.user)
      ElNotification.success({
        title: '注册成功',
        message: '您已成功注册。',
        duration: 1000,
      })
      emit('close')
    }else {
      ElNotification.error({
        title: '注册失败',
        message: '请稍后尝试',
        duration: 1000,
      })
    }
  })
}
</script>

<style scoped>
.login-modal {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}

.login-register-container {
  width: 100%;
  max-width: 420px;
  padding: 0;
  transform: translateY(0);
  transition: transform 0.3s ease;
  background: rgba(255, 255, 255, 0.95);
  border-radius: 20px;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.2);
  backdrop-filter: blur(10px);
}

.form-header {
  margin-bottom: 30px;
}

.tab-switch {
  display: flex;
  background: #f0f0f0;
  border-radius: 12px;
  padding: 4px;
}

.tab-switch span {
  flex: 1;
  text-align: center;
  padding: 12px;
  cursor: pointer;
  color: #666;
  transition: all 0.3s ease;
  border-radius: 8px;
  font-weight: 500;
}

.tab-switch span.active {
  background: #6b73ff;
  color: white;
}

.form-content h2 {
  text-align: center;
  color: #333;
  margin-bottom: 30px;
  font-size: 24px;
  font-weight: 600;
}

.wave {
  display: inline-block;
  animation: wave 1s infinite;
}

.sparkle {
  display: inline-block;
  animation: sparkle 1.5s infinite;
}

.login-type-switch {
  display: flex;
  justify-content: center;
  margin-bottom: 25px;
  gap: 15px;
}

.login-type-switch span {
  cursor: pointer;
  color: #666;
  padding: 8px 16px;
  border-radius: 20px;
  transition: all 0.3s ease;
  font-size: 14px;
  border: 1px solid #ddd;
}

.login-type-switch span.active {
  background: #6b73ff;
  color: white;
  border-color: #6b73ff;
}

.form-group {
  margin-bottom: 20px;
  position: relative;
}

.input-with-icon {
  position: relative;
  display: flex;
  align-items: center;
}

.input-with-icon i:not(.password-toggle) {
  position: absolute;
  left: 12px;
  color: #999;
  font-size: 16px;
}

.input-with-icon input {
  width: 100%;
  padding: 12px 15px 12px 35px;
  border: 2px solid #e0e0e0;
  border-radius: 12px;
  outline: none;
  transition: all 0.3s ease;
  font-size: 14px;
}

.input-with-icon input:focus {
  border-color: #6b73ff;
  box-shadow: 0 0 0 3px rgba(107, 115, 255, 0.1);
}

.password-toggle {
  position: absolute;
  right: 12px;
  color: #999;
  cursor: pointer;
  font-size: 16px;
}

.has-error input {
  border-color: #ff4d4f;
}

.error-message {
  color: #ff4d4f;
  font-size: 12px;
  margin-top: 5px;
  display: block;
}

.verification-group {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 10px;
}

.verification-group button {
  padding: 0 20px;
  height: 44px;
  background: #6b73ff;
  color: white;
  border: none;
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.3s ease;
  font-weight: 500;
  white-space: nowrap;
}

.verification-group button:disabled {
  background: #ccc;
  cursor: not-allowed;
}

.verification-group button.counting {
  background: #ccc;
}

.submit-btn {
  width: 100%;
  padding: 14px;
  background: #6b73ff;
  color: white;
  border: none;
  border-radius: 12px;
  cursor: pointer;
  font-size: 16px;
  font-weight: 600;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
}

.submit-btn:hover:not(:disabled) {
  background: #5158ff;
  transform: translateY(-1px);
}

.submit-btn:disabled {
  background: #ccc;
  cursor: not-allowed;
}

.submit-btn i {
  transition: transform 0.3s ease;
}

.submit-btn:hover:not(:disabled) i {
  transform: translateX(5px);
}

@keyframes wave {
  0%,
  100% {
    transform: rotate(0deg);
  }
  25% {
    transform: rotate(-10deg);
  }
  75% {
    transform: rotate(10deg);
  }
}

@keyframes sparkle {
  0%,
  100% {
    opacity: 1;
    transform: scale(1);
  }
  50% {
    opacity: 0.5;
    transform: scale(0.8);
  }
}

@media (max-width: 480px) {
  .form-box {
    padding: 30px 20px;
  }
}

/* 添加过渡动画 */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.fade-enter-active .login-register-container {
  animation: slideIn 0.3s ease;
}

.fade-leave-active .login-register-container {
  animation: slideOut 0.3s ease;
}

@keyframes slideIn {
  from {
    transform: translateY(50px);
    opacity: 0;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
}

@keyframes slideOut {
  from {
    transform: translateY(0);
    opacity: 1;
  }
  to {
    transform: translateY(50px);
    opacity: 0;
  }
}
</style>
