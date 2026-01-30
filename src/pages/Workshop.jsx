import React from "react";
import { eventsByCategory } from "../backend/data";
import EventCard from "../components/EventCard";

const Workshops = () => {
  const workshops = eventsByCategory.workshop;

  return (
    <section className="min-h-screen bg-[#fff4de] px-6 py-16">
      
      {/* PAGE HEADER */}
      <div className="text-center mb-14">
        <h1 className="text-7xl sm:text-8xl font-extrabold">
          Workshops
        </h1>
        <p className="mt-4 text-lg opacity-70 max-w-2xl mx-auto">
          Learn from experts. Build real skills. Get hands-on experience.
        </p>
      </div>
      
      <div
        className="
          max-w-7xl mx-auto
          grid gap-8
          grid-cols-1
          sm:grid-cols-2
          lg:grid-cols-3
          place-items-center
        "
      >
        {workshops.map((event) => (
          <EventCard
            key={event.id}
            id={event.id}
            image={event.imgUrl}
            title={event.title}
            subtitle={event.tagline}
            date={event.date}
            time={event.time}
            price={event.entryPrice}
            location={event.venue}
            level="WORKSHOP"
          />
        ))}
      </div>

      {workshops.length === 0 && (
        <p className="text-center text-lg opacity-60 mt-20">
          No workshops available at the moment.
        </p>
      )}

    </section>
  );
};

export default Workshops;
