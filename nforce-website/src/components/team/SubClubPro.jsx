import React from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

const SubClubPro = ({ image, name }) => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  return (
    <motion.div
      className="flex border-2 p-[20px] rounded-lg shadow-lg justify-center items-center w-[300px]"
      initial={{ opacity: 0 }}
      animate={{ opacity: inView?1:0 }}
      transition={{ duration: 2 }}
      ref={ref}
    >
      <div className="flex flex-col gap-2">
        <img src={image} alt={name} className="h-[180px] w-[180px]" />
        <h4 className="text-[15px] font-bold">Dep.Head :</h4>
        <h4 className="text-[15px] font-bold">Assistant :</h4>
        <h4 className="text-[15px] font-bold">Executive :</h4>
      </div>
    </motion.div>
  );
};

export default SubClubPro;
