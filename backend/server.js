const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')
require('dotenv').config()

const app = express()

// 中间件
app.use(cors())
app.use(express.json())

// 路由
app.use('/api/auth', require('./routes/auth'))
app.use('/api/rides', require('./routes/rides'))

// 数据库连接状态标记
let isDbConnected = false

// 数据库连接
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/carpool'

mongoose.connection.on('connected', () => {
  isDbConnected = true
  console.log('数据库连接成功:', MONGODB_URI)
})

mongoose.connection.on('error', (err) => {
  isDbConnected = false
  console.error('数据库连接错误，请检查 MongoDB 是否已启动、连接字符串是否正确：', err.message)
})

mongoose.connection.on('disconnected', () => {
  isDbConnected = false
  console.warn('数据库连接已断开，请检查 MongoDB 服务')
})

mongoose.connect(MONGODB_URI)
  .catch(err => {
    // 这里的错误会同时触发 connection 的 error 事件
    console.error('初始连接 MongoDB 失败：', err.message)
  })

// 简单健康检查接口，方便前端/调试时查看数据库状态
app.get('/api/status/db', (req, res) => {
  res.json({
    connected: isDbConnected,
    message: isDbConnected ? '数据库已连接' : '数据库未连接，请检查 MongoDB 是否启动'
  })
})

const PORT = process.env.PORT || 3001
app.listen(PORT, () => {
  console.log(`服务器运行在 http://localhost:${PORT}`)
})
