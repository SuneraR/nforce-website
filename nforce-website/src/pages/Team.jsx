import React from "react";
import { motion } from "framer-motion";
import LeaderProfile from "../components/team/LeaderProfile.jsx";
import { people, club,departmentLeads,departmentAssistantLeads,departmentExecutiveMembers } from "../data";
import SubClubPro from "../components/team/SubClubPro.jsx";
import Title from "../components/Title.jsx";
import MemberProfile from "../components/team/MemberProfile.jsx";
import backgroundImage from "../assets/teamBackground.png";

const TeamPage = () => {
  return (
    <div className="flex flex-col gap-[50px] max-w-[1440px] w-full mx-auto px-[50px]">
      <Title Heading="Our Team"/>
      <div className="flex flex-wrap justify-center items-center gap-5">
        {people.map((person) => (
          <LeaderProfile
            key={person.id}
            position={person.position}
            name={person.name}
            faculty={person.faculty}
            batch={person.batch}
            image={person.image}
          />
        ))}
      </div>
      <div className="w-full flex flex-col justify-center items-center">
        <hr className="w-full bg-white h-[8px] rounded-lg"/>
        <h1 className="lg:text-[45px] md:text-[35px] text-[25px] font-bold">Department Leads</h1>
        <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-4  gap-[50px] py-[20px] mb-[25px]">
          {departmentLeads.map((item) => (
            <MemberProfile key={item.id} name={item.name} department={item.department} faculty={item.faculty} batch={item.batch} image={item.image} />
          ))}
        </div>
      </div>
      <div className="w-full flex flex-col justify-center items-center">
      <hr className="w-full bg-white h-[8px] rounded-lg"/>
        <h1 className="lg:text-[45px] md:text-[35px] text-[25px] font-bold">Department Assistant Leads</h1>
        <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-4  gap-[50px] py-[20px] mb-[25px]">
          {departmentAssistantLeads.map((item) => (
            <MemberProfile key={item.id} name={item.name} department={item.department} faculty={item.faculty} batch={item.batch} image={item.image} />
          ))}
        </div>
      </div>

      <div className="w-full flex flex-col justify-center items-center">
      <hr className="w-full bg-white h-[8px] rounded-lg"/>
        <h1 className="lg:text-[45px] md:text-[35px] text-[25px] font-bold">Department Executive Members</h1>
        <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-4  gap-[50px] py-[20px] mb-[25px]">
          {departmentExecutiveMembers.map((item) => (
            <MemberProfile key={item.id} name={item.name} department={item.department} faculty={item.faculty} batch={item.batch} image={item.image} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default TeamPage;
