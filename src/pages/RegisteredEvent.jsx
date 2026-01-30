import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import eventsData from "../backend/data";

const MyEvents = () => {
  const [bookedPackages, setBookedPackages] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const stored =
      JSON.parse(localStorage.getItem("travelBookings")) || {};

    const packageList = Object.keys(stored)
      .map((packageId) => {
        const trip = eventsData.find((e) => e.id === packageId);
        if (!trip) return null;

        return {
          ...trip,
          bookings: stored[packageId],
        };
      })
      .filter(Boolean);

    setBookedPackages(packageList);
  }, []);

  /* ================= EMPTY STATE ================= */

  if (bookedPackages.length === 0) {
    return (
      <section className="min-h-screen bg-[#fff4de] flex flex-col items-center justify-center text-center px-6">
        <h1 className="text-6xl font-extrabold mb-4">
          No Trips Booked Yet
        </h1>
        <p className="text-lg opacity-70 mb-8 max-w-xl">
          You haven’t booked any travel packages yet.  
          Start exploring destinations and plan your next journey.
        </p>
        <button
          onClick={() => navigate("/events")}
          className="bg-black text-white px-8 py-4 rounded-full font-semibold hover:scale-105 transition"
        >
          Explore Packages
        </button>
      </section>
    );
  }

  /* ================= MAIN VIEW ================= */

  return (
    <section className="min-h-screen bg-[#fff4de] px-6 py-16">

      {/* HEADER */}
      <div className="text-center mb-16">
        <h1 className="text-7xl sm:text-8xl font-extrabold">
          My Booked Trips
        </h1>
        <p className="mt-4 text-lg opacity-70 max-w-2xl mx-auto">
          Review your bookings, travel details, and upcoming adventures
        </p>
      </div>

      {/* PACKAGES LIST */}
      <div className="max-w-6xl mx-auto space-y-12">
        {bookedPackages.map((trip) => (
          <div
            key={trip.id}
            className="bg-white rounded-3xl p-6 sm:p-8 shadow-lg"
          >
            {/* PACKAGE INFO */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
              <div>
                <h2 className="text-3xl font-bold">
                  {trip.destination}
                </h2>
                <p className="opacity-70 mt-1">
                  {trip.tagline}
                </p>

                <div className="mt-4 text-sm space-y-1">
                  <p>🌍 {trip.country}</p>
                  <p>⏳ {trip.duration}</p>
                  <p>📅 Best Time: {trip.bestTime}</p>
                  <p>💰 ₹{trip.price.toLocaleString()}</p>
                </div>
              </div>

              <button
                onClick={() => navigate(`/event/${trip.id}`)}
                className="self-start bg-black text-white px-6 py-3 rounded-full font-semibold hover:scale-105 transition"
              >
                View Package
              </button>
            </div>

            {/* BOOKINGS */}
            <div className="mt-10 space-y-6">
              {trip.bookings.map((booking, index) => (
                <div
                  key={index}
                  className="bg-[#fff4de] rounded-2xl p-6"
                >
                  <h3 className="font-bold text-lg mb-3">
                    Booking #{index + 1}
                  </h3>

                  {/* CUSTOMER */}
                  <div className="text-sm space-y-1">
                    <p>
                      👤 <strong>Traveller:</strong>{" "}
                      {booking.customer.name}
                    </p>
                    <p>📧 {booking.customer.email}</p>
                    <p>📞 {booking.customer.phone}</p>
                  </div>

                  {/* TRAVEL DETAILS */}
                  <div className="mt-4 text-sm space-y-1">
                    <p>
                      👥 Travellers: {booking.travel.travellers}
                    </p>
                    <p>
                      🛏 Room Type: {booking.travel.roomType}
                    </p>
                    <p>
                      📆 Start Date: {booking.travel.startDate}
                    </p>

                    {booking.travel.notes && (
                      <p className="opacity-70">
                        📝 Notes: {booking.travel.notes}
                      </p>
                    )}
                  </div>

                  <p className="mt-3 text-xs opacity-60">
                    Booked on{" "}
                    {new Date(booking.bookedAt).toLocaleString()}
                  </p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default MyEvents;
