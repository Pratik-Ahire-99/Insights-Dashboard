import React from 'react';
import CustomerTable from "../components/CustomerTable";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, PieChart, Pie, Cell,
} from 'recharts';

const kpiData = [
  { title: 'Total Leads', value: 1200 },
  { title: 'Active Deals', value: 320 },
  { title: 'Revenue (This Month)', value: '$45,000' },
  { title: 'Conversion Rate', value: '6.2%' },
];

const pieData = [
  { name: 'Website', value: 400 },
  { name: 'Email', value: 300 },
  { name: 'Referral', value: 300 },
  { name: 'Social Media', value: 200 },
];

const colors = ['#8884d8', '#82ca9d', '#ffc658', '#ff7f50'];

const lineData = [
  { name: 'Jan', leads: 40 },
  { name: 'Feb', leads: 30 },
  { name: 'Mar', leads: 20 },
  { name: 'Apr', leads: 27 },
  { name: 'May', leads: 35 },
];

const topReps = [
  { name: 'Clint 1', deals: 28 },
  { name: 'Clint 2', deals: 22 },
  { name: 'Clint 3', deals: 19 },
];

const recentActivities = [
  'New lead added: Clint 4',
  'Deal closed: ACME Inc.',
  'Follow-up sent to clint',
  'New task assigned: Call Developers',
];

const tasks = [
  { task: 'Follow up with leads', due: 'Today' },
  { task: 'Prepare report for Q1', due: 'Tomorrow' },
  { task: 'Email campaign launch', due: 'Next Monday' },
];

const Dashboard = () => {
  return (
    <div className="space-y-6">
      {/* KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {kpiData.map((kpi, index) => (
          <div key={index} className="bg-white rounded-2xl shadow-md p-4">
            <h3 className="text-sm text-gray-500">{kpi.title}</h3>
            <p className="text-2xl font-bold">{kpi.value}</p>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid md:grid-cols-2 gap-4">
        <div className="bg-white rounded-2xl shadow-md p-4">
          <h2 className="text-xl font-semibold mb-2">Lead Trend</h2>
          <LineChart width={450} height={250} data={lineData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="leads" stroke="#8884d8" activeDot={{ r: 8 }} />
          </LineChart>
        </div>

        <div className="bg-white rounded-2xl shadow-md p-4">
          <h2 className="text-xl font-semibold mb-2">Lead Sources</h2>
          <PieChart width={400} height={250}>
            <Pie data={pieData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={90} label>
              {pieData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </div>
      </div>

      {/* Additional Panels */}
      <div className="grid md:grid-cols-3 gap-4">
        {/* Recent Activities */}
        <div className="bg-white rounded-2xl shadow-md p-4">
          <h3 className="text-lg font-semibold mb-2">Recent Activities</h3>
          <ul className="space-y-2 text-sm text-gray-700">
            {recentActivities.map((item, i) => (
              <li key={i}>• {item}</li>
            ))}
          </ul>
        </div>

        {/* Tasks */}
        <div className="bg-white rounded-2xl shadow-md p-4">
          <h3 className="text-lg font-semibold mb-2">Tasks & Reminders</h3>
          <ul className="space-y-2 text-sm text-gray-700">
            {tasks.map((t, i) => (
              <li key={i}>
                <span className="font-medium">{t.task}</span> – <span>{t.due}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Top Sales Reps */}
        <div className="bg-white rounded-2xl shadow-md p-4">
          <h3 className="text-lg font-semibold mb-2">Top Sales Reps</h3>
          <ul className="space-y-2 text-sm text-gray-700">
            {topReps.map((rep, i) => (
              <li key={i}>{rep.name} - {rep.deals} deals</li>
            ))}
          </ul>
        </div>
      </div>

      
    </div>
  );
};

export default Dashboard;
