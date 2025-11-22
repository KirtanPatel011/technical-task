import React from "react";

export default function Footer() {
  return (
    <footer className="w-full px-6 md:px-10 lg:px-16 py-20">

      {/* GRID with reduced spacing */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-6 md:gap-4 lg:gap-6">

        {/* Brand */}
        <div>
          <h2 className="text-[#181E4B] text-4xl font-bold">Jadoo.</h2>
          <p className="text-[#5E6282] mt-4 text-sm leading-relaxed">
            Book your trip in minute, get full <br /> control for much longer.
          </p>
        </div>

        {/* Company */}
        <div>
          <h4 className="font-bold text-[#181E4B] mb-2 text-[17px]">Company</h4>
          <ul className="space-y-1.5 text-[#5E6282] text-sm">
            <li>About</li>
            <li>Careers</li>
            <li>Mobile</li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-bold text-[#181E4B] mb-2 text-[17px]">Contact</h4>
          <ul className="space-y-1.5 text-[#5E6282] text-sm">
            <li>Help/FAQ</li>
            <li>Press</li>
            <li>Affiliates</li>
          </ul>
        </div>

        {/* More */}
        <div>
          <h4 className="font-bold text-[#181E4B] mb-2 text-[17px]">More</h4>
          <ul className="space-y-1.5 text-[#5E6282] text-sm">
            <li>Airlinefees</li>
            <li>Airline</li>
            <li>Low fare tips</li>
          </ul>
        </div>

        {/* Social + App Download */}
        <div className="flex flex-col items-center md:items-start mt-4 gap-3">

          {/* Social Icons */}
          <div className="flex gap-4">
            <a className="w-10 h-10 bg-white rounded-full shadow flex items-center justify-center hover:scale-110 transition">
              <img src="/images/facebook.png" className="w-5" />
            </a>

            <a
              className="w-10 h-10 rounded-full shadow flex items-center justify-center hover:scale-110 transition"
    
            >
              <img src="/images/instagram.png" className="w-5 " />
            </a>

            <a className="w-10 h-10 bg-white rounded-full shadow flex items-center justify-center hover:scale-110 transition">
              <img src="/images/twitter.png" className="w-5" />
            </a>
          </div>

          <p className="text-[#5E6282] font-medium text-[17px] mt-1">
            Discover our app
          </p>

          {/* App Buttons */}
          <div className="flex gap-2 mt-1">

            {/* Google Play */}
            <a
              href="#"
              className="flex items-center gap-1 bg-black text-white px-2.5 py-1.5 rounded-full hover:scale-105 transition"
              style={{ height: "34px" }}
            >
              <img src="/images/playstore.png" alt="" className="w-4 h-4"/>

              {/* Text smaller + tighter */}
              <div className="leading-1">
                <span className="text-[6px] opacity-80">GET IT ON</span><br />
                <span className="text-[7px] font-semibold">Google Play</span>
              </div>
            </a>

            {/* Apple Store */}
            <a
              href="#"
              className="flex items-center gap-1 bg-black text-white px-2.5 py-1.5 rounded-full hover:scale-105 transition"
              style={{ height: "34px" }}
            >
              <img src="/images/apple-logo.png" alt="" className="w-4 h-4"/>

              <div className="leading-1">
                <span className="text-[6px] opacity-80">Available on the</span><br />
                <span className="text-[7px] font-semibold">Apple Store</span>
              </div>
            </a>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <p className="text-center text-[#5E6282] text-sm mt-12">
        All rights reserved@jadoo.co
      </p>
    </footer>
  );
}
