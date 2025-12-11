import { React } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import imageBackground from "../../assets/BackgroundVector/imageBack.svg";
import subImageBackground from "../../assets/BackgroundVector/imageSubBack.svg";
import masterImage from "../../assets/peopleImages/rushdiSir.png";
import presidentImage from "../../assets/peopleImages/president.png";
import aushiMisImage from "../../assets/peopleImages/aushiMadam.png";
import sheril from "../../assets/peopleImages/sheril.jpg";

const Message = () => {
  const [ref1, inView1] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [ref2, inView2] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [ref3, inView3] = useInView({ triggerOnce: true, threshold: 0.1 });
  return (
    <div className="flex flex-wrap relative overflow-hidden w-full max-w-[1440px] mx-auto px-[50px]  md:h-[1500px] lg:h-[2450px] h-[1350px]">
      <div
        className="absolute top-[-300px] left-[-350px] md:top-[-400px] md:left-[-400px] lg:top-[-400px] lg:left-[-300px] flex justify-center items-center h-[900px] w-[900px] md:h-[1150px] md:w-[1150px] lg:h-[1150px] lg:w-[1150px] bg-cover bg-center "
        style={{ backgroundImage: `url(${imageBackground})` }}
      >
        <div className="relative flex justify-center items-center" ref={ref1}>
          <motion.img
            animate={{ rotate: inView1 ? 360 : 0 }}
            transition={{ duration: 20, loop: Infinity, repeatType: "loop" }}
            src={subImageBackground}
            alt="subImageBackground"
          />
          <motion.div
            className="absolute w-[250px] h-[250px] top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
            initial={{ opacity: 0 }}
            animate={{ opacity: inView1 ? 1 : 0 }}
            transition={{ duration: 2 }}
          >
            <img
              src={masterImage}
              alt="masterImage"
              className="lg:w-[250px] md:w-[225px] w-[175px]"
            />
            <div className="flex flex-col justify-stretch items-center">

            <p className="text-center mt-2 font-bold text-[20px]">
              MR. Rushdhi Hadi
            </p>
            <p className="text-[12px]">Mistress in charge NFORCE Club</p>
            <p className="text-[12px]">
              Head of the Student Affairs - NSBM Green University
            </p>
            </div>
            <div className="absolute flex items-center justify-start border-2 border-[#cf3441] flex-col p-[50px] text-center rounded-3xl rounded-tl-none left-[30px] md:left-[280px] lg:left-[280px] md:top-[100px] lg:top-[100px] bg-white w-[350px] h-[200px] md:w-[500px] md:h-[350px] lg:w-[780px] lg:h-[400px] text-black z-18">
              <h1 className="lg:text-[20px] md:text-[20px] text-[15px] font-bold text-[#7f7f7f]">
                Message
              </h1>
            </div>
          </motion.div>
        </div>
      </div>
      <div
        className="absolute top-[700px] left-[2px] md:top-[600px] md:left-[250px] lg:top-[450px] lg:left-[600px] flex justify-center items-center h-[600px] w-[500px] md:h-[1150px] md:w-[1150px] lg:h-[1150px] lg:w-[1150px] bg-cover bg-center z-0"
        style={{ backgroundImage: `url(${imageBackground})` }}
      >
        <div className="relative flex justify-center items-center" ref={ref2}>
          <motion.img
            animate={{ rotate: inView2 ? 360 : 0 }}
            transition={{ duration: 20, loop: Infinity, repeatType: "loop" }}
            src={subImageBackground}
            alt="subImageBackground"
          />
          <motion.div
            className=" absolute w-[250px] h-[250px] top-[60%] left-1/2 transform -translate-x-1/2 -translate-y-1/2"
            initial={{ opacity: 0 }}
            animate={{ opacity: inView2 ? 1 : 0 }}
            transition={{ duration: 2 }}
          >
            <img
              src={aushiMisImage}
              alt="presidentImage"
              className="lg:w-[250px] md:w-[225px] w-[175px]"
            />
            <div className="flex flex-col justify-stretch items-center">

            <p className="text-center mt-2 font-bold text-[20px]">
              Ms.Aushadhrie Kaushalya
            </p>
            <p className="text-[12px]">Mistress in charge NFORCE Club</p>
            <p className="text-[12px]">
              Head of the Student Affairs - NSBM Green University
            </p>
            </div>
            <div className="absolute flex items-center justify-start border-2 border-[#cf3441] flex-col p-[50px] text-center rounded-3xl rounded-tl-none lg:top-[100px] lg:right-[300px] md:top-[100px] md:right-[300px] top-[250px] right-[22px] bg-white w-[350px] h-[200px] md:w-[500px] md:h-[350px] lg:w-[780px] lg:h-[400px] text-black z-18">
              <h1 className="lg:text-[20px] md:text-[20px] text-[15px] font-bold text-[#7f7f7f]">
                Message
              </h1>
            </div>
          </motion.div>
        </div>
      </div>
      <div
        className="absolute top-[-600px] left-[-350px] md:top-[-400px] md:left-[-400px] lg:top-[1400px] lg:left-[-300px] flex justify-center items-center h-[900px] w-[900px] md:h-[1150px] md:w-[1150px] lg:h-[1150px] lg:w-[1150px] bg-cover bg-center "
        style={{ backgroundImage: `url(${imageBackground})` }}
      >
        <div className="relative flex justify-center items-center" ref={ref3}>
          <motion.img
            animate={{ rotate: inView3 ? 360 : 0 }}
            transition={{ duration: 20, loop: Infinity, repeatType: "loop" }}
            src={subImageBackground}
            alt="subImageBackground"
          />
          <motion.div
            className="absolute w-[250px] h-[250px] top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
            initial={{ opacity: 0 }}
            animate={{ opacity: inView1 ? 1 : 0 }}
            transition={{ duration: 2 }}
          >
            <img
              src={sheril}
              alt="masterImage"
              className="lg:w-[250px] md:w-[225px] w-[175px]"
            />
            <div className="flex flex-col justify-stretch items-center">
              <p className="text-center mt-2 font-bold text-[20px]">
                Mr. sheril umayangana
              </p>
              <p className="text-[12px]">President NFORCE Club</p>
            </div>
            <div className="absolute flex items-center justify-start border-2 border-[#cf3441] flex-col p-[50px] text-center rounded-3xl rounded-tl-none left-[30px] md:left-[280px] lg:left-[280px] md:top-[100px] lg:top-[100px] bg-white w-[350px] h-[200px] md:w-[500px] md:h-[350px] lg:w-[780px] lg:h-[400px] text-black z-18">
              <h1 className="lg:text-[20px] md:text-[20px] text-[15px] font-bold text-[#7f7f7f]">
                Message
              </h1>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Message;
