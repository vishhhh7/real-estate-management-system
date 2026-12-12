import React from "react";
import { Outlet, useLocation } from "react-router-dom";
import AdminSidebar from "./AdminSidebar";
import AdminHeader from "./AdminHeader";
import "./admin.css";

const pageTitles = {
  "/admin": "Dashboard",
  "/admin/sales": "Sales Overview",
  "/admin/employees": "Employee Management",
  "/admin/customers": "Customer Management",
  "/admin/attendance": "Attendance",
  "/admin/recordings": "Recordings & Activity",
  "/admin/updates": "Updates",
};

export default function AdminLayout() {
  const location = useLocation();
  const title = pageTitles[location.pathname] || "Admin Dashboard";

  return (
    <div className="admin-layout">
      <AdminSidebar />

      <main className="admin-main">
        <AdminHeader title={title} />
        <section className="admin-content">
          <Outlet />
        </section>
      </main>
    </div>
  );
}
