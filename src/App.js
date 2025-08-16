import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./auth/AuthContext";
import Navbar from "./components/Navbar";
import Login from "./pages/Login";
import Applications from "./pages/Applications";
import AuditLogs from "./pages/AuditLogs";
import Register from "./pages/Register";

function Protected({ children, roles }) {
  const { isAuthenticated, role } = useAuth();
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  if (roles && !roles.includes(role)) return <Navigate to="/" replace />;
  return children;
}

export default function App() {
  return (
    <AuthProvider>
      <Navbar />
      <div className="container">
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route
            path="/"
            element={
              <Protected>
                <Applications />
              </Protected>
            }
          />
          <Route
            path="/audit-logs"
            element={
              <Protected roles={["ADMIN"]}>
                <AuditLogs />
              </Protected>
            }
          />
          <Route
            path="/register"
            element={
              <Protected roles={["ADMIN"]}>
                <Register />
              </Protected>
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </AuthProvider>
  );
}
