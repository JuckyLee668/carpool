# 顺风车应用 - 后端 API

基于 Node.js + Express + MongoDB 的 RESTful API 服务。

## 📋 目录

- [快速开始](#快速开始)
- [环境配置](#环境配置)
- [API 文档](#api-文档)
- [数据模型](#数据模型)
- [开发指南](#开发指南)
- [部署](#部署)

## 🚀 快速开始

### 安装依赖

```bash
npm install
```

### 配置环境变量

复制 `env.example` 为 `.env`：

```bash
cp env.example .env
```

编辑 `.env` 文件，配置以下变量：

```env
MONGODB_URI=mongodb://127.0.0.1:27017/carpool
JWT_SECRET=your-secret-key-change-this-in-production
PORT=3001
```

### 启动服务

**开发模式（自动重启）：**
```bash
npm run dev
```

**生产模式：**
```bash
npm start
```

服务将在 `http://localhost:3001` 启动。

## ⚙️ 环境配置

### 必需的环境变量

| 变量名 | 说明 | 示例 |
|--------|------|------|
| `MONGODB_URI` | MongoDB 连接字符串 | `mongodb://127.0.0.1:27017/carpool` |
| `JWT_SECRET` | JWT 签名密钥 | `your-secret-key-change-this-in-production` |
| `PORT` | 服务端口（可选，默认 3001） | `3001` |

### MongoDB 连接

**本地 MongoDB：**
```env
MONGODB_URI=mongodb://127.0.0.1:27017/carpool
```

**MongoDB Atlas（云数据库）：**
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/carpool
```

**注意**：使用 `127.0.0.1` 而不是 `localhost` 可以避免 IPv6 连接问题。

## 📡 API 文档

### 基础 URL

```
http://localhost:3001/api
```

### 认证

大部分 API 需要 JWT Token，在请求头中添加：

```
Authorization: Bearer <your-token>
```

### 认证接口

#### 用户注册
```http
POST /api/auth/register
Content-Type: application/json

{
  "username": "testuser",
  "password": "password123",
  "phone": "13800138000",
  "email": "test@example.com"
}
```

#### 用户登录
```http
POST /api/auth/login
Content-Type: application/json

{
  "username": "testuser",
  "password": "password123"
}

响应：
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "_id": "...",
    "username": "testuser",
    "phone": "13800138000"
  }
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

返回最新的 10 条活跃行程。已满员的"车找人"行程会自动过滤。

#### 人找车 - 获取行程列表
```http
GET /api/rides/find-car?startLocation=北京&endLocation=上海&date=2024-01-01
```

**查询参数：**
- `startLocation`（可选）：出发地，模糊匹配
- `endLocation`（可选）：目的地，模糊匹配
- `date`（可选）：日期，格式 YYYY-MM-DD

#### 人找车 - 发布需求
```http
POST /api/rides/find-car
Authorization: Bearer <token>
Content-Type: application/json

{
  "startLocation": "北京",
  "endLocation": "上海",
  "departureTime": "2024-01-01 10:00",
  "passengerCount": 1,
  "notes": "备注信息"
}
```

#### 车找人 - 获取行程列表
```http
GET /api/rides/find-passenger?startLocation=北京&endLocation=上海&date=2024-01-01
```

**注意**：只返回还有空座位的行程（`availableSeats > 0`）。

#### 车找人 - 发布行程
```http
POST /api/rides/find-passenger
Authorization: Bearer <token>
Content-Type: application/json

{
  "startLocation": "北京",
  "endLocation": "上海",
  "departureTime": "2024-01-01 10:00",
  "availableSeats": 4,
  "price": 50,
  "carModel": "大众朗逸",
  "licensePlate": "京A12345",
  "contact": "13800138000",
  "notes": "备注信息"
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
  "price": 60
}
```

**注意**：只有行程发布者可以更新。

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

返回该行程的所有申请，包括：
- `pending`：待处理
- `approved`：已同意
- `rejected`：已拒绝

#### 处理申请（同意/拒绝）
```http
POST /api/rides/:id/join-requests/:requestId/handle
Authorization: Bearer <token>
Content-Type: application/json

{
  "action": "approve"  // 或 "reject"
}
```

**同意申请时：**
- 自动减少可用座位数
- 将用户添加到 `joinedUsers` 数组
- 更新申请状态为 `approved`

#### 取消参与行程
```http
POST /api/rides/:id/cancel-join
Authorization: Bearer <token>
```

## 📊 数据模型

### User（用户）

```javascript
{
  username: {
    type: String,
    required: true,
    unique: true
  },
  password: {
    type: String,
    required: true
  },
  phone: String,
  email: String,
  realName: String,
  createdAt: {
    type: Date,
    default: Date.now
  }
}
```

### Ride（行程）

```javascript
{
  type: {
    type: String,
    enum: ['find-car', 'find-passenger'],
    required: true
  },
  userId: {
    type: ObjectId,
    ref: 'User',
    required: true
  },
  startLocation: String,
  endLocation: String,
  departureTime: String,
  
  // 人找车相关
  passengerCount: {
    type: Number,
    default: 1
  },
  
  // 车找人相关
  availableSeats: {
    type: Number,
    default: 0
  },
  price: Number,
  carModel: String,
  licensePlate: String,
  contact: String,
  notes: String,
  
  status: {
    type: String,
    enum: ['active', 'completed', 'cancelled'],
    default: 'active'
  },
  
  joinedUsers: [{
    type: ObjectId,
    ref: 'User'
  }],
  
  joinRequests: [{
    user: {
      type: ObjectId,
      ref: 'User'
    },
    passengerCount: {
      type: Number,
      default: 1
    },
    status: {
      type: String,
      enum: ['pending', 'approved', 'rejected'],
      default: 'pending'
    },
    createdAt: {
      type: Date,
      default: Date.now
    }
  }],
  
  createdAt: {
    type: Date,
    default: Date.now
  }
}
```

## 🔧 开发指南

### 项目结构

```
backend/
├── models/          # 数据模型
│   ├── User.js     # 用户模型
│   └── Ride.js     # 行程模型
├── routes/         # 路由
│   ├── auth.js     # 认证路由
│   └── rides.js    # 行程路由
├── middleware/     # 中间件
│   └── auth.js     # JWT 认证中间件
├── server.js       # 服务器入口
├── env.example     # 环境变量示例
└── package.json
```

### 添加新路由

1. 在 `routes/` 目录创建新文件
2. 在 `server.js` 中注册路由：

```javascript
app.use('/api/your-route', require('./routes/your-route'))
```

### 使用认证中间件

```javascript
const auth = require('../middleware/auth')

router.get('/protected', auth, async (req, res) => {
  // req.user 包含当前用户信息
  res.json({ user: req.user })
})
```

### 数据库连接状态

服务器启动时会监听数据库连接状态：

- `connected`：连接成功
- `error`：连接错误
- `disconnected`：连接断开

可以通过 `GET /api/status/db` 检查数据库连接状态。

## 🚀 部署

### 使用 PM2

```bash
# 安装 PM2
npm install -g pm2

# 启动应用
pm2 start server.js --name carpool-backend

# 保存配置
pm2 save

# 设置开机自启
pm2 startup
```

### 使用 Docker

创建 `Dockerfile`：

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install --production
COPY . .
EXPOSE 3001
CMD ["node", "server.js"]
```

构建和运行：

```bash
docker build -t carpool-backend .
docker run -p 3001:3001 --env-file .env carpool-backend
```

### 环境变量

生产环境确保设置：
- `MONGODB_URI`：生产数据库连接
- `JWT_SECRET`：强随机密钥（至少 32 字符）
- `PORT`：服务端口

## 🐛 常见问题

### 数据库连接失败

1. 检查 MongoDB 服务是否运行
2. 检查连接字符串是否正确
3. 检查防火墙设置
4. 使用 `127.0.0.1` 而不是 `localhost`

### JWT Token 无效

1. 检查 `JWT_SECRET` 是否一致
2. 检查 Token 是否过期
3. 检查请求头格式：`Authorization: Bearer <token>`

### CORS 错误

CORS 已在 `server.js` 中配置，如需修改：

```javascript
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true
}))
```

## 📝 依赖说明

### 生产依赖

- `express`：Web 框架
- `mongoose`：MongoDB ODM
- `bcryptjs`：密码加密
- `jsonwebtoken`：JWT 生成和验证
- `cors`：跨域支持
- `dotenv`：环境变量管理

### 开发依赖

- `nodemon`：自动重启开发服务器

## 📄 许可证

MIT License
