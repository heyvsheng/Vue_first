import axios from 'axios'
import request from '@/utils/request.js'

// 同步获取AI回答
export const getAIAnswerService = async (question) => {
    return await request.post('/deepSeek/ask', {
        question: question
    }, {
        withCredentials: true,
        timeout: 60000  // 设置60秒超时时间
    })
}

// 流式获取AI回答
export const streamAIAnswerService = async (question) => {
    // 使用request调用流式接口
    return await request.get('/deepSeek/stream', {
        params: {
            question: question
        },
        responseType: 'stream', // 设置响应类型为流
        withCredentials: true,
        timeout: 60000  // 设置60秒超时时间
    })
}