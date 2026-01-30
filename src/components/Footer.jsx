import React from "react";

const Footer = () => {
  return (
    <footer className="bg-[#ffeb00] rounded-[2.5rem] p-12 mx-10 my-40">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 text-black">


        <div>
          <h2 className="text-4xl font-extrabold mb-4">
            NEED HELP PLANNING?
          </h2>
          <p className="font-semibold">
            Our travel experts are ready to assist you
          </p>
          <p className="mt-2">Mon–Sat · 9:00 – 18:00 (IST)</p>

          <div className="mt-4 space-y-2 underline">
            <p>📞 +91 98765 43210</p>
            <p>✉️ support@wanderway.com</p>
            <p>View FAQs</p>
          </div>

          <h2 className="text-3xl font-extrabold mt-10 mb-3">
            STAY INSPIRED
          </h2>
          <p>
            Get travel stories, deals, and destination guides straight to your inbox.
          </p>

          <div className="mt-5 border-2 border-black flex items-center px-4 py-3">
            <input
              type="email"
              placeholder="Your Email Address"
              className="bg-transparent outline-none flex-1 placeholder-black"
            />
            <span className="text-2xl">✈️</span>
          </div>
        </div>
        <div>
          <h3 className="text-3xl font-extrabold mb-4">INDIA</h3>

          <div className="space-y-4">
            <div>
              <p className="font-semibold">WanderWay India HQ</p>
              <p className="underline">Mumbai · Delhi · Bangalore</p>
              <p className="underline">+91 98765 43210</p>
            </div>

            <div className="space-y-1 mt-4">
              <p>Domestic Tours →</p>
              <p>Honeymoon Packages →</p>
              <p>Weekend Getaways →</p>
            </div>

            <button className="mt-6 bg-black text-white px-6 py-3 rounded-full">
              Explore India
            </button>
          </div>
        </div>

        <div>
          <h3 className="text-3xl font-extrabold mb-4">INTERNATIONAL</h3>

          <div className="space-y-4">
            <div>
              <p className="font-semibold">Global Travel Desk</p>
              <p className="underline">Europe · Asia · Americas</p>
              <p className="underline">global@wanderway.com</p>
            </div>

            <div className="space-y-1 mt-4">
              <p>Europe Tours →</p>
              <p>Island Escapes →</p>
              <p>Luxury Experiences →</p>
              <p>Adventure Trips →</p>
            </div>

            <button className="mt-6 bg-black text-white px-6 py-3 rounded-full">
              Explore the World
            </button>
          </div>
        </div>


        <div>
          <h3 className="text-3xl font-extrabold mb-4">COMPANY</h3>

          <div className="space-y-3">
            <p>About Us →</p>
            <p>Why Choose Us →</p>
            <p>Traveler Reviews →</p>
            <p>Travel Blog →</p>
            <p>Careers →</p>
            <p>Privacy Policy →</p>
          </div>

          <p className="mt-8 text-sm opacity-80">
            © {new Date().getFullYear()} ExploreX Travels.  
            Crafted for explorers 🌍
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
