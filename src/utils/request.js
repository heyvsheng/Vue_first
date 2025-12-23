import axios from 'axios'
import { useUserStore } from '@/stores/modules/user.js'

const request = axios.create({
    baseURL: 'http://localhost:20057/api',
    // 使用相对路径，让Vite代理处理API请求
    timeout: 5000,
    withCredentials: true
})

// request 拦截器
request.interceptors.request.use(function (config) {
    try {
        const userStore = useUserStore()
        const token = userStore.getToken()

        // 确保 headers 对象存在
        if (!config.headers) {
            config.headers = {}
        }

        // 使用 headers 直接设置 token
        if (token) {
            config.headers['token'] = token
        }
    } catch (error) {
        console.error('处理用户信息时出错:', error)
        // 确保 headers 对象存在
        if (!config.headers) {
            config.headers = {}
        }
        config.headers['token'] = ''
    }
    return config
}, function (error) {
    // Do something with request error
    console.info("error: ")
    console.info(error)
    return Promise.reject(error)
})

// response 拦截器
request.interceptors.response.use(
    response => {
        let res = response.data;
        // 如果是返回的文件
        if (response.config.responseType === 'blob') {
            return res
        }
        // 兼容服务端返回的字符串数据
        // 处理字符串类型的响应，如果是JSON格式则解析，否则直接返回
        if (typeof res === 'string') {
            try {
                res = res ? JSON.parse(res) : res
            } catch (e) {
                // 如果解析失败，直接返回原始字符串
                res = res
            }
        }
        return res;// 直接返回响应数据
    },
    error => {
        console.log('err' + error) // for debug
        return Promise.reject(error)
    }
)

// 以request暴露出去
export default request



