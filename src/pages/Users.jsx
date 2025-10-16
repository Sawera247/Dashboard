import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import "./Users.css";

export default function Users() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((res) => setUsers(res.data))
      .catch((err) => console.error(err));
  }, []);

  if (users.length === 0) return <p className="loading">Loading...</p>;

  const filteredUsers = users.filter((u) =>
    u.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="users-container">
      <h2>Users</h2>
      
      <input
        type="text"
        placeholder="Search users..."
        className="search-bar"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="user-grid">
        {filteredUsers.map((u) => (
          <div key={u.id} className="user-card">
            <img
              src={`https://i.pravatar.cc/150?u=${u.id}`}
              alt={u.name}
              className="user-pfp"
            />
            <h3>{u.name}</h3>
            <p><b>Email:</b> {u.email}</p>
            <p><b>City:</b> {u.address.city}</p>
            <Link to={`/users/${u.id}`}>
              <button>View Details</button>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
