import React from "react";
import heroImg from "../../assets/hero-girl.png";
import plane from "../../assets/plane.png";

export default function Hero() {
  return (
    <section className="relative w-full px-4 sm:px-6 lg:px-8 mx-auto overflow-hidden ">

      {/* --- Background Soft Shape (right) --- */}
            <div className="hidden md:block absolute  mx-auto right-0 top-0 md:w-[50%] h-[90%] bg-[#FFF1DA] rounded-bl-[200px] rounded-tl-[100px] "></div>
     

      <div className=" z-10 flex flex-col md:flex-row  items-center">

        {/* -------- LEFT CONTENT -------- */}
        <div className="flex-1">

          {/* Top Tag */}
          <p className="text-[#DF6951] font-semibold tracking-wide mb-4">
            BEST DESTINATIONS AROUND THE WORLD
          </p>

          {/* Main Heading */}
          <h1 className="text-[42px] md:text-[55px] lg:text-[60px] leading-tight font-bold text-[#181E4B]">
            Travel, <span className="relative">
              enjoy
              
              <img src="Decore.svg"  className="absolute  left-0" />
            </span>
            <br />
            and live a new <br /> and full life
          </h1>

          {/* Description */}
          <p className="text-gray-600 mt-6 max-w-md">
            Built Wicket longer admire do barton vanity itself do in it. 
            Preferred to sportsmen it engrossed listening. Park gate sell 
            they west hard for the.
          </p>

          {/* CTA Buttons */}
          <div className="flex items-center gap-6 mt-8">

            {/* Find out more */}
            <button className="bg-[#F1A501] text-white px-6 py-3 rounded-lg shadow-lg hover:bg-[#d99001] transition">
              Find out more
            </button>

            {/* Play Demo */}
            <div className="flex items-center gap-3 cursor-pointer">
              <div className="w-12 h-12 bg-[#DF6951] rounded-full flex items-center justify-center shadow-2xl">
                <img src="/images/play.png" alt="" className="w-6 h-6" />
              </div>
              <p className="text-gray-700 font-medium">Play Demo</p>
            </div>

          </div>

        </div>

        {/* -------- RIGHT IMAGE SECTION -------- */}
        <div className="flex-1 relative flex justify-center">

          {/* Airplane floating 1 */}
          <img 
            src={plane} 
            className="absolute hidden md:block -rotate-12 left-10 w-30 top-20"
            alt="plane"
          />

          {/* Airplane floating 2 */}
          <img 
            src={plane} 
            className="absolute hidden md:block top-[40%] right-0 w-16 rotate-12"
            alt="plane"
          />

          {/* Main Hero Image */}
          <img 
            src={heroImg} 
            className="relative z-10 w-[300px]  md:w-[380px] lg:w-[500px]"
            alt="Travel Girl"
          />

        </div>

      </div>

      {/* Floating Animation (optional) */}
      <style>
        {`
          .animation-fly {
            animation: fly 4s ease-in-out infinite;
          }

          .animation-fly-delayed {
            animation: fly 5s ease-in-out infinite;
          }

          @keyframes fly {
            0% { transform: translateY(0px); }
            50% { transform: translateY(-15px); }
            100% { transform: translateY(0px); }
          }
        `}
      </style>

    </section>
  );
}
