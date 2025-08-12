# 币圈监控平台 - 前端

这是一个基于 React 和 Vite 构建的币圈监控平台前端应用，旨在提供实时的推特动态、钱包监控以及贝莱德持仓数据。界面风格参考币安（Binance）官网，采用现代暗黑主题设计。

## ✨ **主要功能**

- **仪表盘**：概览各类监控数据。
- **推特监控**：实时追踪关键推特账号的动态。
- **钱包监控**：监控指定加密货币钱包的资产变动。
- **贝莱德持仓**：展示贝莱德等机构的加密货币持仓数据。
- **通知中心**：接收并管理各类系统通知。
- **设置**：用户个人信息及应用设置。
- **订阅管理**：管理用户订阅计划。
- **用户认证**：包括注册、登录功能。

## 🎨 **设计风格**

- **整体风格**：现代、专业、科技感的暗黑主题，灵感来源于币安官网。
- **配色方案**：深灰色/黑色背景，白色/浅灰色文字，币安黄作为强调色，绿色表示上涨，红色表示下跌。
- **字体**：使用 Inter 字体，确保良好的可读性。
- **布局**：采用卡片式布局，简洁直观，注重用户体验。
- **响应式**：全面支持移动端设备，提供流畅的跨平台体验。

## 🛠️ **技术栈**

- **前端框架**：React.js
- **构建工具**：Vite
- **样式框架**：Tailwind CSS
- **图标库**：Lucide React
- **图表库**：Recharts (用于数据可视化)
- **状态管理**：React Context (或类似)
- **路由**：React Router DOM

## 🚀 **快速开始**

### **1. 克隆仓库**

```bash
git clone [你的前端仓库地址]
cd crypto-monitor-frontend
```

### **2. 安装依赖**

使用 pnpm 安装项目依赖：

```bash
pnpm install
```

### **3. 运行开发服务器**

```bash
pnpm dev
```

应用将在 `http://localhost:5173` (默认) 启动。

### **4. 构建生产版本**

```bash
pnpm build
```

构建后的文件将输出到 `dist/` 目录。

## ⚙️ **配置**

API 基础 URL 在 `src/services/api.js` 中配置。请确保其指向正确的后端服务地址。

```javascript
// src/services/api.js
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 
  (window.location.hostname === 'localhost' ? 'http://localhost:8000' : 'https://your-backend-api-url.com');
```

## 🤝 **贡献**

欢迎提交 Pull Request 或报告 Bug。

