<template>
  <header class="global-nav">
    <div class="nav-container">
      <div class="nav-logo">
        <router-link to="/">青年志愿服务平台</router-link>
      </div>
      <nav class="nav-menu">
        <router-link to="forum" class="nav-item" active-class="active">论坛</router-link>
        <router-link to="match" class="nav-item" active-class="active">志愿服务匹配</router-link>
        <router-link to="ai" class="nav-item" active-class="active">智能指导</router-link>
        <router-link to="/" class="nav-item" active-class="active">知识问答</router-link>
      </nav>
      <div class="nav-user">
        <div class="user-menu">

          <el-dropdown @command="handleCommand">
            <!-- 使用计算属性动态绑定头像 -->
            <img :src="userAvatar" alt="用户头像" class="user-avatar"></img>
            <template #dropdown>
              <el-dropdown-menu>
                <el-dropdown-item command="profile">
                  <el-icon>
                    <User />
                  </el-icon>个人中心
                </el-dropdown-item>
                <el-dropdown-item command="logout" divided>
                  <el-icon>
                    <SwitchButton />
                  </el-icon>退出登录
                </el-dropdown-item>
              </el-dropdown-menu>
            </template>
          </el-dropdown>
        </div>

        <span class="user-welcome">欢迎，志愿者{{ username }}</span>
      </div>
    </div>

    <router-view></router-view>
  </header>
</template>

<script setup>
import { useRouter } from 'vue-router';
import { computed } from 'vue';
import { logoutService } from '@/api/user/user';
import { ElMessage } from 'element-plus';

const router = useRouter(); // 获取router实例

const user = window.sessionStorage.getItem('user');
const username = user ? JSON.parse(user).username : '';

const handleCommand = (command) => {
  if (command === 'logout') {
    handleLogout();
  } else if (command === 'profile') {
    // 处理个人中心逻辑
    router.push('/user-center');
  }
}

// 退出登录逻辑
const handleLogout = async () => {
  try {
    // 调用后端退出登录接口（如果存在）
    if (logoutService) {
      await logoutService();
    }

    // 清除本地存储的用户信息
    window.sessionStorage.removeItem('user');
    // 也可以清除其他相关的存储信息
    window.sessionStorage.removeItem('token');

    // 显示成功消息
    ElMessage.success('退出登录成功');

    // 跳转到登录页面或首页
    // 优先使用replace而不是push，避免用户通过浏览器回退返回已退出的页面
    router.replace({ path: '/' }); // 假设根路径是登录页或公开页面
  } catch (error) {
    console.error('退出登录失败:', error);
    // 即使后端接口失败，也要清除本地状态
    window.sessionStorage.removeItem('user');
    window.sessionStorage.removeItem('token');
    ElMessage.warning('已清除本地登录状态');
    router.replace({ path: '/' });
  }
}

const userAvatar = computed(() => {
  const user = JSON.parse(window.sessionStorage.getItem('user'));
  return user?.avatarUrl || '/assets/img/ava/ava1.jpg';
});
</script>

<style scoped>
/* 全局导航栏样式 */
.global-nav {
  background-color: #28a745;
  color: white;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  position: sticky;
  top: 0;
  z-index: 1000;
}

.nav-container {
  width: 90%;
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 60px;
}

.nav-logo {
  font-size: 24px;
  font-weight: bold;
}

.nav-logo a {
  color: white;
  text-decoration: none;
}

.nav-menu {
  display: flex;
  gap: 30px;
}

.nav-item {
  color: white;
  text-decoration: none;
  font-size: 16px;
  padding: 10px 15px;
  border-radius: 5px;
  transition: all 0.3s ease;
}

.nav-item:hover {
  background-color: rgba(255, 255, 255, 0.1);
}

.nav-item.active {
  background-color: white;
  color: #28a745;
  font-weight: 500;
}

.nav-user {
  display: flex;
  align-items: center;
  gap: 20px;


  .user-avatar {
    width: 40px;
    height: 40px;
    border-radius: 50%;
  }
}

.user-welcome {
  font-size: 14px;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .nav-container {
    flex-direction: column;
    height: auto;
    padding: 15px 0;
  }

  .nav-menu {
    margin: 15px 0;
    gap: 15px;
    flex-wrap: wrap;
    justify-content: center;
  }

  .nav-item {
    font-size: 14px;
    padding: 8px 12px;
  }
}
</style>