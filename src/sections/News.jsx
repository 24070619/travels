import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import NewsCard from "../components/NewsCard";
import FeaturedCard from "../components/FeaturedCard";
import newsimage from '../assets/images/image.png'

gsap.registerPlugin(ScrollTrigger);

const NewsSection = () => {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".news-animate", {
        y: 60,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="bg-[#fff5e1] px-8 md:px-20 py-20"
    >
      <div className="top flex w-full justify-center">

        <img src={newsimage} alt="" />
      </div>
      <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-10">
        {/* LEFT FEATURE */}
        <div className="md:col-span-2 news-animate">
          <FeaturedCard />
        </div>
{/* RIGHT NEWS LIST */}
        <div className="flex flex-col gap-6">
          <NewsCard
  type="announcement"
  location="Maldives"
  title="Luxury Maldives Escape – Limited Slots"
  desc="Overwater villa packages are almost full for November. Only 3 rooms left at current pricing."
/>

<NewsCard
  type="highlight"
  location="Japan"
  title="Best Time to Visit Japan is Approaching"
  desc="Cherry blossom season bookings are now open for March–April. Early bookings get priority hotels."
/>


        </div>
      </div>
    </section>
  );
};

export default NewsSection;
