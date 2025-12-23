<template>
    <!-- 新增：添加全局背景容器 -->
    <div class="login-bg">
        <div class="login-container">
            <!-- 左侧图片区域 -->
            <div class="img" :class="{ 'active': isSignUp }">
                <div class="img-overlay">
                    <h2 class="img-title">青年志愿服务平台</h2>
                    <p class="img-subtitle">让温暖服务走进寻常百姓家</p>
                    <div class="switch-buttons">
                        <el-button @click="switchToLogin" v-if="isSignUp" class="switch-btn">已有账号？立即登录</el-button>
                        <el-button @click="switchToRegister" v-else class="switch-btn">没有账号？立即注册</el-button>
                    </div>
                </div>
            </div>

            <!-- 右侧表单区域 -->
            <div class="form-container" :class="{ 'active': isSignUp }">
                <div class="forms-wrapper">
                    <!-- 登录表单 -->
                    <div class="form-wrapper login-form-wrapper" :class="{ 'active': !isSignUp }">
                        <el-form class="login-form" @submit.prevent="handleLogin" :model="loginForm"
                            :rules="loginRules">
                            <h1 class="login-title">登录</h1>

                            <el-form-item label="用户名" prop="userAccount" class="form-item">
                                <el-input v-model="loginForm.userAccount" placeholder="请输入用户名"
                                    prefix-icon="el-icon-user" @input="loginErrors.userAccount = ''"
                                    class="input-field"></el-input>
                            </el-form-item>

                            <el-form-item label="密码" prop="userPassword" class="form-item">
                                <el-input v-model="loginForm.userPassword" placeholder="请输入密码" type="password"
                                    prefix-icon="el-icon-lock" @input="loginErrors.userPassword = ''"
                                    class="input-field"></el-input>
                            </el-form-item>

                            <div class="form-options">
                                <el-checkbox v-model="loginForm.rememberMe">记住密码</el-checkbox>
                                <a href="#" class="forgot-password">忘记密码？</a>
                            </div>

                            <el-form-item>
                                <el-button type="primary" class="btn primary-btn" @click="handleLogin" block>
                                    登录
                                </el-button>
                            </el-form-item>
                        </el-form>
                    </div>

                    <!-- 注册表单 -->
                    <div class="form-wrapper register-form-wrapper" :class="{ 'active': isSignUp }">
                        <el-form class="register-form" @submit.prevent="handleRegister" :model="registerForm"
                            :rules="RegisterRules">
                            <h1 class="login-title">注册</h1>
                            <el-form-item label="用户名" prop="userAccount" class="form-item">
                                <el-input v-model="registerForm.userAccount" placeholder="请输入用户名"
                                    @input="registerErrors.userAccount = ''" class="input-field"></el-input>
                            </el-form-item>
                            <el-form-item label="密码" prop="userPassword" class="form-item">
                                <el-input v-model="registerForm.userPassword" placeholder="请输入密码" type="password"
                                    @input="registerErrors.userPassword = ''" class="input-field"></el-input>
                            </el-form-item>
                            <el-form-item label="确认密码" prop="checkPassword" class="form-item">
                                <el-input v-model="registerForm.checkPassword" placeholder="请确认密码" type="password"
                                    @input="registerErrors.checkPassword = ''" class="input-field"></el-input>
                            </el-form-item>
                            <el-form-item>
                                <el-button type="primary" class="btn primary-btn" @click="handleRegister" block>
                                    注册
                                </el-button>
                            </el-form-item>
                        </el-form>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>


<script setup name="Login">
import { useRouter, useRoute } from 'vue-router';
import { ref, reactive, nextTick, onMounted } from 'vue';
import { ElMessage } from 'element-plus';
import { userRegisterService, loginService } from '@/api/user/user.js'
import { useUserStore } from '@/stores/modules/user.js'

// 在Vue 3 Composition API中使用路由
const router = useRouter();
const route = useRoute();

// 响应式状态，控制当前是登录还是注册视图
const isSignUp = ref(false);

// 组件挂载时检查路由参数
onMounted(() => {
    // 获取路由参数，默认显示登录表单
    const showForm = route.query.showForm;
    if (showForm === 'register') {
        isSignUp.value = true;
    } else {
        isSignUp.value = false;
    }
});


// 登录表单数据
const loginForm = reactive({
    userAccount: '',
    userPassword: '',
    userRole: 0,
    rememberMe: false
});

const loginRules = ref({
    userAccount: [
        { required: true, message: '请输入用户名', trigger: 'blur' },
        { min: 2, max: 15, message: '用户名长度必须在2到15个字符之间', trigger: 'blur' }
    ],
    userPassword: [
        { required: true, message: '请输入密码', trigger: 'blur' },
        { min: 6, max: 20, message: '密码长度必须在6到20个字符之间', trigger: 'blur' }
    ]
});

// 注册表单数据
const registerForm = reactive({
    userAccount: '',
    userPassword: '',
    checkPassword: '',
    userRole: 0
});

const RegisterRules = ref({
    userAccount: [
        { required: true, message: '请输入用户名', trigger: 'blur' },
        { min: 2, max: 15, message: '用户名长度必须在2到15个字符之间', trigger: 'blur' }
    ],
    userPassword: [
        { required: true, message: '请输入密码', trigger: 'blur' },
        { min: 6, max: 20, message: '密码长度必须在6到20个字符之间', trigger: 'blur' }
    ],
    checkPassword: [
        { required: true, message: '请再次输入密码', trigger: 'blur' },
        { min: 6, max: 20, message: '密码长度必须在6到20个字符之间', trigger: 'blur' },
        {
            validator: (rule, value, callback) => {
                if (value !== registerForm.userPassword) {
                    callback(new Error('两次输入密码不一致'))
                } else {
                    callback()
                }
            },
            trigger: 'blur'
        }
    ]
})

// 错误提示
const loginErrors = reactive({
    userAccount: '',
    userPassword: ''
});

const registerErrors = reactive({
    userAccount: '',
    userPassword: '',
    checkPassword: ''
});

// 清除错误提示
const clearErrors = () => {
    // 清除登录错误
    loginErrors.userAccount = '';
    loginErrors.userPassword = '';
    // 清除注册错误
    registerErrors.userAccount = '';
    registerErrors.userPassword = '';
    registerErrors.checkPassword = '';
};

// 切换到登录视图
const switchToLogin = () => {
    clearErrors();
    // 添加一个小的延迟以确保动画流畅
    nextTick(() => {
        isSignUp.value = false;
    });
};

// 切换到注册视图
const switchToRegister = () => {
    clearErrors();
    // 添加一个小的延迟以确保动画流畅
    nextTick(() => {
        isSignUp.value = true;
    });
};



// 使用已导入的useUserStore，不要重复定义
// 处理登录按钮点击事件
const handleLogin = async () => {
    try {
        // 正确验证reactive对象形式的loginForm
        const { userAccount, userPassword } = loginForm; // 正确解构变量
        const res = await loginService({ userAccount, userPassword });
        console.log('开始登陆', res);
        if (res && res.data) { //检查对象是否存在
            const userInfo = {
                ...res.data,
                token: res.data.token || ''
            };
            window.sessionStorage.setItem('user', JSON.stringify(userInfo));
            ///useUserStore.setToken(userInfo.token);
            console.log("获取token信息", window.sessionStorage.getItem('user'));
        }
        ElMessage.success('登录成功');
        router.push({ name: 'forum' });
    } catch (error) {
        console.error('登录失败:', error);
        ElMessage.error('登录失败，请重试');
    }
};



// 处理注册按钮点击事件
const handleRegister = async () => {
    try {
        //从registerForm中解构所需字段
        const { userAccount, userPassword, checkPassword, userRole } = registerForm;
        //调用注册接口，获取返回的用户信息
        const res = await userRegisterService({ userAccount, userPassword, checkPassword, userRole });
        // 如果服务器返回了用户信息和token，存储到sessionStorage
        if (res && res.data) {
            const userInfo = {
                ...res.data,
                token: res.data.token || ''
            };
            window.sessionStorage.setItem('user', JSON.stringify(userInfo));
            useUserStore.setToken(userInfo.token);
        }
        ElMessage.success('注册成功，请登录');
        // 切换到登录表单
        switchToLogin();
    } catch (error) {
        console.error('注册失败:', error);
        ElMessage.error('注册失败，请重试');
    }
};
</script>

<style scoped>
/* 新增：全局背景样式 */
.login-bg {
    /* 固定定位覆盖整个页面 */
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    /* 使用与主题色相关的渐变背景 */
    background: linear-gradient(135deg, #e8f5e8 0%, #c8e6c9 50%, #a5d6a7 100%);
    /* 添加一些装饰性图案 */
    background-image:
        radial-gradient(#28a745 0.5px, transparent 0.5px),
        radial-gradient(#28a745 0.5px, #e8f5e8 0.5px);
    background-size: 20px 20px;
    background-position: 0 0, 10px 10px;
    background-blend-mode: overlay;
    /* 设置z-index确保在最底层 */
    z-index: 1;
}

/* 登录容器样式 */
.login-container {
    /* 设置容器在页面中居中 */
    position: absolute;
    width: 900px;
    max-width: 90%;
    height: 500px;
    left: 50%;
    top: 50%;
    transform: translate(-50%, -50%);
    /* 添加圆角 */
    border-radius: 12px;
    /* 添加阴影效果 */
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
    /* 溢出隐藏 */
    overflow: hidden;
    /* 设置z-index确保显示在页面上层 */
    z-index: 10;
}

/* 左侧图片区域样式 */
.img {
    position: absolute;
    top: 0;
    left: 0;
    width: 50%;
    height: 100%;
    background-image: url('@/assets/img/laoren4.jpg');
    background-size: cover;
    background-position: center;
    z-index: 2;
    display: flex;
    justify-content: center;
    align-items: center;
    box-shadow: 0 5px 45px rgba(0, 0, 0, 0.25);
    transition: transform 0.5s ease-in-out;
}

/* 当切换到注册视图时，图片区域向右移动 */
.img.active {
    transform: translateX(100%);
}

/* 图片上方的遮罩层 */
.img-overlay {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(40, 167, 69, 0.7);
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    transition: all 0.3s ease;
}

/* 图片上的标题样式 */
.img-title {
    color: white;
    font-size: 28px;
    font-weight: bold;
    margin-bottom: 15px;
    text-align: center;
}

/* 图片上的副标题样式 */
.img-subtitle {
    color: white;
    font-size: 16px;
    text-align: center;
    padding: 0 20px;
    margin-bottom: 30px;
}

/* 切换按钮容器 */
.switch-buttons {
    margin-top: 20px;
}

/* 切换按钮样式 */
.switch-btn {
    background-color: transparent;
    border: 2px solid white;
    color: white;
    padding: 10px 20px;
    border-radius: 25px;
    cursor: pointer;
    font-weight: 500;
    transition: all 0.3s ease;
}

.switch-btn:hover {
    background-color: white;
    color: #28a745;
    transform: scale(1.05);
}

/* 右侧表单容器样式 */
.form-container {
    position: absolute;
    top: 0;
    right: 0;
    width: 50%;
    height: 100%;
    background-color: white;
    z-index: 1;
    transition: transform 0.5s ease-in-out;
}

/* 当切换到注册视图时，表单区域向左移动 */
.form-container.active {
    transform: translateX(-100%);
}

/* 表单包装器 */
.forms-wrapper {
    position: relative;
    width: 100%;
    height: 100%;
    display: flex;
}

/* 单个表单包装器 */
.form-wrapper {
    position: absolute;
    width: 100%;
    height: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 50px 40px;
    transition: opacity 0.5s cubic-bezier(0.4, 0, 0.2, 1), transform 0.5s cubic-bezier(0.4, 0, 0.2, 1);
    opacity: 0;
    transform: translateX(20px);
    pointer-events: none;
}

/* 激活状态的表单 */
.form-wrapper.active {
    opacity: 1;
    transform: translateX(0);
    z-index: 2;
    pointer-events: all;
}

/* 输入框样式 */
.input-field {
    transition: all 0.3s ease;
    border-radius: 8px;
}

.input-field:focus-within {
    border-color: #28a745;
    box-shadow: 0 0 0 2px rgba(40, 167, 69, 0.2);
}



/* 错误抖动动画 */
@keyframes shake {

    0%,
    100% {
        transform: translateX(0);
    }

    20%,
    60% {
        transform: translateX(-5px);
    }

    40%,
    80% {
        transform: translateX(5px);
    }
}

/* 主要按钮样式 */
.primary-btn {
    position: relative;
    overflow: hidden;
}

.primary-btn::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
    transition: all 0.6s ease;
}

.primary-btn:hover::before {
    left: 100%;
}

.primary-btn:active {
    transform: scale(0.98);
}

/* 登录表单样式 */
.login-form,
.register-form {
    width: 100%;
    max-width: 300px;
}

/* 登录标题样式 */
.login-title {
    color: #28a745;
    font-size: 28px;
    font-weight: bold;
    text-align: center;
    margin-bottom: 40px;
}

/* 表单元素样式 */
.form-item {
    margin-bottom: 25px;
}

/* 表单选项样式 */
.form-options {
    display: flex;
    justify-content: space-between;
    margin-bottom: 30px;
    color: #666;
}

/* 忘记密码链接样式 */
.forgot-password {
    color: #28a745;
    text-decoration: none;
    transition: color 0.3s ease;
}

/* 鼠标悬停时改变链接颜色 */
.forgot-password:hover {
    color: #218838;
}

/* 登录按钮样式 */
.btn {
    width: 100%;
    background-color: #28a745;
    border-color: #28a745;
    font-size: 16px;
    padding: 12px 0;
    transition: all 0.3s ease;
}

/* 鼠标悬停时改变按钮样式 */
.btn:hover {
    background-color: #218838;
    border-color: #1e7e34;
    transform: scale(1.02);
}

/* 响应式设计 */
@media (max-width: 768px) {
    .login-container {
        height: 80vh;
        max-height: 600px;
    }

    .img,
    .form-container {
        width: 100%;
    }

    .img {
        height: 50%;
        bottom: 0;
        top: auto;
    }

    .img.active {
        transform: translateY(-100%);
    }

    .form-container {
        height: 50%;
    }

    .form-container.active {
        transform: translateY(100%);
    }
}
</style>
