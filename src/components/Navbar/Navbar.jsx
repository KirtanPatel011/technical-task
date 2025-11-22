import React, { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="w-full py-4 px-4 sm:px-6 lg:px-8 md:py-5 lg:py-6 bg-white">
      <div className="flex items-center justify-between">

        {/* LOGO */}
        <h1 className="text-4xl font-extrabold tracking-tight flex items-center">
          Ja
          <span className="relative">
            d
            <span className="absolute -right-9.5 top-5.5 flex items-center gap-3.5">
              <span className="w-2 h-2 rounded-full bg-[#F1A501]"></span>
              <span className="w-2 h-2 rounded-full bg-[#F1A501]"></span>
            </span>
          </span>
          oo
        </h1>

        {/* ------------- DESKTOP MENU (lg+) ---------------- */}
        <div className="hidden lg:flex items-center gap-25">
          <div className="flex items-center gap-10 text-gray-700 font-medium">
            <a href="#">Destinations</a>
            <a href="#">Hotels</a>
            <a href="#">Flights</a>
            <a href="#">Bookings</a>
          </div>

          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-black">Login</a>
            <button className="border border-gray-700 px-5 py-1.5 rounded-lg hover:bg-gray-900 hover:text-white transition">
              Sign up
            </button>

            <div className="flex items-center gap-1 cursor-pointer">
              <span>EN</span>
              <span className="text-sm">▼</span>
            </div>
          </div>
        </div>

        {/* ------------- TABLET MENU (md to lg) ------------- */}
        <div className="hidden md:flex lg:hidden items-center gap-5">

          {/* Tablet Menu - Slightly reduced spacing */}
          <div className="flex items-center gap-6 text-gray-700 font-medium">
            <a href="#">Destinations</a>
            <a href="#">Hotels</a>
            <a href="#">Flights</a>
            <a href="#">Bookings</a>
          </div>

          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-black">Login</a>
            <button className="border border-gray-700 px-4 py-1.5 rounded-lg hover:bg-gray-900 hover:text-white transition">
              Sign up
            </button>

            <div className="flex items-center gap-1 cursor-pointer">
              <span>EN</span>
              <span className="text-sm">▼</span>
            </div>
          </div>
        </div>

        {/* ------------- MOBILE MENU BUTTON (below md) ------------- */}
        <button
          className="md:hidden text-3xl"
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>
      </div>

      {/* ------------- MOBILE DROPDOWN MENU ---------------- */}
      {open && (
        <div className="md:hidden bg-white px-6 py-4 space-y-4 shadow-md">

          <a href="#" className="block text-gray-700 font-medium">Destinations</a>
          <a href="#" className="block text-gray-700 font-medium">Hotels</a>
          <a href="#" className="block text-gray-700 font-medium">Flights</a>
          <a href="#" className="block text-gray-700 font-medium">Bookings</a>
          <a href="#" className="block text-gray-700 font-medium">Login</a>

          <button className="border w-full border-gray-700 py-2 rounded-lg hover:bg-gray-900 hover:text-white transition">
            Sign up
          </button>

          <div className="flex items-center gap-1">
            <span>EN</span>
            <span className="text-sm">▼</span>
          </div>
        </div>
      )}
    </nav>
  );
}
