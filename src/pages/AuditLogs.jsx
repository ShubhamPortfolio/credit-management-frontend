import React, { useEffect, useState } from "react";
import api from "../api/apiService";
import { useAuth } from "../auth/AuthContext";

export default function AuditLogs() {
  const { role } = useAuth();
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);

  async function fetchLogs() {
    setLoading(true);
    try {
      const res = await api.get("/auditlogs");
      setLogs(res.data);
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  }

  useEffect(() => {
    if (role === "ADMIN") {
      fetchLogs();
    }
  }, [role]);

  // 👇 ab condition yaha lagao
  if (role !== "ADMIN") {
    return <p style={{ color: "red" }}>❌ Only ADMIN can view Audit Logs.</p>;
  }

  return (
    <div className="card">
      <h2>Audit Logs</h2>
      {loading ? (
        <p>Loading logs...</p>
      ) : (
        <table border="1" cellPadding="8" style={{ marginTop: "20px" }}>
          <thead>
            <tr>
              <th>ID</th>
              <th>Action</th>
              <th>Entity Type</th>
              <th>Entity ID</th>
              <th>Performed By</th>
              <th>Performed At</th>
            </tr>
          </thead>
          <tbody>
            {logs.map((log) => (
              <tr key={log.id}>
                <td>{log.id}</td>
                <td>{log.action}</td>
                <td>{log.entityType}</td>
                <td>{log.entityId}</td>
                <td>{log.performedBy}</td>
                <td>{new Date(log.performedAt).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
