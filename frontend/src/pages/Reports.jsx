import React, { useEffect, useState } from 'react';

const CustomerTable = () => {
  const [customers, setCustomers] = useState([]);

  // Fetch data from backend
  useEffect(() => {
    fetch('http://localhost:5000/api/customers')
      .then((res) => res.json())
      .then((data) => setCustomers(data))
      .catch((error) => console.error('Error fetching customers:', error));
  }, []);

  // PDF download logic
  const downloadPDF = async () => {
    const jsPDF = (await import('jspdf')).default;
    const autoTable = await import('jspdf-autotable');

    const doc = new jsPDF();
    doc.text('Customer Report', 14, 10);
    autoTable.default(doc, {
      head: [['ID', 'Name', 'Email', 'Phone', 'Project', 'Progress', 'Status']],
      body: customers.map((c, i) => [
        i + 1,
        c.name,
        c.email,
        c.phone,
        c.project || '—',
        `${c.progress || 0}%`,
        c.status || '—',
      ]),
    });
    doc.save('customer_report.pdf');
  };

  return (
    <div className="overflow-x-auto rounded-2xl shadow-lg bg-white p-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold">Customer Details</h2>
        <button
          onClick={downloadPDF}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg shadow"
        >
          Download Report
        </button>
      </div>
      <table className="min-w-full text-sm text-gray-600">
        <thead className="text-xs text-gray-700 uppercase bg-gray-50">
          <tr>
            <th className="px-6 py-3">ID</th>
            <th className="px-6 py-3">Name</th>
            <th className="px-6 py-3">Email</th>
            <th className="px-6 py-3">Phone</th>
            <th className="px-6 py-3">Project</th>
            <th className="px-6 py-3">Progress</th>
            <th className="px-6 py-3">Status</th>
          </tr>
        </thead>
        <tbody>
          {customers.map((customer, index) => (
            <tr key={index} className="bg-white border-b hover:bg-gray-50">
              <td className="px-6 py-4">{index + 1}</td>
              <td className="px-6 py-4 font-medium text-gray-900">{customer.name}</td>
              <td className="px-6 py-4">{customer.email}</td>
              <td className="px-6 py-4">{customer.phone}</td>
              <td className="px-6 py-4">{customer.project || '—'}</td>
              <td className="px-6 py-4">
                <div className="w-full bg-gray-200 rounded-full h-2.5">
                  <div
                    className="bg-blue-600 h-2.5 rounded-full"
                    style={{ width: `${customer.progress || 0}%` }}
                  ></div>
                </div>
                <span className="text-xs text-gray-500 ml-1">{customer.progress || 0}%</span>
              </td>
              <td className="px-6 py-4">
                <span
                  className={`px-2 py-1 rounded-full text-xs font-semibold ${
                    customer.status === 'Completed'
                      ? 'bg-green-100 text-green-800'
                      : customer.status === 'In Progress'
                      ? 'bg-yellow-100 text-yellow-800'
                      : 'bg-blue-100 text-blue-800'
                  }`}
                >
                  {customer.status || '—'}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default CustomerTable;
