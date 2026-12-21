import { Menu, X, Home, ArrowLeftRight, PieChart, Settings, HelpCircle, LogOut } from "lucide-react";
import { useState, useEffect, useRef } from "react";

const Menubar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const menuItems = [
    { label: "Home", icon: Home },
    { label: "Transactions", icon: ArrowLeftRight },
    { label: "Portfolio", icon: PieChart },
    { label: "Settings", icon: Settings },
    { label: "Help", icon: HelpCircle },
    { label: "Logout", icon: LogOut, isDanger: true },
  ];

  return (
    <div ref={menuRef} className="relative inline-flex items-center">
      {/* Toggle Button */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="p-2 text-gray-700 rounded-lg hover:bg-gray-100 focus:outline-none transition-colors cursor-pointer"
        aria-label="Toggle Menu"
      >
        {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
      </button>

      {/* Floating Dropdown Window */}
      {isOpen && (
        <ul className="absolute left-0 top-full mt-2 w-48 py-1.5 bg-white border border-gray-200 rounded-xl shadow-lg z-50">
          {menuItems.map(({ label, icon: Icon, isDanger }) => (
            <li
              key={label}
              onClick={() => setIsOpen(false)}
              className={`flex items-center gap-3 px-4 py-2 text-sm cursor-pointer transition-colors ${
                isDanger
                  ? "text-red-600 hover:bg-red-50 border-t border-gray-100 mt-1 pt-2"
                  : "text-gray-700 hover:bg-gray-100"
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{label}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Menubar;
