import React, { useState } from "react";
import {
  HiOutlineMenuAlt3,
  HiOutlineX,
  HiOutlineSearch,
} from "react-icons/hi";
import { FiChevronDown } from "react-icons/fi";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="w-full bg-[#f8f8f8] border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-full mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo */}
          <div className="flex-shrink-0">
            <h1 className="text-3xl font-bold tracking-widest text-black">
              SOZIAL HAUS
            </h1>
          </div>

          {/* Desktop Menu */}
          <nav className="hidden lg:flex items-center gap-10">
            <a
              href="#"
              className="text-[12px] uppercase tracking-[2px] font-semibold border-b border-black pb-1"
            >
              Home
            </a>

            <a
              href="#"
              className="text-[12px] uppercase tracking-[2px] text-gray-700 hover:text-black transition"
            >
              About
            </a>

            <div className="flex items-center gap-1 cursor-pointer">
              <span className="text-[12px] uppercase tracking-[2px] text-gray-700 hover:text-black">
                Services
              </span>
              <FiChevronDown size={14} />
            </div>

            <div className="flex items-center gap-1 cursor-pointer">
              <span className="text-[12px] uppercase tracking-[2px] text-gray-700 hover:text-black">
                Case Studies
              </span>
              <FiChevronDown size={14} />
            </div>

            <a
              href="#"
              className="text-[12px] uppercase tracking-[2px] text-gray-700 hover:text-black"
            >
              Sozial Club
            </a>

            <a
              href="#"
              className="text-[12px] uppercase tracking-[2px] text-gray-700 hover:text-black"
            >
              Events
            </a>

            <a
              href="#"
              className="text-[12px] uppercase tracking-[2px] text-gray-700 hover:text-black"
            >
              Contact
            </a>
          </nav>

          {/* Right Section */}
          <div className="hidden lg:flex items-center gap-6">
            <button>
              <HiOutlineSearch
                size={22}
                className="text-black hover:scale-110 transition"
              />
            </button>

            <button className="bg-black text-white px-8 py-4 rounded-full text-[12px] uppercase tracking-[2px] font-semibold hover:opacity-90 transition">
              Book Strategy Call
            </button>
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden"
          >
            {isOpen ? (
              <HiOutlineX size={30} />
            ) : (
              <HiOutlineMenuAlt3 size={30} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden bg-white border-t overflow-hidden transition-all duration-300 ${
          isOpen ? "max-h-[500px]" : "max-h-0"
        }`}
      >
        <div className="px-6 py-6 flex flex-col gap-5">
          <a href="#" className="uppercase tracking-widest text-sm">
            Home
          </a>

          <a href="#" className="uppercase tracking-widest text-sm">
            About
          </a>

          <a href="#" className="uppercase tracking-widest text-sm">
            Services
          </a>

          <a href="#" className="uppercase tracking-widest text-sm">
            Case Studies
          </a>

          <a href="#" className="uppercase tracking-widest text-sm">
            Sozial Club
          </a>

          <a href="#" className="uppercase tracking-widest text-sm">
            Events
          </a>

          <a href="#" className="uppercase tracking-widest text-sm">
            Contact
          </a>

          <button className="bg-black text-white py-4 rounded-full text-sm uppercase tracking-widest mt-3">
            Book Strategy Call
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;