import React, { useRef } from "react";
import gsap from "gsap";
import { Plane } from "lucide-react";

const AnimatedMap = ({ mapSrc, locationName }) => {
  const planeRef = useRef(null);

  const handleEnter = () => {
    gsap.fromTo(
      planeRef.current,
      {
        x: -40,
        y: 120,
        opacity: 0,
        rotate: -20,
        scale: 0.6,
      },
      {
        x: 220,
        y: 40,
        opacity: 1,
        rotate: 10,
        scale: 1,
        duration: 1.2,
        ease: "power3.out",
      }
    );
  };

  const handleLeave = () => {
    gsap.to(planeRef.current, {
      opacity: 0,
      duration: 0.3,
    });
  };

  return (
    <div
      className="relative w-full h-[320px] rounded-2xl overflow-hidden shadow"
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
    >
      {/* MAP */}
      <iframe
        src={mapSrc}
        width="100%"
        height="100%"
        loading="lazy"
        allowFullScreen
        className="border-0"
        title="Destination Map"
      />

      {/* PLANE OVERLAY */}
      <div
        ref={planeRef}
        className="absolute left-6 bottom-6 opacity-0 pointer-events-none"
      >
        <Plane size={36} className="text-black rotate-45" />
      </div>

      {/* LABEL */}
      <div className="absolute bottom-4 right-4 bg-white/90 px-4 py-2 rounded-full text-sm font-semibold shadow">
        📍 {locationName}
      </div>
    </div>
  );
};

export default AnimatedMap;
