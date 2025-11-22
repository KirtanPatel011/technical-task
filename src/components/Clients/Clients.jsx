import React from "react";

export default function Clients() {
  const logos = [
    { src: "/images/axon.png", alt: "Axon Airlines" },
    { src: "/images/jetstar.png", alt: "Jetstar" },
    { src: "/images/expedia.png", alt: "Expedia" }, // removed highlight
    { src: "/images/qantas.png", alt: "Qantas" },
    { src: "/images/alitalia.png", alt: "Alitalia" }
  ];

  return (
    <section className="w-full py-16 px-6 md:px-12 lg:px-20">
      <div
        className="
        flex flex-wrap items-center justify-center
        gap-10 md:gap-16
      "
      >
        {logos.map((logo, i) => (
          <div
            key={i}
            className="
              flex items-center justify-center
              transition-transform duration-300
              hover:scale-110
            "
          >
            <img
              src={logo.src}
              alt={logo.alt}
              className="
                w-25 md:w-32 lg:w-30 object-contain 
                opacity-90 hover:opacity-100 transition
              "
            />
          </div>
        ))}
      </div>
    </section>
  );
}
