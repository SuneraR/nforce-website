import React from "react";
import { footer, social } from "../data.js";
const Footer = () => {
  return (
    <footer className="flex gap-3  md:flex-row md:text-[18px] sm:text-[15px]w lg:flex-row justify-between items-center max-w-[1440px] w-full mx-auto pt-[25px] px-[50px] border-t-[7.5px] border-[#c1c1c1]">
      <div className="basis-3/5">
        {footer.map((item) => (
          <img
            src={item.image}
            alt={item.name}
            key={item.id}
            className="h-[75px] w-[200px] pb-[15px]"
          />
        ))}
      </div>
      <div className="flex sm:flex-col md:flex-row lg:flex-row justify-between basis-2/5">
        <div className="text-center ">
          <h1 className="lg:text-[20px] md:text-[18px] text-[15px] font-bold pb-[15px]">Links</h1>
          <ul className="font-semibold">
            <li className="lg:text-[15px] md:text-[13px] text-[10px] pb-[15px]">Home</li>
            <li className="lg:text-[15px] md:text-[13px] text-[10px] pb-[15px]">About us</li>
            <li className="lg:text-[15px] md:text-[13px] text-[10px] pb-[15px]">Events</li>
            <li className="lg:text-[15px] md:text-[13px] text-[10px] pb-[15px]">Contact</li>
            <li className="lg:text-[15px] md:text-[13px] text-[10px] pb-[15px]">Our Products</li>
          </ul>
        </div>
        <div className="flex flex-col justify-center items-center text-center ">
          <h1 className="lg:text-[20px] md:text-[18px] text-[15px] font-bold pb-[15px]">Social Media</h1>
          <ul className=" font-semibold">
            {social.map((item) => (
              <li
                className="flex items-center justify-start pb-[15px]"
                key={item.id}
              >
                <img src={item.image} alt={item.name} className="lg:pr-[20px] md:pr-[15px] pr-[10px] pl-[5px] lg:h-[20px] md:h-[18px] h-[15px]" />
                <a href={item.link}><p className="lg:text-[15px] md:text-[13px] text-[10px]">{item.name}</p></a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
