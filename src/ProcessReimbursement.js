import { useEffect, useState } from "react";

function ProcessReimbursement() {
  const [expenses, setExpenses] = useState([]);

  const fetchExpenses = async () => {
    const token = localStorage.getItem("token");

    const res = await fetch("http://localhost:5256/api/expenses", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const data = await res.json();
    setExpenses(data);
  };

  const reimburseExpense = async (id) => {
    const token = localStorage.getItem("token");

    const res = await fetch(
      `http://localhost:5256/api/expenses/reimburse/${id}`,
      {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    if (res.ok) {
      alert("Reimbursed!");
      fetchExpenses();
    } else {
      alert("Failed!");
    }
  };

  useEffect(() => {
    fetchExpenses();
  }, []);

  return (
    <div>
      <h3>Process Reimbursement</h3>

      <table border="1">
        <thead>
          <tr>
            <th>Amount</th>
            <th>Description</th>
            <th>Category</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {expenses.map((e) => (
            <tr key={e.id}>
              <td>{e.amount}</td>
              <td>{e.description}</td>
              <td>{e.category}</td>
              <td>{e.status}</td>
              <td>
                {e.status === "Approved" && (
                  <button onClick={() => reimburseExpense(e.id)}>
                    Reimburse
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ProcessReimbursement;