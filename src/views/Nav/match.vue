<template>
    <div class="match">
        <el-container>
            <el-aside class="tab">
                <!-- Type是一个变量，用来存储当前选中的tab -->
                <el-tabs tab-position="left" @tab-change="handleTabChange" v-model="Type">
                    <el-tab-pane label="匹配队友" name="match_teammate"></el-tab-pane>
                    <el-tab-pane label="匹配队伍" name="match_team"></el-tab-pane>
                </el-tabs>
            </el-aside>

            <el-container style="background-color: #f0f2f5">
                <el-header>
                    <div style="display: flex; margin: 20px">
                        <div style="margin: 0 20px">
                            <el-input v-model="searchText" class="w-50 m-2"
                                :placeholder="Type === 'match_teammate' ? '搜索合适的队友吧！' : '搜索合适的队伍吧！'"
                                @change="doSearch" />
                        </div>
                        <div>
                            <el-input v-model="currentMatchNum" type="number" :min="1" :max="20" style="width: 150px"
                                placeholder="匹配数量" @change="handleMatchNumChange" />
                        </div>
                    </div>
                </el-header>

                <el-main>
                    <!-- 使用响应式网格布局 -->
                    <div class="responsive-grid">
                        <!-- 匹配队友tab内容 -->
                        <template v-if="Type === 'match_teammate'">
                            <div class="grid-item" v-for="(user, index) in userList" :key="user.id">
                                <el-card class="user-card" @click="goToUserCenter(user.id)">
                                    <div class="user-avatar">
                                        <el-image
                                            :src="user.avatarUrl || 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png'"
                                            fit="fill" style="width: 100px; height: 100px;" />
                                    </div>
                                    <div class="user-info">
                                        <h3 class="user-name">{{ user.username || '未知用户' }}</h3>
                                        <div class="user-tag">
                                            <el-tag type="success">{{ user.tag || '暂无标签' }}</el-tag>
                                        </div>
                                        <div class="user-profile">
                                            {{ user.profile || '用户暂未设置简介' }}
                                        </div>
                                    </div>
                                </el-card>
                            </div>
                            <!-- 空状态处理 -->
                            <div v-if="userList.length === 0" class="empty-state">
                                <div style="display: flex; justify-content: center; padding: 40px 0;">
                                    <el-empty description="暂无匹配用户" />
                                </div>
                            </div>
                        </template>

                        <!-- 匹配队伍tab内容 -->
                        <template v-else-if="Type === 'match_team'">
                            <div class="grid-item" v-for="(team, index) in teamList" :key="team.id">
                                <el-card class="team-card">
                                    <div class="team-header">
                                        <div class="user-avatar">
                                            <el-image
                                                :src="team.picture || 'https://pic.616pic.com/ys_bnew_img/00/08/21/2RYszE2jl1.jpg'"
                                                fit="fill" style="width: 100px; height: 100px;" />
                                        </div>
                                        <h3 class="team-name">{{ team.name || '未知队伍' }}</h3>
                                        <div class="team-capacity">
                                            <el-tag type="info">{{ team.hasJoinNum }}/{{ team.maxNum
                                                }}人</el-tag>
                                        </div>
                                    </div>
                                    <div class="team-info">
                                        <div class="team-description">
                                            {{ team.description || '队伍暂无描述' }}
                                        </div>
                                        <div class="team-tags">
                                            <el-tag v-for="(tag, idx) in team.tags || []" :key="idx" size="small"
                                                type="primary">{{ tag }}</el-tag>
                                        </div>
                                    </div>
                                </el-card>
                            </div>
                            <!-- 空状态处理 -->
                            <div v-if="teamList.length === 0" class="empty-state">
                                <div style="display: flex; justify-content: center; padding: 40px 0;">
                                    <el-empty description="暂无匹配队伍" />
                                </div>
                            </div>
                        </template>
                    </div>
                </el-main>
            </el-container>
        </el-container>
    </div>
</template>

<script setup name="Match">
import { ref, onMounted, computed } from 'vue'
import { useRouter } from 'vue-router'
import { getMatchUserService } from '@/api/user/user'
import { getTeamListService } from '@/api/team/team'

const router = useRouter()


const matchNum = ref(10)
const userList = ref([])
const searchText = ref('')
const matchTeamNum = ref(10)
const teamList = ref([])

// Type应该是字符串而不是数组，表示当前选中的tab
const Type = ref('match_teammate')

// 计算属性，用于v-model双向绑定
const currentMatchNum = computed({
    get: () => {
        return Type.value === 'match_teammate' ? matchNum.value : matchTeamNum.value
    },
    set: (value) => {
        if (Type.value === 'match_teammate') {
            matchNum.value = value
        } else {
            matchTeamNum.value = value
        }
    }
})

// 切换tab时的处理函数
const handleTabChange = (activeTab) => {
    console.log('切换到tab:', activeTab)
    if (activeTab === 'match_teammate') {
        // 切换到匹配队友时重新获取数据
        getMatchUsers()
    } else if (activeTab === 'match_team') {
        // 切换到匹配队伍时获取队伍数据
        getTeamList()
    }
}

// 获取匹配用户数据的函数
const getMatchUsers = async () => {
    try {
        console.log('调用匹配用户接口，数量:', matchNum.value)
        const res = await getMatchUserService({
            matchNum: matchNum.value
        });

        // 检查响应是否有效
        if (!res) {
            console.error('匹配用户失败: 未收到响应')
            return
        }

        // 适配不同的响应格式
        if (res.code === 200) {
            userList.value = res.data || []
            console.log('匹配成功，获取到用户数量:', userList.value.length)
        } else {
            console.error('匹配用户失败: 状态码不为200', res.code, res.message || '无错误信息')
            // 即使状态码不是200，也尝试使用data（有些接口可能直接返回数据）
            if (res.data) {
                userList.value = res.data
                console.log('尝试使用返回的数据，用户数量:', userList.value.length)
            }
        }
    } catch (error) {
        console.error('匹配用户请求异常:', error)
        console.error('错误详情:', error.message)
        console.error('错误堆栈:', error.stack)
        userList.value = [] // 出错时清空列表
    }
}

// 获取队伍列表数据的函数
const getTeamList = async () => {
    try {
        console.log('调用队伍列表接口，数量:', matchTeamNum.value)

        // 按照Vue 2的参数结构构建请求参数
        const params = {
            pageNum: 1, // 页码，默认第1页
            pageSize: matchTeamNum.value, // 每页数量
            searchText: searchText.value || '', // 搜索文本
            status: 0 // 状态，0表示默认状态
        }

        // 使用真实的后端接口调用
        const res = await getTeamListService(params);
        console.log('队伍列表接口返回数据:', JSON.stringify(res))

        // 检查响应是否有效
        if (!res) {
            console.error('获取队伍失败: 未收到响应')
            teamList.value = []
            return
        }

        // 适配不同的响应格式
        if (res.code === 200) {
            teamList.value = res.data || []
            console.log('获取成功，获取到队伍数量:', teamList.value.length)
        } else {
            console.error('获取队伍失败: 状态码不为200', res.code, res.message || '无错误信息')
            // 即使状态码不是200，也尝试使用data（有些接口可能直接返回数据）
            if (res.data) {
                teamList.value = res.data
                console.log('尝试使用返回的数据，队伍数量:', teamList.value.length)
            } else {
                teamList.value = []
            }
        }
    } catch (error) {
        console.error('获取队伍列表请求异常:', error)
        console.error('错误详情:', error.message)
        console.error('错误堆栈:', error.stack)
        teamList.value = [] // 出错时清空列表
    }
}

// 搜索功能实现
const doSearch = () => {
    console.log('搜索文本:', searchText.value, '当前tab:', Type.value)
    if (Type.value === 'match_teammate') {
        // 匹配队友时的搜索逻辑
        getMatchUsers()
    } else if (Type.value === 'match_team') {
        // 匹配队伍时的搜索逻辑
        getTeamList()
    }
}

// 匹配数量变化处理
const handleMatchNumChange = () => {
    if (Type.value === 'match_teammate') {
        getMatchUsers()
    } else if (Type.value === 'match_team') {
        getTeamList()
    }
}

// 跳转到用户信息页面
const goToUserCenter = (userId) => {
    router.push({
        path: '/user-info',
        query: { userId: userId }
    })
}

// 组件挂载时自动调用，实现一进入页面就获取数据
onMounted(() => {
    console.log('组件挂载，自动获取匹配数据')
    if (Type.value === 'match_teammate') {
        getMatchUsers()
    } else if (Type.value === 'match_team') {
        getTeamList()
    }
})
</script>

<style>
.match {
    background-color: #f8f9fa;
    min-height: 100vh;
    overflow: auto;
}

/* 把导航栏变成竖的 */
.tab {
    display: flex;
    flex-direction: column;
    width: 120px;
    height: 100vh;
    padding: 20px 0;
    background-color: #f8f9fa;
}

/* 设置tab悬停时为绿色 */
.tab .el-tabs__item:hover {
    color: #67c23a;
    /* Element UI 主题绿 */
}

/* 设置滑动条为绿色 */
.tab .el-tabs__active-bar {
    background-color: #67c23a;
    /* Element UI 主题绿 */
}

/* 设置选中状态的tab文本为绿色 */
.tab .el-tabs__item.is-active {
    color: #67c23a !important;
    /* Element UI 主题绿，使用!important确保覆盖默认样式 */
}

/* 用户卡片样式 */
.responsive-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: 20px;
    padding: 20px;
}

.grid-item {
    width: 100%;
}

.user-card {
    height: 320px;
    width: 100%;
    display: flex;
    flex-direction: column;
    padding: 16px;
    transition: all 0.3s ease;
    border-radius: 8px;
    overflow: hidden;
}

/* 队伍卡片样式 */
.team-card {
    height: 280px;
    width: 100%;
    display: flex;
    flex-direction: column;
    padding: 20px;
    transition: all 0.3s ease;
    border-radius: 8px;
    overflow: hidden;
}

.team-card:hover {
    transform: translateY(-5px);
    box-shadow: 0 8px 20px rgba(103, 194, 58, 0.2);
}

/* 队伍头部信息 */
.team-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 15px;
    border-bottom: 1px solid #e4e7ed;
    padding-bottom: 10px;
}

/* 队伍名称 */
.team-name {
    margin: 0;
    font-size: 18px;
    font-weight: 600;
    color: #303133;
}

/* 队伍容量 */
.team-capacity {
    display: flex;
    align-items: center;
}

/* 队伍信息区域 */
.team-info {
    flex: 1;
    display: flex;
    flex-direction: column;
}

/* 队伍描述 */
.team-description {
    color: #606266;
    font-size: 14px;
    line-height: 1.6;
    margin-bottom: 10px;
    overflow: hidden;
    text-overflow: ellipsis;
    display: -webkit-box;
    -webkit-line-clamp: 3;
    -webkit-box-orient: vertical;
}

/* 队伍标签 */
.team-tags {
    margin-bottom: 10px;
    display: flex;
    flex-wrap: wrap;
    gap: 5px;
}

/* 队长信息 */
.team-leader {
    margin-top: auto;
    color: #909399;
    font-size: 13px;
    text-align: right;
}

/* 卡片悬浮效果 */
.user-card:hover {
    transform: translateY(-5px);
    box-shadow: 0 8px 20px rgba(103, 194, 58, 0.2);
    /* 使用绿色系的阴影效果 */
}

/* 用户头像区域 */
.user-avatar {
    text-align: center;
    margin-bottom: 15px;
}

/* 用户信息区域 */
.user-info {
    flex: 1;
    display: flex;
    flex-direction: column;
    padding: 0 15px 15px;
}

/* 用户名样式 */
.user-name {
    margin: 0 0 10px 0;
    font-size: 18px;
    font-weight: 600;
    color: #303133;
}

/* 用户标签样式 */
.user-tag {
    margin-bottom: 10px;
}

/* 用户简介样式 */
.user-profile {
    flex: 1;
    color: #606266;
    font-size: 14px;
    line-height: 1.6;
    overflow: hidden;
    text-overflow: ellipsis;
    display: -webkit-box;
    -webkit-line-clamp: 4;
    -webkit-box-orient: vertical;
}

/* 空状态样式 */
.empty-state {
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 60px 0;
}

/* 确保主内容区域可滚动 */
.el-main {
    overflow-y: auto;
    padding-bottom: 40px;
}
</style>