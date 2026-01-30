import React from "react";
import teamData from "../backend/team";
import TeamCategoryCard from "../components/OurTeamCard";

const OurTeam = () => {
  return (
    <section className="bg-[#fff4de] p-6 md:p-10 min-h-screen">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* LEFT HERO */}
        <div className="relative rounded-3xl overflow-hidden h-[520px]">
          <img
            src={teamData.hero.image}
            alt="Team Hero"
            className="absolute inset-0 h-full w-full object-cover"
          />

          <div className="absolute inset-0 bg-black/40 flex flex-col justify-center px-8">
            <h1 className="text-white text-4xl md:text-6xl font-extrabold leading-tight whitespace-pre-line">
              {teamData.hero.title}
            </h1>

            <button className="mt-6 w-fit bg-yellow-400 text-black px-6 py-3 rounded-full font-semibold">
              {teamData.hero.cta}
            </button>
          </div>
        </div>

        {/* RIGHT GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {teamData.categories.map((cat) => (
            <TeamCategoryCard
              key={cat.id}
              title={cat.title}
              color={cat.color}
            />
          ))}
        </div>

      </div>
    </section>
  );
};

export default OurTeam;
