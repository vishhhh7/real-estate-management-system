import React from "react";
import { Outlet, useLocation } from "react-router-dom";
import InsideSalesSidebar from "./InsideSalesSidebar";
import InsideSalesHeader from "./InsideSalesHeader";
import "./inside-sales.css";

const titles = {
  "/inside-sales": "Dashboard",
  "/inside-sales/customers": "My Customers",
  "/inside-sales/visits": "Visits",
  "/inside-sales/profile": "My Profile",
};

export default function InsideSalesLayout() {
  const location = useLocation();

  return (
    <div className="inside-layout">
      <InsideSalesSidebar />
      <main className="inside-main">
        <InsideSalesHeader title={titles[location.pathname] || "Dashboard"} />
        <section className="inside-content">
          <Outlet />
        </section>
      </main>
    </div>
  );
}
