import React from "react";

const TeamMemberCard = ({ name, role, title, image, highlight }) => {
  return (
    <div
      className={`
        rounded-3xl p-5 text-center bg-white shadow-lg transition-all duration-200 hover:-translate-y-5
        ${highlight ? "border-4 border-black scale-105" : ""}
      `}
    >
      <img
        src={image}
        alt={name}
        className="h-40 w-40 mx-auto object-contain"
      />

      <h3 className="mt-4 text-xl font-extrabold">{name}</h3>
      <p className="text-gray-600">{role}</p>

      {title && (
        <span className="inline-block mt-2 px-4 py-1 text-sm bg-black text-white rounded-full">
          {title}
        </span>
      )}
    </div>
  );
};

export default TeamMemberCard;
