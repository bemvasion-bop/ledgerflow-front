import { useEffect, useState } from "react";

function ApproveExpenses() {
  const [expenses, setExpenses] = useState([]);

  const fetchExpenses = async () => {
    const token = localStorage.getItem("token");

    const response = await fetch("http://localhost:5256/api/expenses", {
      headers: {
        "Authorization": `Bearer ${token}`
      }
    });

    const data = await response.json();
    setExpenses(data);
  };

    const approveExpense = async (id) => {
    const token = localStorage.getItem("token");

    const response = await fetch(`http://localhost:5256/api/expenses/approve/${id}`, {
        method: "PUT",
        headers: {
        "Authorization": `Bearer ${token}`
        }
    });

    console.log("STATUS:", response.status);

    if (response.ok) {
        alert("Expense Approved!");
        fetchExpenses();
    } else {
        const text = await response.text();
        console.error("ERROR:", text);
        alert("Failed to approve");
    }
    };

  useEffect(() => {
    fetchExpenses();
  }, []);

  return (
    <div>
      <h3>Approve Expenses</h3>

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
                {e.status === "Pending" && (
                  <button onClick={() => approveExpense(e.id)}>
                    Approve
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

export default ApproveExpenses;