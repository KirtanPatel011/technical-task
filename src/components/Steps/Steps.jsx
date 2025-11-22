import React from "react";

export default function Steps() {
  const steps = [
    {
      iconBg: "bg-[#F1A501]",
      icon: "/images/destination-icon.png",
      title: "Choose Destination",
      desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Urna, tortor tempus.",
    },
    {
      iconBg: "bg-[#DF6951]",
      icon: "/images/payment-icon.png",
      title: "Make Payment",
      desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Urna, tortor tempus.",
    },
    {
      iconBg: "bg-[#006380]",
      icon: "/images/airport-icon.png",
      title: "Reach Airport on Selected Date",
      desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Urna, tortor tempus.",
    },
  ];

  return (
    <section className="w-full pb-20 px-8 md:px-10 lg:px-20">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">

        {/* LEFT SIDE */}
        <div>
          <p className="text-[#5E6282] font-medium">Easy and Fast</p>
          <h2 className="text-[#14183E] text-2xl  md:text-3xl lg:text-4xl font-bold leading-snug mt-3">
            Book Your Next Trip <br /> In 3 Easy Steps
          </h2>

          {/* Steps List */}
          <div className="mt-10 space-y-8">
            {steps.map((step, index) => (
              <div
                key={index}
                className="flex items-start gap-4 md:gap-5"
              >
                {/* Icon Box */}
                <div
                  className={`
                    ${step.iconBg} rounded-xl flex items-center justify-center
                    w-12 h-12 md:w-14 md:h-14
                    shrink-0
                  `}
                >
                  <img
                    src={step.icon}
                    alt={step.title}
                    className="w-6 h-6 md:w-8 md:h-8"
                  />
                </div>

                {/* Text */}
                <div className="w-3/5 md:w-4/5">
                  <h3 className="text-[#14183E] font-semibold text-base md:text-lg">
                    {step.title}
                  </h3>
                  <p className="text-[#5E6282] text-sm md:text-base mt-1">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

{/* RIGHT SIDE TRIP CARD */}
<div className="relative w-full flex justify-center">

  {/* Main Trip Card */}
<div
  className="
    bg-white rounded-3xl
    shadow-[15px_-15px_45px_rgba(195,220,255,0.9)]
    p-5 w-[330px] md:w-[380px]
  "
>
  <img
    src="/images/greece.jpg"
    alt="Trip to Greece"
    className="w-full h-52 object-cover rounded-2xl"
  />

  <h3 className="text-[#14183E] text-lg font-semibold mt-4">
    Trip To Greece
  </h3>

  <p className="text-[#84829A] font-medium text-sm mt-1">
    14-29 June | by Robbin Joseph
  </p>

  {/* Icon Row */}
  <div className="flex gap-3 mt-4">
    <div className="w-9 h-9 rounded-full bg-[#F0F0F6] flex items-center justify-center">
      <img src="/images/leaf.png" className="w-4" alt="" />
    </div>
    <div className="w-9 h-9 rounded-full bg-[#F0F0F6] flex items-center justify-center">
      <img src="/images/map.png" className="w-4" alt="" />
    </div>
    <div className="w-9 h-9 rounded-full bg-[#F0F0F6] flex items-center justify-center">
      <img src="/images/send.png" className="w-4" alt="" />
    </div>
  </div>

  {/* People + Heart */}
  <div className="flex items-center justify-between mt-5">
    <p className="text-[#84829A] flex items-center gap-2 text-sm">
      <img src="/images/building.png" className="w-4" alt="" />
      24 people going
    </p>

    <img src="/images/heart.png" className="w-5 cursor-pointer" alt="favorite" />
  </div>
</div>

  {/* FLOATING CARD */}
  <div
    className="
      absolute top-[55%] right-[-25px] md:right-[-45px] bg-white rounded-2xl p-4 shadow-2xl w-[150px] md:w-[170px]
      flex items-center gap-3
    "
  >
    <img
      src="/images/rome1.png"
      className="w-12 h-12 rounded-full object-cover"
      alt="Rome"
    />

    <div>
      <p className="text-[#14183E] text-sm font-bold">Ongoing</p>

      <p className="text-[#84829A] text-xs mt-0.5">Trip to Rome</p>

      <p className="text-[#8A79DF] font-semibold text-xs mt-1">
        40% completed
      </p>

      {/* Progress bar */}
      <div className="w-full bg-[#EAEAEA] h-2 rounded-full mt-1">
        <div
          className="bg-[#8A79DF] h-2 rounded-full"
          style={{ width: "40%" }}
        ></div>
      </div>
    </div>
  </div>

</div>


      </div>
    </section>
  );
}
