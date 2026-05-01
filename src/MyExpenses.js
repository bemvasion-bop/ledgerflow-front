import { useEffect, useState } from "react";

function MyExpenses() {
  const [expenses, setExpenses] = useState([]);

  useEffect(() => {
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

    fetchExpenses();
  }, []);

  return (
    <div>
      <h3>My Expenses</h3>

      <table border="1">
        <thead>
          <tr>
            <th>Amount</th>
            <th>Description</th>
            <th>Category</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {expenses.map((e) => (
            <tr key={e.id}>
              <td>{e.amount}</td>
              <td>{e.description}</td>
              <td>{e.category}</td>
              <td>{e.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default MyExpenses;