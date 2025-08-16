import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";

export default function Navbar() {
  const { isAuthenticated, role, username, logout } = useAuth();

  return (
    <div className="navbar" style={{ padding: "10px", background: "#f0f0f0" }}>
      <div>
        <Link to="/">Credit Management</Link>
      </div>
      <div>
        {isAuthenticated ? (
          <>
            <span style={{ marginRight: "15px" }}>
              Hello, <b>{username}</b> ({role})
            </span>
            <Link to="/applications">Applications</Link>
            {role === "ADMIN" && <Link to="/auditlogs">Audit Logs</Link>}
            {role === "ADMIN" && <Link to="/register">Register User</Link>}
            <button style={{ marginLeft: "15px" }} onClick={logout}>
              Logout
            </button>
          </>
        ) : (
          <Link to="/login">Login</Link>
        )}
      </div>
    </div>
  );
}
