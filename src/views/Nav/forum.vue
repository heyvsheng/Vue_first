<template>
    <div class="forum-container">
        <!-- 引入顶部导航栏组件 -->


        <!-- 论坛主体内容 -->
        <main class="forum-content">
            <div class="container">
                <!-- 左侧内容区 -->
                <div class="content-left">

                    <!-- 发帖 -->
                    <div class="post-btn-container">
                        <textarea v-model="newPostContent" placeholder="请输入帖子内容" class="post-content-input"></textarea>

                        <div class="post-actions">
                            <div class="action-buttons">
                                <el-button type="text" size="small" title="表情">
                                    😊 表情
                                </el-button>
                                <el-button type="text" size="small" title="图片">
                                    🖼️ 图片
                                </el-button>
                                <el-button type="text" size="small" title="话题">
                                    <el-icon><document-checked /></el-icon> 话题
                                </el-button>
                                <el-button type="text" size="small" title="打卡">
                                    <el-icon>
                                        <medal />
                                    </el-icon> 打卡
                                </el-button>
                            </div>
                            <el-button type="success" class="create-post-btn">
                                发布
                            </el-button>
                        </div>
                    </div>



                    <!-- 帖子列表 -->
                    <div class="post-list">
                        <!-- 帖子分类导航 -->
                        <div class="post-nav">
                            <div class="nav-tabs">
                                <div class="nav-tab active">关注</div>
                                <div class="nav-tab">推荐</div>
                                <div class="nav-tab">精选</div>
                                <div class="nav-tab">热门</div>
                                <div class="nav-tab">志愿</div>
                                <div class="nav-tab">面经</div>
                                <div class="nav-tab">职场</div>
                                <div class="nav-tab">项目</div>
                            </div>
                        </div>
                        <!-- 帖子项 -->
                        <div class="post-item" v-for="post in posts" :key="post.id">
                            <div class="post-header">
                                <div class="post-user">
                                    <img :src="post.avatar" alt="用户头像" class="user-avatar">
                                    <div class="user-info">
                                        <span class="username">{{ post.username }}</span>
                                        <span class="post-time">{{ post.time }}</span>
                                    </div>
                                </div>
                                <div class="post-category">
                                    <span class="category-tag">{{ post.category }}</span>
                                </div>
                            </div>

                            <div class="post-body">
                                <h3 class="post-title"><a href="#">{{ post.title }}</a></h3>
                                <p class="post-content">{{ post.content }}</p>
                            </div>

                            <div class="post-footer">
                                <div class="post-stats">
                                    <span class="stat-item"><i class="el-icon-view"></i> {{ post.views }}</span>
                                </div>
                                <div class="post-actions-bar">
                                    <div class="action-item like-btn">
                                        <span class="action-icon">👍</span>
                                        <span class="action-count">{{ post.likes }}</span>
                                    </div>
                                    <div class="action-item comment-btn">
                                        <span class="action-icon">💬</span>
                                        <span class="action-count">{{ post.comments }}</span>
                                    </div>
                                    <div class="action-item collect-btn">
                                        <span class="action-icon">⭐</span>
                                        <span class="action-text">收藏</span>
                                    </div>
                                    <div class="action-item share-btn">
                                        <span class="action-icon">🔗</span>
                                        <span class="action-text">分享</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- 分页 -->
                    <div class="pagination">
                        <el-pagination layout="prev, pager, next" :total="100" :page-size="10"
                            :current-page="1"></el-pagination>
                    </div>
                </div>

                <!-- 右侧边栏 -->
                <div class="content-right">

                    <!-- 热门话题 -->
                    <div class="hot-topics">
                        <h3 class="section-title">热门话题</h3>
                        <ul class="topics-list">
                            <li v-for="topic in hotTopics" :key="topic.id">
                                <a href="#" class="topic-item">{{ topic.name }}</a>
                            </li>
                        </ul>
                    </div>

                    <!-- 活动推荐 -->
                    <div class="activities">
                        <h3 class="section-title">近期活动</h3>
                        <div class="activity-item" v-for="activity in activities" :key="activity.id">
                            <h4 class="activity-title">{{ activity.title }}</h4>
                            <p class="activity-date">{{ activity.date }}</p>
                            <p class="activity-location">{{ activity.location }}</p>
                        </div>
                    </div>

                    <!-- 志愿时长排行榜 -->
                    <div class="timeRank">
                        <h3 class="section-title">志愿时长排行榜</h3>
                        <div class="timeRank-item" v-for="(timeRank, index) in timeRanks" :key="timeRank.id"
                            :data-rank-index="index + 1">
                            <div style="display: flex; align-items: center;">
                                <div class="timeRank-id">{{ timeRank.id }}</div>
                                <h4 class="timeRank-title">{{ timeRank.uname }}</h4>
                            </div>
                            <p class="timeRank-time">{{ timeRank.time }}</p>
                        </div>
                    </div>
                </div>
            </div>
        </main>

        <!-- 页脚 -->
        <footer class="forum-footer">
            <div class="container">
                <p>&copy; 2024 青年志愿服务平台. All rights reserved.</p>
            </div>
        </footer>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';

// 使用ref定义响应式数据
const newPostContent = ref('');
const testInput = ref('');
const posts = ref([
    {
        id: 1,
        title: '社区老年关爱活动心得分享',
        content: '上周参加了社区组织的老年关爱活动，帮助孤寡老人打扫卫生、聊天陪伴，收获满满...',
        username: '志愿者小明',
        avatar: '@/assets/logo.svg',
        time: '2小时前',
        category: '经验分享',
        views: 156,
        comments: 23,
        likes: 89
    },
    {
        id: 2,
        title: '如何更好地与老年人沟通交流？',
        content: '在志愿服务中，发现与老年人沟通需要特别的技巧和耐心，大家有什么好的建议吗？',
        username: '热心市民小李',
        avatar: '@/assets/logo.svg',
        time: '昨天',
        category: '求助专区',
        views: 324,
        comments: 56,
        likes: 123
    },
    {
        id: 3,
        title: '本月志愿服务活动安排',
        content: '下个月我们将组织三次大型志愿服务活动，分别是社区清洁、养老院探访和助老出行...',
        username: '活动负责人',
        avatar: '@/assets/logo.svg',
        time: '3天前',
        category: '志愿服务',
        views: 567,
        comments: 89,
        likes: 234
    }
]);

const hotTopics = ref([
    { id: 1, name: '老年心理健康' },
    { id: 2, name: '志愿者培训' },
    { id: 3, name: '社区服务' },
    { id: 4, name: '养老护理' },
    { id: 5, name: '活动策划' }
]);

const activities = ref([
    {
        id: 1,
        title: '重阳节养老院探访',
        date: '10月20日',
        location: '阳光养老院'
    },
    {
        id: 2,
        title: '社区健康讲座',
        date: '10月25日',
        location: '社区活动中心'
    }
]);


const timeRanks = ref([
    {
        id: 1,
        uname: '不正经的小绿',
        time: '456H',
    },
    {
        id: 2,
        uname: 'Tycho',
        time: '455H',
    },
    {
        id: 3,
        uname: 'QQ完',
        time: '454.8H',
    },
    {
        id: 4,
        uname: '丘陵',
        time: '453.9H',
    },
    {
        id: 5,
        uname: '龙吟',
        time: '453H',
    },
    {
        id: 6,
        uname: 'Yummy',
        time: '452.6H',
    },
    {
        id: 7,
        uname: '碧波',
        time: '452.3H',
    },
    {
        id: 8,
        uname: '超人不会飞',
        time: '451.9H',
    },
    {
        id: 9,
        uname: '小画家贝肯',
        time: '451H',
    },
    {
        id: 10,
        uname: 'Lucky',
        time: '450.2H',
    }

]);

// 组件挂载时执行
onMounted(() => {
    // 页面加载时的初始化逻辑
    console.log('论坛页面已加载');
});
</script>



<style scoped>
/* 论坛容器 - 根容器，确保页面占满整个视口高度 */
.forum-container {
    /* min-height: 100vh - 确保容器至少占满整个视口高度 */
    min-height: 100vh;
    /* display: flex - 将容器设置为弹性布局，使其子元素可以灵活排列 */
    display: flex;
    /* flex-direction: column - 设置弹性布局为垂直方向，使子元素从上到下排列 */
    flex-direction: column;
}

/* 论坛内容区域 - 位于导航栏下方和页脚上方的主要内容区域 */
.forum-content {
    /* flex: 1 - 使内容区域占据剩余的所有空间，将页脚推到底部 */
    flex: 1;
    /* padding: 30px 0 - 设置上下内边距为30px，左右内边距为0 */
    padding: 30px 0;
    /* 背景色设置为浅灰色，与白色内容卡片形成对比 */
    background-color: #f8f9fa;
}

/* 内容容器 - 限制内容最大宽度并居中显示 */
.container {
    /* width: 80% - 内容区域宽度为父容器的80% */
    width: 65%;
    /* max-width: 1200px - 最大宽度不超过1200px，防止在大屏幕上过宽 */
    max-width: 1200px;
    /* margin: 0 auto - 水平居中，左右自动边距 */
    margin: 0 auto;
}

/* 左侧内容区域 - 占总宽度的70% */
.content-left {
    /* width: 70% - 宽度为父容器的70%，用于主要内容展示 */
    width: 70%;
    /* float: left - 左浮动，与右侧边栏并列显示 */
    float: left;
}

/* 右侧边栏 - 占总宽度的28% */
.content-right {
    /* width: 28% - 宽度为父容器的28%，预留2%作为左右内容之间的间距 */
    width: 28%;
    /* float: right - 右浮动，与左侧内容并列显示 */
    float: right;
}

/* 发帖容器 - 位于左侧内容区域顶部 */
.post-btn-container {
    /* width: 100% - 宽度占满父容器(content-left) */
    width: 100%;
    /* 背景色为白色，与浅灰色背景形成对比 */
    background-color: white;
    /* border-radius: 8px - 设置8px的圆角边框 */
    border-radius: 8px;
    /* padding: 16px - 内部填充16px */
    padding: 16px;
    /* box-shadow - 添加轻微阴影，使其看起来有层次感 */
    box-shadow: 0 2px 10px rgba(40, 40, 40, 0.05);
    /* margin-bottom: 10px - 与下方导航栏的间距为10px */
    margin-bottom: 10px;
    /* display: flex - 弹性布局 */
    display: flex;
    /* flex-direction: column - 垂直排列内部元素 */
    flex-direction: column;
}

/* 发帖内容输入框 - 位于发帖按钮容器内 */
.post-content-input {
    /* width: 100% - 宽度占满父容器 */
    width: 100%;
    /* min-height: 100px - 最小高度100px */
    min-height: 100px;
    /* max-height: 300px - 最大高度300px */
    max-height: 300px;
    /* padding - 设置内边距 */
    padding: 12px 16px;
    /* font-size - 设置字体大小 */
    font-size: 16px;
    /* border-radius - 设置圆角 */
    border-radius: 8px;
    /* border - 设置边框样式 */
    border: 1px solid #ced4da;
    /* margin-bottom: 12px - 与下方操作按钮的间距 */
    margin-bottom: 12px;
    /* resize: vertical - 允许垂直调整大小 */
    resize: vertical;
}

/* 发帖操作区域 - 位于发帖内容输入框下方 */
.post-actions {
    /* display: flex - 弹性布局 */
    display: flex;
    /* justify-content: space-between - 左右两端对齐 */
    /* 第一个项目在主轴起点，最后一个项目在主轴末端
    项目之间的间隔相等
    容器两端没有额外空间 */
    justify-content: space-between;
    /* align-items: center - 垂直居中对齐 */
    align-items: center;
    /* width: 100% - 宽度占满父容器 */
    width: 100%;
}

/* 功能按钮组 - 位于发帖操作区域左侧 */
.action-buttons {
    /* display: flex - 弹性布局，使按钮横向排列 */
    display: flex;
    /* gap: 8px - 按钮之间的间距为8px */
    gap: 8px;
}

/* 功能按钮样式 - 位于功能按钮组内 */
.action-buttons .el-button {
    /* color - 设置按钮文字颜色 */
    color: #606266;
    /* font-size - 设置按钮文字大小 */
    font-size: 14px;
    /* padding - 设置按钮内边距 */
    padding: 4px 8px;
    /* border-radius - 设置按钮圆角 */
    border-radius: 4px;
    /* transition - 过渡动画效果 */
    transition: all 0.3s;
}

/* 功能按钮悬停状态 */
.action-buttons .el-button:hover {
    /* 悬停时文字颜色变为绿色 */
    color: #28a745;
}

/* 功能按钮图标样式 */
.action-buttons .el-button .el-icon {
    /* margin-right: 4px - 图标与文字之间的间距 */
    margin-right: 4px;
}

/* 创建帖子按钮样式 */
.create-post-btn {
    /* padding - 设置按钮内边距 */
    padding: 8px 20px;
    /* border-radius - 设置按钮圆角 */
    border-radius: 20px;
    /* font-size - 设置文字大小 */
    font-size: 14px;
    /* font-weight - 设置文字粗细 */
    font-weight: 500;
    /* transition - 过渡动画效果 */
    transition: all 0.3s;
}

/* 创建帖子按钮悬停状态 */
.create-post-btn:hover {
    /* 悬停时背景色变深 */
    background-color: #218838;
    /* 悬停时边框颜色变深 */
    border-color: #1e7e34;
}




/* 帖子列表容器 - 位于导航栏下方 */
.post-list {
    /* 背景色为白色 */
    background-color: white;
    /* border-radius - 设置圆角 */
    border-radius: 8px;
    /* padding - 设置内边距 */
    padding: 20px;
    /* box-shadow - 添加轻微阴影 */
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
}


/* 帖子分类导航栏 - 位于发帖按钮容器下方 */
.post-nav {
    /* width: 100% - 宽度占满父容器(content-left) */
    width: 100%;
    /* 背景色为白色 */
    background-color: white;
    /* border-radius: 8px - 设置8px的圆角边框 */
    border-radius: 8px;
    /* box-shadow: none - 取消阴影效果 */
    box-shadow: none;
    /* margin: 0 0 20px 0 - 上下边距为0，下边距为20px，确保与下方帖子列表有足够间距 */
    margin: 0 0 20px 0;
    /* overflow: hidden - 防止内部元素溢出 */
    overflow: hidden;
    /* position: sticky - 粘性定位，滚动时固定在顶部 */
    position: sticky;
    /* top: 0 - 距离视口顶部0像素的位置固定 */
    top: 0;
    /* z-index: 10 - 设置层级，确保在其他元素上方显示 */
    z-index: 10;
}

/* 导航标签容器 - 位于导航栏内部 */
.nav-tabs {
    /* display: flex - 弹性布局，使标签横向排列 */
    display: flex;
    /* padding: 0 16px - 左右内边距为16px，上下为0 */
    padding: 0 16px;
    /* border-bottom - 添加底部边框分隔线 */
    border-bottom: 1px solid #f0f0f0;
    /* overflow-x: auto - 当标签过多时允许横向滚动 */
    overflow-x: auto;
    /* white-space: nowrap - 防止标签换行 */
    white-space: nowrap;
    /* -ms-overflow-style: none - 隐藏IE/Edge滚动条 */
    -ms-overflow-style: none;
    /* scrollbar-width: none - 隐藏Firefox滚动条 */
    scrollbar-width: none;
}

/* 隐藏WebKit浏览器的滚动条 */
.nav-tabs::-webkit-scrollbar {
    /* display: none - 完全隐藏滚动条 */
    display: none;
}

/* 单个导航标签 - 位于导航标签容器内 */
.nav-tab {
    /* padding: 16px - 设置内边距，增加点击区域 */
    padding: 16px 16px;
    /* cursor: pointer - 鼠标悬停时显示手形指针 */
    cursor: pointer;
    /* font-size: 16px - 设置字体大小 */
    font-size: 16px;
    /* color - 设置默认文字颜色 */
    color: #606266;
    /* position: relative - 相对定位，用于伪元素定位 */
    position: relative;
    /* transition: color 0.3s - 颜色变化时的过渡动画 */
    transition: color 0.3s;
}

/* 导航标签悬停状态 */
.nav-tab:hover {
    /* 悬停时文字颜色变为绿色 */
    color: #28a745;
}

/* 激活状态的导航标签 */
.nav-tab.active {
    /* 激活时文字颜色变为绿色 */
    color: #28a745;
    /* font-weight: 500 - 激活时加粗显示 */
    font-weight: 500;
}

/* 激活标签底部指示器 - 通过伪元素实现 */
.nav-tab.active::after {
    /* content: '' - 创建空内容的伪元素 */
    content: '';
    /* position: absolute - 绝对定位，相对于父元素.nav-tab */
    position: absolute;
    /* bottom: 0 - 定位到标签底部 */
    bottom: 0;
    /* left: 0; right: 0 - 左右延伸至标签边缘 */
    left: 0;
    right: 0;
    /* height: 3px - 设置指示器高度 */
    height: 3px;
    /* 背景色为绿色，与文字颜色一致 */
    background-color: #28a745;
}


/* 单个帖子项 - 位于帖子列表容器内 */
.post-item {
    /* padding - 设置内边距 */
    padding: 20px 0;
    /* border-bottom - 添加底部边框线，分隔不同帖子 */
    border-bottom: 1px solid #eee;
}

/* 帖子头部 - 位于单个帖子项内 */
.post-header {
    /* display: flex - 弹性布局 */
    display: flex;
    /* justify-content: space-between - 左右两端对齐 */
    justify-content: space-between;
    /* align-items: center - 垂直居中对齐 */
    align-items: center;
    /* margin-bottom: 15px - 与下方内容的间距 */
    margin-bottom: 15px;
}

/* 帖子用户信息区域 - 位于帖子头部左侧 */
.post-user {
    /* display: flex - 弹性布局，使头像和用户名对齐 */
    display: flex;
    /* align-items: center - 垂直居中对齐 */
    align-items: center;
}

/* 用户头像 - 位于用户信息区域内 */
.user-avatar {
    /* width, height - 设置头像尺寸 */
    width: 40px;
    height: 40px;
    /* border-radius: 50% - 设置圆形头像 */
    border-radius: 50%;
    /* margin-right: 10px - 与用户名的间距 */
    margin-right: 10px;
}

/* 用户名 - 位于用户信息区域内 */
.username {
    /* font-weight: 500 - 用户名加粗显示 */
    font-weight: 500;
    /* color - 设置文字颜色 */
    color: #333;
}

/* 发帖时间 - 位于用户名右侧 */
.post-time {
    /* color - 设置文字颜色 */
    color: #999;
    /* font-size - 设置文字大小 */
    font-size: 14px;
    /* margin-left: 10px - 与用户名的间距 */
    margin-left: 10px;
}

/* 分类标签 - 位于帖子头部右侧 */
.category-tag {
    /* background-color - 设置背景色 */
    background-color: #e8f5e8;
    /* color - 设置文字颜色 */
    color: #28a745;
    /* padding - 设置内边距 */
    padding: 4px 12px;
    /* border-radius - 设置圆角 */
    border-radius: 12px;
    /* font-size - 设置文字大小 */
    font-size: 12px;
}

/* 帖子标题 - 位于帖子头部下方 */
.post-title {
    /* font-size - 设置文字大小 */
    font-size: 18px;
    /* font-weight: 500 - 标题加粗显示 */
    font-weight: 500;
    /* margin-bottom: 10px - 与下方内容的间距 */
    margin-bottom: 10px;
}

/* 帖子标题链接样式 */
.post-title a {
    /* color - 设置链接文字颜色 */
    color: #333;
    /* text-decoration: none - 取消下划线 */
    text-decoration: none;
}

/* 帖子标题链接悬停状态 */
.post-title a:hover {
    /* 悬停时链接文字颜色变为绿色 */
    color: #28a745;
}

/* 帖子内容 - 位于标题下方 */
.post-content {
    /* color - 设置文字颜色 */
    color: #666;
    /* line-height - 设置行高 */
    line-height: 1.6;
    /* margin-bottom: 15px - 与下方内容的间距 */
    margin-bottom: 15px;
    /* overflow: hidden - 隐藏溢出内容 */
    overflow: hidden;
    /* text-overflow: ellipsis - 溢出时显示省略号 */
    text-overflow: ellipsis;
    /* display: -webkit-box - 应用webkit盒子模型 */
    display: -webkit-box;
    /* -webkit-line-clamp: 2 - 限制显示两行 */
    -webkit-line-clamp: 2;
    /* -webkit-box-orient: vertical - 垂直排列 */
    -webkit-box-orient: vertical;
}

/* 帖子底部交互按钮样式 - 位于每个帖子下方 */
.post-footer {
    /* display: flex - 弹性布局 */
    display: flex;
    /* justify-content: space-between - 左右两端对齐 */
    justify-content: space-between;
    /* align-items: center - 垂直居中对齐 */
    align-items: center;
    /* padding-top: 12px - 顶部内边距，与内容区域分隔 */
    padding-top: 12px;
    /* border-top - 顶部边框线，视觉上分隔内容和操作区 */
    border-top: 1px solid #f0f0f0;
    /* margin-top: 12px - 与上方内容的间距 */
    margin-top: 12px;
}

/* 帖子浏览量 - 位于帖子底部左侧 */
.post-stats {
    /* display: flex - 弹性布局，使统计项横向排列 */
    display: flex;
    /* gap: 16px - 统计项之间的间距 */
    gap: 16px;
    /* font-size - 设置文字大小 */
    font-size: 14px;
    /* color - 设置文字颜色 */
    color: #909399;
}

/* 单个统计项 - 位于统计信息区域内 */
.stat-item {
    /* display: flex - 弹性布局，使图标和数字对齐 */
    display: flex;
    /* align-items: center - 垂直居中对齐 */
    align-items: center;
    /* gap: 4px - 图标与数字之间的间距 */
    gap: 4px;
}

/* 帖子操作栏 - 点赞评论收藏分享等等  位于帖子底部右侧 */
.post-actions-bar {
    /* display: flex - 弹性布局，使操作按钮横向排列 */
    display: flex;
    /* gap: 20px - 操作按钮之间的间距 */
    gap: 20px;
}

/* 单个操作项 - 位于操作栏内 */
.action-item {
    /* display: flex - 弹性布局，使图标和文字对齐 */
    display: flex;
    /* align-items: center - 垂直居中对齐 */
    align-items: center;
    /* gap: 6px - 图标与文字之间的间距 */
    gap: 6px;
    /* font-size - 设置文字大小 */
    font-size: 14px;
    /* color - 设置默认文字颜色 */
    color: #606266;
    /* cursor: pointer - 鼠标悬停时显示手形指针 */
    cursor: pointer;
    /* padding - 设置内边距，增加点击区域 */
    padding: 4px 8px;
    /* border-radius - 设置圆角 */
    border-radius: 4px;
    /* transition - 过渡动画效果 */
    transition: all 0.3s;
}

/* 操作项悬停状态 */
.action-item:hover {
    /* 悬停时文字颜色变为绿色 */
    color: #28a745;
    /* 悬停时背景色变为浅蓝色 */
    background-color: #ecf5ff;
}

/* 点赞按钮悬停状态 - 覆盖默认悬停样式 */
.like-btn:hover {
    /* 点赞按钮悬停时文字颜色变为红色 */
    color: #f56c6c;
    /* 点赞按钮悬停时背景色变为浅红色 */
    background-color: #fef0f0;
}

/* 收藏按钮悬停状态 - 覆盖默认悬停样式 */
.collect-btn:hover {
    /* 收藏按钮悬停时文字颜色变为橙色 */
    color: #e6a23c;
    /* 收藏按钮悬停时背景色变为浅黄色 */
    background-color: #fdf6ec;
}

/* 分享按钮悬停状态 - 覆盖默认悬停样式 */
.share-btn:hover {
    /* 分享按钮悬停时文字颜色变为绿色 */
    color: #67c23a;
    /* 分享按钮悬停时背景色变为浅绿色 */
    background-color: #f0f9ff;
}

/* 操作图标样式 */
.action-icon {
    /* font-size - 设置图标大小 */
    font-size: 16px;
}


/* 最后一个帖子项 - 取消底部边框 */
.post-item:last-child {
    /* border-bottom: none - 最后一个帖子不需要底部边框 */
    border-bottom: none;
}


/* 分页区域 - 位于帖子列表下方 */
.pagination {
    /* margin-top: 30px - 与帖子列表的间距 */
    margin-top: 30px;
    /* text-align: center - 居中显示 */
    text-align: center;
}


/* 热门话题、活动、时间排行榜通用样式 */
.hot-topics,
.activities,
.timeRank {
    /* 背景色为白色 */
    background-color: white;
    /* border-radius - 设置圆角 */
    border-radius: 8px;
    /* padding - 设置内边距 */
    padding: 20px;
    /* margin-bottom: 20px - 与下方内容的间距 */
    margin-bottom: 20px;
    /* box-shadow - 添加轻微阴影 */
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
}

/* 区块标题 - 位于各个侧边栏区块顶部 */
.section-title {
    /* font-size - 设置文字大小 */
    font-size: 18px;
    /* font-weight: 500 - 加粗显示 */
    font-weight: 500;
    /* margin-bottom: 15px - 与下方内容的间距 */
    margin-bottom: 15px;
    /* color - 设置文字颜色 */
    color: #333;
    /* padding-bottom: 10px - 底部内边距，为下划线留出空间 */
    padding-bottom: 10px;
    /* 移除绿色底部边框 */
    border-bottom: none;
}

/* 话题列表 - 位于热门话题区块内 */
.topics-list {
    /* list-style: none - 取消默认列表样式 */
    list-style: none;
    /* padding, margin - 取消默认内边距和外边距 */
    padding: 0;
    margin: 0;
}

/* 单个话题项 - 位于话题列表内 */
.topic-item {
    /* display: block - 块级元素显示 */
    display: block;
    /* padding - 设置内边距 */
    padding: 10px 0;
    /* color - 设置文字颜色 */
    color: #666;
    /* text-decoration: none - 取消下划线 */
    text-decoration: none;
    /* border-bottom - 底部边框，分隔不同话题 */
    border-bottom: 1px solid #eee;
    /* transition - 过渡动画效果 */
    transition: color 0.3s ease;
}

/* 话题项悬停状态 */
.topic-item:hover {
    /* 悬停时文字颜色变为绿色 */
    color: #28a745;
}

/* 活动项 - 位于活动区块内 */
.activity-item {
    /* padding - 设置内边距 */
    padding: 15px 0;
    /* border-bottom - 底部边框，分隔不同活动 */
    border-bottom: 1px solid #eee;
}

/* 最后一个活动项 - 取消底部边框 */
.activity-item:last-child {
    /* border-bottom: none - 最后一个活动不需要底部边框 */
    border-bottom: none;
}

/* 活动标题 - 位于活动项内 */
.activity-title {
    /* font-size - 设置文字大小 */
    font-size: 16px;
    /* font-weight: 500 - 加粗显示 */
    font-weight: 500;
    /* margin-bottom: 5px - 与下方内容的间距 */
    margin-bottom: 5px;
    /* color - 设置文字颜色 */
    color: #333;
}

/* 活动日期和地点 - 位于活动项内 */
.activity-date,
.activity-location {
    /* font-size - 设置文字大小 */
    font-size: 14px;
    /* color - 设置文字颜色 */
    color: #666;
    /* margin - 设置外边距 */
    margin: 5px 0;
}

/* 时间排行榜项 - 位于时间排行榜内 */
.timeRank-item {
    /* display: flex - 弹性布局 */
    display: flex;
    /* justify-content: space-between - 左右两端对齐 */
    justify-content: space-between;
    /* align-items: center - 垂直居中对齐 */
    align-items: center;
    /* padding - 设置内边距 */
    padding: 10px 0;
    /* border-bottom - 底部边框，分隔不同排名项 */
    border-bottom: 1px solid #eee;
}

/* 最后一个时间排行榜项 - 取消底部边框 */
.timeRank-item:last-child {
    /* border-bottom: none - 最后一个排名项不需要底部边框 */
    border-bottom: none;
}

/* 排名数字 - 位于时间排行榜项内 */
.timeRank-id {
    /* font-size - 设置文字大小 */
    font-size: 16px;
    /* font-weight: 500 - 加粗显示 */
    font-weight: 500;
    /* color - 设置文字颜色 */
    color: white;
    /* width, height - 设置宽高 */
    width: 24px;
    height: 24px;
    /* border-radius: 50% - 设置圆形 */
    border-radius: 50%;
    /* display: flex - 弹性布局 */
    display: flex;
    /* align-items: center - 垂直居中对齐 */
    align-items: center;
    /* justify-content: center - 水平居中对齐 */
    justify-content: center;
    /* margin-right: 10px - 与名称的间距 */
    margin-right: 10px;
    /* 背景色为绿色 */
    background-color: #28a745;
}

/* 为前三名设置不同的颜色 */
/* 第一名 - 金色 */
.timeRank-item:nth-child(1) .timeRank-id {
    /* 金色背景 */
    background-color: #ffd700;
    /* 深色文字 */
    color: #333;
}

/* 第二名 - 银色 */
.timeRank-item:nth-child(2) .timeRank-id {
    /* 银色背景 */
    background-color: #c0c0c0;
    /* 深色文字 */
    color: #333;
}

/* 第三名 - 铜色 */
.timeRank-item:nth-child(3) .timeRank-id {
    /* 铜色背景 */
    background-color: #cd7f32;
    /* 白色文字 */
    color: white;
}

/* 其余排名使用绿色系渐变 */
.timeRank-item:nth-child(4) .timeRank-id {
    background-color: #28a745;
    /* 绿色 */
}

.timeRank-item:nth-child(5) .timeRank-id {
    background-color: #20c997;
    /* 青绿色 */
}

.timeRank-item:nth-child(6) .timeRank-id {
    background-color: #17a2b8;
    /* 青色 */
}

/* 排行榜用户名 */
.timeRank-title {
    /* font-size - 设置文字大小 */
    font-size: 16px;
    /* font-weight: 500 - 加粗显示 */
    font-weight: 500;
    /* margin-bottom: 5px - 与下方内容的间距 */
    margin-bottom: 5px;
    /* color - 设置文字颜色 */
    color: #333;
}

/* 排行榜时间 */
.timeRank-time {
    /* font-size - 设置文字大小 */
    font-size: 14px;
    /* color - 设置文字颜色 */
    color: #666;
    /* margin - 设置外边距 */
    margin: 5px 0;
}

/* 页脚 - 位于页面底部 */
.forum-footer {
    /* 背景色为深色 */
    background-color: #333;
    /* 文字颜色为白色 */
    color: white;
    /* text-align: center - 内容居中显示 */
    text-align: center;
    /* padding - 设置内边距 */
    padding: 20px 0;
    /* margin-top: 50px - 与上方内容的间距 */

}

/* 响应式设计 - 适配小屏幕设备 */
@media (max-width: 768px) {

    /* 在小屏幕上，左右内容区域改为垂直堆叠 */
    .content-left,
    .content-right {
        /* width: 100% - 宽度占满父容器 */
        width: 100%;
        /* float: none - 取消浮动 */
        float: none;
    }

    /* 右侧边栏在小屏幕上位于左侧内容下方 */
    .content-right {
        /* margin-top: 30px - 与上方内容的间距 */
        margin-top: 30px;
    }

    /* 导航栏在小屏幕上允许换行 */
    .forum-nav ul {
        /* flex-wrap: wrap - 允许弹性元素换行 */
        flex-wrap: wrap;
    }

    /* 导航项在小屏幕上有底部间距 */
    .nav-item {
        /* margin-bottom: 10px - 底部间距 */
        margin-bottom: 10px;
    }
}
</style>