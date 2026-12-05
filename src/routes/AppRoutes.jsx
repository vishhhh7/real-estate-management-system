import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "../pages/auth/Login";

import AdminDashboard from "../pages/admin/AdminDashboard";
import ExecutiveDashboard from "../pages/executive/ExecutiveDashboard";
import InsideSalesDashboard from "../pages/inside-sales/InsideSalesDashboard";
import OutsideSalesDashboard from "../pages/outside-sales/OutsideSalesDashboard";
import ExecutiveLayout from "../pages/executive/ExecutiveLayout";
import Employees from "../pages/executive/Employees";
import Customers from "../pages/executive/Customers";
import AssignCustomers from "../pages/executive/AssignCustomers";
import Profile from "../pages/executive/Profile";

import ProtectedRoute from "./ProtectedRoute";

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />

        <Route element={<ProtectedRoute allowedRole="admin" />}>
          <Route path="/admin" element={<AdminDashboard />} />
        </Route>

        <Route
          path="/executive"
          element={<ProtectedRoute allowedRole="executive" />}
        >
          <Route element={<ExecutiveLayout />}>
            <Route index element={<ExecutiveDashboard />} />
            <Route path="employees" element={<Employees />} />
            <Route path="customers" element={<Customers />} />
            <Route path="assign-customers" element={<AssignCustomers />} />
            <Route path="profile" element={<Profile />} />
          </Route>
        </Route>

        <Route element={<ProtectedRoute allowedRole="inside-sales" />}>
          <Route path="/inside-sales" element={<InsideSalesDashboard />} />
        </Route>

        <Route element={<ProtectedRoute allowedRole="outside-sales" />}>
          <Route path="/outside-sales" element={<OutsideSalesDashboard />} />
        </Route>

        <Route path="*" element={<Login />} />
      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;
