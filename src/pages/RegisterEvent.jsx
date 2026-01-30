import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import eventsData from "../backend/data";

const RegisterEvent = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const trip = eventsData.find(e => e.id === id);
  if (!trip) return <p className="p-10">Package not found</p>;

  /* ================= STATE ================= */

  const [customer, setCustomer] = useState({
    name: "",
    email: "",
    phone: "",
  });

  const [travel, setTravel] = useState({
    travellers: 1,
    startDate: "",
    roomType: "Standard",
    notes: "",
  });

  /* ================= SUBMIT ================= */

  const handleSubmit = (e) => {
    e.preventDefault();

    const stored =
      JSON.parse(localStorage.getItem("travelBookings")) || {};

    const newBooking = {
      customer,
      travel,
      bookedAt: new Date().toISOString(),
    };

    stored[id] = stored[id]
      ? [...stored[id], newBooking]
      : [newBooking];

    localStorage.setItem(
      "travelBookings",
      JSON.stringify(stored)
    );

    // Redirect back to package details
    navigate(`/event/${id}`);
  };

  return (
    <section className="min-h-screen bg-[#fff4de] p-6 sm:p-10 flex justify-center">
      <div className="w-full max-w-2xl">

        <div className="bg-[#ffd6cc] rounded-[2.5rem] p-6 sm:p-10 shadow-lg">

          {/* TITLE */}
          <h1 className="text-4xl sm:text-5xl font-extrabold mb-2">
            Book Your Trip
          </h1>
          <p className="text-lg mb-8 opacity-80">
            {trip.destination} · {trip.country}
          </p>

          <form onSubmit={handleSubmit} className="space-y-8">

            {/* CUSTOMER DETAILS */}
            <div>
              <h2 className="text-2xl font-extrabold mb-4">
                Traveller Details
              </h2>

              <div className="space-y-4">
                <input
                  required
                  placeholder="Full Name"
                  className="input-themed"
                  onChange={(e) =>
                    setCustomer({ ...customer, name: e.target.value })
                  }
                />

                <input
                  required
                  type="email"
                  placeholder="Email Address"
                  className="input-themed"
                  onChange={(e) =>
                    setCustomer({ ...customer, email: e.target.value })
                  }
                />

                <input
                  required
                  placeholder="Phone Number"
                  className="input-themed"
                  onChange={(e) =>
                    setCustomer({ ...customer, phone: e.target.value })
                  }
                />
              </div>
            </div>

            {/* TRAVEL DETAILS */}
            <div>
              <h2 className="text-2xl font-extrabold mb-4">
                Travel Preferences
              </h2>

              <div className="space-y-4">
                <input
                  type="number"
                  min="1"
                  placeholder="Number of Travellers"
                  className="input-themed"
                  value={travel.travellers}
                  onChange={(e) =>
                    setTravel({ ...travel, travellers: e.target.value })
                  }
                />

                <input
                  required
                  type="date"
                  className="input-themed"
                  onChange={(e) =>
                    setTravel({ ...travel, startDate: e.target.value })
                  }
                />

                <select
                  className="input-themed"
                  value={travel.roomType}
                  onChange={(e) =>
                    setTravel({ ...travel, roomType: e.target.value })
                  }
                >
                  <option>Standard</option>
                  <option>Deluxe</option>
                  <option>Luxury</option>
                </select>

                <textarea
                  rows="3"
                  placeholder="Special requests (optional)"
                  className="input-themed resize-none"
                  onChange={(e) =>
                    setTravel({ ...travel, notes: e.target.value })
                  }
                />
              </div>
            </div>

            {/* CTA */}
            <button
              type="submit"
              className="
                bg-black text-white
                px-10 py-4 rounded-full
                text-lg font-semibold
                hover:scale-105 transition
              "
            >
              Confirm Booking
            </button>

          </form>
        </div>
      </div>
    </section>
  );
};

export default RegisterEvent;
