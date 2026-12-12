import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  CalendarDays,
  UserCircle,
  LogOut,
} from "lucide-react";

const items = [
  { label: "Dashboard", path: "/inside-sales", icon: LayoutDashboard },
  { label: "My Customers", path: "/inside-sales/customers", icon: Users },
  { label: "Visits", path: "/inside-sales/visits", icon: CalendarDays },
  { label: "Profile", path: "/inside-sales/profile", icon: UserCircle },
];

export default function InsideSalesSidebar() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <aside className="inside-sidebar">
      <div className="sidebar-logo">
        <div className="logo-icon">RE</div>
        <div>
          <h2>Estate Pro</h2>
          <span>PROPERTY MANAGEMENT</span>
        </div>
      </div>

      <p className="inside-menu-label">WORKSPACE</p>

      <nav className="inside-nav">
        {items.map(({ label, path, icon: Icon }) => (
          <NavLink
            key={path}
            to={path}
            end={path === "/inside-sales"}
            className={({ isActive }) =>
              `inside-nav-link ${isActive ? "active" : ""}`
            }
          >
            <Icon size={19} />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>

      <button className="inside-logout" onClick={logout}>
        <LogOut size={19} />
        <span>Logout</span>
      </button>
    </aside>
  );
}
