import React, { useEffect, useState } from "react";
import api from "../api/apiService";
import { useAuth } from "../auth/AuthContext";

export default function Applications() {
  const { role } = useAuth();
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({
    applicantName: "",
    pan: "",
    requestedAmount: "",
  });
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState("");

  // ✅ Fetch all applications
  async function fetchApplications() {
    setLoading(true);
    try {
      const res = await api.get("/applications");
      setApplications(res.data);
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  }

  useEffect(() => {
    fetchApplications();
  }, []);

  // ✅ Handle form change
  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  // ✅ Create or Update application
  async function handleSubmit(e) {
    e.preventDefault();
    try {
      if (editingId) {
        await api.put(`/applications/${editingId}`, form);
        setMessage("✅ Application updated successfully!");
      } else {
        await api.post("/applications", form);
        setMessage("✅ Application created successfully!");
      }
      setForm({ applicantName: "", pan: "", requestedAmount: "" });
      setEditingId(null);
      fetchApplications();
    } catch (err) {
      console.error(err);
      setMessage("❌ Error: " + (err.response?.data || "Something went wrong"));
    }
  }

  // ✅ Edit application
  function handleEdit(app) {
    setForm({
      applicantName: app.applicantName,
      pan: app.pan,
      requestedAmount: app.requestedAmount,
      status: app.status,
    });
    setEditingId(app.id);
  }

  // ✅ Delete application (ADMIN only)
  async function handleDelete(id) {
    if (!window.confirm("Are you sure?")) return;
    try {
      await api.delete(`/applications/${id}`);
      setMessage("✅ Application deleted successfully!");
      fetchApplications();
    } catch (err) {
      console.error(err);
    }
  }

  return (
    <div className="card">
      <h2>Credit Applications</h2>
      {message && <p>{message}</p>}

      {/* ✅ Create/Update Form */}
      <form onSubmit={handleSubmit}>
        <label>Applicant Name</label>
        <input
          type="text"
          name="applicantName"
          value={form.applicantName}
          onChange={handleChange}
          required
        />

        <label>PAN</label>
        <input
          type="text"
          name="pan"
          value={form.pan}
          onChange={handleChange}
          required
        />

        <label>Requested Amount</label>
        <input
          type="number"
          name="requestedAmount"
          value={form.requestedAmount}
          onChange={handleChange}
          required
        />

        <button type="submit">
          {editingId ? "Update Application" : "Create Application"}
        </button>
      </form>

      {/* ✅ Applications Table */}
      {loading ? (
        <p>Loading applications...</p>
      ) : (
        <table border="1" cellPadding="8" style={{ marginTop: "20px" }}>
          <thead>
            <tr>
              <th>ID</th>
              <th>Applicant</th>
              <th>PAN</th>
              <th>Requested Amount</th>
              <th>Status</th>
              <th>Credit Score</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {applications.map((app) => (
              <tr key={app.id}>
                <td>{app.id}</td>
                <td>{app.applicantName}</td>
                <td>{app.pan}</td>
                <td>{app.requestedAmount}</td>
                <td>{app.status}</td>
                <td>{app.creditScore}</td>
                <td>
                  {(role === "ADMIN" || role === "MANAGER") && (
                    <button onClick={() => handleEdit(app)}>Edit</button>
                  )}
                  {role === "ADMIN" && (
                    <button onClick={() => handleDelete(app.id)}>Delete</button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
