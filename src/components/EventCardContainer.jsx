import React, { useRef, useState } from "react";
import frame from "../assets/images/frame.svg";
import EventCard from "./EventCard";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";

const EventCardContainer = ({
  title,
  categories = [],
  image,
  events = [],
  bgColor = "#fdccc5",
}) => {
  const scrollRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const CARD_WIDTH = 320;

  const scrollLeft = () => {
    scrollRef.current.scrollBy({ left: -CARD_WIDTH, behavior: "smooth" });
  };

  const scrollRight = () => {
    scrollRef.current.scrollBy({ left: CARD_WIDTH, behavior: "smooth" });
  };

  const handleScroll = () => {
    const scrollLeft = scrollRef.current.scrollLeft;
    const index = Math.round(scrollLeft / CARD_WIDTH);
    setActiveIndex(index);
  };

  return (
    <motion.div
      className="card-container bg-[#f6816f] w-full rounded-2xl relative overflow-hidden p-3 flex items-center mt-10"
      initial={{ opacity: 0, y: 80 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      viewport={{ once: true, amount: 0.3 }}
    >
      <img
        src={frame}
        alt=""
        className="absolute top-0 w-full h-full object-cover"
      />

      <div
        className="flex w-full z-10 relative p-5 flex-col gap-5 sm:flex-row sm:h-full rounded-xl"
        style={{ backgroundColor: bgColor }}
      >
        <motion.div
          className="left"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="heading uppercase text-5xl font-extrabold">
            {title}
          </div>

          <div className="cat flex gap-4 mt-2 flex-wrap">
            {categories.map((cat, i) => (
              <span
                key={i}
                className="
                  px-5 py-1 text-xs
                  bg-[#f6816f] rounded-full
                  hover:bg-[#4d251f] hover:text-white
                  cursor-pointer transition
                "
              >
                {cat}
              </span>
            ))}
          </div>

          {image && (
            <img src={image} alt="" className="h-70 mt-9 hidden sm:block" />
          )}
        </motion.div>

        <div className="relative w-full overflow-hidden">
          <button
            onClick={scrollLeft}
            className="absolute left-2 top-1/2 -translate-y-1/2 z-30 bg-yellow-300 p-3 rounded-full shadow hidden sm:flex"
          >
            <ChevronLeft size={22} />
          </button>

          <button
            onClick={scrollRight}
            className="absolute right-2 top-1/2 -translate-y-1/2 z-30 bg-yellow-300 p-3 rounded-full shadow hidden sm:flex"
          >
            <ChevronRight size={22} />
          </button>

          <motion.div
            ref={scrollRef}
            onScroll={handleScroll}
            className="overflow-x-auto no-scrollbar scroll-smooth px-12"
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            <div className="flex gap-6 w-max py-4">
              {events.map((e) => (
                <EventCard
                  key={e.id}
                  id={e.id}
                  imgUrl={e.imgUrl}
                  destination={e.destination}
                  tagline={e.tagline}
                  duration={e.duration}
                  price={e.price}
                  country={e.country}
                  category={e.category}
                  highlights={e.highlights}
                />
              ))}
            </div>
          </motion.div>

          <motion.div
            className="flex justify-center gap-2 mt-4"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            viewport={{ once: true }}
          >
            {events.map((_, i) => (
              <span
                key={i}
                className={`w-2.5 h-2.5 rounded-full ${
                  i === activeIndex ? "bg-black" : "bg-black/30"
                }`}
              />
            ))}
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

export default EventCardContainer;
