const Navbar = () => {
  return (
    <div className="fixed top-4 inset-x-0 z-50 px-2">
      <div className="mx-auto max-w-full">
        <nav className="bg-white max-w-7xl items-center grid grid-cols-3 ">
          <div className="flex items-center justify-self-start">
            <img src="" alt="Logo" />
          </div>

          <ul
            className="
              flex items-center justify-self-center gap-6 text-sm font-medium"
          >
            <li className=" text-gray-400 font-medium cursor-pointer p-1 hover:text-gray-300">
              Product
            </li>
            <li className=" text-gray-400 font-medium cursor-pointer p-1 hover:text-gray-300">
              About Us
            </li>
            <li className=" text-gray-400 font-medium cursor-pointer p-1 hover:text-gray-300">
              Pricing
            </li>
          </ul>

          <div className="flex items-center justify-self-end gap-3">
            <button className="border text-sm bg-black text-white px-4 py-2 font-bold rounded-3xl cursor-pointer hover:bg-gray-600">
              Login
            </button>
            <button className="border text-sm bg-black text-white px-4 py-2 font-bold rounded-3xl cursor-pointer hover:bg-gray-600">
              Try Now
            </button>
          </div>
        </nav>
      </div>
    </div>
  );
};

export default Navbar;
