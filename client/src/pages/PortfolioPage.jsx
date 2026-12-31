// client/src/pages/PortfolioPage.jsx
import { useState, useEffect } from "react";
import { apiRequest } from "../api.js";

const PortfolioPage = () => {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({
    category: "investment",
    label: "",
    amount: "",
  });

  const load = async () => {
    const res = await apiRequest("/portfolio");
    setItems(Array.isArray(res?.data) ? res.data : []);
  };

  useEffect(() => {
    load().catch(() => {});
  }, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    await apiRequest("/portfolio", {
      method: "POST",
      body: JSON.stringify({ ...form, amount: Number(form.amount) }),
    });
    setForm({ ...form, label: "", amount: "" });
    load();
  };

  return (
    <div className="min-h-screen bg-white text-black max-w-3xl mx-auto p-6 space-y-6">
      <h1 className="text-xl font-bold">Portfolio</h1>

      <form onSubmit={handleAdd} className="border border-black p-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
        <select
          value={form.category}
          onChange={(e) => setForm({ ...form, category: e.target.value })}
          className="border border-black px-3 py-2 text-sm bg-white"
        >
          <option value="investment">investment</option>
          <option value="asset">asset</option>
          <option value="emergency_fund">emergency_fund</option>
        </select>
        <input
          placeholder="Label"
          required
          value={form.label}
          onChange={(e) => setForm({ ...form, label: e.target.value })}
          className="border border-black px-3 py-2 text-sm"
        />
        <input
          type="number"
          min="0"
          placeholder="Amount"
          required
          value={form.amount}
          onChange={(e) => setForm({ ...form, amount: e.target.value })}
          className="border border-black px-3 py-2 text-sm"
        />
        <button className="sm:col-span-3 bg-black text-white py-2 text-sm font-bold">
          Add Holding
        </button>
      </form>

      <div className="border border-black divide-y divide-neutral-200">
        {items.map((item) => (
          <div key={item._id} className="p-4 flex justify-between text-sm">
            <span>
              <strong>{item.label}</strong> ({item.category})
            </span>
            <span className="font-bold">₹{item.amount}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PortfolioPage;
