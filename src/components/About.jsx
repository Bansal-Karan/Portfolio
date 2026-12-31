import React from 'react'
import { motion } from "framer-motion";
import { FaRegHandPointRight } from "react-icons/fa";
import {
  SiCplusplus, SiJavascript, SiNodedotjs, SiReact,
  SiMongodb, SiGit, SiFirebase,
  SiPostgresql, SiPython,
  SiTailwindcss,
  SiPostman,
  SiVercel,
  SiFigma,
  SiStripe,
  SiCloudinary,
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";
import GitHubCalendar from "react-github-calendar";

const skills = [
  SiCplusplus,
  SiJavascript,
  SiNodedotjs,
  SiReact,
  SiMongodb,
  SiPostgresql,
  SiPython,
  SiTailwindcss
]

const tools = [
  VscVscode,
  SiPostman,
  SiVercel,
  SiFigma,
  SiStripe,
  SiCloudinary,
  SiGit,
  SiFirebase,
]

const purpleTheme = {
  light: [
    "#d1cbcb",
    "#8B5CF6",
    "#7C3AED",
    "#6D28D9",
    "#5B21B6",
  ],
  dark: [
    "#d1cbcb",
    "#8B5CF6",
    "#7C3AED",
    "#6D28D9",
    "#5B21B6",
  ],
};

const About = () => {
  return (
    <main className='about-page page-shell'>
      <motion.section
        className='about-hero'
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65 }}
      >
        <div className='about-copy'>
          <span className="eyebrow">Get to know me</span>
          <h1>About <em>Me</em></h1>
          <p>Hi Everyone, I am <span className='text-purple-500 font-bold'>Karan Bansal</span> from <span className='text-purple-500 font-bold'>Samana, Punjab. </span>
            Currently i am persuing bachlors of technology in <span className='text-purple-500 font-bold'>Computer Science Engineering</span> from Chandigarh Engineering College Landran, Mohali.
          </p>
          <h2>Beyond the code</h2>
          <div className="interests">
            <p><FaRegHandPointRight /> Playing Games</p>
            <p><FaRegHandPointRight /> Reading Books</p>
            <p><FaRegHandPointRight /> Riding Bikes</p>
            <p><FaRegHandPointRight /> Listening Music</p>
          </div>
        </div>
        <div className='about-image'>
          <div className="about-image-glow" />
          <img src="/about.aee0f771fbfc1e7b8fa8.png" alt="Illustration of Karan" loading="lazy" decoding="async" />
        </div>
      </motion.section>

      <motion.section
        className="skills-section"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.55 }}
      >
        <div className='section-heading centered'>
          <span className="eyebrow">My stack</span>
          <h2>Professional <em>Skillset</em></h2>
        </div>
        <div className="skill-grid">
          {skills.map((Skill, index) => (
            <div key={index} className="flex justify-center items-center border py-10 rounded-md shadow-md hover:shadow-purple-500/50 transition duration-300">
              <Skill className="text-5xl text-white" />
            </div>
          ))}
        </div>
      </motion.section>

      <motion.section
        className="skills-section"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.55 }}
      >
        <div className='section-heading centered'>
          <span className="eyebrow">Daily drivers</span>
          <h2><em>Tools</em> I Use</h2>
        </div>
        <div className="skill-grid tools-grid">
          {tools.map((Tool, index) => (
            <div key={index} className="skill-card">
              <Tool />
            </div>
          ))}
        </div>
      </motion.section>

      <motion.section
        className="calendar-section"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.55 }}
      >
        <div className='section-heading centered'>
          <span className="eyebrow">Consistency</span>
          <h2>Days I <em>Code</em></h2>
        </div>
        <div className="calendar-wrap">
          <GitHubCalendar
            username="Bansal-Karan"
            blockSize={13}
            blockMargin={4}
            fontSize={13}
            theme={purpleTheme}
          />
        </div>
      </motion.section>
    </main>
  )
}

export default About
