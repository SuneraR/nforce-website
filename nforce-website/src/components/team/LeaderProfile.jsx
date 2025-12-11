import React from "react";
import { motion } from "framer-motion";
const LeaderProfile = ({ position,name,department,faculty,batch,image }) => {
  return (
    <motion.div
      className="p-[25px] border-2 shadow-lg rounded-lg w-[350px] bg-[#e3e3e3]"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 2 }}
    >
      <div className="flex flex-col justify-center items-center">
        <div className="border-2 border-black">

        <img src={image} alt={name} />
        </div>
        <h2 className="sm:text-[15px] md:text-[18px] lg:text-[18px] font-bold">
          {position}
        </h2>
        <h2 className="sm:text-[15px] md:text-[18px] lg:text-[18px] font-bold">
          {name}
        </h2>
        <h2 className="sm:text-[8px] md:text-[10px] lg:text-[13px] font-bold">
          Department:{department}
        </h2>
        <p className="text-gray-600 text-[14px]">{faculty}</p>
        <p className="text-gray-600 text-[14px]">{batch}</p>
      </div>
    </motion.div>
  );
};

export default LeaderProfile;
