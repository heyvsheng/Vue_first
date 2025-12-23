<template>
    <div class="alibaba-foundation">
        <!-- 背景图片容器 - 覆盖导航栏和横幅区域 -->
        <div class="hero-container">
            <!-- 顶部导航栏 -->
            <header :class="['top-nav', { 'nav-scrolled': isScrolled }]">
                <div class="container">
                    <div class="nav-left">
                        <span class="logo-text">青年志愿服务平台</span>
                    </div>
                    <div class="nav-buttons">
                        <el-button class="nav-button login-button" @click="handleLoginClick">登录</el-button>
                        <el-button class="nav-button register-button" @click="handleRegisterClick">注册</el-button>
                    </div>
                </div>
            </header>

            <!-- 横幅部分 -->
            <div class="top-banner">
                <div class="banner-content">
                    <h1 class="banner-title">青年志愿服务平台</h1>
                    <p class="banner-subtitle">让温暖服务走进寻常百姓家</p>
                </div>
            </div>
        </div>


        <!-- 数据展示部分 -->
        <div class="data-section">
            <div class="data-container">
                <div class="data-item">
                    <div class="data-number">2.67亿</div>
                    <div class="data-label">全国老年人口</div>
                </div>
                <div class="data-item">
                    <div class="data-number">18.9%</div>
                    <div class="data-label">老龄化比例</div>
                </div>
                <div class="data-item">
                    <div class="data-number">3000万+</div>
                    <div class="data-label">注册志愿者</div>
                </div>
            </div>
        </div>

        <!-- 地图可视化部分 -->
        <div class="map-section">
            <div class="map-container">
                <h2 class="map-title">全国老龄化分布与志愿服务地图</h2>
                <div class="map-content">
                    <div id="china-map" class="map-chart"></div>
                    <div class="map-legend">
                        <div class="legend-item">
                            <div class="legend-color" style="background-color: #e6f7e6;"></div>
                            <span class="legend-text">低</span>
                        </div>
                        <div class="legend-item">
                            <div class="legend-color" style="background-color: #b7eb8f;"></div>
                            <span class="legend-text"></span>
                        </div>
                        <div class="legend-item">
                            <div class="legend-color" style="background-color: #52c41a;"></div>
                            <span class="legend-text"></span>
                        </div>
                        <div class="legend-item">
                            <div class="legend-color" style="background-color: #238823;"></div>
                            <span class="legend-text">高</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!--简介部分-->
        <div class="information">
            <div class="information-padding">
                <div class="information-one">
                    <h2 class="section-title">关于我们</h2>
                    <p class="section-content">
                        我们的主要目的是关爱银发群体
                    </p>
                    <p class="section-content-detail">
                        在人口老龄化加速的今天，适老化服务日益成为社会关注的焦点。随着城市化进程的推进和家庭结构的变化，老年人的生活照料和精神关怀需求与日俱增。<br>

                        为了构建老有所依的温暖社会，关爱长者不仅是一种社会责任，更是我们每个人的爱心体现。通过跨代际交流和社会力量整合，我们致力于为银发群体创造有尊严、有质量的晚年生活。
                    </p>
                    <button class="section-button">了解更多</button>
                </div>

                <img src="@/assets/img/laoren4.jpg" class="information-img"></img>
            </div>

        </div>





    </div>
</template>


<script setup>
import * as echarts from 'echarts';
import { ref, onMounted, onBeforeUnmount } from 'vue';
import { useRouter } from 'vue-router';

// 创建router实例
const router = useRouter();

// 模拟中国各地区老人数量数据
const elderlyData = [
    { name: '北京', value: 320, elderlyCount: '320万', volunteerCount: '45万' },
    { name: '天津', value: 250, elderlyCount: '250万', volunteerCount: '30万' },
    { name: '河北', value: 1500, elderlyCount: '1500万', volunteerCount: '120万' },
    { name: '山西', value: 850, elderlyCount: '850万', volunteerCount: '70万' },
    { name: '内蒙古', value: 550, elderlyCount: '550万', volunteerCount: '50万' },
    { name: '辽宁', value: 1100, elderlyCount: '1100万', volunteerCount: '90万' },
    { name: '吉林', value: 650, elderlyCount: '650万', volunteerCount: '55万' },
    { name: '黑龙江', value: 800, elderlyCount: '800万', volunteerCount: '60万' },
    { name: '上海', value: 380, elderlyCount: '380万', volunteerCount: '50万' },
    { name: '江苏', value: 1800, elderlyCount: '1800万', volunteerCount: '150万' },
    { name: '浙江', value: 1400, elderlyCount: '1400万', volunteerCount: '130万' },
    { name: '安徽', value: 1100, elderlyCount: '1100万', volunteerCount: '90万' },
    { name: '福建', value: 750, elderlyCount: '750万', volunteerCount: '70万' },
    { name: '江西', value: 850, elderlyCount: '850万', volunteerCount: '75万' },
    { name: '山东', value: 2200, elderlyCount: '2200万', volunteerCount: '180万' },
    { name: '河南', value: 1700, elderlyCount: '1700万', volunteerCount: '140万' },
    { name: '湖北', value: 1000, elderlyCount: '1000万', volunteerCount: '85万' },
    { name: '湖南', value: 1100, elderlyCount: '1100万', volunteerCount: '95万' },
    { name: '广东', value: 1600, elderlyCount: '1600万', volunteerCount: '170万' },
    { name: '广西', value: 950, elderlyCount: '950万', volunteerCount: '80万' },
    { name: '海南', value: 180, elderlyCount: '180万', volunteerCount: '15万' },
    { name: '重庆', value: 750, elderlyCount: '750万', volunteerCount: '65万' },
    { name: '四川', value: 1800, elderlyCount: '1800万', volunteerCount: '150万' },
    { name: '贵州', value: 650, elderlyCount: '650万', volunteerCount: '50万' },
    { name: '云南', value: 800, elderlyCount: '800万', volunteerCount: '65万' },
    { name: '西藏', value: 40, elderlyCount: '40万', volunteerCount: '5万' },
    { name: '陕西', value: 950, elderlyCount: '950万', volunteerCount: '85万' },
    { name: '甘肃', value: 550, elderlyCount: '550万', volunteerCount: '45万' },
    { name: '青海', value: 80, elderlyCount: '80万', volunteerCount: '8万' },
    { name: '宁夏', value: 130, elderlyCount: '130万', volunteerCount: '12万' },
    { name: '新疆', value: 350, elderlyCount: '350万', volunteerCount: '30万' },
    { name: '台湾', value: 300, elderlyCount: '300万', volunteerCount: '25万' },
    { name: '香港', value: 120, elderlyCount: '120万', volunteerCount: '15万' },
    { name: '澳门', value: 10, elderlyCount: '10万', volunteerCount: '2万' }
];

// 使用ref定义响应式数据
const isScrolled = ref(false);
let mapInstance = null; // 地图实例不需要响应式

// 处理登录按钮点击事件
const handleLoginClick = () => {
    // 导航到登录页面，传递参数显示登录表单
    router.push({ name: 'login', query: { showForm: 'login' } });
};

// 处理注册按钮点击事件
const handleRegisterClick = () => {
    // 导航到登录页面，传递参数显示注册表单
    router.push({ name: 'login', query: { showForm: 'register' } });
};

// 初始化地图
const initMap = () => {
    // 获取地图容器
    const mapDom = document.getElementById('china-map');
    if (!mapDom) return;

    // 创建echarts实例
    mapInstance = echarts.init(mapDom);

    // 加载外部china.json文件作为地图数据
    loadChinaMapData();

    // 监听窗口大小变化，重新调整地图大小
    window.addEventListener('resize', () => {
        if (mapInstance) {
            mapInstance.resize();
        }
    });
};

// 加载中国地图数据
const loadChinaMapData = () => {
    // 从public目录加载china.json文件
    fetch('/china.json')
        .then(response => response.json())
        .then(chinaGeoJSON => {
            // 注册地图数据
            echarts.registerMap('china', chinaGeoJSON);
            // 更新地图显示
            updateMap();
        })
        .catch(error => {
            console.error('加载地图数据失败:', error);
            // 如果加载失败，使用默认配置显示地图
            updateMap();
        });
};

// 更新地图显示
const updateMap = () => {
    // 使用老人数据作为默认显示值
    const title = '全国老龄化分布与志愿服务地图';
    const data = elderlyData;

    const option = {
        tooltip: {
            trigger: 'item',
            formatter: params => {
                const data = params.data || {};
                return `${params.name}<br/>` +
                    `老年人口：${data.elderlyCount || '数据缺失'}<br/>` +
                    `志愿者数量：${data.volunteerCount || '数据缺失'}`;
            }
        },
        visualMap: {
            show: true,
            min: 0,
            max: 2500,
            text: ['高', '低'],
            calculable: true,
            inRange: {
                color: ['#e6f7e6', '#b7eb8f', '#52c41a', '#238823'] // 绿色系颜色方案
            },
            left: 'left',
            top: 'bottom'
        },
        series: [
            {
                name: title,
                type: 'map',
                map: 'china',
                roam: false, // 禁止缩放和平移
                scaleLimit: {
                    min: 1,
                    max: 10
                },
                label: {
                    show: false // 不显示省份名称
                },
                emphasis: {
                    label: {
                        show: true,
                        color: '#fff',
                        fontWeight: 'bold'
                    },
                    itemStyle: {
                        areaColor: '#238823', // 高亮颜色为深绿色
                        borderColor: '#fff',
                        borderWidth: 2
                    }
                },
                data: data
            }
        ]
    };

    mapInstance.setOption(option);
};

// 处理滚动事件
const handleScroll = () => {
    // 获取hero容器元素
    const heroContainer = document.querySelector('.hero-container')
    if (heroContainer) {
        // 计算hero容器高度
        const heroHeight = heroContainer.offsetHeight
        // 获取当前滚动位置
        const scrollPosition = window.scrollY
        // 当滚动位置超出hero容器高度时，设置isScrolled为true
        isScrolled.value = scrollPosition > heroHeight
    }
};

// 组件挂载时执行
onMounted(() => {
    // 添加滚动监听事件
    window.addEventListener('scroll', handleScroll);
    // 初始化时检查滚动位置
    handleScroll();
    // 初始化地图
    initMap();
});

// 组件卸载前执行
onBeforeUnmount(() => {
    // 移除滚动监听事件
    window.removeEventListener('scroll', handleScroll);
    // 移除窗口大小变化监听事件
    window.removeEventListener('resize', () => {
        if (mapInstance) {
            mapInstance.resize();
        }
    });
    // 销毁地图实例
    if (mapInstance) {
        mapInstance.dispose();
        mapInstance = null;
    }
});
</script>




<style lang="scss" scoped>
/* 全局容器样式 */
.alibaba-foundation {
    /* 设置网页的默认字体，优先使用系统字体 */
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
}

/* 背景图片容器样式 */
.hero-container {
    /* 设置相对定位，使子元素可以绝对定位 */
    position: relative;
    /* 设置容器高度为视口高度的90% */
    height: 85vh;
    /* 隐藏溢出内容 */
    overflow: hidden;
    /* 设置背景图片 */
    background-image: url('@/assets/img/fengmian.jpg'); // 更新为assets/img目录路径
    /* 设置背景图片覆盖整个区域 */
    background-size: cover;
    /* 设置背景图片位置 */
    background-position: center;
    /* 固定背景图片，防止滚动时移动 */
    background-attachment: scroll;
}

/* 顶部导航栏样式 */
.top-nav {
    /* 设置导航栏高度 */
    height: 70px;
    /* 导航栏背景为完全透明，这样可以透过导航栏看到背景图片 */
    background-color: transparent;
    /* 固定导航栏在页面顶部 */
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    /* 设置导航栏的层级，确保在其他元素之上 */
    z-index: 1000;
    /* 初始不显示阴影 */
    box-shadow: none;
    /* 添加过渡效果，使背景色和阴影变化更平滑 */
    transition: background-color 0.3s ease, box-shadow 0.3s ease;

    /* 滚动时导航栏样式 */
    &.nav-scrolled {
        /* 滚动时导航栏背景颜色变为绿色 */
        background-color: #28a745;
        /* 滚动时显示阴影 */
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    }

    .container {
        /* 设置容器宽度为屏幕的90% */
        width: 90%;
        /* 设置容器的最大宽度为1200px */
        max-width: 1200px;
        /* 居中显示容器 */
        margin: 0 auto;
        /* 设置容器高度为100% */
        height: 100%;
        /* 使用弹性布局 */
        display: flex;
        /* 垂直居中对齐内容 */
        align-items: center;
        /* 两端对齐元素（左侧Logo和右侧按钮） */
        justify-content: space-between;
    }

    .nav-left {
        /* 使用弹性布局 */
        display: flex;
        /* 垂直居中对齐内容 */
        align-items: center;

        .logo-text {
            /* 设置Logo文字大小 */
            font-size: 18px;
            /* 设置Logo文字粗细 */
            font-weight: bold;
            /* 设置Logo文字颜色为白色 */
            color: white;
        }
    }

    .nav-buttons {
        /* 使用弹性布局 */
        display: flex;
        /* 设置按钮之间的间距 */
        gap: 20px;

        .nav-button {
            /* 设置按钮内边距 */
            padding: 10px 25px;
            /* 移除按钮边框 */
            border: none;
            /* 设置按钮圆角 */
            border-radius: 20px;
            /* 设置按钮文字大小 */
            font-size: 14px;
            /* 设置按钮文字粗细 */
            font-weight: 500;
            /* 设置鼠标悬停时的光标样式 */
            cursor: pointer;
            /* 设置过渡效果，使变化更平滑 */
            transition: all 0.3s ease;
            /* 移除按钮聚焦时的轮廓 */
            outline: none;
        }

        .login-button {
            /* 设置登录按钮背景颜色为青色 */
            background-color: #17a2b8;
            /* 设置登录按钮文字颜色为白色 */
            color: white;

            /* 鼠标悬停时的样式 */
            &:hover {
                /* 改变背景颜色为深青色 */
                background-color: #138496;
                /* 鼠标悬停时向上移动2px */
                transform: translateY(-2px);
            }
        }

        .register-button {
            /* 设置注册按钮背景颜色为橙色 */
            background-color: #fd7e14;
            /* 设置注册按钮文字颜色为白色 */
            color: white;

            /* 鼠标悬停时的样式 */
            &:hover {
                /* 改变背景颜色为深橙色 */
                background-color: #e0a800;
                /* 鼠标悬停时向上移动2px */
                transform: translateY(-2px);
            }
        }
    }
}

/* 横幅样式 */
.top-banner {
    /* 设置相对定位，使子元素可以绝对定位 */
    position: relative;
    /* 设置横幅高度为父容器高度减去导航栏高度 */
    height: calc(100% - 70px);
    /* 设置横幅最小高度为500px */
    min-height: 500px;
    /* 隐藏溢出内容 */
    overflow: fixed;

    .banner-content {
        /* 设置绝对定位 */
        position: absolute;
        /* 将内容定位在中心 */
        top: 50%;
        left: 50%;
        /* 调整内容位置，使其完全居中 */
        transform: translate(-50%, -50%);
        /* 设置文本居中 */
        text-align: center;
        /* 设置内容的层级高于图片 */
        z-index: 2;
        /* 设置文字颜色为白色 */
        color: white;

        .banner-title {
            /* 设置标题字体大小 */
            font-size: 48px;
            /* 设置标题字体粗细 */
            font-weight: bold;
            /* 设置标题底部边距 */
            margin-bottom: 16px;
            /* 设置文字间距 */
            letter-spacing: 2px;
            /* 为文字添加阴影效果 */
            text-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
        }

        .banner-subtitle {
            /* 设置副标题字体大小 */
            font-size: 20px;
            /* 为副标题添加阴影效果 */
            text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
        }
    }
}

/* 数据展示部分样式 */
.data-section {
    background-color: white;
    padding: 60px 0;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05), 0 -4px 12px rgba(0, 0, 0, 0.05);
    margin-top: -60px;
    z-index: 5;
    position: relative;
}

.data-container {
    /* 设置容器宽度 */
    width: 90%;
    /* 设置容器的最大宽度 */
    max-width: 1200px;
    /* 居中显示容器 */
    margin: 0 auto;
    /* 使用弹性布局 */
    display: flex;
    /* 响应式调整为垂直布局 */
    flex-wrap: wrap;
    /* 设置元素间距 */
    gap: 40px;
    /* 水平居中对齐元素 */
    justify-content: center;
}

.data-item {
    /* 设置每个数据项的背景颜色 */
    background-color: #f8f9fa;
    /* 设置每个数据项的内边距 */
    padding: 30px;
    /* 设置每个数据项的圆角 */
    border-radius: 12px;
    /* 设置每个数据项的阴影 */
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.05);
    /* 设置每个数据项的最小宽度 */
    min-width: 250px;
    /* 设置每个数据项的最大宽度 */
    max-width: 300px;
    /* 弹性布局占据剩余空间 */
    flex: 1;
    /* 添加过渡效果 */
    transition: transform 0.3s ease, box-shadow 0.3s ease;
    /* 设置文本居中 */
    text-align: center;

    /* 鼠标悬停时的样式 */
    &:hover {
        /* 鼠标悬停时轻微上浮 */
        transform: translateY(-5px);
        /* 鼠标悬停时加重阴影 */
        box-shadow: 0 12px 32px rgba(0, 0, 0, 0.1);
    }

    .data-number {
        /* 设置数据数字的字体大小 */
        font-size: 36px;
        /* 设置数据数字的字体粗细 */
        font-weight: 700;
        /* 设置数据数字的颜色 */
        color: #28a745;
        /* 设置数据数字的底部边距 */
        margin-bottom: 10px;
        /* 添加数据数字的动画效果 */
        animation: countUp 2s ease-out;
    }

    .data-label {
        /* 设置数据标签的字体大小 */
        font-size: 16px;
        /* 设置数据标签的颜色 */
        color: #666;
        /* 设置数据标签的字体粗细 */
        font-weight: 500;
    }
}

/* 数据增长动画 */
@keyframes countUp {
    0% {
        opacity: 0;
        transform: translateY(10px);
    }

    100% {
        opacity: 1;
        transform: translateY(0);
    }
}

/* 地图可视化部分样式 */
.map-section {
    /* 设置背景颜色为白色 */
    background-color: #f8f9fa;
    /* 设置上下内边距 */
    padding: 60px 0;
    /* 添加顶部和底部阴影 */
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.03), 0 -4px 12px rgba(0, 0, 0, 0.03);
}

.map-container {
    /* 设置容器宽度 */
    width: 90%;
    /* 设置容器的最大宽度 */
    max-width: 1200px;
    /* 居中显示容器 */
    margin: 0 auto;
}

.map-title {
    /* 设置标题字体大小 */
    font-size: 28px;
    /* 设置标题颜色 */
    color: #28a745;
    /* 设置标题字体粗细 */
    font-weight: 700;
    /* 设置标题文本居中 */
    text-align: center;
    /* 设置标题底部边距 */
    margin-bottom: 30px;
}

.map-content {
    /* 设置地图内容区域背景颜色 */
    background-color: white;
    /* 设置地图内容区域内边距 */
    padding: 20px;
    /* 设置地图内容区域圆角 */
    border-radius: 12px;
    /* 设置地图内容区域阴影 */
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.05);
}

.map-toolbar {
    /* 设置工具栏的弹性布局 */
    display: flex;
    /* 设置工具栏内容居中 */
    justify-content: center;
    /* 设置工具栏底部边距 */
    margin-bottom: 20px;
    /* 设置工具栏内元素间距 */
    gap: 10px;
}

.map-toggle-btn {
    /* 设置按钮内边距 */
    padding: 10px 20px;
    /* 设置按钮背景颜色 */
    background-color: #f8f9fa;
    /* 设置按钮文字颜色 */
    color: #666;
    /* 移除按钮边框 */
    border: 1px solid #ddd;
    /* 设置按钮圆角 */
    border-radius: 20px;
    /* 设置按钮文字大小 */
    font-size: 14px;
    /* 设置按钮文字粗细 */
    font-weight: 500;
    /* 设置鼠标悬停光标 */
    cursor: pointer;
    /* 设置过渡效果 */
    transition: all 0.3s ease;

    /* 鼠标悬停时的样式 */
    &:hover {
        /* 改变背景颜色 */
        background-color: #e9ecef;
    }

    /* 激活状态的样式 */
    &.active {
        /* 改变背景颜色 */
        background-color: #28a745;
        /* 改变文字颜色 */
        color: white;
        /* 改变边框颜色 */
        border-color: #28a745;
    }
}

.map-chart {
    /* 设置地图容器高度 */
    height: 700px;
    /* 增加地图高度 */
    /* 设置地图容器宽度 */
    width: 100%;
    /* 设置地图容器底部边距 */
    margin-bottom: 20px;
}

.map-legend {
    /* 设置图例的弹性布局 */
    display: flex;
    /* 设置图例内容居中 */
    justify-content: center;
    /* 设置图例内元素间距 */
    gap: 10px;
    /* 设置图例内元素垂直居中 */
    align-items: center;
}

.legend-item {
    /* 设置图例项的弹性布局 */
    display: flex;
    /* 设置图例项内元素垂直居中 */
    align-items: center;
    /* 设置图例项内元素间距 */
    gap: 5px;
}

.legend-color {
    /* 设置颜色块宽度 */
    width: 20px;
    /* 设置颜色块高度 */
    height: 10px;
    /* 设置颜色块圆角 */
    border-radius: 2px;
}

.legend-text {
    /* 设置文字大小 */
    font-size: 12px;
    /* 设置文字颜色 */
    color: #666;
}

/* 测试内容样式 */
.test-content {
    /* 设置上下内边距 */
    padding: 60px 0;
    /* 设置背景颜色为白色 */
    background-color: white;

    h2 {
        /* 设置标题颜色 */
        color: #333;
        /* 设置标题底部边距 */
        margin-bottom: 20px;
    }

    p {
        /* 设置段落颜色 */
        color: #666;
        /* 设置段落底部边距 */
        margin-bottom: 15px;
    }

    .container {
        /* 设置容器宽度为屏幕的90% */
        width: 90%;
        /* 设置容器的最大宽度为1200px */
        max-width: 1200px;
        /* 居中显示容器 */
        margin: 0 auto;
    }
}


/* 简介部分样式 */
.information {
    /* 使用相对定位而非固定位置 */
    position: relative;
    /* 设置信息部分的背景颜色 */
    background-color: #28a745;
    /* 设置上下内边距 */
    padding: 60px 0;
    /* 居中显示信息部分 */
    margin: 60px auto 0;
    /* 设置信息部分的宽度 */
    width: 100%;
}

.information-padding {
    /* 设置容器宽度为屏幕的90% */
    width: 90%;
    /* 设置容器的最大宽度为1200px */
    max-width: 1200px;
    /* 居中显示容器 */
    margin: 0 auto;
    /* 使用弹性布局替代绝对定位 */
    display: flex;
    /* 响应式调整为垂直布局 */
    flex-wrap: wrap;
    /* 设置元素间距 */
    gap: 40px;
    /* 垂直居中对齐元素 */
    align-items: center;
}

.information-one {
    /* 移除绝对定位 */
    position: relative;
    /* 弹性布局占据剩余空间 */
    flex: 1;
    /* 设置最小宽度确保在小屏幕上显示正常 */
    min-width: 300px;
    /* 设置文字颜色为白色 */
    color: white;
}

.section-title {
    /* 设置标题字体大小 */
    font-size: 28px;
    /* 设置标题字体粗细 */
    font-weight: 700;
    /* 设置标题底部边距 */
    margin-bottom: 16px;
    /* 设置标题颜色为白色 */
    color: white;
}

.section-content {
    /* 设置内容字体大小 */
    font-size: 20px;
    /* 设置内容底部边距 */
    margin-bottom: 16px;
    /* 设置内容颜色为白色 */
    color: white;
}

.section-content-detail {
    /* 设置详细内容字体大小 */
    font-size: 16px;
    /* 设置详细内容行高 */
    line-height: 1.8;
    /* 设置详细内容底部边距 */
    margin-bottom: 24px;
    /* 设置详细内容颜色为白色 */
    color: white;
}

.section-button {
    /* 设置按钮背景颜色 */
    background-color: #e88b21;
    /* 设置按钮文字颜色 */
    color: white;
    /* 设置按钮内边距 */
    padding: 10px 20px;
    /* 设置按钮圆角 */
    border-radius: 10px;
    /* 移除按钮边框 */
    border: none;
    /* 设置按钮文字大小 */
    font-size: 16px;
    /* 设置鼠标悬停光标 */
    cursor: pointer;
    /* 设置过渡效果 */
    transition: all 0.3s ease;
    /* 设置按钮显示为块级元素 */
    display: inline-block;
}

/* 鼠标悬停时的样式 */
.section-button:hover {
    /* 鼠标悬停时向上移动2px */
    transform: translateY(-2px);
    /* 鼠标悬停时增加阴影 */
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
}

.information-img {
    /* 弹性布局占据剩余空间 */
    flex: 1;
    /* 设置图片最小宽度 */
    min-width: 300px;
    /* 设置图片最大宽度 */
    max-width: 500px;
    /* 设置图片宽度为100% */
    width: 100%;
    /* 设置图片高度为自动 */
    height: auto;
    /* 设置图片圆角 */
    border-radius: 12px;
    /* 设置图片阴影 */
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1);
}


/* 响应式设计 - 针对中等屏幕（小于1024px） */
@media (max-width: 1024px) {
    .nav-buttons {
        /* 减小按钮之间的间距 */
        gap: 15px;
    }
}

/* 响应式设计 - 针对移动设备（小于768px） */
@media (max-width: 768px) {
    .top-nav {
        /* 设置导航栏高度为自动，适应内容 */
        height: auto;
        /* 设置上下内边距 */
        padding: 15px 0;

        .container {
            /* 改变弹性布局方向为垂直 */
            flex-direction: column;
            /* 设置元素之间的间距 */
            gap: 15px;
        }
    }

    .top-banner {
        /* 移除顶部边距 */
        margin-top: 0;
        /* 减小横幅高度为视口高度的80% */
        height: 80vh;

        .banner-title {
            /* 减小标题字体大小 */
            font-size: 36px;
        }

        .banner-subtitle {
            /* 减小副标题字体大小 */
            font-size: 16px;
        }
    }
}
</style>