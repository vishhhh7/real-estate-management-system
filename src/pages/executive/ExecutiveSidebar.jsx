import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  Contact,
  UserPlus,
  UserCircle,
  Building2,
  LogOut,
} from "lucide-react";

function ExecutiveSidebar() {
  const menuItems = [
    { name: "Dashboard", path: "/executive", icon: LayoutDashboard, end: true },
    { name: "Employees", path: "/executive/employees", icon: Users },
    { name: "Customers", path: "/executive/customers", icon: Contact },
    {
      name: "Assign Customers",
      path: "/executive/assign-customers",
      icon: UserPlus,
    },
    { name: "Profile", path: "/executive/profile", icon: UserCircle },
  ];

  function logout() {
    localStorage.removeItem("user");
    window.location.href = "/login";
  }

  return (
    <aside className="executive-sidebar">
      <div className="executive-brand">
        <Building2 size={27} />
        <div>
          <h2>EstatePro</h2>
          <span>Management System</span>
        </div>
      </div>

      <div className="sidebar-section-title">MAIN MENU</div>

      <nav className="executive-nav">
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.end}
              className={({ isActive }) =>
                isActive ? "executive-nav-link active" : "executive-nav-link"
              }
            >
              <Icon size={19} />
              <span>{item.name}</span>
            </NavLink>
          );
        })}
      </nav>
      <button onClick={logout} className="inside-logout">
        <LogOut size={18} />
        Logout
      </button>
    </aside>
  );
}

export default ExecutiveSidebar;
