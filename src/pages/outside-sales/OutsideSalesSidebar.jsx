import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  CalendarDays,
  History,
  UserCircle,
  LogOut,
} from "lucide-react";

const items = [
  { label: "Dashboard", path: "/outside-sales", icon: LayoutDashboard },
  { label: "My Visits", path: "/outside-sales/visits", icon: CalendarDays },
  { label: "Visit History", path: "/outside-sales/history", icon: History },
  { label: "Profile", path: "/outside-sales/profile", icon: UserCircle },
];

export default function OutsideSalesSidebar() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <aside className="outside-sidebar">
      <div className="sidebar-logo">
        <div className="logo-icon">RE</div>
        <div>
          <h2>Estate Pro</h2>
          <span>PROPERTY MANAGEMENT</span>
        </div>
      </div>

      <p className="outside-menu-label">WORKSPACE</p>

      <nav className="outside-nav">
        {items.map(({ label, path, icon: Icon }) => (
          <NavLink
            key={path}
            to={path}
            end={path === "/outside-sales"}
            className={({ isActive }) =>
              `outside-nav-link ${isActive ? "active" : ""}`
            }
          >
            <Icon size={19} />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>

      <button className="outside-logout" onClick={logout}>
        <LogOut size={19} />
        <span>Logout</span>
      </button>
    </aside>
  );
}
