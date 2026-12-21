import {Menu, X} from "lucide-react";
import { useState, useEffect, useRef } from "react";

const Menubar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event)=> {
      // Close menu if click happens outside the menuRef container
      if(menuRef.current && !menuRef.current.contains(event.target)){
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
      return () => {
        document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div ref={menuRef} className="relative inline-block">
      {/* // Toggle between X and Menu Icon */}
      {isOpen ? (
        <X 
        className="cursor-pointer"
        onClick={() => setIsOpen(false)}
        />
      ) : (
      <Menu 
      className=""
      onClick={() => setIsOpen(!isOpen) }
      />
      )}

      {isOpen && (
        <ul>
          <li>Home</li>
          <li>Portfolio</li>
          <li>Expenses</li>
          <li>Settings</li>
          <li>Help</li>
          <li>Logout</li>
        </ul>
      )}
    </div>
  )
}

export default Menubar