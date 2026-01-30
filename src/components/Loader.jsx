import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { Plane } from "lucide-react";

const Loader = ({ onComplete }) => {
  const loaderRef = useRef(null);
  const planeRef = useRef(null);
  const dotsRef = useRef([]);

  useLayoutEffect(() => {
    const tl = gsap.timeline({
      onComplete: () => {
        gsap.to(loaderRef.current, {
          y: "-100%",
          duration: 0.6,
          ease: "power4.inOut",
          onComplete,
        });
      },
    });

    // Plane movement
    tl.fromTo(
      planeRef.current,
      { x: -120, opacity: 0 },
      { x: 220, opacity: 1, duration: 1.4, ease: "power2.inOut" }
    );

    // Route dots
    tl.from(
      dotsRef.current,
      {
        opacity: 0,
        scale: 0,
        stagger: 0.15,
        duration: 0.4,
      },
      0.2
    );

    // Small pause so it feels intentional
    tl.to({}, { duration: 0.4 });

  }, [onComplete]);

  return (
    <div
      ref={loaderRef}
      className="
        fixed inset-0 z-[9999]
        bg-[#fff4de]
        flex flex-col items-center justify-center
      "
    >
      {/* ROUTE */}
      <div className="relative w-[300px] h-[80px] flex items-center">
        {[...Array(5)].map((_, i) => (
          <span
            key={i}
            ref={(el) => (dotsRef.current[i] = el)}
            className="
              w-2 h-2 mx-2 rounded-full
              bg-yellow-400
            "
          />
        ))}

        {/* PLANE */}
        <div
          ref={planeRef}
          className="absolute left-0 -top-6"
        >
          <Plane size={40} className="text-black rotate-45" />
        </div>
      </div>

      {/* TEXT */}
      <p className="mt-10 text-xl font-bold tracking-wide">
        Preparing your journey…
      </p>
    </div>
  );
};

export default Loader;
