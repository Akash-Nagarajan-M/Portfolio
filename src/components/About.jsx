import React from "react";
import Tilt from "react-tilt";
import { motion } from "framer-motion";

import { styles } from "../styles";
import { SectionWrapper } from "../hoc";
import { fadeIn, textVariant } from "../utils/motion";

const About = () => {
  return (
    <>
      <motion.div variants={textVariant()}>
        <p className={styles.sectionSubText}>Introduction</p>
        <h2 className={styles.sectionHeadText}>Overview.</h2>
      </motion.div>

      <motion.p
        variants={fadeIn("", "", 0.1, 1)}
        className='mt-4 text-secondary text-[17px] max-w-3xl leading-[30px]'
      >
      As a driven and versatile individual,I am eager to embark on a fulfilling 
      career in the field of software development. With a passion for 
      problem-solving and a strong ability to learn quickly, I am excited to 
      contribute my skills to create innovative solutions that address real-world
      challenges. 
      </motion.p>

      
    </>
  );
};

export default SectionWrapper(About, "about");
