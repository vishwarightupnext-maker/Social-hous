import React from "react";
import { FiArrowRight } from "react-icons/fi";

const Footer = () => {
  return (
    <footer className="bg-[#f5f5f5] relative overflow-hidden">
      {/* Grid Background */}
      <div className="absolute inset-0 opacity-40 pointer-events-none">
        <div className="grid grid-cols-6 h-full">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="border-r border-gray-200" />
          ))}
        </div>
      </div>

      <div className="relative z-10 max-w-full mx-auto px-6 lg:px-8 pt-20 pb-10">
        {/* Top Footer */}
        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-12">
          
          {/* Brand */}
          <div>
            <h2 className="text-4xl font-bold tracking-[4px] text-black mb-8">
              SOZIAL HAUS
            </h2>

            <p className="text-gray-600 text-lg leading-relaxed max-w-sm">
              A luxury strategic branding, business development
              & creative consultancy.
            </p>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-xs uppercase tracking-[2px] text-gray-400 font-semibold mb-8">
              Company
            </h4>

            <ul className="space-y-5">
              <li>
                <a
                  href="#"
                  className="font-medium text-gray-800 hover:text-black transition"
                >
                  About
                </a>
              </li>

              <li>
                <a
                  href="#"
                  className="font-medium text-gray-800 hover:text-black transition"
                >
                  Services
                </a>
              </li>

              <li>
                <a
                  href="#"
                  className="font-medium text-gray-800 hover:text-black transition"
                >
                  Case Studies
                </a>
              </li>

              <li>
                <a
                  href="#"
                  className="font-medium text-gray-800 hover:text-black transition"
                >
                  Careers
                </a>
              </li>
            </ul>
          </div>

          {/* Ecosystem */}
          <div>
            <h4 className="text-xs uppercase tracking-[2px] text-gray-400 font-semibold mb-8">
              Ecosystem
            </h4>

            <ul className="space-y-5">
              <li>
                <a
                  href="#"
                  className="font-medium text-gray-800 hover:text-black transition"
                >
                  Sozial Club
                </a>
              </li>

              <li>
                <a
                  href="#"
                  className="font-medium text-gray-800 hover:text-black transition"
                >
                  Events
                </a>
              </li>

              <li>
                <a
                  href="#"
                  className="font-medium text-gray-800 hover:text-black transition"
                >
                  Insights
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-xs uppercase tracking-[2px] text-gray-400 font-semibold mb-8">
              Newsletter
            </h4>

            <p className="text-gray-600 mb-10 leading-relaxed">
              Strategic insights sent directly to your inbox.
            </p>

            <div className="relative">
              <input
                type="email"
                placeholder="Email Address"
                className="w-full bg-transparent border-b border-black py-3 pr-10 outline-none placeholder:text-gray-400"
              />

              <button className="absolute right-0 top-1/2 -translate-y-1/2">
                <FiArrowRight
                  size={22}
                  className="hover:translate-x-1 transition"
                />
              </button>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-gray-200 my-14"></div>

        {/* Bottom Footer */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-sm uppercase tracking-[2px] text-gray-500 text-center md:text-left">
            © 2024 Sozial Haus. All Rights Reserved.
          </p>

          <div className="flex items-center gap-8">
            <a
              href="#"
              className="text-sm uppercase tracking-[2px] text-gray-500 hover:text-black transition"
            >
              Instagram
            </a>

            <a
              href="#"
              className="text-sm uppercase tracking-[2px] text-gray-500 hover:text-black transition"
            >
              LinkedIn
            </a>

            <a
              href="#"
              className="text-sm uppercase tracking-[2px] text-gray-500 hover:text-black transition"
            >
              Twitter
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;