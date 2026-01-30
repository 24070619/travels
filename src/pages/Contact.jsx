import React from "react";

const Contact = () => {
  return (
    <section className="min-h-screen bg-[#fff5e1] px-6 sm:px-10 py-20">
      <div className="max-w-6xl mx-auto">

        {/* HEADER */}
        <h1 className="text-4xl sm:text-5xl font-bold text-center">
          Contact Us
        </h1>
        <p className="text-center text-gray-600 mt-2 max-w-xl mx-auto">
          Planning a trip or need help with bookings?  
          Our travel experts are here to assist you.
        </p>

        {/* CONTENT */}
        <div className="grid md:grid-cols-2 gap-12 mt-16">

          {/* LEFT – FORM */}
          <div className="bg-white rounded-3xl p-8 shadow-lg">
            <h2 className="text-2xl font-bold mb-6">
              Send us a message
            </h2>

            <form className="space-y-5">
              <Input placeholder="Full Name" />
              <Input type="email" placeholder="Email Address" />
              <Input placeholder="Destination / Trip Query" />

              <textarea
                rows={4}
                placeholder="Your message..."
                className="
                  w-full px-5 py-4
                  rounded-2xl border
                  outline-none resize-none
                  focus:ring-2 focus:ring-yellow-300
                "
              />

              <button
                type="submit"
                className="
                  w-full bg-black text-white
                  py-4 rounded-full
                  font-semibold text-lg
                  hover:scale-105 transition
                "
              >
                Send Message
              </button>
            </form>
          </div>

          {/* RIGHT – INFO */}
          <div className="space-y-8">

            <InfoCard
              title="📍 Office Address"
              desc="TravelNest Pvt. Ltd.,  
              5th Floor, Skyline Tower,  
              Mumbai, India"
            />

            <InfoCard
              title="📞 Contact Details"
              desc={
                <>
                  Phone: +91 98765 43210 <br />
                  Email: support@travelnest.com
                </>
              }
            />

            <InfoCard
              title="⏰ Working Hours"
              desc="Monday – Saturday  
              9:00 AM – 7:00 PM"
            />

            {/* MAP */}
            <div className="rounded-3xl overflow-hidden shadow">
              <iframe
                title="Office Location"
                src="https://www.google.com/maps?q=Mumbai&output=embed"
                width="100%"
                height="220"
                className="border-0"
                loading="lazy"
              />
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;

/* ================= SUB COMPONENTS ================= */

const Input = ({ type = "text", placeholder }) => (
  <input
    type={type}
    placeholder={placeholder}
    className="
      w-full px-5 py-4
      rounded-full border
      outline-none
      focus:ring-2 focus:ring-yellow-300
    "
  />
);

const InfoCard = ({ title, desc }) => (
  <div className="bg-white rounded-2xl p-6 shadow-sm">
    <h3 className="font-bold text-lg mb-2">{title}</h3>
    <p className="text-gray-600 whitespace-pre-line">
      {desc}
    </p>
  </div>
);