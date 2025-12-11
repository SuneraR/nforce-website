import React from "react";
import TeamMessage from "../components/about/TeamMessage";
import aboutBackground from "../assets/aboutBackImage.jpg";
const About = () => {
  return (
    <div className="relative mx-auto p-[50px]  max-w-[1440px] w-full h-full">
      <div
        className="absolute inset-0 bg-cover bg-no-repeat contrast-50 blur-sm brightness-120"
        style={{
          backgroundImage: `url(${aboutBackground})`,
        }}
      ></div>
      <div className="flex flex-col justify-between relative z-10">
        <TeamMessage />
        <a href="https://docs.google.com/document/u/0/d/1uuJf_afBMxw6FpNEahg8wrSWodO5ERFlSQjyv6_tWjU/mobilebasic">
          <button className="bg-white lg:text-[28px] md:text-[20px] sm:text-[18px] text-[#cf3441] font-bold px-[20px] py-[10px] my-3 w-[170px] h-[60px] rounded-[25px]">
            See more
          </button>
        </a>
      </div>
    </div>
  );
};

export default About;
