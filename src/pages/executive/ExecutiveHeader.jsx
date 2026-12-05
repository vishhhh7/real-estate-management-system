import { Bell, Search, UserCircle } from "lucide-react";

function ExecutiveHeader() {
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  return (
    <header className="executive-header">
      <div className="header-search">
        <Search size={18} />
        <input type="text" placeholder="Search here..." />
      </div>

      <div className="header-right">
        <button className="header-icon" aria-label="Notifications">
          <Bell size={20} />
          <span className="notification-dot"></span>
        </button>

        <div className="header-user">
          <UserCircle size={34} />
          <div>
            <strong>{user.name || "Executive User"}</strong>
            <span>Executive</span>
          </div>
        </div>
      </div>
    </header>
  );
}

export default ExecutiveHeader;
