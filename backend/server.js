const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const customerRoutes = require('./routes/customerRoutes');
const productRoutes = require('./routes/productRoutes'); // ✅ This line
const reportRoutes = require('./routes/reportRoutes');

const app = express();
const PORT = 5000;
app.use(cors());
app.use(express.json());

mongoose
  .connect('mongodb://localhost:27017/crm-dashboard', {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log('MongoDB connected'))
  .catch((err) => console.error('MongoDB connection error:', err));


// Routes
app.use('/api/customers', customerRoutes);
app.use('/api/products', productRoutes); 
app.use('/api/reports', reportRoutes);// ✅ This line


app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
