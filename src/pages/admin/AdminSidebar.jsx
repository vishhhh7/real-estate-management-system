import React from "react";
import {
  LayoutDashboard,
  TrendingUp,
  Users,
  UserRound,
  CalendarCheck,
  Video,
  Bell,
  LogOut,
} from "lucide-react";
import { NavLink, useNavigate } from "react-router-dom";

const menuItems = [
  { label: "Dashboard", path: "/admin", icon: LayoutDashboard },
  { label: "Sales", path: "/admin/sales", icon: TrendingUp },
  { label: "Employees", path: "/admin/employees", icon: Users },
  { label: "Customers", path: "/admin/customers", icon: UserRound },
  { label: "Attendance", path: "/admin/attendance", icon: CalendarCheck },
  { label: "Recordings", path: "/admin/recordings", icon: Video },
  { label: "Updates", path: "/admin/updates", icon: Bell },
];

export default function AdminSidebar() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <aside className="admin-sidebar">
      <div className="admin-brand">
        <div className="admin-brand-icon">RE</div>
        <div>
          <h2>RealEstate</h2>
          <span>Management System</span>
        </div>
      </div>

      <p className="admin-menu-title">MAIN MENU</p>

      <nav className="admin-nav">
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/admin"}
              className={({ isActive }) =>
                `admin-nav-link ${isActive ? "active" : ""}`
              }
            >
              <Icon size={19} />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>

      <button className="admin-logout" onClick={logout}>
        <LogOut size={19} />
        <span>Logout</span>
      </button>
    </aside>
  );
}
