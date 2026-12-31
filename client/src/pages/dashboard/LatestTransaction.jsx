import { useEffect, useState } from "react";
import { apiRequest } from "../../api";
import { useNavigate } from "react-router-dom";

const formatINR = (amount) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(Number(amount) || 0);

const formatDate = (dateStr) =>
  dateStr
    ? new Date(dateStr).toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
      })
    : "";

const LatestTransaction = ({ className = "" }) => {
  const [transaction, setTransaction] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchTransaction = async () => {
      try {
        const res = await apiRequest("/dashboard");
        const data = res && res.data ? res.data : null;
        const recentTransaction =
          data && data.recentTransaction ? data.recentTransaction : null;
        setTransaction(recentTransaction);
      } catch (error) {
        console.error("No Transactions found", error);
      }
    };

    fetchTransaction();
  }, []);

  return (
    <div
      className={`border border-black bg-white p-4 text-black rounded-2xl ${className}`}
    >
      <h1 className="text-xl font-bold uppercase tracking-wide text-neutral-500">
        Latest Transaction
      </h1>

      {transaction ? (
        <div className="mt-3 space-y-1 text-sm">
          <div className="flex items-center justify-between gap-4">
            <span className="text-base font-semibold">{transaction.title}</span>
            <span className="text-base font-semibold">
              {transaction.type === "income" ? "+" : "-"}
              {formatINR(transaction.amount)}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-neutral-500">
            <span>{transaction.type}</span>
            <span>{transaction.category}</span>
            <span>{transaction.paidFor}</span>
            <span>{formatDate(transaction.transactionDate)}</span>
          </div>

          <button
            type="button"
            onClick={() => navigate("/transactions")}
            className="text-sm font-medium text-black underline underline-offset-2 hover:text-neutral-600 cursor-pointer"
          >
            See All Transactions
          </button>
        </div>
      ) : (
        <p className="mt-2 text-sm text-neutral-400">No recent transaction</p>
      )}
    </div>
  );
};

export default LatestTransaction;
