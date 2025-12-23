<template>
  <div class="about-container">
    <header class="about-header">
      <h1>关于我们</h1>
    </header>
    
    <main class="about-main">
      <section class="about-content">
        <div class="about-section">
          <h2>我们的使命</h2>
          <p>致力于通过数据可视化技术，为养老服务行业提供透明、准确的信息展示平台，帮助政策制定者、服务提供者和公众更好地了解养老资源分布，推动养老服务事业的发展。</p>
        </div>
        
        <div class="about-section">
          <h2>平台功能</h2>
          <ul>
            <li>全国养老数据可视化展示</li>
            <li>地区养老资源分布查询</li>
            <li>志愿者服务数据统计</li>
            <li>养老服务政策资讯</li>
          </ul>
        </div>
        
        <div class="about-section">
          <h2>数据来源</h2>
          <p>本平台数据来源于公开统计信息、行业报告以及合作伙伴提供的匿名化数据。我们致力于确保数据的准确性和及时性，但不对数据的绝对准确性做出保证。</p>
        </div>
      </section>
    </main>
  </div>
</template>

<script setup>
// 关于我们页面逻辑
</script>

<style scoped>
.about-container {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.about-header {
  background-color: #f8f9fa;
  padding: 2rem 1rem;
  text-align: center;
  border-bottom: 1px solid #e9ecef;
}

.about-header h1 {
  color: #333;
  font-size: 2.2rem;
  margin: 0;
}

.about-main {
  flex: 1;
  padding: 2rem 1rem;
  max-width: 1000px;
  margin: 0 auto;
  width: 100%;
}

.about-content {
  display: flex;
  flex-direction: column;
  gap: 2.5rem;
}

.about-section {
  background: white;
  border-radius: 12px;
  padding: 2rem;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.08);
}

.about-section h2 {
  color: #4CAF50;
  margin-bottom: 1.2rem;
  font-size: 1.8rem;
  position: relative;
  padding-bottom: 0.5rem;
}

.about-section h2::after {
  content: '';
  position: absolute;
  left: 0;
  bottom: 0;
  width: 60px;
  height: 3px;
  background-color: #4CAF50;
  border-radius: 2px;
}

.about-section p {
  color: #666;
  line-height: 1.7;
  margin: 0;
}

.about-section ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.about-section li {
  color: #666;
  line-height: 1.8;
  margin-bottom: 0.8rem;
  position: relative;
  padding-left: 1.8rem;
}

.about-section li::before {
  content: '✓';
  position: absolute;
  left: 0;
  color: #4CAF50;
  font-weight: bold;
}

@media (max-width: 768px) {
  .about-header h1 {
    font-size: 1.8rem;
  }
  
  .about-section h2 {
    font-size: 1.5rem;
  }
  
  .about-section {
    padding: 1.5rem;
  }
}
</style>