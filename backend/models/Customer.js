const mongoose = require('mongoose');

const customerSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true
  },
  phone: {
    type: String,
    required: true
  },
  project: {
    type: String,
    default: 'General Project'
  },
  progress: {
    type: Number,
    default: 0
  },
  status: {
    type: String,
    enum: ['Active', 'In Progress', 'Completed'],
    default: 'Active'
  }
});

const Customer = mongoose.model('Customer', customerSchema);

module.exports = Customer;
