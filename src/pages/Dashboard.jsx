import React, { useEffect, useState } from "react";
import { Outlet } from "react-router-dom";
import axios from "axios";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";
import "./Dashboard.css";

export default function Dashboard() {
  const [usersCount, setUsersCount] = useState(0);
  const [productsCount, setProductsCount] = useState(0);
  const [loading, setLoading] = useState(true);

  // Dummy weekly orders data
  const data = [
    { week: "Mon", orders: 10 },
    { week: "Tue", orders: 25 },
    { week: "Wed", orders: 18 },
    { week: "Thu", orders: 32 },
    { week: "Fri", orders: 22 },
    { week: "Sat", orders: 40 },
    { week: "Sun", orders: 15 },
  ];

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch users
        const userRes = await axios.get(
          "https://jsonplaceholder.typicode.com/users"
        );
        setUsersCount(userRes.data.length);

        // Fetch products
        const productRes = await axios.get("https://fakestoreapi.com/products");
        setProductsCount(productRes.data.length);

        setLoading(false);
      } catch (err) {
        console.error("Error fetching data:", err);
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="dashboard-container">
      <h1>Dashboard</h1>

      {/* Cards */}
      <div className="card-container">
        <div className="card">
          <h3>Total Users</h3>
          <p className="summary-number">{loading ? "..." : usersCount}</p>
        </div>
        <div className="card">
          <h3>Total Orders</h3>
          <p className="summary-number">1,247</p>
        </div>
        <div className="card">
          <h3>Revenue</h3>
          <p className="summary-number">$45,230</p>
        </div>
      </div>

      {/* Weekly Chart */}
      <div className="chart-container">
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="week" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="orders" stroke="#007bff" strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Quick Statistics */}
      <div className="quick-stats">
        <h2>Quick Statistics</h2>
        <div className="stats-grid">
          <div className="stat-item">
            <h4>Revenue This Month</h4>
            <p className="stat-value">$45,230</p>
          </div>
          <div className="stat-item">
            <h4>New Customers</h4>
            <p className="stat-value">+127</p>
          </div>
          <div className="stat-item">
            <h4>Pending Orders</h4>
            <p className="stat-value">23</p>
          </div>
          <div className="stat-item">
            <h4>Active Sessions</h4>
            <p className="stat-value">1,429</p>
          </div>
        </div>
      </div>

      <Outlet />
    </div>
  );
}
