import Menu from "./Menubar";
import Searchbar from "./Searchbar";
import Notification from "./Notification";
import Profile from "./Profile";
import Balance from "./Balance";
import LatestTransaction from "./LatestTransaction";
import { useState, useEffect } from "react";
import { Calendar } from "lucide-react";

const Dashboard = () => {
  const [currentDate, setCurrentDate] = useState(new Date());

  useEffect(() => {
    // Update the date every minute (60,000 ms)
    const timer = setInterval(() => {
      setCurrentDate(new Date());
    }, 60000);

    // Cleanup timer when component unmounts to prevent memory leaks
    return () => clearInterval(timer);
  }, []);

  const formattedDate = currentDate.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Navbar */}
      <header className="flex items-center justify-between w-full px-6 py-4 bg-white border-b border-gray-200">
        {/* Left Section: Menu, Title & Date */}
        <div className="flex items-center gap-4">
          <Menu />
          <h1 className="text-xl font-bold text-gray-800">Dashboard</h1>
          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 text-sm text-gray-600 bg-gray-100 rounded-lg">
            <Calendar className="w-4 h-4 text-gray-500" />
            <span>{formattedDate}</span>
          </div>
        </div>

        {/* Right Section: Search, Notifications & Profile */}
        <div className="flex items-center gap-4">
          <Searchbar />
          <Notification />
          <Profile />
        </div>
      </header>

      {/* Main Content Area */}
      <main className="p-6">
        {/* <Balance /> */}
        {/* <LatestTransaction /> */}
      </main>
    </div>
  );
};

export default Dashboard;
