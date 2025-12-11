import React from "react";
import { motion } from "framer-motion";
import { footer } from "../../data";
import buttonBackground from "../../assets/buttonBack.svg";
import backgroundImage from "../../assets/landPageImage1.png";
const Welcome = () => {
  return (
    <div
      className="flex justify-between items-stretch  mx-auto h-auto w-full max-w-[1440px] px-[50px] z-20 bg-cover bg-no-repeat bg-center "
      style={{
        backgroundImage: `url(${backgroundImage})`,
      }}
    >
      <div className="flex flex-col items-center  pb-[50px]  sm:justify-center   md:justify-center lg:justify-between ">
        <motion.div
          className="max-w-[900px] "
          initial={{ opacity: 0, x: -100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 2 }}
        >
          <h1 className="lg:text-[90px] md:text-[80px] text-[30px] font-bold   lg:text-left md:text-center sm:text-center">
            WELCOME <br /> TO{" "}
            <span className="text-[#cf3441]">NFORCE CLUB</span>
          </h1>
          <div className="flex flex-col justify-center items-center">
            <p className="font-bold lg:text-[18px] md:text-[10px] text-[8px] text-center lg:w-[700px] pb-[20px]">
              NFORCE Club, an integral part of NSBM University, helmed by Mr.
              Mohamed Rushdhi and Mrs. Aushadri, fosters career and
              entrepreneurship skills among students. It operates under the
              NFORCE unit, managed by Mr. Rushdhi. This dynamic club is
              dedicated to guiding NSBM students towards promising career paths
              and entrepreneurial ventures. Through workshops, mentorship
              programs, and networking opportunities, NFORCE Club empowers
              students to explore diverse career options and cultivate the
              skills necessary for success in today's competitive world. With a
              focus on innovation and professional development, NFORCE Club is a
              catalyst for transforming aspirations into tangible achievements
              within the NSBM community.
            </p>
          </div>
        </motion.div>
        <motion.div
          className="relative flex justify-center items-center  sm:pt-[25px] mx-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 2 }}
        >
          <img
            src={buttonBackground}
            alt="buttonBackground"
            className="relative lg:w-[300px] md:w-[250px] w-[150px]"
          />
          <button className="absolute bg-white lg:text-[28px] md:text-[25px] text-[20px] text-[#cf3441] font-bold  py-[10px] lg:w-[170px] md:w-[150px] w-[100px] rounded-[25px]">
            Join
          </button>
        </motion.div>
      </div>
      <div className="flex flex-col justify-between mb-[20px]">
        <div className="flex flex-row gap-4 my-[25px]">
          <div className="flex justify-center items-center bg-white rounded-[40px] h-[75px] md:h-[100px] lg:h-[110px] w-[150px] md:w-[200px] lg:w-[225px] px-[20px] py-[10px]">
            <a href="https://www.nsbm.ac.lk/career-guidance-unit/">
              <img
                src={footer[1].image}
                className="w-[150px] md:w-[200px] lg:w-[180px]"
                alt={footer[1].id}
              />
            </a>
          </div>
          <div className="flex justify-center items-center bg-white rounded-[40px] h-[75px] md:h-[100px] lg:h-[110px] w-[150px] md:w-[200px] lg:w-[225px] px-[20px] py-[10px]">
            <a href="https://www.nsbm.ac.lk/">
              <img
                src={footer[2].image}
                className="w-[150px] md:w-[200px] lg:w-[180px]"
                alt={footer[2].id}
              />
            </a>
          </div>
        </div>
        <div>
          <p className="text-[24px] md:text-[28px] lg:text-[30px] text-black font-bold">
            JOIN THE <span className="text-[#cf3441]">STUDENT CLUB</span>
            <br /> MAKING <span className="text-[#72bf3f]">NSBM GRADUATES</span>
            <br />
            <span className=" text-[35px] md:text-[45px] lg:text-[50px] text-[#cf3441]">
              FUTURE READY
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Welcome;
