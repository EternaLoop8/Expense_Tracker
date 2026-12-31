
import { useEffect, useState } from "react";
import { apiRequest } from "../../api.js";

const formatINR = (amount) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(Number(amount) || 0);

const Balance = () => {
  const [balance, setBalance] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchBalance = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await apiRequest("/dashboard");

        // Backend response: { success: true, data: { bankBalance: 25000 } }
        const bankBalance = response?.data?.bankBalance;

        if (bankBalance === undefined || bankBalance === null) {
          throw new Error("Bank balance not found in dashboard response.");
        }

        setBalance(bankBalance);
      } catch (err) {
        console.error("Dashboard Error:", err);
        setError(err.message || "Could not load account balance.");
      } finally {
        setLoading(false);
      }
    };

    fetchBalance();
  }, []);

  return (
    <div className="border border-black bg-white h-30 w-50 p-4 text-black flex flex-col items-center justify-center text-center rounded-2xl">
      <p className="text-xl font-bold uppercase tracking-wide text-neutral-500">
        Account Balance
      </p>

      {loading ? (
        <p className="mt-2 text-2xl font-semibold text-neutral-400">
          Loading...
        </p>
      ) : error ? (
        <p className="mt-2 text-sm text-red-600">{error}</p>
      ) : (
        <p className="mt-2 text-2xl font-semibold">
          {formatINR(balance)}
        </p>
      )}
    </div>
  );
};

export default Balance;
