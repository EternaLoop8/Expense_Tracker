import { useEffect, useState } from "react";
import { apiRequest } from "../../api";
import { useNavigate } from "react-router-dom";
import { Pencil, Trash } from "lucide-react";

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

const EMPTY_FORM = {
  title: "",
  amount: "",
  type: "expense",
  category: "UPI",
  paidFor: "",
};

const LatestTransaction = ({ className = "" }) => {
  const [transaction, setTransaction] = useState(null);
  const [showEditMenu, setShowEditMenu] = useState(false);
  const [formMode, setFormMode] = useState(null); // "add" | "edit" | null
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [actionError, setActionError] = useState("");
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

  const handleEdit = () => {
    setActionError("");
    setShowEditMenu((prev) => !prev);
  };

  const openAddForm = () => {
    setFormData(EMPTY_FORM);
    setFormMode("add");
    setShowEditMenu(false);
    setActionError("");
  };

  const openEditForm = () => {
    if (!transaction) return;
    setFormData({
      title: transaction.title || "",
      amount: transaction.amount !== undefined ? String(transaction.amount) : "",
      type: transaction.type || "expense",
      category: transaction.category || "UPI",
      paidFor: transaction.paidFor || "",
    });
    setFormMode("edit");
    setShowEditMenu(false);
    setActionError("");
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    try {
      setSaving(true);
      setActionError("");

      const payload = {
        title: formData.title.trim(),
        amount: Number(formData.amount),
        type: formData.type,
        category: formData.category.trim(),
        paidFor: formData.paidFor.trim(),
      };

      const res =
        formMode === "edit" && transaction && transaction._id
          ? await apiRequest(`/transactions/${transaction._id}`, {
              method: "PUT",
              data: payload,
            })
          : await apiRequest("/transactions", {
              method: "POST",
              data: payload,
            });

      const saved =
        res && res.data && res.data.transaction
          ? res.data.transaction
          : res && res.data
            ? res.data
            : Object.assign({}, transaction || {}, payload);

      setTransaction(saved);
      setFormMode(null);
    } catch (err) {
      console.error("Save transaction failed:", err);
      setActionError(err.message || "Could not save transaction.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!transaction || !transaction._id) return;

    try {
      setActionError("");
      await apiRequest(`/transactions/${transaction._id}`, {
        method: "DELETE",
      });
      setTransaction(null);
      setShowEditMenu(false);
      setFormMode(null);
    } catch (err) {
      console.error("Delete transaction failed:", err);
      setActionError(err.message || "Could not delete transaction.");
    }
  };

  return (
    <div
      className={`border border-black bg-white p-4 text-black rounded-2xl ${className}`}
    >
      <h1 className="text-xl font-bold uppercase tracking-wide text-neutral-500">
        Latest Transaction
      </h1>

      {transaction ? (
        <div className="mt-3 space-y-2 text-sm">
          <div className="flex items-center justify-between gap-4">
            <span className="text-base font-semibold">{transaction.title}</span>
            <span className="text-base font-semibold">
              {transaction.type === "income" ? "+" : "-"}
              {formatINR(transaction.amount)}
            </span>
          </div>

          <div className="relative flex flex-wrap items-center gap-x-3 gap-y-1 text-neutral-500">
            <span>{transaction.type}</span>
            <span>{transaction.category}</span>
            <span>{transaction.paidFor}</span>
            <span>{formatDate(transaction.transactionDate)}</span>

            <button
              type="button"
              className="cursor-pointer hover:text-black"
              onClick={handleEdit}
              aria-label="Add or edit transaction"
            >
              <Pencil className="w-4 h-4" />
            </button>

            <button
              type="button"
              className="cursor-pointer hover:text-red-600"
              onClick={handleDelete}
              aria-label="Delete transaction"
            >
              <Trash className="w-4 h-4" />
            </button>

            {showEditMenu && (
              <div className="absolute right-0 top-6 z-10 w-44 rounded-lg border border-black bg-white p-1 text-black shadow-sm">
                <button
                  type="button"
                  onClick={openAddForm}
                  className="block w-full rounded px-3 py-1.5 text-left text-xs font-medium hover:bg-black hover:text-white cursor-pointer"
                >
                  Add New Transaction
                </button>
                <button
                  type="button"
                  onClick={openEditForm}
                  className="block w-full rounded px-3 py-1.5 text-left text-xs font-medium hover:bg-black hover:text-white cursor-pointer"
                >
                  Edit Existing
                </button>
              </div>
            )}
          </div>

          {formMode && (
            <form
              onSubmit={handleFormSubmit}
              className="space-y-2 rounded-xl border border-neutral-300 p-3"
            >
              <input
                type="text"
                placeholder="Title"
                value={formData.title}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, title: e.target.value }))
                }
                required
                className="w-full rounded border border-neutral-300 px-2 py-1 text-xs"
              />
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="number"
                  placeholder="Amount"
                  value={formData.amount}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, amount: e.target.value }))
                  }
                  required
                  className="w-full rounded border border-neutral-300 px-2 py-1 text-xs"
                />
                <select
                  value={formData.type}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, type: e.target.value }))
                  }
                  className="w-full rounded border border-neutral-300 px-2 py-1 text-xs"
                >
                  <option value="expense">expense</option>
                  <option value="income">income</option>
                </select>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  placeholder="Category (e.g. UPI)"
                  value={formData.category}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      category: e.target.value,
                    }))
                  }
                  required
                  className="w-full rounded border border-neutral-300 px-2 py-1 text-xs"
                />
                <input
                  type="text"
                  placeholder="Paid For"
                  value={formData.paidFor}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      paidFor: e.target.value,
                    }))
                  }
                  required
                  className="w-full rounded border border-neutral-300 px-2 py-1 text-xs"
                />
              </div>
              <div className="flex items-center gap-2 pt-1">
                <button
                  type="submit"
                  disabled={saving}
                  className="rounded bg-black px-3 py-1 text-xs font-medium text-white cursor-pointer disabled:opacity-50"
                >
                  {saving
                    ? "Saving..."
                    : formMode === "edit"
                      ? "Update"
                      : "Add"}
                </button>
                <button
                  type="button"
                  onClick={() => setFormMode(null)}
                  className="rounded border border-black px-3 py-1 text-xs font-medium cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            </form>
          )}

          {actionError && <p className="text-xs text-red-600">{actionError}</p>}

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
