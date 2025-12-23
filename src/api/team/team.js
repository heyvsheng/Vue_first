import axios from 'axios'
import request from '@/utils/request.js'

// 获取队伍列表的服务函数
export const getTeamListService = async (params) => {
        return await request.get('/team/list', {
            params: params,
            withCredentials: true
        })
}