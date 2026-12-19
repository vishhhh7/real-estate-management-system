import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Login from "../pages/auth/Login";
import ProtectedRoute from "./ProtectedRoute";

// Admin
import AdminDashboard from "../pages/admin/AdminDashboard";

// Executive
import ExecutiveDashboard from "../pages/executive/ExecutiveDashboard";
import ExecutiveLayout from "../pages/executive/ExecutiveLayout";
import Employees from "../pages/executive/Employees";
import Customers from "../pages/executive/Customers";
import AssignCustomers from "../pages/executive/AssignCustomers";
import Profile from "../pages/executive/Profile";

// Inside Sales
import InsideSalesLayout from "../pages/inside-sales/InsideSalesLayout";
import {
  InsideSalesDashboard,
  InsideSalesCustomers,
  InsideSalesVisits,
  InsideSalesProfile,
} from "../pages/inside-sales/InsideSalesPages";

// Outside Sales
import OutsideSalesLayout from "../pages/outside-sales/OutsideSalesLayout";
import {
  OutsideSalesDashboard,
  OutsideSalesVisits,
  OutsideSalesHistory,
  OutsideSalesProfile,
} from "../pages/outside-sales/OutsideSalesPages";

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Landing Page - Redirect to Login */}
        <Route path="/" element={<Navigate to="/login" replace />} />

        {/* Login */}
        <Route path="/login" element={<Login />} />

        {/* ADMIN ROUTES */}
        <Route element={<ProtectedRoute allowedRole="admin" />}>
          <Route path="/admin" element={<AdminDashboard />} />
        </Route>

        {/* EXECUTIVE ROUTES */}
        <Route element={<ProtectedRoute allowedRole="executive" />}>
          <Route path="/executive" element={<ExecutiveLayout />}>
            <Route index element={<ExecutiveDashboard />} />
            <Route path="employees" element={<Employees />} />
            <Route path="customers" element={<Customers />} />
            <Route path="assign-customers" element={<AssignCustomers />} />
            <Route path="profile" element={<Profile />} />
          </Route>
        </Route>

        {/* INSIDE SALES ROUTES */}
        <Route element={<ProtectedRoute allowedRole="inside-sales" />}>
          <Route path="/inside-sales" element={<InsideSalesLayout />}>
            <Route index element={<InsideSalesDashboard />} />
            <Route path="customers" element={<InsideSalesCustomers />} />
            <Route path="visits" element={<InsideSalesVisits />} />
            <Route path="profile" element={<InsideSalesProfile />} />
          </Route>
        </Route>

        {/* OUTSIDE SALES ROUTES */}
        <Route element={<ProtectedRoute allowedRole="outside-sales" />}>
          <Route path="/outside-sales" element={<OutsideSalesLayout />}>
            <Route index element={<OutsideSalesDashboard />} />
            <Route path="visits" element={<OutsideSalesVisits />} />
            <Route path="history" element={<OutsideSalesHistory />} />
            <Route path="profile" element={<OutsideSalesProfile />} />
          </Route>
        </Route>

        {/* Invalid URLs - Redirect to Login */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;
