import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Menu as MenuIcon,
  X,
  LayoutDashboard,
  ArrowLeftRight,
  Briefcase,
  User,
  Settings,
} from "lucide-react";

const MENU_ITEMS = [
  { label: "Dashboard", path: "/Dashboard", icon: LayoutDashboard },
  { label: "Transactions", path: "/transactions", icon: ArrowLeftRight },
  { label: "Portfolio", path: "/portfolio", icon: Briefcase },
  { label: "Profile", path: "/profile", icon: User },
  { label: "Settings", path: "/settings", icon: Settings },
];

const Menubar = ({ defaultOpen = false }) => {
  const [open, setOpen] = useState(defaultOpen);
  const menuRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!open ||defaultOpen) return;

    const handleOutsideClick = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setOpen(false);
      }
    };

    document.addEventListener("pointerdown", handleOutsideClick);
    return () => {
      document.removeEventListener("pointerdown", handleOutsideClick);
    };
  }, [open, defaultOpen]);

  const handleSelect = (path) => {
    setOpen(false);
    navigate(path);
  };

  return (
    <aside
      ref={menuRef}
      className={`h-dvh shrink-0 sticky top-0 flex flex-col bg-white ${
        open ? "w-56 border-r border-black" : "w-12"
      }`}
    >
      <div
        className={`flex items-center justify-between p-2 ${
          open ? "border-b border-neutral-200" : ""
        }`}
      >
        {open && (
          <span className="pl-2 text-sm font-semibold text-black">Menu</span>
        )}
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          className="p-1.5 bg-white text-black hover:bg-neutral-100 cursor-pointer"
          aria-label="Toggle menu"
        >
          {open ? (
            <X className="w-5 h-5" />
          ) : (
            <MenuIcon className="w-5 h-5" />
          )}
        </button>
      </div>

      {open && (
        <ul className="flex flex-col gap-0.5 p-1.5 overflow-y-auto">
          {MENU_ITEMS.map(({ label, path, icon: Icon }) => (
            <li
              key={path}
              onClick={() => handleSelect(path)}
              className="flex items-center gap-2.5 px-3 py-2 text-sm font-medium text-black cursor-pointer hover:bg-black hover:text-white"
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span>{label}</span>
            </li>
          ))}
        </ul>
      )}
    </aside>
  );
};

export default Menubar;
