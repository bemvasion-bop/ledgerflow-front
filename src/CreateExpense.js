import { useState } from "react";
import axios from "axios";

function CreateExpense() {
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");

  const submitExpense = async () => {
    const token = localStorage.getItem("token");

    try {
      await axios.post(
        "http://localhost:5256/api/expenses",
        {
          amount: parseFloat(amount),
          description,
          category,
          status: "Pending"
        },
        {
          headers: {
            Authorization: "Bearer " + token
          }
        }
      );

      alert("Expense submitted!");
      setAmount("");
      setDescription("");
      setCategory("");

    } catch (err) {
      console.log(err);
      alert("Error submitting expense");
    }
  };

  return (
    <div>
      <h3>Create Expense</h3>

      <input
        placeholder="Amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />
      <br />

      <input
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <br />

      <input
        placeholder="Category"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      />
      <br />

      <button onClick={submitExpense}>Submit</button>
    </div>
  );
}

export default CreateExpense;