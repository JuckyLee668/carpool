const express = require('express')
const jwt = require('jsonwebtoken')
const User = require('../models/User')
const auth = require('../middleware/auth')

const router = express.Router()
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key'

// 注册
router.post('/register', async (req, res) => {
  try {
    const { username, password, phone } = req.body

    if (!username || !password || !phone) {
      return res.status(400).json({ message: '请填写所有必填字段' })
    }

    // 检查用户名是否已存在
    const existingUser = await User.findOne({ username })
    if (existingUser) {
      return res.status(400).json({ message: '用户名已存在' })
    }

    const user = new User({ username, password, phone })
    await user.save()

    res.status(201).json({ message: '注册成功' })
  } catch (error) {
    res.status(500).json({ message: '注册失败', error: error.message })
  }
})

// 登录
router.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body

    if (!username || !password) {
      return res.status(400).json({ message: '请提供用户名和密码' })
    }

    const user = await User.findOne({ username })
    if (!user) {
      return res.status(401).json({ message: '用户名或密码错误' })
    }

    const isMatch = await user.comparePassword(password)
    if (!isMatch) {
      return res.status(401).json({ message: '用户名或密码错误' })
    }

    const token = jwt.sign({ userId: user._id }, JWT_SECRET, { expiresIn: '7d' })

    res.json({
      token,
      user: {
        id: user._id,
        username: user.username,
        phone: user.phone,
        email: user.email,
        realName: user.realName
      }
    })
  } catch (error) {
    res.status(500).json({ message: '登录失败', error: error.message })
  }
})

// 获取当前用户信息
router.get('/me', auth, async (req, res) => {
  res.json({
    id: req.user._id,
    username: req.user.username,
    phone: req.user.phone,
    email: req.user.email,
    realName: req.user.realName
  })
})

// 更新用户信息
router.put('/profile', auth, async (req, res) => {
  try {
    const { phone, email, realName } = req.body
    const updates = {}

    if (phone) updates.phone = phone
    if (email) updates.email = email
    if (realName) updates.realName = realName

    const user = await User.findByIdAndUpdate(req.user._id, updates, { new: true })
    res.json({
      id: user._id,
      username: user.username,
      phone: user.phone,
      email: user.email,
      realName: user.realName
    })
  } catch (error) {
    res.status(500).json({ message: '更新失败', error: error.message })
  }
})

module.exports = router
