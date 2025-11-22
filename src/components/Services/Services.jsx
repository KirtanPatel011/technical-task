import React from "react";

export default function Services() {
  const services = [
    {
      icon: "public\\images\\weather.png",
      title: "Calculated Weather",
      desc: "Built Wicket longer admire do barton vanity itself do in it.",
    },
    {
      icon: "public\\images\\plane.png",
      title: "Best Flights",
      desc: "Engrossed listening. Park gate sell they west hard for the.",
    },
    {
      icon: "public\\images\\localevents.png",
      title: "Local Events",
      desc: "Barton vanity itself do in it. Preferred to sportsmen it engrossed listening.",
    },
    {
      icon: "public\\images\\customize.png",
      title: "Customization",
      desc: "We deliver outsourced aviation services for military customers",
    },
  ];

  return (
    <section className="w-full py-20 px-8 md:px-10 lg:px-15 mx-auto">
      {/* Top Title */}
      <div className="text-center">
        <p className="text-[#5E6282] font-semibold tracking-wide">CATEGORY</p>
        <h2 className="text-[#14183E] text-3xl md:text-4xl font-bold mt-2">
          We Offer Best Services
        </h2>
      </div>

      {/* Services Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mt-16">
        {services.map((item, index) => (
          <div key={index} className="relative group">
            {/* Decorative BG Shape */}
            <div
              className="
                absolute -bottom-5 -left-5 w-20 h-20 bg-[#DF6951]
                rounded-tl-[30px] rounded-br-[10px] opacity-0 
                group-hover:opacity-100 transition -z-10
              "
            ></div>

            {/* CARD */}
            <div
              className="
               bg-white p-8 rounded-3xl shadow-md 
                relative z-10 h-full
                flex flex-col justify-start
                transform transition-transform duration-300
                hover:scale-105
                "
            >
              {/* Icon */}
              <div className="relative">
                <img
                  src={item.icon}
                  alt={item.title}
                  className="w-20 h-20 mx-auto"
                />
                <div
                  className="
                absolute w-15 h-15 left-1/2 top-1/3 bg-[#FFF1DA]
                rounded-tl-[5px] rounded-br-[15px]  
                transition -z-10
              "
                ></div>
              </div>

              {/* Title */}
              <h3 className="text-[#1E1D4C] text-xl font-bold text-center mt-6">
                {item.title}
              </h3>

              {/* Description */}
              <p className="text-[#5E6282] text-center mt-4 ">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
