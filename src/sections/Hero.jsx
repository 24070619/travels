import React from "react";
import Bg from "../components/Bg";
import HeroMarquee from "../components/HeroMarquee";
import { useNavigate } from "react-router-dom";
const Hero = () => {
  const navigate = useNavigate()
  return (
    <>
      <Bg color={"#630f33"}/>

      <section className="relative flex items-center justify-center h-screen p-1 py-30 sm:py-0 flex-col sm:flex-row overflow-hidden">
        {/* LEFT */}
        <div className=" text-center flex flex-col gap-5 justify-center items-center">
          <h1 className="text-4xl md:text-3xl
           sm:text-5xl text-white font-bold uppercase leading-tight">
            EXPLOREX TOURS and TRAVELS <br />
            Where Ideas Turn Into <br /> Eploration
          </h1>

          <p className="text-white/90 text-2xl">
            Travel with EXPLOREX to LIVE
            <br />
            we design moments that don’t just happen — they leave a mark.
          </p>

          <button className="bg-yellow-300 text-black px-8 py-3 rounded-full font-semibold" onClick={() => {navigate('/events')}}>
            Explore
          </button>
        </div>

        {/* RIGHT */}
        <div className="w-1/2 h-full hidden items-center justify-center sm:flex">
          <HeroMarquee />
        </div>
      </section>
    </>
  );
};

export default Hero;
