import React from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";


// eslint-disable-next-line react/prop-types
const ProductsCard = ({name,price,features,image,qrImage}) => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  
  return (
    <motion.div
      className="flex flex-col p-[30px]  border-2 rounded-xl shadow-xl dark:bg-gray-800 dark:border-gray-700 w-[450px] gap-5 mb-[20px]"
      ref={ref}
      initial={{ opacity: 0 }}
      animate={{ opacity: inView ? 1 : 0 }}
      transition={{ duration: 1 }}
    >
      <img src={`http://localhost:8080/${image}`} alt="tshirt" className="border-2 rounded-lg" />
      <h1 className="font-bold text-[20px] text-center text-gray-900 dark:text-white">
        NFORCE Club {name} Now Available!
      </h1>
      <p className="text-[12px] font-semibold text-center text-gray-700 dark:text-gray-400">
        Scan the QR code below, follow the link to join our Whatsapp group, and
        conveniently place your order directly in the group chat. It’s that
        simple! Join new to secure your NFORCE Club T-Shirt and Become a part of
        our club.
      </p>
      <p className="text-[15px] text-center font-bold text-[#C3131C]">
        Limited stock available, so don&apos;t wait!
      </p>
      <div className="flex items-center gap-2">
        <h3 className="text-[15px] font-bold text-gray-900 dark:text-white">
          Features:
        </h3>
        <p className="font-semibold text-[15px] text-[#C3131C]">
          {features}
        </p>
      </div>
      <div className="flex items-center gap-2">
        <h3 className="text-[15px] font-bold text-gray-900 dark:text-white">
          Price:
        </h3>
        <div className="px-[20px] py-[10px] bg-white rounded-lg">
          <p className="font-bold text-[25px] text-[#C3131C] ">LKR {price}.00</p>
        </div>
      </div>
      <div className="flex justify-around items-center gap-5">
        <motion.div
          className="flex flex-col"
          initial={{ opacity: 0 }}
          animate={{
            opacity: 2,
            x: 0,
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 2,
            times: [0, 0.5, 1],
            repeat: Infinity,
            repeatType: "loop",
          }}
        >
          <h3 className="text-[15px] font-bold text-gray-900 dark:text-white">
            Scan the QR code,
          </h3>
          <h3 className="text-[15px] font-bold text-gray-900 dark:text-white">
            Pre Order now!
          </h3>
        </motion.div>

        <img src={`http://localhost:8080/${qrImage}`} alt="qrcode" className="w-[100px]" />
      </div>
    </motion.div>
  );
};

export default ProductsCard;
