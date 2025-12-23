<template>
    <div class="ai-studio">
        <!-- 左侧历史记录侧边栏 -->
        <div class="history-sidebar">
            <h3 class="section-title">历史提问</h3>
            <div class="history-list">
                <div v-if="messages.filter(m => m.type === 'user').length === 0" class="no-history">
                    暂无历史提问
                </div>
                <div v-for="(message, index) in messages.filter(m => m.type === 'user')" :key="index"
                    class="history-item" @click="setChatInput(message.content)">
                    <el-icon class="history-icon">
                        <Message />
                    </el-icon>
                    <span class="history-content">{{ message.content }}</span>
                </div>
            </div>
        </div>

        <!-- 主要内容区域 -->
        <div class="ai-main">
            <div class="ai-content">
                <!-- 特色区域 - 仅在没有用户消息时显示 -->
                <div v-if="messages.filter(m => m.type === 'user').length === 0" class="featured-section">
                    <h1 class="main-title">健康AI指导</h1>
                    <p class="subtitle">专业的健康知识问答与指导平台</p>

                    <div class="models-section">
                        <el-card class="model-card" shadow="hover">
                            <div class="model-header">
                                <el-icon class="model-icon">
                                    <Message />
                                </el-icon>
                                <div class="model-info">
                                    <h3 class="model-name">健康顾问</h3>
                                    <p class="model-desc">提供专业的健康咨询和建议</p>
                                </div>
                            </div>
                            <div class="model-features">
                                <el-tag size="small" type="info">症状分析</el-tag>
                                <el-tag size="small" type="info">健康建议</el-tag>
                                <el-tag size="small" type="info">饮食指导</el-tag>
                                <el-tag size="small" type="info">运动计划</el-tag>
                            </div>
                        </el-card>

                        <el-card class="model-card" shadow="hover">
                            <div class="model-header">
                                <el-icon class="model-icon">
                                    <Calendar />
                                </el-icon>
                                <div class="model-info">
                                    <h3 class="model-name">健康管理</h3>
                                    <p class="model-desc">个性化的健康管理方案</p>
                                </div>
                            </div>
                            <div class="model-features">
                                <el-tag size="small" type="success">健康记录</el-tag>
                                <el-tag size="small" type="success">提醒功能</el-tag>
                                <el-tag size="small" type="success">数据分析</el-tag>
                                <el-tag size="small" type="success">目标设定</el-tag>
                            </div>
                        </el-card>
                    </div>
                </div>

                <div class="playground-section">
                    <el-card class="playground-card">
                        <div class="playground-content">
                            <!-- AI对话区域 - 设置固定宽高和滚动 -->
                            <div class="chat-messages">
                                <div v-for="(message, index) in messages" :key="index" class="message"
                                    :class="message.type + '-message'">
                                    <div class="message-avatar">
                                        <el-icon>
                                            <ChatDotRound v-if="message.type === 'ai'" />
                                            <User v-else />
                                        </el-icon>
                                    </div>
                                    <div class="message-content">
                                        <div v-html="message.content"></div>
                                    </div>
                                </div>
                                <div v-if="isLoading" class="message ai-message">
                                    <div class="message-avatar">
                                        <el-icon>
                                            <ChatDotRound />
                                        </el-icon>
                                    </div>
                                    <div class="message-content">
                                        <el-skeleton :rows="3" animated />
                                    </div>
                                </div>
                            </div>
                            <!-- 聊天输入区域 - 添加键盘事件监听 -->
                            <div class="chat-input-area">
                                <el-input v-model="chatInput" type="textarea" :rows="3"
                                    placeholder="输入你的健康问题，例如：'如何改善睡眠质量？'" resize="none"
                                    @keydown.ctrl.enter="sendMessage"></el-input>
                                <div class="input-actions">
                                    <el-button type="success" @click="sendMessage" :disabled="isLoading">
                                        <el-icon>
                                            <Promotion />
                                        </el-icon> 发送
                                    </el-button>
                                </div>
                            </div>
                        </div>
                    </el-card>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup name="HealthAIGuide">
// 导入必要的库和组件
import { ref } from 'vue'
import { ElMessage, ElSkeleton } from 'element-plus'
import { marked } from 'marked'
import { ChatDotRound, Message, Calendar, Promotion, User } from '@element-plus/icons-vue'
import { getAIAnswerService, streamAIAnswerService } from '@/api/ai/ai'

// 响应式数据
const chatInput = ref('')
const messages = ref([
    {
        type: 'ai',
        content: '你好！我是健康AI助手，有什么可以帮助你的健康问题吗？'
    }
])
const isLoading = ref(false)

// 点击历史记录时将内容显示到输入框
const setChatInput = (content) => {
    chatInput.value = content
}

// 发送消息
const sendMessage = async () => {
    if (!chatInput.value.trim()) return

    // 添加用户消息
    messages.value.push({
        type: 'user',
        content: chatInput.value
    })

    // 清空输入框
    const tempInput = chatInput.value
    chatInput.value = ''

    // 显示加载状态
    isLoading.value = true

    try {
        // 调用后端接口获取AI回答（这里使用同步接口作为示例）
        // 如果需要使用流式接口，可以切换到streamAIAnswer函数
        await getAIAnswer(tempInput)
    } catch (error) {
        console.error('获取AI回答失败:', error)
        ElMessage.error('获取AI回答失败，请稍后重试')
        isLoading.value = false
    }
}

// 同步获取AI回答
const getAIAnswer = async (question) => {
    try {
        const response = await getAIAnswerService(question)

        // 使用marked将Markdown转换为HTML
        const formattedContent = marked(response)

        // 添加AI回答
        messages.value.push({
            type: 'ai',
            content: formattedContent
        })

        isLoading.value = false
    } catch (error) {
        console.error('同步获取AI回答失败:', error)
        throw error
    }
}

// 流式获取AI回答
const streamAIAnswer = async (question) => {
    try {
        const response = await streamAIAnswerService(question)

        // 添加一个空的AI消息
        const aiMessageIndex = messages.value.push({
            type: 'ai',
            content: ''
        }) - 1

        // 处理流式响应
        const reader = response.data.getReader()
        const decoder = new TextDecoder('utf-8')

        let done = false
        let accumulatedContent = ''

        while (!done) {
            const { value, done: doneReading } = await reader.read()
            done = doneReading

            if (value) {
                // 解码并累积内容
                const text = decoder.decode(value, { stream: true })
                accumulatedContent += text

                // 实时更新原始内容（可选，可以注释掉以提高性能）
                // messages.value[aiMessageIndex].content = accumulatedContent
            }
        }

        // 所有内容接收完成后，使用marked将Markdown转换为HTML
        const formattedContent = marked(accumulatedContent)
        messages.value[aiMessageIndex].content = formattedContent

        isLoading.value = false
    } catch (error) {
        console.error('流式获取AI回答失败:', error)
        throw error
    }
}
</script>

<style scoped>
.ai-studio {
    min-height: 100vh;
    background-color: #f5f7fa;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
    display: flex;
}

/* 头部样式 */
.ai-header {
    background-color: #fff;
    padding: 16px 24px;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.logo {
    display: flex;
    align-items: center;
    gap: 8px;
}

.logo-icon {
    font-size: 24px;
    color: #409eff;
}

.logo-text {
    font-size: 20px;
    font-weight: 600;
    color: #303133;
}

/* 主要内容区域 */
.ai-main {
    flex: 1;
    display: flex;
    gap: 20px;
    padding: 24px;
    max-width: 1400px;
    margin: 0 auto;
}

.ai-content {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 20px;
}

.history-sidebar {
    width: 250px;
    flex-shrink: 0;
    background-color: #fff;
    border-radius: 0;
    box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
    padding: 16px;
    display: flex;
    flex-direction: column;
    gap: 16px;
    height: 100vh;
    position: sticky;
    top: 0;
}

.history-list {
    flex: 1;
    overflow-y: auto;
}

.history-item {
    display: flex;
    align-items: flex-start;
    gap: 8px;
    padding: 12px;
    margin-bottom: 8px;
    background-color: #f5f7fa;
    border-radius: 6px;
    cursor: pointer;
    transition: background-color 0.3s;
}

.history-item:hover {
    background-color: #ecf5ff;
}

.history-icon {
    color: #409eff;
    font-size: 16px;
    margin-top: 2px;
}

.history-content {
    flex: 1;
    font-size: 14px;
    color: #303133;
    word-break: break-word;
}

.no-history {
    text-align: center;
    color: #909399;
    padding: 20px;
    font-size: 14px;
}

/* 特色区域 */
.featured-section {
    text-align: center;
    padding: 40px 0;
}

.main-title {
    font-size: 48px;
    font-weight: 600;
    color: #303133;
    margin: 0 0 16px 0;
}

.subtitle {
    font-size: 18px;
    color: #606266;
    margin: 0 0 40px 0;
}

.models-section {
    display: flex;
    gap: 20px;
    justify-content: center;
    flex-wrap: wrap;
}

.model-card {
    width: 300px;
    border-radius: 8px;
    transition: transform 0.3s ease;
}

.model-card:hover {
    transform: translateY(-5px);
}

.model-header {
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 16px;
}

.model-icon {
    font-size: 32px;
    color: #409eff;
}

.model-name {
    font-size: 18px;
    font-weight: 600;
    margin: 0 0 4px 0;
}

.model-desc {
    font-size: 14px;
    color: #606266;
    margin: 0;
}

.model-features {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    /* margin-top: 12px; */
}

/* Playground区域 */
.playground-section {
    flex: 1;
    display: flex;
}

.playground-card {
    flex: 1;
    display: flex;
    flex-direction: column;
}

.playground-content {
    display: flex;
    flex-direction: column;
    gap: 16px;
    height: 100%;
}

/* AI对话区域 - 设置固定高度和滚动 */
.chat-messages {
    flex: 1;
    overflow-y: auto;
    /* 启用垂直滚动 */
    padding: 16px;
    background-color: #fafafa;
    border-radius: 4px;
    display: flex;
    flex-direction: column;
    gap: 16px;
    max-height: 600px;
    /* 设置最大高度，确保它不会无限增长 */
}

.message {
    display: flex;
    gap: 12px;
    margin-bottom: 16px;
    align-items: flex-start;
}

.message-avatar {
    width: 32px;
    height: 32px;
    border-radius: 50%;
    background-color: #f0f0f0;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
}

.ai-message .message-avatar {
    background-color: #409eff;
    color: white;
}

.user-message {
    display: flex;
    flex-direction: row-reverse;
    gap: 12px;
    margin-bottom: 16px;
    align-items: flex-start;
}

/* 用户消息样式 */
.user-message .message-content {
    background-color: #f0f9eb;
    margin-left: auto;
    margin-right: 0;
}

/* 通用消息内容样式 */
.message-content p {
    margin: 0 0 12px 0;
    line-height: 1.8;
}

.message-content p:last-child {
    margin-bottom: 0;
}

.user-message .message-avatar {
    background-color: #67c23a;
    color: white;
}

.message-content {
    flex: 1;
    background-color: #f5f7fa;
    padding: 12px 16px;
    border-radius: 8px;
    max-width: 80%;
    word-break: break-word;
    /* 确保长文本自动换行 */
}

/* Markdown内容样式 */
.ai-message .message-content h1 {
    color: #409eff;
    font-size: 24px;
    font-weight: 700;
    margin: 24px 0 16px 0;
    line-height: 1.4;
}

.ai-message .message-content h2 {
    color: #67c23a;
    font-size: 20px;
    font-weight: 600;
    margin: 20px 0 12px 0;
    line-height: 1.4;
}

.ai-message .message-content h3 {
    color: #e6a23c;
    font-size: 16px;
    font-weight: 600;
    margin: 16px 0 8px 0;
    line-height: 1.4;
}

.ai-message .message-content strong {
    color: #f56c6c;
    font-weight: 600;
}

.ai-message .message-content em {
    color: #909399;
    font-style: italic;
}

.ai-message .message-content code {
    background-color: #f5f7fa;
    color: #f56c6c;
    padding: 2px 6px;
    border-radius: 4px;
    font-family: 'Consolas', 'Monaco', 'Courier New', monospace;
    font-size: 13px;
}

.ai-message .message-content pre {
    background-color: #f5f7fa;
    padding: 16px;
    border-radius: 8px;
    overflow-x: auto;
    margin: 16px 0;
}

.ai-message .message-content pre code {
    background-color: transparent;
    color: #303133;
    padding: 0;
    border-radius: 0;
}

.ai-message .message-content blockquote {
    border-left: 4px solid #409eff;
    padding: 12px 20px;
    margin: 16px 0;
    background-color: #ecf5ff;
    color: #606266;
    border-radius: 4px;
}

.ai-message .message-content ul,
.ai-message .message-content ol {
    margin: 12px 0;
    padding-left: 24px;
}

.ai-message .message-content ul li {
    list-style-type: disc;
    margin-bottom: 6px;
    line-height: 1.7;
}

.ai-message .message-content ol li {
    list-style-type: decimal;
    margin-bottom: 6px;
    line-height: 1.7;
}

.ai-message .message-content table {
    border-collapse: collapse;
    width: 100%;
    margin: 16px 0;
    font-size: 14px;
}

.ai-message .message-content table th {
    background-color: #ecf5ff;
    border: 1px solid #d9ecff;
    padding: 8px 12px;
    text-align: left;
    font-weight: 600;
    color: #303133;
}

.ai-message .message-content table td {
    border: 1px solid #d9ecff;
    padding: 8px 12px;
    color: #606266;
}

.ai-message .message-content hr {
    border: none;
    border-top: 1px solid #d9ecff;
    margin: 24px 0;
}

.chat-input-area {
    display: flex;
    flex-direction: column;
    gap: 12px;
    margin: 16px 0 8px 0;
    width: 100%;
}

/* 输入框样式 */
.chat-input-area .el-textarea {
    width: 100%;
    height: auto;
    min-height: 80px;
}

.input-actions {
    display: flex;
    justify-content: flex-end;
}

/* 侧边栏 */
.ai-sidebar {
    background-color: white;
    padding: 20px;
    border-radius: 8px;
    box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
}

.section-title {
    font-size: 16px;
    font-weight: 600;
    color: #303133;
    margin: 0 0 16px 0;
}

.setting-item {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 16px;
}

.setting-label {
    color: #606266;
    font-size: 14px;
}

.tools-section {
    margin-top: 20px;
}

.tool-item {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 8px 0;
    color: #606266;
    cursor: pointer;
    transition: color 0.3s ease;
}

.tool-item:hover {
    color: #409eff;
}

/* 响应式设计 */
@media (max-width: 768px) {
    .ai-main {
        flex-direction: column;
    }

    .ai-sidebar {
        width: 100%;
    }

    .main-title {
        font-size: 36px;
    }

    .models-section {
        flex-direction: column;
        align-items: center;
    }

    .model-card {
        width: 100%;
        max-width: 300px;
    }
}
</style>