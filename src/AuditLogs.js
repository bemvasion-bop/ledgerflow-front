import { useEffect, useState } from "react";

function AuditLogs() {
  const [logs, setLogs] = useState([]);
  const [filter, setFilter] = useState("");

  const fetchLogs = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await fetch("http://localhost:5256/api/audit", {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      if (!response.ok) {
        throw new Error("Failed to fetch logs");
      }

      const data = await response.json();
      setLogs(data);

    } catch (error) {
      console.error(error);
      alert("Error loading audit logs");
    }
  };

  useEffect(() => {
    fetchLogs();
  }, []);

  return (
    <div>
      <h3>Audit Logs</h3>

      {/* ✅ FILTER DROPDOWN */}
      <select onChange={(e) => setFilter(e.target.value)}>
        <option value="">All</option>
        <option value="LOGIN">Login</option>
        <option value="CREATE">Create</option>
        <option value="APPROVE">Approve</option>
        <option value="REIMBURSE">Reimburse</option>
      </select>

      <br /><br />

      <table border="1">
        <thead>
          <tr>
            <th>UserId</th>
            <th>Action</th>
            <th>Entity</th>
            <th>Timestamp</th>
          </tr>
        </thead>

        <tbody>
          {logs.length > 0 ? (
            logs
              .filter((log) => !filter || log.action === filter)
              .map((log) => (
                <tr key={log.id}>
                  <td>{log.userId}</td>

                  <td>
                    {log.action === "LOGIN" && "🔐 Login"}
                    {log.action === "CREATE" && "➕ Created"}
                    {log.action === "APPROVE" && "✅ Approved"}
                    {log.action === "REIMBURSE" && "💸 Reimbursed"}
                  </td>

                  <td>{log.entity}</td>

                  <td>
                    {new Date(log.timestamp).toLocaleString()}
                  </td>
                </tr>
              ))
          ) : (
            <tr>
              <td colSpan="4">No logs found</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default AuditLogs;