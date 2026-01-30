import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { motion } from "framer-motion";
import { CalendarDays, MapPin, Sparkles } from "lucide-react";

const specialDates = [
  {
    date: "2026-03-25",
    country: "Japan",
    title: "Cherry Blossom Festival 🌸",
    note: "Best time to visit Tokyo & Kyoto",
    type: "festival",
  },
  {
    date: "2026-11-10",
    country: "India",
    title: "Diwali Festival 🪔",
    note: "Cultural peak season",
    type: "festival",
  },
  {
    date: "2026-12-20",
    country: "Switzerland",
    title: "Winter Snow Season ❄️",
    note: "Best for Alps & skiing",
    type: "best",
  },
  {
    date: "2026-04-15",
    country: "France",
    title: "Spring in Paris 🌷",
    note: "Perfect weather & fewer crowds",
    type: "best",
  },
];

const Calendar = () => {
  const containerRef = useRef(null);

  useLayoutEffect(() => {
    gsap.from(".calendar-card", {
      y: 60,
      opacity: 0,
      duration: 0.8,
      ease: "power3.out",
      stagger: 0.15,
    });
  }, []);

  return (
    <section
      ref={containerRef}
      className="min-h-screen bg-[#fff4de] px-6 py-16"
    >
      <motion.div
        className="max-w-4xl mx-auto mb-14 text-center"
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h1 className="text-6xl font-extrabold flex justify-center gap-3">
          <CalendarDays size={42} />
          Travel Calendar
        </h1>
        <p className="mt-4 text-lg opacity-70">
          Discover festivals & the best time to visit destinations
        </p>
      </motion.div>

      <div className="max-w-6xl mx-auto grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {specialDates.map((item, i) => (
          <motion.div
            key={i}
            className={`
              calendar-card
              bg-white rounded-3xl p-6 shadow-lg
              border-l-8
              ${
                item.type === "festival"
                  ? "border-yellow-400"
                  : "border-emerald-400"
              }
            `}
            whileHover={{ scale: 1.04, y: -6 }}
            transition={{ type: "spring", stiffness: 300 }}
          >

            <div className="text-sm font-semibold text-gray-500 mb-2">
              📅 {item.date}
            </div>

            {/* TITLE */}
            <h3 className="text-2xl font-bold mb-2">
              {item.title}
            </h3>

            {/* COUNTRY */}
            <div className="flex items-center gap-2 text-sm text-gray-700 mb-3">
              <MapPin size={14} />
              {item.country}
            </div>

            {/* NOTE */}
            <p className="text-gray-600 text-sm leading-relaxed">
              {item.note}
            </p>

            {/* TAG */}
            <div className="mt-4 inline-flex items-center gap-2 text-xs font-semibold px-4 py-2 rounded-full bg-[#fff4de]">
              <Sparkles size={14} />
              {item.type === "festival"
                ? "Special Festival"
                : "Best Time to Visit"}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Calendar;