// src/pages/Products.jsx
import React from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  LineChart, Line, PieChart, Pie, Cell
} from 'recharts';

const productSalesData = [
  { name: 'Product A', sales: 2400 },
  { name: 'Product B', sales: 1398 },
  { name: 'Product C', sales: 9800 },
  { name: 'Product D', sales: 3908 },
  { name: 'Product E', sales: 4800 },
];

const productTrendData = [
  { month: 'Jan', ProductA: 400, ProductB: 240 },
  { month: 'Feb', ProductA: 300, ProductB: 139 },
  { month: 'Mar', ProductA: 200, ProductB: 980 },
  { month: 'Apr', ProductA: 278, ProductB: 390 },
  { month: 'May', ProductA: 189, ProductB: 480 },
];

const pieData = [
  { name: 'CRM Basic', value: 400 },
  { name: 'CRM Pro', value: 300 },
  { name: 'CRM Enterprise', value: 300 },
];

const colors = ['#8884d8', '#82ca9d', '#ffc658'];

const Products = () => {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-800">Product Analytics</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Bar Chart */}
        <div className="bg-white p-4 rounded-2xl shadow-md">
          <h2 className="text-xl font-semibold mb-2">Sales by Product</h2>
          <BarChart width={500} height={300} data={productSalesData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="sales" fill="#8884d8" />
          </BarChart>
        </div>

        {/* Line Chart */}
        <div className="bg-white p-4 rounded-2xl shadow-md">
          <h2 className="text-xl font-semibold mb-2">Monthly Product Trends</h2>
          <LineChart width={500} height={300} data={productTrendData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="ProductA" stroke="#8884d8" />
            <Line type="monotone" dataKey="ProductB" stroke="#82ca9d" />
          </LineChart>
        </div>
      </div>

      {/* Pie Chart */}
      <div className="bg-white p-4 rounded-2xl shadow-md">
        <h2 className="text-xl font-semibold mb-2">Product Subscription Breakdown</h2>
        <PieChart width={400} height={300}>
          <Pie
            data={pieData}
            cx="50%"
            cy="50%"
            outerRadius={100}
            fill="#8884d8"
            dataKey="value"
            label
          >
            {pieData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
            ))}
          </Pie>
          <Tooltip />
        </PieChart>
      </div>
    </div>
  );
};

export default Products;
