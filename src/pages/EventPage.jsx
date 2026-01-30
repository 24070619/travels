import React, { useLayoutEffect, useRef, useState, useMemo } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Search } from "lucide-react";
import eventsData from "../backend/data";
import EventCard from "../components/EventCard";

gsap.registerPlugin(ScrollTrigger);

const EventsPage = () => {
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");

  /* ---------------- FILTER LOGIC ---------------- */
  const filteredTrips = useMemo(() => {
    return eventsData.filter((trip) => {
      const matchesSearch =
        trip.destination.toLowerCase().includes(search.toLowerCase()) ||
        trip.country.toLowerCase().includes(search.toLowerCase());

      const matchesCategory =
        category === "all" || trip.category === category;

      return matchesSearch && matchesCategory;
    });
  }, [search, category]);

  /* ---------------- GSAP ---------------- */
  useLayoutEffect(() => {
    if (!filteredTrips.length) return;

    const ctx = gsap.context(() => {
      gsap.from(cardsRef.current, {
        y: 40,
        opacity: 0,
        scale: 0.95,
        duration: 0.6,
        ease: "power3.out",
        stagger: 0.1,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [filteredTrips]);

  return (
    <section
      ref={sectionRef}
      className="min-h-screen bg-[#fff4de] px-6 py-12"
    >
      {/* HEADING */}
      <div className="text-center mb-12">
        <h1 className="text-6xl sm:text-7xl font-extrabold">
          Travel Packages
        </h1>
        <p className="mt-4 text-lg opacity-70">
          Discover destinations crafted for unforgettable journeys
        </p>
      </div>

      {/* SEARCH & FILTER BAR */}
      <div className="max-w-4xl mx-auto mb-14 flex flex-col sm:flex-row gap-4">
        {/* SEARCH */}
        <div className="relative flex-1">
          <Search
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 opacity-60"
          />
          <input
            type="text"
            placeholder="Search by country or destination…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="
              w-full pl-11 pr-4 py-3 rounded-full
              border border-black/10
              focus:outline-none focus:ring-2 focus:ring-yellow-400
            "
          />
        </div>

        {/* CATEGORY FILTER */}
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="
            px-6 py-3 rounded-full
            border border-black/10
            font-semibold
            focus:outline-none focus:ring-2 focus:ring-yellow-400
          "
        >
          <option value="all">All Categories</option>
          <option value="beach">Beach</option>
          <option value="romantic">Romantic</option>
          <option value="city">City</option>
          <option value="culture">Culture</option>
          <option value="adventure">Adventure</option>
          <option value="nature">Nature</option>
        </select>
      </div>

      {/* EMPTY STATE */}
      {filteredTrips.length === 0 && (
        <div className="text-center mt-20">
          <h2 className="text-3xl font-bold mb-2">
            No packages found 🌍
          </h2>
          <p className="opacity-70">
            Try a different country, destination, or category
          </p>
        </div>
      )}

      {/* PACKAGES GRID */}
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
        {filteredTrips.map((trip, index) => (
          <div
            key={trip.id}
            ref={(el) => (cardsRef.current[index] = el)}
          >
            <EventCard
              id={trip.id}
              imgUrl={trip.imgUrl}
              destination={trip.destination}
              tagline={trip.tagline}
              duration={trip.duration}
              price={trip.price}
              location={trip.country}
              tags={trip.highlights}
            />
          </div>
        ))}
      </div>
    </section>
  );
};

export default EventsPage;
