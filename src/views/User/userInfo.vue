<template>
  <div class="user-center">
    <!-- 用户基本信息区域 -->
    <el-card class="user-header-card">
      <div class="user-header">
        <div class="user-avatar">
          <el-image :src="userInfo.avatarUrl || 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png'"
            fit="cover" style="width: 80px; height: 80px; border-radius: 50%" />
        </div>
        <div class="user-basic-info">
          <h2 class="user-name">{{ userInfo.username || '未知用户' }}</h2>
          <div class="user-tags">
            <el-tag v-for="(tag, index) in userTags" :key="index" size="small" type="primary">
              {{ tag }}
            </el-tag>
          </div>
          <div class="user-meta">
            <span class="meta-item">账号: {{ userInfo.userAccount || '未知' }}</span>
            <span class="meta-item">角色: {{ userInfo.userRole || '伙伴' }}</span>
            <span class="meta-item">加入时间: {{ formatDate(userInfo.createTime) || '未知' }}</span>
          </div>
        </div>
      </div>
    </el-card>

    <!-- 主要内容区域 -->
    <div class="main-content">
      <!-- 个人信息与能力图区域 -->
      <div class="left-section">
        <!-- 个人信息卡片 -->
        <el-card class="info-card">
          <template #header>
            <div class="card-header">
              <span>个人信息</span>
            </div>
          </template>
          <div class="info-content">
            <div class="info-item">
              <span class="info-label">性别:</span>
              <span class="info-value">{{ userInfo.gender || '未知' }}</span>
            </div>
            <div class="info-item">
              <span class="info-label">简介:</span>
              <span class="info-value">{{ userInfo.introduction || '暂无简介' }}</span>
            </div>
            <div class="info-item">
              <span class="info-label">电话号码:</span>
              <span class="info-value">{{ userInfo.phone || '未知' }}</span>
            </div>
            <div class="info-item">
              <span class="info-label">政治面貌:</span>
              <span class="info-value">{{ userInfo.politicalStatus || '未知' }}</span>
            </div>
            <div class="info-item">
              <span class="info-label">标签:</span>
              <div class="info-tags">
                <el-tag v-for="(tag, index) in userInfo.tags || []" :key="index" size="small">
                  {{ tag }}
                </el-tag>
              </div>
            </div>
            <div class="info-item">
              <span class="info-label">角色:</span>
              <span class="info-value">{{ userInfo.userRole || '伙伴' }}</span>
            </div>
          </div>
        </el-card>

        <!-- 用户综合能力图 -->
        <el-card class="ability-card">
          <template #header>
            <div class="card-header">
              <span>用户综合能力图</span>
              <span class="software-tag">A Software</span>
            </div>
          </template>
          <div id="abilityChart" class="ability-chart"></div>
        </el-card>

        <!-- 功能按钮区域 -->
        <div class="action-buttons">
          <el-button type="primary" class="action-btn add-message-btn">
            <el-icon>
              <ChatDotRound />
            </el-icon> 增加留言
          </el-button>
          <el-button type="danger" class="action-btn delete-friend-btn">
            <el-icon>
              <Delete />
            </el-icon> 删除好友
          </el-button>
        </div>
      </div>

      <!-- 加入的队伍区域 -->
      <div class="right-section">
        <el-card class="teams-card">
          <template #header>
            <div class="card-header">
              <span>加入的队伍</span>
            </div>
          </template>
          <div class="teams-list">
            <div v-for="(team, index) in userInfo.teams || []" :key="index" class="team-item">
              <div class="team-avatar">
                <el-icon>
                  <Avatar />
                </el-icon>
              </div>
              <div class="team-info">
                <div class="team-name">{{ team.teamName || '未知队伍' }}</div>
                <div class="team-description">{{ team.description || '' }}</div>
              </div>
            </div>
            <div v-if="!(userInfo.teams && userInfo.teams.length)" class="no-teams">
              暂无加入的队伍
            </div>
          </div>
        </el-card>
      </div>
    </div>
  </div>
</template>

<script setup name="UserCenter">
import { ref, onMounted, computed, watch } from 'vue'
import { useRoute } from 'vue-router'
import { getUserInfoService } from '@/api/user/user'
import * as echarts from 'echarts'
import { ChatDotRound, Delete, Avatar } from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'

const route = useRoute()

// 响应式数据
const userId = ref(route.query.userId || 1) // 从路由参数获取用户ID，默认1
const userInfo = ref({})
const loading = ref(false)

console.log('初始化时的userId:', userId.value)

// 计算用户标签
const userTags = computed(() => {
  const tags = []
  if (userInfo.value.major) tags.push(userInfo.value.major)
  if (userInfo.value.school) tags.push(userInfo.value.school)
  if (userInfo.value.workingYears) tags.push(`${userInfo.value.workingYears}年经验`)
  return tags
})

// 格式化日期
const formatDate = (dateString) => {
  if (!dateString) return ''
  const date = new Date(dateString)
  return date.toLocaleString('zh-CN')
}

// 获取用户信息
const getUserInfo = async () => {
  try {
    // 确保userId是有效的数字
    const validUserId = parseInt(userId.value, 10)
    if (isNaN(validUserId)) {
      console.error('无效的用户ID:', userId.value)
      ElMessage.error('无效的用户ID')
      return
    }

    loading.value = true
    console.log('开始调用用户信息接口，用户ID:', validUserId)
    console.log('接口URL:', `/user/${validUserId}`)

    // 显式调用后端接口
    const res = await getUserInfoService(validUserId)

    console.log('用户信息接口返回原始数据:', JSON.stringify(res, null, 2))
    console.log('响应类型:', typeof res)
    console.log('响应是否包含code:', res.hasOwnProperty('code'))
    console.log('响应是否包含data:', res.hasOwnProperty('data'))

    // 尝试不同的数据获取方式，适配后端返回格式
    // 注意：后端返回的成功状态码是0而不是200
    if (res && res.code === 0 && res.data) {
      userInfo.value = res.data || {}
      console.log('通过res.data获取用户信息:', JSON.stringify(userInfo.value, null, 2))
    } else if (res && (res.id || res.username)) {
      // 后端可能直接返回用户信息对象
      userInfo.value = res || {}
      console.log('直接使用响应作为用户信息:', JSON.stringify(userInfo.value, null, 2))
    } else {
      console.error('获取用户信息失败，响应格式不符合预期:', JSON.stringify(res, null, 2))
      ElMessage.error('获取用户信息失败，请重试')
      return
    }

    console.log('最终用户信息:', JSON.stringify(userInfo.value, null, 2))

    // 渲染能力图
    renderAbilityChart()
  } catch (error) {
    console.error('获取用户信息请求异常:', error)
    console.error('错误详情:', error.message)
    console.error('错误堆栈:', error.stack)
    ElMessage.error('获取用户信息失败，请检查网络连接')
  } finally {
    loading.value = false
  }
}

// 渲染用户综合能力图
const renderAbilityChart = () => {
  const chartDom = document.getElementById('abilityChart')
  if (!chartDom) return

  const myChart = echarts.init(chartDom)

  // 使用用户的能力数据，如果没有则使用默认值
  const abilityData = userInfo.value.abilities || [
    { name: '技能能力', value: 80 },
    { name: '团队协调', value: 75 },
    { name: '沟通能力', value: 85 },
    { name: '学习能力', value: 90 },
    { name: '创新思维', value: 70 }
  ]

  const option = {
    radar: {
      indicator: abilityData.map(item => ({
        name: item.name,
        max: 100
      }))
    },
    series: [
      {
        name: '用户能力',
        type: 'radar',
        data: [
          {
            value: abilityData.map(item => item.value),
            name: '能力值',
            areaStyle: {
              color: 'rgba(103, 194, 58, 0.3)'
            },
            lineStyle: {
              color: 'rgba(103, 194, 58, 1)'
            },
            itemStyle: {
              color: 'rgba(103, 194, 58, 1)'
            }
          }
        ]
      }
    ]
  }

  option && myChart.setOption(option)

  // 响应窗口大小变化
  window.addEventListener('resize', () => {
    myChart.resize()
  })
}

// 增加留言按钮点击事件
const handleAddMessage = () => {
  ElMessage.info('增加留言功能开发中')
}

// 删除好友按钮点击事件
const handleDeleteFriend = () => {
  ElMessage.info('删除好友功能开发中')
}

// 监听路由参数变化，当userId变化时重新获取用户信息
watch(
  () => route.query.userId,
  (newUserId) => {
    if (newUserId) {
      userId.value = newUserId
      getUserInfo()
    }
  }
)

// 组件挂载时获取用户信息
onMounted(() => {
  getUserInfo()
})
</script>

<style scoped>
.user-center {
  padding: 20px;
  background-color: #f5f7fa;
  min-height: 100vh;
}

/* 用户头部信息卡片 */
.user-header-card {
  margin-bottom: 20px;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
}

.user-header {
  display: flex;
  align-items: center;
  padding: 20px;
}

.user-avatar {
  margin-right: 20px;
}

.user-basic-info {
  flex: 1;
}

.user-name {
  margin: 0 0 10px 0;
  font-size: 24px;
  font-weight: 600;
  color: #303133;
}

.user-tags {
  margin-bottom: 10px;
}

.user-tags .el-tag {
  margin-right: 8px;
}

.user-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  font-size: 14px;
  color: #606266;
}

.meta-item {
  display: flex;
  align-items: center;
}

/* 主要内容区域 */
.main-content {
  display: flex;
  gap: 20px;
}

.left-section {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.right-section {
  width: 350px;
  flex-shrink: 0;
}

/* 卡片通用样式 */
.el-card {
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 16px;
  font-weight: 600;
}

.software-tag {
  font-size: 12px;
  color: #909399;
  font-weight: normal;
}

/* 个人信息卡片 */
.info-content {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.info-item {
  display: flex;
  align-items: flex-start;
}

.info-label {
  width: 80px;
  font-weight: 500;
  color: #303133;
  flex-shrink: 0;
}

.info-value {
  flex: 1;
  color: #606266;
  word-break: break-word;
}

.info-tags {
  flex: 1;
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

/* 能力图样式 */
.ability-card {
  height: 350px;
}

.ability-chart {
  width: 100%;
  height: 280px;
}

/* 功能按钮 */
.action-buttons {
  display: flex;
  gap: 10px;
}

.action-btn {
  flex: 1;
  height: 40px;
  font-size: 14px;
}

/* 队伍列表卡片 */
.teams-list {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.team-item {
  display: flex;
  align-items: center;
  padding: 10px;
  border-radius: 4px;
  background-color: #f5f7fa;
  transition: all 0.3s ease;
}

.team-item:hover {
  background-color: #ecf5ff;
}

.team-avatar {
  width: 40px;
  height: 40px;
  background-color: #409eff;
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 12px;
  flex-shrink: 0;
}

.team-name {
  font-weight: 500;
  color: #303133;
  margin-bottom: 4px;
}

.team-description {
  font-size: 12px;
  color: #909399;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.no-teams {
  text-align: center;
  padding: 20px;
  color: #909399;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .main-content {
    flex-direction: column;
  }

  .right-section {
    width: 100%;
  }

  .user-header {
    flex-direction: column;
    align-items: flex-start;
  }

  .user-avatar {
    margin-bottom: 15px;
  }
}
</style>