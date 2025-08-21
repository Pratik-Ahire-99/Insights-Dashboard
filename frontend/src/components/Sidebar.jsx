import React from "react";
import { NavLink } from "react-router-dom";
import { LayoutDashboard, Users, Package, BarChart2 } from "lucide-react";

const Sidebar = () => {
  return (
    <aside className="w-64 h-screen bg-white shadow-lg p-6">
      <h1 className="text-2xl font-bold mb-8">CRM Labs Dashboard</h1>
      <nav className="space-y-4">
        <NavLink
          to="/"
          end
          className={({ isActive }) =>
            `flex items-center gap-3 px-3 py-2 rounded-lg font-medium ${
              isActive ? "bg-blue-100 text-blue-700" : "text-gray-600 hover:bg-gray-100"
            }`
          }
        >
          <LayoutDashboard className="w-5 h-5" />
          Dashboard
        </NavLink>
        <NavLink
          to="/customers"
          className={({ isActive }) =>
            `flex items-center gap-3 px-3 py-2 rounded-lg font-medium ${
              isActive ? "bg-blue-100 text-blue-700" : "text-gray-600 hover:bg-gray-100"
            }`
          }
        >
          <Users className="w-5 h-5" />
          Customers
        </NavLink>
        <NavLink
          to="/products"
          className={({ isActive }) =>
            `flex items-center gap-3 px-3 py-2 rounded-lg font-medium ${
              isActive ? "bg-blue-100 text-blue-700" : "text-gray-600 hover:bg-gray-100"
            }`
          }
        >
          <Package className="w-5 h-5" />
          Products
        </NavLink>
        <NavLink
          to="/reports"
          className={({ isActive }) =>
            `flex items-center gap-3 px-3 py-2 rounded-lg font-medium ${
              isActive ? "bg-blue-100 text-blue-700" : "text-gray-600 hover:bg-gray-100"
            }`
          }
        >
          <BarChart2 className="w-5 h-5" />
          Reports
        </NavLink>
      </nav>
    </aside>
  );
};

export default Sidebar;