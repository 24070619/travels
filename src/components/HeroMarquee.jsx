import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import FrameImage from "./FrameImage";

import japan from "../assets/country/japan.png";
import india from "../assets/country/india.png";
import china from "../assets/country/china.png";
import singapore from "../assets/country/singapore.png";
import srilanka from "../assets/country/srilanka.png";

import france from "../assets/country/france.png";
import germany from "../assets/country/germany.png";
import italy from "../assets/country/italy.png";
import spain from "../assets/country/spain.png";
import switzerland from "../assets/country/switzerland.png";
import russia from "../assets/country/russia.png";

import usa from "../assets/country/america.png";
import canada from "../assets/country/canada.png";
import australia from "../assets/country/australia.png";
import dubai from "../assets/country/dubai.png";
import maldives from "../assets/country/maldives.png";
import afghanistan from "../assets/country/afganistan.png";

const images = [
// afghanistan , america , australia , canada , china , dubai , france , germany , india , italy , japan , maldives , russia , singapore , spain , srilanka , switzerland , usa
japan , india , china , singapore , srilanka , france , germany , italy ,spain , switzerland , russia , usa , canada , australia , dubai , maldives , afghanistan
];

const HeroMarquee = () => {
  const col1 = useRef(null);
  const col2 = useRef(null);

  useLayoutEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(min-width: 768px)", () => {
      // Column 1: UP
      gsap.fromTo(
        col1.current,
        { yPercent: 0 },
        {
          yPercent: -50,
          duration: 30,
          repeat: -1,
          ease: "none",
        }
      );

      gsap.fromTo(
        col2.current,
        { yPercent: -50 },
        {
          yPercent: 0,
          duration: 30,
          repeat: -1,
          ease: "none",
        }
      );
    });

    mm.add("(max-width: 767px)", () => {
      gsap.fromTo(
        col1.current,
        { xPercent: 0 },
        {
          xPercent: 50,
          duration: 14,
          repeat: -1,
          ease: "none",
        }
      );

      gsap.fromTo(
        col2.current,
        { xPercent: -50 },
        {
          xPercent: 0,
          duration: 14,
          repeat: -1,
          ease: "none",
        }
      );
    });

    return () => mm.revert();
  }, []);

  return (
    <section className="w-full flex justify-center">
      <div
        className="
          relative w-full md:w-[80%]
          h-[420px] sm:h-[500px] md:h-[600px]
          overflow-hidden
          flex md:flex-row flex-col
          gap-8
        "
      >

        <div className="flex-1 overflow-hidden">
          <div
            ref={col1}
            className="flex md:flex-col flex-row gap-6 will-change-transform"
          >
            {[...images, ...images].map((src, i) => (
              <FrameImage key={`col1-${i}`} src={src} />
            ))}
          </div>
        </div>

        <div className="flex-1 overflow-hidden">
          <div
            ref={col2}
            className="flex md:flex-col flex-row gap-6 will-change-transform"
          >
            {[...images, ...images].map((src, i) => (
              <FrameImage key={`col2-${i}`} src={src} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroMarquee;
