import { useState } from "react";
import {
  LayoutDashboard,
  Users,
  UserRound,
  CalendarCheck,
  Video,
  Bell,
  Menu,
  Search,
  LogOut,
} from "lucide-react";
import "./admin.css";

function AdminDashboard() {
  const [activePage, setActivePage] = useState("Dashboard");

  const menuItems = [
    { name: "Dashboard", icon: LayoutDashboard },
    { name: "Employees", icon: Users },
    { name: "Customers", icon: UserRound },
    { name: "Attendance", icon: CalendarCheck },
    { name: "Recordings", icon: Video },
    { name: "Updates", icon: Bell },
  ];

  function logout() {
    localStorage.removeItem("user");
    window.location.href = "/login";
  }

  return (
    <div className="admin-container">
      <aside className="admin-sidebar">
        <h2>RealEstate</h2>
        <p className="admin-subtitle">ADMIN PANEL</p>

        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <button
              key={item.name}
              className={`admin-menu-item ${
                activePage === item.name ? "active" : ""
              }`}
              onClick={() => setActivePage(item.name)}
            >
              <Icon size={19} />
              {item.name}
            </button>
          );
        })}

        <button className="admin-logout" onClick={logout}>
          <LogOut size={19} />
          Logout
        </button>
      </aside>

      <main className="admin-main">
        <header className="admin-header">
          <div>
            <h2>{activePage}</h2>
            <p>Welcome to your administration panel.</p>
          </div>
          <div className="admin-header-right">
            <Search size={20} />
            <Bell size={20} />
            <span>Admin</span>
          </div>
        </header>

        {activePage === "Dashboard" && (
          <>
            <h3 className="admin-section-title">Overview</h3>

            <div className="admin-stats">
              <div className="admin-card">
                <Users />
                <p>Total Employees</p>
                <h2>25</h2>
              </div>

              <div className="admin-card">
                <UserRound />
                <p>Total Customers</p>
                <h2>120</h2>
              </div>

              <div className="admin-card">
                <CalendarCheck />
                <p>Present Today</p>
                <h2>18</h2>
              </div>

              <div className="admin-card">
                <Video />
                <p>Recordings</p>
                <h2>42</h2>
              </div>
            </div>

            <section className="admin-content-card">
              <h3>Recent Activity</h3>
              <p>Employee and customer activity will appear here.</p>
            </section>
          </>
        )}

        {activePage !== "Dashboard" && (
          <section className="admin-content-card">
            <h3>{activePage}</h3>
            <p>{activePage} information will appear here.</p>
          </section>
        )}
      </main>
    </div>
  );
}

export default AdminDashboard;
