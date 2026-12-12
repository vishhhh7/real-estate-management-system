import React from "react";
import { Bell } from "lucide-react";

export default function OutsideSalesHeader({ title = "Dashboard" }) {
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  return (
    <header className="outside-header">
      <div>
        <h1>{title}</h1>
        <p>Manage your customer visits and daily activities.</p>
      </div>

      <div className="outside-header-right">
        <button className="outside-bell" aria-label="Notifications">
          <Bell size={20} />
        </button>

        <div className="outside-user">
          <div className="outside-avatar">
            {(user.name || "O").charAt(0).toUpperCase()}
          </div>
          <div>
            <strong>{user.name || "Outside Sales"}</strong>
            <span>Outside Sales</span>
          </div>
        </div>
      </div>
    </header>
  );
}
