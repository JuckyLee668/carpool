# 顺风车应用 - 前端

基于 Vue 3 + Vite + Element Plus 的单页应用。

## 📋 目录

- [快速开始](#快速开始)
- [项目结构](#项目结构)
- [开发指南](#开发指南)
- [构建部署](#构建部署)
- [路由说明](#路由说明)

## 🚀 快速开始

### 安装依赖

```bash
npm install
```

### 启动开发服务器

```bash
npm run dev
```

应用将在 `http://localhost:5173` 启动（Vite 默认端口）。

### 构建生产版本

```bash
npm run build
```

构建产物在 `dist/` 目录。

### 预览生产构建

```bash
npm run preview
```

## 📁 项目结构

```
frontend/
├── src/
│   ├── views/              # 页面组件
│   │   ├── Home.vue                # 首页
│   │   ├── FindCar.vue             # 人找车页面
│   │   ├── FindPassenger.vue       # 车找人页面
│   │   ├── MyRides.vue             # 我的行程
│   │   ├── Profile.vue             # 个人中心
│   │   ├── RideDetail.vue          # 行程详情
│   │   ├── Login.vue               # 登录/注册
│   │   └── profile/                # 个人中心子页面
│   │       ├── ProfileInfo.vue     # 个人资料
│   │       ├── Vehicle.vue         # 我的车辆
│   │       ├── Payment.vue         # 支付设置
│   │       └── Security.vue        # 安全中心
│   ├── router/             # 路由配置
│   │   └── index.js
│   ├── api/                # API 调用
│   │   └── index.js
│   ├── styles/             # 全局样式
│   │   └── theme.css
│   ├── App.vue             # 根组件
│   └── main.js             # 入口文件
├── index.html              # HTML 模板
├── vite.config.js          # Vite 配置
└── package.json
```

## 🛠️ 开发指南

### 技术栈

- **Vue 3**：使用 Composition API
- **Vue Router**：路由管理
- **Element Plus**：UI 组件库
- **Axios**：HTTP 客户端
- **Vite**：构建工具

### 页面说明

#### 首页 (Home.vue)
- 搜索表单（人找车/车找人切换）
- 热门路线展示
- 平台优势介绍
- 最新行程列表

#### 人找车 (FindCar.vue)
- 搜索栏（出发地、目的地、日期）
- 筛选选项（全部/车找人/人找车）
- 行程列表展示
- 发布出行需求

#### 车找人 (FindPassenger.vue)
- 多步骤表单发布行程
- 路线信息
- 时间选择
- 车辆详情

#### 我的行程 (MyRides.vue)
- 我发布的行程（可编辑、删除）
- 我参与的行程（可取消参与）
- 行程申请（车主审核）

#### 个人中心 (Profile.vue)
- 用户信息展示
- 菜单导航（个人资料、我的车辆、支付设置、安全中心）

#### 行程详情 (RideDetail.vue)
- 行程完整信息
- 申请加入按钮（车找人且有空位）

### API 调用

所有 API 调用通过 `src/api/index.js` 封装：

```javascript
import api from '@/api'

// GET 请求
const response = await api.get('/rides/recent')

// POST 请求
const response = await api.post('/auth/login', {
  username: 'test',
  password: '123456'
})

// 带认证的请求（自动添加 token）
const response = await api.get('/rides/my-published')
```

### 路由配置

路由定义在 `src/router/index.js`：

```javascript
{
  path: '/profile',
  name: 'Profile',
  component: Profile,
  meta: { requiresAuth: true }  // 需要登录
}
```

**路由守卫：**
- 未登录用户访问受保护路由会自动跳转到登录页
- 登录后可以返回原请求页面

### 样式主题

全局样式在 `src/styles/theme.css`，使用 CSS 变量：

```css
:root {
  --color-primary: #2563eb;
  --color-background: #f8fafc;
  --color-foreground: #0f172a;
  ...
}
```

### 响应式设计

使用 CSS 媒体查询适配移动端：

```css
@media (max-width: 767px) {
  /* 移动端样式 */
}
```

## 🚀 构建部署

### 构建

```bash
npm run build
```

构建产物：
- `dist/index.html`：入口 HTML
- `dist/assets/`：JS、CSS 等静态资源

### 部署到静态服务器

#### Nginx

```nginx
server {
    listen 80;
    server_name your-domain.com;
    root /path/to/dist;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    location /api {
        proxy_pass http://localhost:3001;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
```

#### Vercel

1. 安装 Vercel CLI：`npm i -g vercel`
2. 在项目根目录运行：`vercel`
3. 配置 API 代理（如需要）

#### Netlify

1. 连接 GitHub 仓库
2. 构建命令：`npm run build`
3. 发布目录：`dist`
4. 添加重定向规则（`_redirects` 文件）：

```
/*    /index.html   200
```

### 环境变量

如需配置不同环境的 API 地址，创建 `.env` 文件：

```env
VITE_API_BASE_URL=http://localhost:3001/api
```

在代码中使用：

```javascript
const apiBaseUrl = import.meta.env.VITE_API_BASE_URL
```

**注意**：Vite 环境变量必须以 `VITE_` 开头。

## 🧭 路由说明

### 公开路由

- `/`：首页
- `/login`：登录/注册

### 受保护路由（需要登录）

- `/find-car`：人找车
- `/find-passenger`：车找人
- `/my-rides`：我的行程
- `/profile`：个人中心
- `/profile/profile`：个人资料
- `/profile/vehicle`：我的车辆
- `/profile/payment`：支付设置
- `/profile/security`：安全中心
- `/ride/:id`：行程详情

### 路由跳转

```javascript
// 编程式导航
this.$router.push('/find-car')
this.$router.push({ name: 'Profile' })
this.$router.push({ path: '/ride/123' })

// 带查询参数
this.$router.push({
  path: '/find-car',
  query: { startLocation: '北京' }
})
```

## 🎨 UI 组件

使用 Element Plus 组件库，主要组件：

- `el-button`：按钮
- `el-input`：输入框
- `el-card`：卡片
- `el-form`：表单
- `el-dialog`：对话框
- `el-tag`：标签
- `el-avatar`：头像
- `el-date-picker`：日期选择器

### 图标使用

**注意**：项目已禁用 Element Plus 图标，使用文本字符替代：

- `👤`：用户
- `🚗`：车辆
- `→`：箭头
- `★`：星级
- `✔`：成功
- `🔒`：安全

## 🐛 常见问题

### 1. API 请求失败

**检查：**
- 后端服务是否启动（默认端口 3001）
- API 基础 URL 是否正确
- 网络请求是否被 CORS 阻止

### 2. 路由跳转后页面空白

**检查：**
- 路由配置是否正确
- 组件路径是否正确
- 浏览器控制台是否有错误

### 3. 登录后无法访问页面

**检查：**
- localStorage 中是否有 token
- 路由守卫是否正确配置
- token 是否过期

### 4. 样式不生效

**检查：**
- `theme.css` 是否在 `main.js` 中导入
- CSS 变量是否正确定义
- 浏览器是否支持 CSS 变量

## 📦 依赖说明

### 生产依赖

- `vue`：Vue 框架
- `vue-router`：路由管理
- `element-plus`：UI 组件库
- `axios`：HTTP 客户端

### 开发依赖

- `@vitejs/plugin-vue`：Vite Vue 插件
- `vite`：构建工具

## 📄 许可证

MIT License
