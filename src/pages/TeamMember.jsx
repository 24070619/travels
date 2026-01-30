import React from "react";
import teamMembers from "../backend/member";
import TeamMemberCard from "../components/TeamMemberCard";

const TeamMembers = () => {
  return (
    <section className="bg-[#fff4de] min-h-screen p-10">
      <h1 className="text-7xl font-extrabold text-center mb-16">
        Straw Hat Pirates
      </h1>

      <div className="flex justify-center mb-20">
        <TeamMemberCard
          name={teamMembers.head.name}
          role={teamMembers.head.role}
          title={teamMembers.head.title}
          image={teamMembers.head.image}
          highlight
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-12 max-w-4xl mx-auto mb-20">
        {teamMembers.coHeads.map((member) => (
          <TeamMemberCard
            key={member.id}
            name={member.name}
            role={member.role}
            title={member.title}
            image={member.image}
            highlight
          />
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10">
        {teamMembers.members.map((member) => (
          <TeamMemberCard
            key={member.id}
            name={member.name}
            role={member.role}
            image={member.image}
          />
        ))}
      </div>
    </section>
  );
};

export default TeamMembers;
