import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Sidebar.css";

export default function Sidebar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button className="sidebar-toggle" onClick={() => setOpen(!open)}>
        ☰
      </button>

      <div className={`sidebar ${open ? "active" : ""}`}>
        <h2>Dashboard</h2>
        <nav>
          <Link to="/" onClick={() => setOpen(false)}>🏠 Home</Link>
          <Link to="/products" onClick={() => setOpen(false)}>🛍 Products</Link>
          <Link to="/users" onClick={() => setOpen(false)}>👥 Users</Link>
          <Link to="/github" onClick={() => setOpen(false)}>🐙 GitHub Finder</Link>
        </nav>
      </div>
    </>
  );
}
