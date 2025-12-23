<template>
    <div class="app-container">
        <!-- 路由视图组件，用于显示当前路由对应的页面 -->
        <router-view />
    </div>
</template>

<script setup>
</script>

<style>
/* 全局样式重置 */
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

html,
body {
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    background-color: #f5f5f5;
}

.app-container {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
}
</style>
