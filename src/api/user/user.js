import request from '@/utils/request.js'

//注册接口
export const userRegisterService = ({ userAccount, userPassword, checkPassword, userRole }) => {

    return request.post('/user/register', {
        userAccount,
        userPassword,
        checkPassword,
        userRole
    })
}

//登录接口
export const loginService = ({ userAccount, userPassword }) => {//data:LoginRequest

    return request.post('/user/login', {
        userAccount,
        userPassword
    })
}

//退出登录接口
export const logoutService = () => {
    return request.post('/user/logout')
}

// 匹配用户接口
export const getMatchUserService = ({ matchNum }) => {
    return request.get('/user/match', {
        params: {
            num: matchNum // 修复参数名，后端期望的参数名是'num'
        }
    })
}

// 获取用户信息接口
export const getUserInfoService = (id) => {
    return request.get(`/user/${id}`, {
        params: {
            id
        }
    })
}