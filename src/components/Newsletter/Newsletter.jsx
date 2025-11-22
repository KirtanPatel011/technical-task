import React, { useState } from "react";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubscribe = async () => {
    if (!email) {
      setSuccess("Please enter a valid email.");
      return;
    }

    try {
      const response = await fetch("http://localhost:4000/subscribers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      if (response.ok) {
        setSuccess("🎉 Successfully subscribed!");
        setEmail("");
      } else {
        setSuccess("Something went wrong. Try again.");
      }
    } catch (error) {
      console.error("Error:", error);
      setSuccess("Server error. Try again.");
    }
  };

  return (
    <section className="w-full px-6 md:px-12 lg:px-20 pb-20 flex justify-center">
      <div
        className="
          w-full max-w-6xl bg-[#f5f3ff] rounded-3xl rounded-tl-[100px]
          py-14 px-6 md:px-16 relative overflow-visible
        "
      >
        {/* Background Decorative Circles */}
        <img 
          src="/images/left-pattern.png"
          alt=""
          className="absolute left-0 bottom-0 opacity-40 w-64 pointer-events-none"
        />
        <img 
          src="/images/right-pattern.png"
          alt=""
          className="absolute right-0 top-0 opacity-40 w-64 pointer-events-none"
        />

        {/* Title */}
        <h2 className="text-center text-[#5E6282] text-xl md:text-2xl font-semibold leading-relaxed">
          Subscribe to get information, latest news and other <br />
          interesting offers about Jadoo
        </h2>

        {/* Form */}
        <div className="mt-10 flex flex-col md:flex-row justify-center gap-4">
          
          {/* Input Box */}
          <div
            className="
              flex items-center bg-white px-4 md:px-6 py-3 md:py-4 
              rounded-xl shadow-md w-full md:w-[380px]
            "
          >
            <img src="/images/mail.png" alt="" className="w-5 h-5 mr-3" />
            <input
              type="email"
              placeholder="Your email"
              className="outline-none w-full text-[#5E6282]"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          {/* Subscribe Button */}
          <button
            onClick={handleSubscribe}
            className="
              bg-linear-to-r from-[#ff7661] to-[#ff9a63] 
              text-white font-semibold px-8 py-3 rounded-xl 
              shadow-lg hover:opacity-90 transition-all
            "
          >
            Subscribe
          </button>
        </div>

        {/* Success Message */}
        {success && (
          <p className="text-center mt-4 text-green-600 font-medium">
            {success}
          </p>
        )}

        {/* Send Icon - Fully visible */}
        <div className="absolute -top-8 right-6 z-20">
          <div className="bg-linear-to-t from-[#5E3BE1] to-[#747DEF] w-16 h-16 rounded-full flex items-center justify-center shadow-xl">
            <img src="/images/send1.png" alt="" className="w-7 h-7" />
          </div>
        </div>
      </div>
    </section>
  );
}
