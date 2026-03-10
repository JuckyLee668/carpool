# 顺风车应用 (Carpool App)

一个基于 Vue 3 和 Node.js 的地区顺风车网页应用，支持人找车和车找人功能，帮助用户找到顺路的出行伙伴，共享旅程，分摊成本。

## ✨ 功能特性

### 核心功能
- 🚗 **人找车**：乘客可以发布出行需求，寻找顺路的司机
- 🚙 **车找人**：司机可以发布行程，寻找同行的乘客
- 👤 **用户系统**：用户注册、登录、个人中心管理
- 📋 **行程管理**：
  - 查看我发布的行程
  - 查看我参与的行程
  - 编辑和删除已发布的行程
  - 查看行程申请（车主）
- 🔍 **搜索功能**：按出发地、目的地、日期搜索行程
- 📱 **响应式设计**：适配桌面端和移动端

### 高级功能
- 🔐 **JWT 认证**：安全的用户认证系统
- 🎫 **申请加入机制**：乘客申请加入行程，车主审核
- 📊 **座位管理**：自动隐藏已满员的行程（公共列表）
- 👥 **乘客信息展示**：满员后显示所有乘客详细信息
- 🔒 **路由保护**：未登录用户无法访问受保护页面

## 🛠️ 技术栈

### 前端
- **Vue 3** - 渐进式 JavaScript 框架
- **Vue Router** - 官方路由管理器
- **Element Plus** - Vue 3 组件库
- **Axios** - HTTP 客户端
- **Vite** - 下一代前端构建工具

### 后端
- **Node.js** - JavaScript 运行时
- **Express** - Web 应用框架
- **MongoDB** - NoSQL 数据库
- **Mongoose** - MongoDB 对象建模工具
- **JWT** - JSON Web Token 认证
- **bcryptjs** - 密码加密
- **CORS** - 跨域资源共享

## 📁 项目结构

```
carpool-app/
├── frontend/              # Vue 前端应用
│   ├── src/
│   │   ├── views/        # 页面组件
│   │   │   ├── Home.vue           # 首页
│   │   │   ├── FindCar.vue        # 人找车页面
│   │   │   ├── FindPassenger.vue  # 车找人页面
│   │   │   ├── MyRides.vue        # 我的行程
│   │   │   ├── Profile.vue        # 个人中心
│   │   │   ├── RideDetail.vue     # 行程详情
│   │   │   └── profile/           # 个人中心子页面
│   │   ├── router/       # 路由配置
│   │   ├── api/         # API 调用封装
│   │   ├── styles/      # 全局样式
│   │   └── App.vue      # 根组件
│   └── package.json
├── backend/              # Node.js 后端应用
│   ├── models/          # 数据模型
│   │   ├── User.js      # 用户模型
│   │   └── Ride.js      # 行程模型
│   ├── routes/          # 路由
│   │   ├── auth.js      # 认证路由
│   │   └── rides.js     # 行程路由
│   ├── middleware/      # 中间件
│   │   └── auth.js      # JWT 认证中间件
│   ├── server.js        # 服务器入口
│   ├── env.example      # 环境变量示例
│   └── package.json
├── example/             # UI 设计参考（React + TypeScript）
└── README.md
```

## 🚀 快速开始

### 前置要求

- **Node.js** v14 或更高版本
- **MongoDB** v4.4 或更高版本（本地安装或使用 MongoDB Atlas）
- **npm** 或 **yarn** 包管理器

### 安装步骤

#### 1. 克隆项目

```bash
git clone <repository-url>
cd carpool-app
```

#### 2. 安装依赖

```bash
# 安装所有依赖（前端和后端）
npm run install:all

# 或分别安装
cd frontend && npm install
cd ../backend && npm install
```

#### 3. 配置后端环境变量

在 `backend` 目录下创建 `.env` 文件（参考 `env.example`）：

```env
MONGODB_URI=mongodb://127.0.0.1:27017/carpool
JWT_SECRET=your-secret-key-change-this-in-production
PORT=3001
```

**注意**：
- `MONGODB_URI`：MongoDB 连接字符串，本地使用 `mongodb://127.0.0.1:27017/carpool`
- `JWT_SECRET`：JWT 密钥，生产环境请使用强随机字符串
- `PORT`：后端服务端口，默认 3001

#### 4. 启动 MongoDB

**Windows:**
```bash
net start MongoDB
```

**macOS/Linux:**
```bash
# 使用 Homebrew (macOS)
brew services start mongodb-community

# 或直接启动
mongod
```

**使用 MongoDB Atlas（云数据库）:**
- 注册账号：https://www.mongodb.com/cloud/atlas
- 创建集群并获取连接字符串
- 将连接字符串填入 `MONGODB_URI`

#### 5. 启动应用

**方式一：分别启动（推荐开发）**

```bash
# 终端1 - 启动后端
cd backend
npm run dev

# 终端2 - 启动前端
cd frontend
npm run dev
```

**方式二：使用根目录脚本**

```bash
# 启动后端
npm run dev:backend

# 启动前端（新终端）
npm run dev:frontend
```

#### 6. 访问应用

- **前端应用**：http://localhost:5173（Vite 默认端口）
- **后端 API**：http://localhost:3001
- **API 文档**：查看下方 API 接口说明

## 📡 API 接口文档

### 认证接口

#### 用户注册
```http
POST /api/auth/register
Content-Type: application/json

{
  "username": "用户名",
  "password": "密码",
  "phone": "手机号",
  "email": "邮箱（可选）"
}
```

#### 用户登录
```http
POST /api/auth/login
Content-Type: application/json

{
  "username": "用户名",
  "password": "密码"
}

响应：
{
  "token": "JWT_TOKEN",
  "user": { ... }
}
```

#### 获取当前用户信息
```http
GET /api/auth/me
Authorization: Bearer <token>
```

#### 更新用户信息
```http
PUT /api/auth/profile
Authorization: Bearer <token>
Content-Type: application/json

{
  "phone": "新手机号",
  "email": "新邮箱",
  "realName": "真实姓名"
}
```

### 行程接口

#### 获取最新行程
```http
GET /api/rides/recent
```
返回最新的 10 条活跃行程（已满员的"车找人"行程会自动隐藏）

#### 人找车 - 获取行程列表
```http
GET /api/rides/find-car?startLocation=出发地&endLocation=目的地&date=日期
```
查询参数：
- `startLocation`：出发地（可选，模糊匹配）
- `endLocation`：目的地（可选，模糊匹配）
- `date`：日期（可选，格式：YYYY-MM-DD）

#### 人找车 - 发布需求
```http
POST /api/rides/find-car
Authorization: Bearer <token>
Content-Type: application/json

{
  "startLocation": "出发地",
  "endLocation": "目的地",
  "departureTime": "2024-01-01 10:00",
  "passengerCount": 1,
  "notes": "备注（可选）"
}
```

#### 车找人 - 获取行程列表
```http
GET /api/rides/find-passenger?startLocation=出发地&endLocation=目的地&date=日期
```
**注意**：只返回还有空座位的行程（`availableSeats > 0`）

#### 车找人 - 发布行程
```http
POST /api/rides/find-passenger
Authorization: Bearer <token>
Content-Type: application/json

{
  "startLocation": "出发地",
  "endLocation": "目的地",
  "departureTime": "2024-01-01 10:00",
  "availableSeats": 4,
  "price": 50,
  "carModel": "车型",
  "licensePlate": "车牌号",
  "contact": "联系方式",
  "notes": "备注（可选）"
}
```

#### 获取我发布的行程
```http
GET /api/rides/my-published
Authorization: Bearer <token>
```

#### 获取我参与的行程
```http
GET /api/rides/my-joined
Authorization: Bearer <token>
```

#### 获取行程详情
```http
GET /api/rides/:id
Authorization: Bearer <token>
```

#### 更新行程
```http
PUT /api/rides/:id
Authorization: Bearer <token>
Content-Type: application/json

{
  "startLocation": "新出发地",
  "endLocation": "新目的地",
  "availableSeats": 3,
  ...
}
```

#### 删除行程
```http
DELETE /api/rides/:id
Authorization: Bearer <token>
```

#### 申请加入行程
```http
POST /api/rides/:id/join
Authorization: Bearer <token>
Content-Type: application/json

{
  "passengerCount": 1
}
```

#### 查看行程申请（车主）
```http
GET /api/rides/:id/join-requests
Authorization: Bearer <token>
```

#### 处理申请（同意/拒绝）
```http
POST /api/rides/:id/join-requests/:requestId/handle
Authorization: Bearer <token>
Content-Type: application/json

{
  "action": "approve"  // 或 "reject"
}
```

#### 取消参与行程
```http
POST /api/rides/:id/cancel-join
Authorization: Bearer <token>
```

## 🔧 开发说明

### 前端开发

前端使用 Vite 作为构建工具，支持热模块替换（HMR），修改代码后会自动刷新。

**开发命令：**
```bash
cd frontend
npm run dev      # 启动开发服务器
npm run build    # 构建生产版本
npm run preview  # 预览生产构建
```

**主要文件说明：**
- `src/router/index.js` - 路由配置，包含路由守卫
- `src/api/index.js` - API 请求封装，统一处理 token
- `src/styles/theme.css` - 全局主题样式

### 后端开发

后端使用 nodemon 自动重启，修改代码后会自动重新加载。

**开发命令：**
```bash
cd backend
npm run dev   # 启动开发服务器（nodemon）
npm start     # 启动生产服务器
```

**主要文件说明：**
- `server.js` - 服务器入口，数据库连接
- `routes/auth.js` - 认证相关路由
- `routes/rides.js` - 行程相关路由
- `middleware/auth.js` - JWT 认证中间件
- `models/User.js` - 用户数据模型
- `models/Ride.js` - 行程数据模型

### 数据库模型

#### User（用户）
```javascript
{
  username: String,      // 用户名（唯一）
  password: String,      // 密码（加密）
  phone: String,         // 手机号
  email: String,         // 邮箱
  realName: String,     // 真实姓名
  createdAt: Date       // 创建时间
}
```

#### Ride（行程）
```javascript
{
  type: String,          // 'find-car' 或 'find-passenger'
  userId: ObjectId,      // 发布者ID
  startLocation: String, // 出发地
  endLocation: String,   // 目的地
  departureTime: String, // 出发时间
  passengerCount: Number,// 人找车：乘客人数
  availableSeats: Number,// 车找人：可用座位数
  price: Number,         // 车找人：价格
  carModel: String,      // 车找人：车型
  licensePlate: String,  // 车找人：车牌号
  contact: String,       // 联系方式
  notes: String,         // 备注
  status: String,        // 'active' | 'completed' | 'cancelled'
  joinedUsers: [ObjectId],// 已加入的用户ID列表
  joinRequests: [{       // 加入申请
    user: ObjectId,
    passengerCount: Number,
    status: 'pending' | 'approved' | 'rejected',
    createdAt: Date
  }],
  createdAt: Date
}
```

## 📦 部署

### 前端部署

1. **构建生产版本：**
```bash
cd frontend
npm run build
```

2. **部署到静态服务器：**
   - 构建产物在 `frontend/dist` 目录
   - 可以部署到 Nginx、Apache、Vercel、Netlify 等

3. **配置 API 代理（如使用 Nginx）：**
```nginx
location /api {
    proxy_pass http://localhost:3001;
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
}
```

### 后端部署

1. **设置环境变量：**
确保生产环境的 `.env` 文件配置正确，特别是：
   - `MONGODB_URI` - 生产数据库连接
   - `JWT_SECRET` - 强随机密钥
   - `PORT` - 服务端口

2. **使用 PM2 管理进程：**
```bash
npm install -g pm2
cd backend
pm2 start server.js --name carpool-backend
pm2 save
pm2 startup
```

3. **使用 Docker（可选）：**
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install --production
COPY . .
EXPOSE 3001
CMD ["node", "server.js"]
```

## 🐛 常见问题

### 1. MongoDB 连接失败

**问题**：`connect ECONNREFUSED ::1:27017`

**解决**：
- 确保 MongoDB 服务已启动
- 使用 `mongodb://127.0.0.1:27017` 而不是 `mongodb://localhost:27017`（避免 IPv6 问题）

### 2. 前端无法连接后端

**问题**：API 请求失败，CORS 错误

**解决**：
- 检查后端 CORS 配置
- 确认后端服务已启动（端口 3001）
- 检查前端 API 基础 URL 配置

### 3. 登录后无法访问页面

**问题**：路由守卫跳转到登录页

**解决**：
- 检查 localStorage 中是否有 token
- 检查 token 是否过期
- 查看浏览器控制台错误信息

### 4. 已满员的行程仍显示

**问题**：座位为 0 的"车找人"行程还在列表中

**解决**：
- 这是正常行为，只有车主和已加入的乘客可以在"我的行程"中看到
- 公共列表会自动隐藏已满员的行程

## 📝 更新日志

### v1.0.0
- ✅ 用户注册、登录、个人中心
- ✅ 人找车、车找人功能
- ✅ 行程搜索、申请加入机制
- ✅ 响应式设计，移动端适配
- ✅ JWT 认证，路由保护
- ✅ 座位管理，自动隐藏满员行程

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

## 📄 许可证

MIT License

## 👥 作者

- 项目维护者：[您的名字]

## 🙏 致谢

- Vue.js 团队
- Element Plus 团队
- Express.js 团队
- MongoDB 团队
