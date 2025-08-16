import React, { useState } from "react";
import { useAuth } from "../auth/AuthContext";
import api from "../api/apiService";

export default function Register() {
  const { role } = useAuth();
  const [form, setForm] = useState({
    username: "",
    password: "",
    role: "USER",
  });
  const [message, setMessage] = useState("");

  if (role !== "ADMIN") {
    return <p style={{ color: "red" }}>❌ Only ADMIN can access this page.</p>;
  }

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setMessage("");
    try {
      const res = await api.post("/auth/register", form);
      if (res.data.token) {
        setMessage("✅ User registered successfully!");
      }
    } catch (err) {
      console.error(err);
      setMessage("❌ Error: " + (err.response?.data || "Something went wrong"));
    }
  }

  return (
    <div className="card">
      <h2>Register New User</h2>
      {message && <p>{message}</p>}
      <form onSubmit={handleSubmit}>
        <label>Username</label>
        <input
          type="text"
          name="username"
          value={form.username}
          onChange={handleChange}
          required
        />

        <label>Password</label>
        <input
          type="password"
          name="password"
          value={form.password}
          onChange={handleChange}
          required
        />

        <label>Role</label>
        <select name="role" value={form.role} onChange={handleChange}>
          <option value="USER">USER</option>
          <option value="MANAGER">MANAGER</option>
          <option value="ADMIN">ADMIN</option>
        </select>

        <button type="submit">Register</button>
      </form>
    </div>
  );
}
