import { useEffect, useState } from "react";
import axios from "axios";
import CreateExpense from "./CreateExpense";
import MyExpenses from "./MyExpenses";
import ApproveExpenses from "./ApproveExpenses";
import ProcessReimbursement from "./ProcessReimbursement";
import AuditLogs from "./AuditLogs";


function Dashboard() {
  const [role, setRole] = useState("");
  const [view, setView] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("token");
    

    if (token) {
      const payload = JSON.parse(atob(token.split('.')[1]));
      setRole(
        payload["http://schemas.microsoft.com/ws/2008/06/identity/claims/role"]
        );
    }

    
  }, []);

  const logout = () => {
    localStorage.removeItem("token");
    window.location.reload();
  };

  return (
    <div>
      <h2>Dashboard</h2>
      <p>Role: {role}</p>

      {/* EMPLOYEE */}
      {role === "Employee" && (
        <>
            <button onClick={() => setView("create")}>
                Create Expense
            </button>
            <br /><br />
            <button onClick={() => setView("list")}>
                View My Expenses
            </button>        
            </>
        )}

      {/* ADMIN */}
      {role === "Admin" && (
        <>
          <button>Manage Users</button>
          <br /><br />
          <button onClick={() => setView("approve")}>
                Approve Expenses
          </button>
          
        </>
      )}

      {/* FINANCE */}
      {role === "Finance" && (
        <>
            <button onClick={() => setView("reimburse")}>
            Process Reimbursement
            </button>
        </>
        )}

      {/* AUDITOR */}
      {role === "Audit" && (
        <>
            <button onClick={() => setView("audit")}>
            View Audit Logs
            </button>
        </>
        )}

      <hr />

        {view === "create" && <CreateExpense />}
        {view === "list" && <MyExpenses />}
        {view === "approve" && <ApproveExpenses />}
        {view === "reimburse" && <ProcessReimbursement />}
        {view === "audit" && <AuditLogs />}

      <br /><br />
      <button onClick={logout}>Logout</button>
    </div>
    
  );
}

export default Dashboard;
