import { Routes, Route } from "react-router-dom";
import Signup from "./features/auth/Signup";
import Login from "./features/auth/Login";
import ForgotPassword from "./features/auth/ForgotPassword";
import ResetPassword from "@/features/auth/ResetPassword";
import VerifyCode from "@/features/auth/VerifyCode";
import DashboardParent from "@/features/dashboard/DashboardParent";
import DoctorDashboard from "@/features/dashboard/DoctorDashboard";
import ProtectedRoute from "./components/ProtectedRoute";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Signup />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/login" element={<Login />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/verify-reset-code" element={<VerifyCode />} />
      <Route path="/reset-password" element={<ResetPassword />} />
      <Route
        path="/dashboard-parent"
        element={
          <ProtectedRoute allowedRoles={"parent"}>
            <DashboardParent />
          </ProtectedRoute>
        }
      />
      <Route
        path="/dashboard-doctor"
        element={
          <ProtectedRoute allowedRoles={"doctor"}>
            <DoctorDashboard />
          </ProtectedRoute>
        }
      />
      <Route path="*" element={<div>404 Not Found</div>} />
    </Routes>
  );
}
