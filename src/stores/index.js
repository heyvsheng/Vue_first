import { createPinia } from 'pinia'
import persist from 'pinia-plugin-persistedstate'

//pinia独立维护
const pinia=createPinia()//插件安装
pinia.use(persist)

export default pinia //导出pinia

//方便配置  降低耦合
// import { useUserStore } from './user.js'
// export { useUserStore }
//统一导出
export * from '@/stores/modules/user.js'//等价于上面两句话
