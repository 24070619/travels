import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import eventsData from "../backend/data";

const Gallery = () => {
  const marqueeRef = useRef(null);

  useLayoutEffect(() => {
    const el = marqueeRef.current;

    gsap.to(el, {
      xPercent: -50,
      duration: 20,
      repeat: -1,
      ease: "none",
    });
  }, []);

  return (
    <section className="w-full bg-[#ddf5dd] overflow-hidden py-6">
      <div className="relative">

        {/* Marquee track */}
        <div
          ref={marqueeRef}
          className="flex w-max gap-8 text-xl sm:text-2xl font-semibold tracking-wide"
        >
          {[...eventsData, ...eventsData].map((event, i) => (
            <span
              key={i}
              className="
                whitespace-nowrap
                text-[#4d251f]
                opacity-80
                hover:opacity-100
                transition
              "
            >
              • {event.country}
            </span>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Gallery;
