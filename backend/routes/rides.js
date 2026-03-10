const express = require('express')
const Ride = require('../models/Ride')
const auth = require('../middleware/auth')

const router = express.Router()

// 获取最新行程
// 车找人且已无空座位的行程，在公共列表中隐藏（车主和乘客在“我的行程”里仍可看到）
router.get('/recent', async (req, res) => {
  try {
    const rides = await Ride.find({ status: 'active' })
      .populate('userId', 'username')
      .sort({ createdAt: -1 })
      .limit(10)

    const visibleRides = rides.filter((ride) => {
      if (ride.type === 'find-passenger') {
        return (ride.availableSeats ?? 0) > 0
      }
      return true
    })

    res.json(visibleRides)
  } catch (error) {
    res.status(500).json({ message: '获取失败', error: error.message })
  }
})

// 人找车 - 获取行程列表
router.get('/find-car', async (req, res) => {
  try {
    const { startLocation, endLocation, date } = req.query
    const query = { type: 'find-passenger', status: 'active' }

    if (startLocation) {
      query.startLocation = new RegExp(startLocation, 'i')
    }
    if (endLocation) {
      query.endLocation = new RegExp(endLocation, 'i')
    }
    if (date) {
      query.departureTime = new RegExp(date, 'i')
    }

    const rides = await Ride.find(query)
      .populate('userId', 'username')
      .sort({ createdAt: -1 })
    
    // 格式化数据
    const formattedRides = rides.map(ride => ({
      ...ride.toObject(),
      driverName: ride.userId?.username || '未知'
    }))

    res.json(formattedRides)
  } catch (error) {
    res.status(500).json({ message: '获取失败', error: error.message })
  }
})

// 人找车 - 发布需求
router.post('/find-car', auth, async (req, res) => {
  try {
    const { startLocation, endLocation, departureTime, passengerCount, notes } = req.body

    if (!startLocation || !endLocation || !departureTime) {
      return res.status(400).json({ message: '请填写所有必填字段' })
    }

    const ride = new Ride({
      type: 'find-car',
      userId: req.user._id,
      startLocation,
      endLocation,
      departureTime,
      passengerCount: passengerCount || 1,
      notes: notes || ''
    })

    await ride.save()
    res.status(201).json(ride)
  } catch (error) {
    res.status(500).json({ message: '发布失败', error: error.message })
  }
})

// 车找人 - 获取行程列表
// 公共列表中只返回还有空座位的行程（车主和乘客在“我的行程”里仍可看到满员行程）
router.get('/find-passenger', async (req, res) => {
  try {
    const { startLocation, endLocation, date } = req.query
    const query = {
      type: 'find-passenger',
      status: 'active',
      availableSeats: { $gt: 0 }
    }

    if (startLocation) {
      query.startLocation = new RegExp(startLocation, 'i')
    }
    if (endLocation) {
      query.endLocation = new RegExp(endLocation, 'i')
    }
    if (date) {
      query.departureTime = new RegExp(date, 'i')
    }

    const rides = await Ride.find(query)
      .populate('userId', 'username')
      .sort({ createdAt: -1 })

    res.json(rides)
  } catch (error) {
    res.status(500).json({ message: '获取失败', error: error.message })
  }
})

// 车找人 - 发布行程
router.post('/find-passenger', auth, async (req, res) => {
  try {
    const {
      startLocation,
      endLocation,
      departureTime,
      availableSeats,
      price,
      carModel,
      licensePlate,
      contact,
      notes
    } = req.body

    if (!startLocation || !endLocation || !departureTime || !availableSeats || !price || !carModel || !licensePlate || !contact) {
      return res.status(400).json({ message: '请填写所有必填字段' })
    }

    const ride = new Ride({
      type: 'find-passenger',
      userId: req.user._id,
      startLocation,
      endLocation,
      departureTime,
      availableSeats,
      price,
      carModel,
      licensePlate,
      contact,
      notes: notes || ''
    })

    await ride.save()
    res.status(201).json(ride)
  } catch (error) {
    res.status(500).json({ message: '发布失败', error: error.message })
  }
})

// 获取我发布的行程
router.get('/my-published', auth, async (req, res) => {
  try {
    const rides = await Ride.find({ userId: req.user._id })
      .sort({ createdAt: -1 })
    res.json(rides)
  } catch (error) {
    res.status(500).json({ message: '获取失败', error: error.message })
  }
})

// 获取我参与的行程
router.get('/my-joined', auth, async (req, res) => {
  try {
    const rides = await Ride.find({ joinedUsers: req.user._id })
      .populate('userId', 'username')
      .sort({ createdAt: -1 })
    res.json(rides)
  } catch (error) {
    res.status(500).json({ message: '获取失败', error: error.message })
  }
})

// 更新行程（仅发布者可修改）
router.put('/:id', auth, async (req, res) => {
  try {
    const ride = await Ride.findById(req.params.id)

    if (!ride) {
      return res.status(404).json({ message: '行程不存在' })
    }

    if (ride.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: '无权修改此行程' })
    }

    const {
      startLocation,
      endLocation,
      departureTime,
      passengerCount,
      availableSeats,
      price,
      carModel,
      licensePlate,
      contact,
      notes,
      status
    } = req.body

    if (startLocation !== undefined) ride.startLocation = startLocation
    if (endLocation !== undefined) ride.endLocation = endLocation
    if (departureTime !== undefined) ride.departureTime = departureTime
    if (passengerCount !== undefined) ride.passengerCount = passengerCount
    if (availableSeats !== undefined) ride.availableSeats = availableSeats
    if (price !== undefined) ride.price = price
    if (carModel !== undefined) ride.carModel = carModel
    if (licensePlate !== undefined) ride.licensePlate = licensePlate
    if (contact !== undefined) ride.contact = contact
    if (notes !== undefined) ride.notes = notes
    if (status !== undefined) ride.status = status

    await ride.save()
    res.json(ride)
  } catch (error) {
    res.status(500).json({ message: '更新行程失败', error: error.message })
  }
})

// 乘客申请加入行程
router.post('/:id/join', auth, async (req, res) => {
  try {
    const { passengerCount = 1 } = req.body
    const ride = await Ride.findById(req.params.id)

    if (!ride) {
      return res.status(404).json({ message: '行程不存在' })
    }

    if (ride.userId.toString() === req.user._id.toString()) {
      return res.status(400).json({ message: '不能加入自己发布的行程' })
    }

    if (ride.status !== 'active') {
      return res.status(400).json({ message: '行程已结束或已取消' })
    }

    // 是否已经参与
    if (ride.joinedUsers.some(id => id.toString() === req.user._id.toString())) {
      return res.status(400).json({ message: '你已经在此行程中' })
    }

    // 是否已经提交过待处理申请
    if (ride.joinRequests?.some(r => r.user.toString() === req.user._id.toString() && r.status === 'pending')) {
      return res.status(400).json({ message: '你已提交申请，请等待车主处理' })
    }

    ride.joinRequests.push({
      user: req.user._id,
      passengerCount,
      status: 'pending'
    })

    await ride.save()
    res.status(201).json({ message: '申请已提交，等待车主同意' })
  } catch (error) {
    res.status(500).json({ message: '申请加入失败', error: error.message })
  }
})

// 车主查看行程的加入申请
router.get('/:id/join-requests', auth, async (req, res) => {
  try {
    const ride = await Ride.findById(req.params.id)
      .populate('joinRequests.user', 'username phone')

    if (!ride) {
      return res.status(404).json({ message: '行程不存在' })
    }

    if (ride.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: '无权查看该行程的申请' })
    }

    res.json(ride.joinRequests || [])
  } catch (error) {
    res.status(500).json({ message: '获取申请列表失败', error: error.message })
  }
})

// 车主同意/拒绝申请
router.post('/:id/join-requests/:requestId/handle', auth, async (req, res) => {
  try {
    const { action } = req.body // 'approve' or 'reject'
    const ride = await Ride.findById(req.params.id)

    if (!ride) {
      return res.status(404).json({ message: '行程不存在' })
    }

    if (ride.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: '无权处理该行程的申请' })
    }

    const request = ride.joinRequests.id(req.params.requestId)
    if (!request) {
      return res.status(404).json({ message: '申请不存在' })
    }

    if (request.status !== 'pending') {
      return res.status(400).json({ message: '该申请已处理' })
    }

    if (action === 'approve') {
      // 座位检查
      if (ride.availableSeats < request.passengerCount) {
        return res.status(400).json({ message: '座位不足，无法同意申请' })
      }
      ride.availableSeats -= request.passengerCount
      ride.joinedUsers.push(request.user)
      request.status = 'approved'
    } else if (action === 'reject') {
      request.status = 'rejected'
    } else {
      return res.status(400).json({ message: '未知操作类型' })
    }

    await ride.save()
    res.json({ message: action === 'approve' ? '已同意申请' : '已拒绝申请' })
  } catch (error) {
    res.status(500).json({ message: '处理申请失败', error: error.message })
  }
})

// 按ID获取行程详情
router.get('/:id', auth, async (req, res) => {
  try {
    const ride = await Ride.findById(req.params.id).populate('userId', 'username')

    if (!ride) {
      return res.status(404).json({ message: '行程不存在或已被删除' })
    }

    res.json(ride)
  } catch (error) {
    res.status(500).json({ message: '获取行程详情失败', error: error.message })
  }
})

// 删除行程
router.delete('/:id', auth, async (req, res) => {
  try {
    const ride = await Ride.findById(req.params.id)
    
    if (!ride) {
      return res.status(404).json({ message: '行程不存在' })
    }

    if (ride.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: '无权删除此行程' })
    }

    await Ride.findByIdAndDelete(req.params.id)
    res.json({ message: '删除成功' })
  } catch (error) {
    res.status(500).json({ message: '删除失败', error: error.message })
  }
})

// 取消参与行程
router.post('/:id/cancel-join', auth, async (req, res) => {
  try {
    const ride = await Ride.findById(req.params.id)
    
    if (!ride) {
      return res.status(404).json({ message: '行程不存在' })
    }

    ride.joinedUsers = ride.joinedUsers.filter(
      id => id.toString() !== req.user._id.toString()
    )

    await ride.save()
    res.json({ message: '取消成功' })
  } catch (error) {
    res.status(500).json({ message: '取消失败', error: error.message })
  }
})

module.exports = router
