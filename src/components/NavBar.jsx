import React, { useState } from "react";
import { FiSearch, FiMenu, FiX } from "react-icons/fi";
import { LuPhoneCall } from "react-icons/lu";
import { MdKeyboardArrowDown } from "react-icons/md";
import { PiBag } from "react-icons/pi";

const NavBar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav>
      {/* Main Nav Bar */}
      <div className="flex justify-between items-center py-6  ">
        {/* Logo */}
        <div>
          <h1 className="text-3xl font-extrabold tracking-normal">
            <span className="bg-green-400 text-white px-2 rounded-lg">F</span>
            OODI
          </h1>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex gap-10 items-center font-medium">
          <p className="hover:text-green-400 cursor-pointer">Home</p>
          <div className="flex items-center gap-2 cursor-pointer hover:text-green-400">
            <p>Menu</p>
            <MdKeyboardArrowDown className="text-green-400" />
          </div>
          <div className="flex items-center gap-2 cursor-pointer hover:text-green-400">
            <p>Services</p>
            <MdKeyboardArrowDown className="text-green-400" />
          </div>
          <p className="hover:text-green-400 cursor-pointer">Offers</p>
        </div>

        {/* Desktop Icons and Button */}
        <div className="hidden md:flex items-center gap-6 text-lg">
          <FiSearch className="text-2xl cursor-pointer" />
          <PiBag className="text-2xl cursor-pointer" />
          <button className="flex items-center gap-2 px-6 py-2 bg-green-400 text-white rounded-full">
            <LuPhoneCall className="text-xl" />
            <span>Contact</span>
          </button>
        </div>

        {/* Mobile Menu Icon */}
        <div className="md:hidden flex items-center gap-4">
          <FiSearch className="text-2xl cursor-pointer" />
          <PiBag className="text-2xl cursor-pointer" />
          {menuOpen ? (
            <FiX
              className="text-2xl cursor-pointer"
              onClick={() => setMenuOpen(false)}
            />
          ) : (
            <FiMenu
              className="text-2xl cursor-pointer"
              onClick={() => setMenuOpen(true)}
            />
          )}
        </div>
      </div>

      {/* Mobile Slide Menu */}
      {menuOpen && (
        <div className="md:hidden flex flex-col gap-4 px-6 pb-6 font-medium text-base animate-slideDown">
          <p className="hover:text-green-400 cursor-pointer">Home</p>
          <div className="flex items-center gap-2 cursor-pointer hover:text-green-400">
            <p>Menu</p>
            <MdKeyboardArrowDown className="text-green-400" />
          </div>
          <div className="flex items-center gap-2 cursor-pointer hover:text-green-400">
            <p>Services</p>
            <MdKeyboardArrowDown className="text-green-400" />
          </div>
          <p className="hover:text-green-400 cursor-pointer">Offers</p>
          <button className="mt-4 flex items-center justify-center gap-2 px-6 py-2 bg-green-400 text-white rounded-full">
            <LuPhoneCall className="text-xl" />
            <span>Contact</span>
          </button>
        </div>
      )}
    </nav>
  );
};

export default NavBar;
