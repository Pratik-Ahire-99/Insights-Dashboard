import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import CustomerTable from "./components/CustomerTable";
import Products from "./pages/Products";
import Reports from "./pages/Reports";

const App = () => {
  return (
    <Router>
      <div className="flex">
        <Sidebar />
        
        <main className="flex-1 p-4">
          <div className="container mx-auto mt-10">
            <h1 className="text-2xl font-bold mb-4">CRM Dashboard</h1>
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/customers" element={<CustomerTable />} />
              <Route path="/products" element={<Products />} />
              <Route path="/reports" element={<Reports />} />
            </Routes>
          </div>
        </main>
      </div>
    </Router>
  );
};

export default App;
