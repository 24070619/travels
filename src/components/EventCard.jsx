import React from "react";
import { useNavigate } from "react-router-dom";
import { MapPin, Star, Clock } from "lucide-react";

const EventCard = ({
  id,
  imgUrl,
  destination,
  tagline,
  duration,
  price,
  country,
  category,
  highlights = [],
  rating = 4.6,
}) => {
  const navigate = useNavigate();
  console.log(imgUrl);
  

  return (
    <div
      onClick={() => navigate(`/event/${id}`)}
      className="
        shrink-0 cursor-pointer bg-white rounded-3xl overflow-hidden
        shadow-lg w-[260px] sm:w-[300px] md:w-[340px]
        hover:scale-[1.03] transition-transform
      "
    >
      <div className="relative h-[200px] sm:h-[230px] md:h-[260px]">
        <img
          src={imgUrl}
          alt={destination}
          className="h-full w-full object-cover"
        />

        <div className="absolute top-3 right-3 bg-white/90 px-3 py-1 rounded-full flex items-center gap-1 text-sm font-semibold">
          <Star size={14} className="text-yellow-400 fill-yellow-400" />
          {rating}
        </div>
      </div>
      <div className="p-4 sm:p-5">
        <h2 className="text-lg sm:text-xl font-bold">
          {destination}
        </h2>

        <p className="text-sm sm:text-base text-gray-600 mt-1">
          {tagline}
        </p>

        <div className="flex flex-wrap gap-3 mt-3 text-xs sm:text-sm text-gray-700">
          <span className="flex items-center gap-1 bg-gray-100 px-3 py-1 rounded-full">
            <MapPin size={14} />
            {country}
          </span>

          <span className="flex items-center gap-1 bg-gray-100 px-3 py-1 rounded-full">
            <Clock size={14} />
            {duration}
          </span>
        </div>

        {/* TAGS (from category + highlights) */}
        <div className="flex flex-wrap gap-2 mt-3">
          <span className="text-xs px-3 py-1 rounded-full bg-yellow-100 text-yellow-800 capitalize">
            {category}
          </span>

          {highlights.slice(0, 2).map((tag, i) => (
            <span
              key={i}
              className="text-xs px-3 py-1 rounded-full bg-yellow-100 text-yellow-800"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* PRICE */}
        <div className="mt-5 flex items-end justify-between">
          <div>
            <p className="text-xs text-gray-500">Starting from</p>
            <p className="text-lg sm:text-xl font-extrabold">
              ₹{price.toLocaleString()}
            </p>
          </div>

          <span className="text-sm font-semibold text-yellow-600">
            View Package →
          </span>
        </div>
      </div>
    </div>
  );
};

export default EventCard;
