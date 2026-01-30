import React, { useEffect } from "react";
import eventsData from "../backend/data";
import EventCardContainer from "../components/EventCardContainer";
import { eventsByCategory } from "../backend/data";

const Events = () => {
  useEffect(() => {
    console.log(eventsData);
  }, []);
  return (
    <section className="bg-[#fff4de] p-5">
      <h1 className="text-8xl font-bold text-center my-4">Our Packages</h1>

      <EventCardContainer
        title="City Experiences"
        categories={["Nightlife", "Shopping", "Landmarks", "Food"]}
        events={eventsByCategory.city}
        bgColor="#f2e6ff"
      />
      <EventCardContainer
        title="Culture & Heritage"
        categories={["History", "Museums", "Local Life", "Traditions"]}
        events={eventsByCategory.culture}
        bgColor="#fff1cc"
      />
      <EventCardContainer
        title="Romantic Getaways"
        categories={["Honeymoon", "Couples", "Luxury", "Sunsets"]}
        events={eventsByCategory.romantic}
        bgColor="#ffe0ec"
      />
      <EventCardContainer
        title="Beach & Island Escapes"
        categories={["Beaches", "Islands", "Resorts", "Snorkeling"]}
        events={eventsByCategory.beach}
        bgColor="#cceeff"
      />
    </section>
  );
};

export default Events;
