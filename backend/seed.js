const mongoose = require('mongoose');
const Customer = require('./models/Customer');

mongoose.connect('mongodb://localhost:27017/crm-dashboard', {
  useNewUrlParser: true,
  useUnifiedTopology: true
});

const sampleCustomers = [
  {
    name: 'Clint 1',
    email: 'clint1@example.com',
    phone: '123-456-7890',
    project: 'CRM Migration',
    progress: 85,
    status: 'Active'
  },
  {
    name: 'Clint 2',
    email: 'clint2@example.com',
    phone: '987-654-3210',
    project: 'Analytics Dashboard',
    progress: 65,
    status: 'In Progress'
  },
  {
    name: 'Clint 3',
    email: 'clint3@example.com',
    phone: '555-234-5678',
    project: 'Lead Tracker',
    progress: 95,
    status: 'Completed'
  }
];

async function seedDB() {
  await Customer.deleteMany({});
  await Customer.insertMany(sampleCustomers);
  console.log("Database seeded!");
  mongoose.disconnect();
}

seedDB();
