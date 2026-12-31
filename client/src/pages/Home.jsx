import { Link } from "react-router-dom";
import Navbar from "../components/Navbar.jsx";

const Home = () => {
  return (
    <div className="min-h-screen bg-white text-black flex flex-col items-center justify-center px-6">
      <Navbar />
      <div className="max-w-xl text-center space-y-5 mt-12">
        <h1 className="text-4xl font-bold tracking-tight">
          Track spending in black and white.
        </h1>
        <p className="text-sm text-neutral-600">
          Simple charts, recent transactions, portfolio holdings, and account settings in one place.
        </p>
        <div className="flex justify-center gap-3">
          <Link
            to="/auth?mode=register"
            className="bg-black text-white px-6 py-2.5 text-sm font-bold rounded-3xl hover:bg-neutral-800"
          >
            Get Started
          </Link>
          <Link
            to="/Dashboard"
            className="border border-black text-black px-6 py-2.5 text-sm font-bold rounded-3xl hover:bg-neutral-100"
          >
            Open Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Home;
