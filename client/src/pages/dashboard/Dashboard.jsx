import Menu from "./Menubar";
import Searchbar from "./Searchbar";
import Notification from "./Notification";
import Profile from "./Profile";
import Balance from "./Balance";
import LatestTransaction from "./LatestTransaction";

const Dashboard = () => {
  return (
    <div>
      <div className="flex">
        <Menu />
        <span>Dashboard</span>
        <Searchbar />
        <Notification />
        <Profile />
      </div>
      {/* <Balance /> */}
      {/* <LatestTransaction />  */}
    </div>
  );
};

export default Dashboard;
