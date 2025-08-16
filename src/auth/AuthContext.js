import React, { createContext, useContext, useState, useMemo, useEffect } from "react";
import { jwtDecode } from "jwt-decode";
import api from "../api/apiService";
import { useNavigate } from "react-router-dom";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const navigate = useNavigate();
  const [token, setToken] = useState(localStorage.getItem("token"));

  // Decode JWT token
  const decoded = useMemo(() => {
    if (!token) return null;
    try {
      return jwtDecode(token);
    } catch {
      return null;
    }
  }, [token]);

  const role = decoded?.role || null;
  const username = decoded?.sub || null;
  const exp = decoded?.exp ? decoded.exp * 1000 : null;
  const isAuthenticated = !!token && (!exp || Date.now() < exp);

  // Auto logout on token expiry
  useEffect(() => {
    if (!exp) return;
    const ms = exp - Date.now();
    if (ms <= 0) {
      logout();
      return;
    }
    const t = setTimeout(() => logout(), ms);
    return () => clearTimeout(t);
  }, [exp]);

  function login(jwt) {
    localStorage.setItem("token", jwt);
    setToken(jwt);
    navigate("/");
  }

  function logout() {
    localStorage.removeItem("token");
    setToken(null);
    navigate("/login");
  }

  async function register(payload) {
    const res = await api.post("/auth/register", payload);
    if (res?.data?.token) login(res.data.token); // backend register bhi token return karta hai
    return res;
  }

  const value = { token, role, username, isAuthenticated, login, logout, register };
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
