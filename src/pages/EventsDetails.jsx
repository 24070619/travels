import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import eventsData from "../backend/data";
import WeatherCard from "../components/WeatherCard";
import Button from "../components/Button";
import AnimatedMap from "../components/AnimatedMap";

const EventDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const trip = eventsData.find(e => e.id === id);
  if (!trip) return <p className="p-10">Package not found</p>;

  const mapSrc = trip.location
    ? `https://www.google.com/maps?q=${trip.location.lat},${trip.location.lng}&z=12&output=embed`
    : null;

  return (
    <section className="min-h-screen bg-[#f6f6f6] p-6 sm:p-10">
      <div className="max-w-5xl mx-auto">

        <img
          src={trip.imgUrl}
          alt={trip.destination}
          className="w-full h-[360px] object-cover rounded-3xl"
        />

        <h1 className="text-4xl sm:text-5xl font-bold mt-8">
          {trip.destination}
        </h1>
        <p className="text-gray-600 mt-2 text-lg">
          {trip.tagline}
        </p>

        <div className="flex flex-wrap gap-3 mt-6 text-sm">
          <Meta>🌍 {trip.country}</Meta>
          <Meta>⏳ {trip.duration}</Meta>
          <Meta>📅 Best Time: {trip.bestTime}</Meta>
          <Meta>💰 ₹{trip.price.toLocaleString()}</Meta>
        </div>

        {/* MAP */}
        {mapSrc && (
  <Section title="Location on Map">
    <AnimatedMap
      mapSrc={mapSrc}
      locationName={trip.location.name}
    />
  </Section>
        )}

        {/* WEATHER */}
<Section title="Weather & Best Time to Visit">
  <WeatherCard country={trip.country} />
</Section>


        {/* HIGHLIGHTS */}
        {trip.highlights?.length > 0 && (
          <Section title="Trip Highlights">
            <ul className="grid sm:grid-cols-2 gap-3 text-gray-700">
              {trip.highlights.map((item, i) => (
                <li
                  key={i}
                  className="bg-white px-4 py-3 rounded-xl shadow-sm"
                >
                  ✨ {item}
                </li>
              ))}
            </ul>
          </Section>
        )}

        {/* POLICIES */}
        {trip.policies?.length > 0 && (
          <Section title="Policies & Guidelines">
            <ul className="list-disc list-inside space-y-2 text-gray-700">
              {trip.policies.map((policy, i) => (
                <li key={i}>{policy}</li>
              ))}
            </ul>
          </Section>
        )}

        {/* CTA */}
        <div className="mt-14 flex justify-end">
          <Button  onClick={() => navigate(`/register/${id}`)}/>
        </div>

      </div>
    </section>
  );
};

export default EventDetails;

/* ================= HELPERS ================= */

const Meta = ({ children }) => (
  <span className="bg-white px-4 py-2 rounded-full shadow-sm">
    {children}
  </span>
);

const Section = ({ title, children }) => (
  <div className="mt-12">
    <h2 className="text-3xl font-bold mb-4">{title}</h2>
    {children}
  </div>
);
