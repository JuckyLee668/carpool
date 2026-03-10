const mongoose = require('mongoose')

const rideSchema = new mongoose.Schema({
  type: {
    type: String,
    enum: ['find-car', 'find-passenger'],
    required: true
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  startLocation: {
    type: String,
    required: true
  },
  endLocation: {
    type: String,
    required: true
  },
  departureTime: {
    type: String,
    required: true
  },
  // 人找车相关字段
  passengerCount: {
    type: Number,
    default: 1
  },
  // 车找人相关字段
  availableSeats: {
    type: Number,
    default: 0
  },
  price: {
    type: Number,
    default: 0
  },
  carModel: {
    type: String,
    default: ''
  },
  licensePlate: {
    type: String,
    default: ''
  },
  contact: {
    type: String,
    default: ''
  },
  notes: {
    type: String,
    default: ''
  },
  status: {
    type: String,
    enum: ['active', 'completed', 'cancelled'],
    default: 'active'
  },
  joinedUsers: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }],
  // 乘客加入行程的申请（等待车主同意）
  joinRequests: [{
    user: {
      type: mongoose.Schema.Types.ObjectId,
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
})

module.exports = mongoose.model('Ride', rideSchema)
