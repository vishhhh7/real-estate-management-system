import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "../pages/auth/Login";

import AdminDashboard from "../pages/admin/AdminDashboard";
import ExecutiveDashboard from "../pages/executive/ExecutiveDashboard";
import InsideSalesDashboard from "../pages/inside-sales/InsideSalesDashboard";
import OutsideSalesDashboard from "../pages/outside-sales/OutsideSalesDashboard";

import ProtectedRoute from "./ProtectedRoute";

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/login" element={<Login />} />

        <Route element={<ProtectedRoute allowedRole="admin" />}>
          <Route path="/admin" element={<AdminDashboard />} />
        </Route>

        <Route element={<ProtectedRoute allowedRole="executive" />}>
          <Route path="/executive" element={<ExecutiveDashboard />} />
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