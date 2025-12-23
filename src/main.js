

import { createApp } from 'vue'
import App from './App.vue'
import router from './router' // 导入路由配置
// 导入Element Plus组件库
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
// 导入Element Plus图标样式
import 'element-plus/theme-chalk/display.css'
// 导入Element Plus图标
import * as ElementPlusIconsVue from '@element-plus/icons-vue'
import axios from 'axios'
//引入仓库
import store from './stores'

// 创建并挂载应用
const app = createApp(App)

// 注册Element Plus图标组件
for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
    app.component(key, component)

    const http = axios.create({
        baseURL: 'http://localhost:20057/api',
        timeout: 10000,
        withCredentials: true // 关键：允许跨域携带 Cookie
    })
}

// 注册仓库
app.use(store)
app.use(router) // 注册路由
app.use(ElementPlus) // 注册Element Plus组件库
app.mount('#app')
