import React from "react";
import { Bell, Search } from "lucide-react";

export default function AdminHeader({ title = "Dashboard" }) {
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  return (
    <header className="admin-header">
      <div>
        <h1>{title}</h1>
        <p>Welcome back! Here's your business overview.</p>
      </div>

      <div className="admin-header-actions">
        <div className="admin-search">
          <Search size={17} />
          <input placeholder="Search..." />
        </div>

        <button className="admin-icon-button" aria-label="Notifications">
          <Bell size={20} />
        </button>

        <div className="admin-user">
          <div className="admin-avatar">
            {(user.name || "Admin").charAt(0).toUpperCase()}
          </div>
          <div>
            <strong>{user.name || "Administrator"}</strong>
            <span>Admin</span>
          </div>
        </div>
      </div>
    </header>
  );
}
