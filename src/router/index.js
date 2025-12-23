import { createRouter, createWebHistory } from 'vue-router'

// 导入页面组件
const Victim = () => import('../views/Victim.vue')
const Login = () => import('../views/Login.vue')
const Forum = () => import('../views/Nav/forum.vue')
const Nav = () => import('../components/NavigationBar.vue')
const Match = () => import('../views/Nav/match.vue')
const UserInfo = () => import('../views/User/userInfo.vue')
const UserCenter = () => import('../views/User/userCenter.vue')
const AI = () => import('../views/Nav/ai.vue')

const routes = [
  {
    path: '/', //表示网站的根目录，即网站首页
    name: 'victim',
    component: Victim,
    meta: {
      title: '首页'
    }
  },
  {
    path: '/login',
    name: 'login',
    component: Login,
    meta: {
      title: '登录'
    }
  },
  {
    path: '/',
    name: 'nav',
    component: Nav,
    children: [
      {
        path: '/forum',
        name: 'forum',
        component: Forum,
        meta: {
          title: '论坛'
        }
      },
      {
        path: 'match',
        name: 'match',
        component: Match,
        meta: {
          title: '匹配'
        }
      },
      {
        path: 'user-info',
        name: 'user-info',
        component: UserInfo,
        meta: {
          title: '用户信息'
        }
      },
      {
        path: 'user-center',
        name: 'user-center',
        component: UserCenter,
        meta: {
          title: '个人中心'
        }
      },
      {
        path: 'ai',
        name: 'ai',
        component: AI,
        meta: {
          title: 'AI'
        }
      }

    ]
  },

  // 重定向: 如果访问未定义的路由，重定向到首页
  {
    path: '/:pathMatch(.*)*',
    redirect: '/'
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})

// 路由前置守卫，设置页面标题
router.beforeEach((to, from, next) => {
  // 设置页面标题
  document.title = to.meta.title || 'Vue3应用'
  next()
})

export default router