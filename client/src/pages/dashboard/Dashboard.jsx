import Balance from "./Balance";
import Menubar from "./Menubar";
import Spending from "./Spending";
import { apiRequest } from "../../api";
import { useState, useEffect } from "react";
import Notification from "./Notification";
import Profile from "./Profile";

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
    <div className="flex min-h-dvh bg-white">
      <Menubar />

      <main className="flex-1 min-w-0 p-4">
        <div className="flex items-center justify-between mb-6">
          <span className="text-lg font-semibold">
            {name ? `Hi! ${name}` : "Hi!"}
          <span className="text-sm px-2 text-neutral-500">{formattedDate}</span>
          </span>
          
          <Notification />
          <Profile />
        </div>

        <div className="flex gap-5">
          <Balance className="w-full max-w-sm" />
          <Spending />
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
