import React from "react";
import { Bell } from "lucide-react";

export default function InsideSalesHeader({ title = "Dashboard" }) {
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  return (
    <header className="inside-header">
      <div>
        <h1>{title}</h1>
        <p>Manage your assigned customers and follow-ups.</p>
      </div>

      <div className="inside-header-right">
        <button className="inside-bell" aria-label="Notifications">
          <Bell size={20} />
        </button>

        <div className="inside-user">
          <div className="inside-avatar">
            {(user.name || "I").charAt(0).toUpperCase()}
          </div>
          <div>
            <strong>{user.name || "Inside Sales"}</strong>
            <span>Inside Sales</span>
          </div>
        </div>
      </div>
    </header>
  );
}
