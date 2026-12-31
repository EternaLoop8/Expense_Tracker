import { useState, useEffect } from "react";
import { apiRequest } from "../api.js";

const Transactions = () => {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({
    title: "",
    paidFor: "",
    amount: "",
    type: "expense",
    category: "UPI",
    transactionDate: new Date().toISOString().slice(0, 16),
  });

  const load = async () => {
    const res = await apiRequest("/transactions");
    setItems(Array.isArray(res?.data) ? res.data : []);
  };

  useEffect(() => {
    load().catch(() => {});
  }, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    await apiRequest("/transactions", {
      method: "POST",
      body: JSON.stringify({
        ...form,
        amount: Number(form.amount),
      }),
    });
    setForm({ ...form, title: "", paidFor: "", amount: "" });
    load();
  };

  const handleDelete = async (id) => {
    await apiRequest(`/transactions/${id}`, { method: "DELETE" });
    load();
  };

  return (
    <div className="min-h-screen bg-white text-black max-w-5xl mx-auto p-6 space-y-6">
      <h1 className="text-xl font-bold">Transactions</h1>

      <form
        onSubmit={handleAdd}
        className="border border-black p-4 grid grid-cols-1 sm:grid-cols-3 gap-3"
      >
        <input
          placeholder="Title"
          required
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          className="border border-black px-3 py-2 text-sm"
        />
        <input
          placeholder="Paid For"
          required
          value={form.paidFor}
          onChange={(e) => setForm({ ...form, paidFor: e.target.value })}
          className="border border-black px-3 py-2 text-sm"
        />
        <input
          type="number"
          min="1"
          placeholder="Amount"
          required
          value={form.amount}
          onChange={(e) => setForm({ ...form, amount: e.target.value })}
          className="border border-black px-3 py-2 text-sm"
        />
        <select
          value={form.type}
          onChange={(e) => setForm({ ...form, type: e.target.value })}
          className="border border-black px-3 py-2 text-sm bg-white"
        >
          <option value="expense">expense</option>
          <option value="income">income</option>
        </select>
        <select
          value={form.category}
          onChange={(e) => setForm({ ...form, category: e.target.value })}
          className="border border-black px-3 py-2 text-sm bg-white"
        >
          <option value="UPI">UPI</option>
          <option value="Cash">Cash</option>
          <option value="Card">Card</option>
          <option value="bank_transfer">bank_transfer</option>
        </select>
        <input
          type="datetime-local"
          value={form.transactionDate}
          onChange={(e) => setForm({ ...form, transactionDate: e.target.value })}
          className="border border-black px-3 py-2 text-sm"
        />
        <button
          type="submit"
          className="sm:col-span-3 bg-black text-white py-2 text-sm font-bold hover:bg-neutral-800"
        >
          Add Transaction
        </button>
      </form>

      <div className="border border-black divide-y divide-neutral-200">
        {items.map((tx) => (
          <div key={tx._id} className="p-4 flex items-center justify-between text-sm">
            <div>
              <p className="font-bold">{tx.title}</p>
              <p className="text-neutral-600">
                {tx.paidFor} · {tx.category}
              </p>
            </div>
            <div className="flex items-center gap-4">
              <span className="font-bold">
                {tx.type === "expense" ? "-" : "+"}₹{tx.amount}
              </span>
              <button
                onClick={() => handleDelete(tx._id)}
                className="border border-black px-2.5 py-1 text-xs hover:bg-black hover:text-white"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Transactions;
