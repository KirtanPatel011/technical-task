import React, { useEffect, useState } from "react";

export default function TopDestinations() {
  const [destinations, setDestinations] = useState([]);

  useEffect(() => {
    fetch("http://localhost:4000/destinations")
      .then((res) => res.json())
      .then((data) => setDestinations(data))
      .catch((err) => console.error("API Error:", err));
  }, []);

  return (
    <section className="w-full mx-auto pb-20 px-8 md:px-10 lg:px-15">

      {/* Title */}
      <div className="text-center mb-12">
        <p className="text-[#5E6282] font-semibold">Top Selling</p>
        <h2 className="text-[#14183E] text-3xl md:text-4xl font-bold">
          Top Destinations
        </h2>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-15">
        {destinations.slice(0, 3).map((item) => (
          <div
            key={item.id}
            className="
              bg-white rounded-3xl shadow-lg overflow-hidden  
              hover:scale-105 hover:shadow-2xl transition-all duration-300
            "
          >
            {/* Image */}
            <img
              src={item.image}
              alt={item.city}
              className="w-full h-72 object-fill"
            />

            {/* Info */}
            <div className="p-6">
              <div className="flex items-center justify-between">
                <h3 className="text-[#5E6282] text-lg">
                  {item.city}
                </h3>
                <span className="text-[#5E6282] font-semibold">
                  {item.price}
                </span>
              </div>

              <div className="mt-4 flex items-center gap-2 text-[#5E6282]">
                <img src="/images/send.png" className="w-4 h-4" alt="" />
                <p>{item.duration}</p>
              </div>
            </div>

          </div>
        ))}
      </div>
    </section>
  );
}
