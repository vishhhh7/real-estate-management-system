import React from "react";
import { Outlet, useLocation } from "react-router-dom";
import OutsideSalesSidebar from "./OutsideSalesSidebar";
import OutsideSalesHeader from "./OutsideSalesHeader";
import "./outside-sales.css";

const titles = {
  "/outside-sales": "Dashboard",
  "/outside-sales/visits": "My Visits",
  "/outside-sales/history": "Visit History",
  "/outside-sales/profile": "My Profile",
};

export default function OutsideSalesLayout() {
  const location = useLocation();

  return (
    <div className="outside-layout">
      <OutsideSalesSidebar />
      <main className="outside-main">
        <OutsideSalesHeader
          title={titles[location.pathname] || "Outside Sales"}
        />
        <section className="outside-content">
          <Outlet />
        </section>
      </main>
    </div>
  );
}
