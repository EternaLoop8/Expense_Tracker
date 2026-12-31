import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <div className="fixed top-4 inset-x-0 z-50 px-4">
      <nav className="mx-auto max-w-7xl bg-white border border-black rounded-full px-6 py-3 grid grid-cols-3 items-center">
        <Link to="/" className="justify-self-start font-bold text-black tracking-tight">
          Expense Tracker
        </Link>

        <ul className="flex items-center justify-self-center gap-6 text-sm font-medium text-neutral-600">
          <li>
            <Link to="/Dashboard" className="hover:text-black">
              Dashboard
            </Link>
          </li>
          <li>
            <Link to="/transactions" className="hover:text-black">
              Transactions
            </Link>
          </li>
          <li>
            <Link to="/portfolio" className="hover:text-black">
              Portfolio
            </Link>
          </li>
        </ul>

        <div className="flex items-center justify-self-end gap-3">
          <Link
            to="/auth"
            className="border border-black text-sm bg-white text-black px-4 py-2 font-bold rounded-3xl hover:bg-neutral-100"
          >
            Login
          </Link>
          <Link
            to="/auth?mode=register"
            className="border border-black text-sm bg-black text-white px-4 py-2 font-bold rounded-3xl hover:bg-neutral-800"
          >
            Try Now
          </Link>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
