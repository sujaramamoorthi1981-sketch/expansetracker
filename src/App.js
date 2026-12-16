
import React, { useState } from "react";
import "./App.css";

function App() {
  const [transactions, setTransactions] = useState([]);
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("Income");

  const addTransaction = (e) => {
    e.preventDefault();

    if (!title || !amount) {
      alert("Please enter all details");
      return;
    }

    setTransactions([
      ...transactions,
      {
        id: Date.now(),
        title,
        amount: Number(amount),
        type,
      },
    ]);

    setTitle("");
    setAmount("");
  };

  const income = transactions
    .filter((t) => t.type === "Income")
    .reduce((sum, t) => sum + t.amount, 0);

  const expense = transactions
    .filter((t) => t.type === "Expense")
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = income - expense;

  const deleteTransaction = (id) => {
    setTransactions(transactions.filter((t) => t.id !== id));
  };

  return (
    <div className="container">
      <h1>Expense Tracker</h1>

      <div className="summary">
        <div>
          <h3>Total Balance</h3>
          <h2>₹{balance}</h2>
        </div>
        <div>
          <h3>Income</h3>
          <h2>₹{income}</h2>
        </div>
        <div>
          <h3>Expense</h3>
          <h2>₹{expense}</h2>
        </div>
      </div>

      <form onSubmit={addTransaction}>
        <h2>Add Transaction</h2>

        <input
          type="text"
          placeholder="Enter title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          type="number"
          placeholder="Enter amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />

        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
        >
          <option>Income</option>
          <option>Expense</option>
        </select>

        <button type="submit">Add Transaction</button>
      </form>

      <h2>Transaction History</h2>

      {transactions.length === 0 ? (
        <p>No transactions yet.</p>
      ) : (
        transactions.map((t) => (
          <div className="transaction" key={t.id}>
            <span>{t.title} - {t.type}</span>
            <span>₹{t.amount}</span>
            <button onClick={() => deleteTransaction(t.id)}>
              Delete
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default App;
