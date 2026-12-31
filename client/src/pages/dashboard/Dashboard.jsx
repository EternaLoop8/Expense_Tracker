import Balance from "./Balance";
import Menubar from "./Menubar";
import Spending from "./Spending";
import { apiRequest } from "../../api";
import { useState, useEffect } from "react";
import Notification from "./Notification";
import Profile from "./Profile";
import LatestTransaction from "./LatestTransaction";
import SpendingGraph from "./SpendingGraph";

const Dashboard = () => {
  const [name, setName] = useState("");
  const [date, setDate] = useState(() => new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setDate(new Date());
    }, 60000);

    const fetchName = async () => {
      try {
        const res = await apiRequest("/dashboard");
        const data = res && res.data ? res.data : null;
        const userName = data && data.name ? data.name : "";
        setName(userName);
      } catch (err) {
        console.error("Unable to find Username", err);
      }
    };

    fetchName();
    return () => clearInterval(timer);
  }, []);

  const formattedDate = date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });

  return (
    <div className="flex min-h-dvh bg-white text-black">
      <Menubar defaultOpen />

      <main className="flex-1 min-w-0 p-4 md:p-6">
        <header className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-semibold">
              {name ? `Hi! ${name}` : "Hi!"}
            </span>
            <span className="text-sm text-neutral-500">{formattedDate}</span>
          </div>

          <div className="flex items-center gap-3">
            <Notification />
            <Profile />
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-stretch">
          <div className="lg:col-span-2 flex flex-col gap-5 min-w-0">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <Balance className="w-full" />
              <Spending className="w-full" />
            </div>

            <SpendingGraph className="w-full flex-1" />
          </div>

          <LatestTransaction className="w-full h-full" />
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
