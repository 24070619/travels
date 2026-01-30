import React from "react";

const TeamCategoryCard = ({ title, color }) => {
  return (
    <div
      className={`
        ${color}
        rounded-3xl p-6 flex items-center justify-between
        border-2 border-transparent hover:border-black
        transition-all duration-200
      `}
    >
      <h3 className="text-2xl font-extrabold">{title}</h3>

      <button className="bg-black text-white px-5 py-2 rounded-full text-sm">
        All Offers
      </button>
    </div>
  );
};

export default TeamCategoryCard;
