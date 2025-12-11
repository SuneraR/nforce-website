import { motion } from "framer-motion";


function Title({Heading}) {
  return (
    <motion.h1
      className="lg:text-[50px] md:text-[40px] text-[30px] text-[#cf3441] font-bold "
      initial={{ opacity: 0, x: -100 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 2 }}
    >
      {Heading}
    </motion.h1>
  );
}

export default Title;
