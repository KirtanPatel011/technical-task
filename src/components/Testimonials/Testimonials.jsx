import React, { useEffect, useState } from "react";

export default function Testimonials() {
  const [testimonials, setTestimonials] = useState([]);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    fetch("http://localhost:4000/testimonials")
      .then((res) => res.json())
      .then((data) => setTestimonials(data.slice(0, 3)))
      .catch((err) => console.error("API Error:", err));
  }, []);

  if (testimonials.length === 0) return null;

  const current = testimonials[index];
  const next = testimonials[(index + 1) % testimonials.length];

  return (
    <section className="w-full px-6 md:px-8 lg:px-15 py-20">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
        {/* LEFT SIDE */}
        <div className="text-center md:text-left">
          <p className="text-[#5E6282] font-semibold">TESTIMONIALS</p>

          <h2 className="text-[#14183E] text-3xl md:text-4xl lg:text-5xl font-bold leading-snug mt-3">
            What People Say <br /> About Us.
          </h2>

          {/* Pagination Dots */}
          <div className="flex gap-3 mt-10 justify-center md:justify-start">
            {testimonials.map((t, i) => (
              <span
                key={i}
                onClick={() => setIndex(i)}
                className={`w-3 h-3 rounded-full cursor-pointer transition 
                  ${i === index ? "bg-[#14183E]" : "bg-gray-300"}`}
              ></span>
            ))}
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="relative flex justify-center md:justify-start">
          {/* BEHIND CARD (content only on visible right area) */}
          <div
            className="
              hidden md:block absolute -right-5 top-20
              w-[78%] h-60 bg-white rounded-3xl
              shadow-lg shadow-gray-200 opacity-100
              overflow-hidden
              z-0
              p-6
            "
          >
            {/* SHIFT CONTENT TO THE RIGHT SO IT'S NOT OVERLAPPED */}
            <div className="pl-40 pt-8">
              {/* Message */}
              <p className="text-[#5E6282] text-sm leading-relaxed">
                “{next.message}”
              </p>

              {/* Name */}
              <h3 className="text-[#14183E] font-bold text-base mt-6">
                {next.name}
              </h3>

              {/* Role */}
              <p className="text-[#5E6282] text-sm">{next.role}</p>
            </div>
          </div>

          {/* MAIN CARD */}
          <div
            className="
              relative bg-white p-8 md:p-10 rounded-3xl 
              shadow-xl shadow-gray-300 
              w-[95%] md:w-[500px] lg:w-[520px]
              min-h-[260px]
              z-10
            "
          >
            {/* Avatar */}
            <img
              src={current.avatar}
              alt={current.name}
              className="
                w-16 h-16 rounded-full object-cover absolute
                -top-8 left-0 md:-left-10
              "
            />

            {/* Text */}
            <p className="text-[#5E6282] text-base md:text-lg leading-relaxed mt-10">
              “{current.message}”
            </p>

            {/* Name */}
            <h3 className="text-[#14183E] font-bold text-lg mt-6">
              {current.name}
            </h3>

            <p className="text-[#5E6282] text-sm">{current.role}</p>
          </div>

          {/* ARROWS */}
          <div
            className="
              absolute flex md:flex-col gap-6
              right-2 md:-right-5 lg:-right-10
              top-full md:top-1/2 md:-translate-y-1/2
              mt-4 md:mt-0
              z-20
            "
          >
            <button
              onClick={() =>
                setIndex((prev) =>
                  prev === 0 ? testimonials.length - 1 : prev - 1
                )
              }
            >
              <img src="/images/uparrow.png" className="w-4 h-4" alt="" />
            </button>

            <button
              onClick={() =>
                setIndex((prev) => (prev + 1) % testimonials.length)
              }
            >
              <img src="/images/downarrow.png" className="w-4 h-4" alt="" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
