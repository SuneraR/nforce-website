import React from "react";
import { club } from "../../data.js";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

const SubClub = () => {
    const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
   
  return (
    <div className="flex justify-center items-center z-30" ref={ref}>
      <div className="flex flex-wrap max-w-[1440px] w-full mx-auto px-[50px] justify-evenly bg-black">
        {club.map((item) => (
          <motion.img
            initial={{ opacity: 0, x: inView?-100:0 }}
            animate={{ opacity:inView?1:0, x: 0 }}
            transition={{ duration: 0.5*item.id }}
            className="lg:w-[140px] md:w-[100px] w-[90px] lg:h-[140px] md:h-[100px] h-[90px] p-[20px]"
            key={item.id}
            id={item.id}
            src={item.image}
            alt={item.name}
          />
        ))}
      </div>
    </div>
  );
};

export default SubClub;
