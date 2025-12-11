import React from "react";
import { motion } from "framer-motion";
import Title from "../Title";

const TeamMessage = () => {
  return (
    <motion.div
      className="flex flex-col gap-7 pb-[100px]"
      initial={{ opacity: 0, x: -100 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 2 }}
    >
      <Title Heading="About us" />
      <p className="font-semibold text-justify lg:text-[20px] md:text-[15px] text-[12px]">
        NFORCE Club is a vibrant part of NSBM Green University. It is dedicated
        to foster career and entrepreneurship among students. Under the expert
        guidance of Mr. Mohamed Rushdhi Hadhi and Mrs. Aushadhri Kaushalya, the
        club operates within the NFORCE unit. Our mission is to empower NSBM
        students through workshops, career fairs, on campus hiring programs, and
        networking opportunities, helping them to explore diverse career options
        and cultivate essential skills for the success in today’s competitive
        world.
      </p>
      <div>
        <p className="text-[20px] font-bold">
          NFORCE Club is structured into seven key departments.
        </p>
        <ul className="flex flex-col gap-3 font-bold list-disc pl-6">
          <li>
            Department of Corporate Communication: Handles external
            communications, building and maintaining relationships with corporate
            partners.
          </li>

          <li>
            Department of Finance: Manages the financial aspects, ensuring the
            club’s resources are efficiently utilized.
          </li>

          <li>
            Department of Event Management: Plans and executes events, providing
            members with hands-on experience in organizing successful programs.
          </li>

          <li>
            Department of Talent Management: Identifies and nurtures the skills
            of our members, ensuring they reach their full potential.
          </li>

          <li>
            Department of Media: Manages all media-related activities and ensures
            effective communication through various channels.
          </li>

          <li>
            Department of IT and Research: Focuses on technological advancements
            and conducts research to keep the club at the forefront of innovation.
          </li>

          <li>
            Digital Marketing: Promotes the club’s activities and initiatives
            through digital platforms, enhancing our online presence.
          </li>
        </ul>
      </div>
      <p className="font-semibold text-justify lg:text-[20px] md:text-[15px] text-[12px]">
        We believe in empowering students by providing them with the skills and
        opportunities which necessary to climb their career ladder. We offer a
        range of activities designed to nurture and develop essential career and
        entrepreneurial skills. Our all events are meticulously crafted to
        address the evolving demands of various industries, ensuring that our
        members are well-prepared for the challenges ahead. Additionally, our
        mentorship programs connect students with industry professionals and
        experienced entrepreneurs, offering invaluable guidance and insights.
      </p>
    </motion.div>
  );
};

export default TeamMessage;
