import { useEffect, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { apiRequest } from "../../api";

const DAY_LABELS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const formatINR = (amount) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Number(amount) || 0);

const buildLast7Days = () => {
  const days = [];
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  for (let i = 6; i >= 0; i -= 1) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    const key = [
      d.getFullYear(),
      String(d.getMonth() + 1).padStart(2, "0"),
      String(d.getDate()).padStart(2, "0"),
    ].join("-");

    days.push({
      key,
      day: DAY_LABELS[d.getDay()],
      income: 0,
      spending: 0,
    });
  }

  return days;
};

const toDateKey = (value) => {
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return "";
  return [
    d.getFullYear(),
    String(d.getMonth() + 1).padStart(2, "0"),
    String(d.getDate()).padStart(2, "0"),
  ].join("-");
};

const SpendingGraph = ({ className = "" }) => {
  const [weeklyData, setWeeklyData] = useState(() => buildLast7Days());
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchWeeklyData = async () => {
      try {
        setLoading(true);
        setError("");

        const res = await apiRequest("/transaction");
        const rawData = res && res.data ? res.data : res;
        const list = Array.isArray(rawData)
          ? rawData
          : rawData && Array.isArray(rawData.transactions)
            ? rawData.transactions
            : [];

        const buckets = buildLast7Days();
        const byDate = new Map(buckets.map((entry) => [entry.key, entry]));

        for (const item of list) {
          if (!item) continue;
          const dateValue = item.transactionDate || item.createdAt;
          const key = toDateKey(dateValue);
          const bucket = byDate.get(key);
          if (!bucket) continue;

          const amount = Math.abs(Number(item.amount) || 0);
          if (item.type === "income") {
            bucket.income += amount;
          } else {
            bucket.spending += amount;
          }
        }

        setWeeklyData(buckets);
      } catch (err) {
        console.error("SpendingGraph Error:", err);
        setError(err.message || "Could not load weekly data.");
      } finally {
        setLoading(false);
      }
    };

    fetchWeeklyData();
  }, []);

  return (
    <div
      className={`border border-black bg-white p-4 text-black rounded-2xl ${className}`}
    >
      <h2 className="text-xl font-bold uppercase tracking-wide text-neutral-500">
        Weekly Income &amp; Spending
      </h2>

      {loading ? (
        <p className="mt-4 text-sm text-neutral-400">Loading chart...</p>
      ) : error ? (
        <p className="mt-4 text-sm text-red-600">{error}</p>
      ) : (
        <div className="mt-4 h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={weeklyData}
              margin={{ top: 8, right: 8, left: 0, bottom: 0 }}
            >
              <CartesianGrid vertical={false} stroke="#e5e5e5" />
              <XAxis
                dataKey="day"
                axisLine={{ stroke: "#000000" }}
                tickLine={false}
                tick={{ fill: "#000000", fontSize: 12 }}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fill: "#525252", fontSize: 12 }}
                tickFormatter={(val) => `₹${val}`}
              />
              <Tooltip
                formatter={(value, name) => [
                  formatINR(value),
                  name === "income" ? "Income" : "Spending",
                ]}
                contentStyle={{
                  backgroundColor: "#ffffff",
                  border: "1px solid #000000",
                  borderRadius: "8px",
                  color: "#000000",
                }}
              />
              <Legend
                formatter={(value) =>
                  value === "income" ? "Income" : "Spending"
                }
              />
              <Bar
                dataKey="income"
                name="income"
                fill="#000000"
                radius={[4, 4, 0, 0]}
              />
              <Bar
                dataKey="spending"
                name="spending"
                fill="#a3a3a3"
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
};

export default SpendingGraph;
