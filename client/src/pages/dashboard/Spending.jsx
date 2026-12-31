
import { useEffect, useState } from "react";
import { apiRequest } from "../../api.js";

const formatINR = (amount) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(Number(amount) || 0);

const Spending = () => {
  const [Spend, setSpend] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchSpending = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await apiRequest("/dashboard");

        // Backend response: { success: true, data: { moneySpentThisMonth: 25000 } }
        const Spend = response.data.moneySpentThisMonth;

        if (Spend === undefined || Spend === null) {
          throw new Error("Monthly spent not found in dashboard response.");
        }

        setSpend(Spend);
      } catch (err) {
        console.error("Dashboard Error:", err);
        setError(err.message || "Could not load account spending.");
      } finally {
        setLoading(false);
      }
    };

    fetchSpending();
  }, []);

  return (
    <div className="border border-black bg-white h-30 w-50 p-4 text-black flex flex-col items-center justify-center text-center rounded-2xl">
      <p className="text-xl font-bold uppercase tracking-wide text-neutral-500">
        Monthly spend
      </p>

      {loading ? (
        <p className="mt-2 text-2xl font-semibold text-neutral-400">
          Loading...
        </p>
      ) : error ? (
        <p className="mt-2 text-sm text-red-600">{error}</p>
      ) : (
        <p className="mt-2 text-2xl font-semibold">
          {formatINR(Spend)}
        </p>
      )}
    </div>
  );
};

export default Spending;
