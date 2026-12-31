import { motion } from "framer-motion";
import { TypeAnimation } from 'react-type-animation';
import { FaGithub, FaLinkedin, FaInstagram, FaArrowDown } from "react-icons/fa";
import { FiDownload } from "react-icons/fi";
import { NavLink } from "react-router-dom";

function Hero() {
    return (
        <section className="hero-section">
            <div className="hero-grid page-shell">
                <motion.div
                    className="hero-copy"
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7 }}
                >
                    <div className="availability"><span /> Available for opportunities</div>
                    <p className="hero-kicker">
                        Hello{" "}
                        <motion.span animate={{ rotate: [0, 14, -8, 14, 0] }} transition={{ duration: 1.8, repeat: Infinity, repeatDelay: 2 }}>
                            👋
                        </motion.span>
                    </p>
                    <h1>I’m <span>Karan Bansal.</span></h1>
                    <div className="hero-role">
                        <span>Building as a</span>
                        <TypeAnimation
                            sequence={["MERN Developer", 2200, "Software Developer", 2200, "Full Stack Engineer", 2200]}
                            wrapper="strong"
                            speed={60}
                            repeat={Infinity}
                        />
                    </div>
                    <p className="hero-summary">
                        I design and build thoughtful digital experiences, scalable web applications,
                        and intelligent solutions that turn complex problems into simple products.
                    </p>
                    <div className="hero-actions">
                        <NavLink to="/projects" className="button button-primary">Explore my work <FaArrowDown /></NavLink>
                        <a href="/Resume.pdf?v=2" target="_blank" rel="noopener noreferrer" className="button button-secondary">
                            <FiDownload /> Download CV
                        </a>
                    </div>
                    <div className="hero-socials">
                        <span>Find me online</span>
                        <a href="https://github.com/Bansal-Karan" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><FaGithub /></a>
                        <a href="https://www.linkedin.com/in/karan-bansal-136452292" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><FaLinkedin /></a>
                        <a href="https://www.instagram.com/karan_bansal_946?igsh=dWkyaWx6MXgwMWI1" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><FaInstagram /></a>
                    </div>
                </motion.div>

                <motion.div
                    className="hero-visual"
                    initial={{ opacity: 0, scale: 0.92 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.15 }}
                >
                    <div className="hero-orbit orbit-one" />
                    <div className="hero-orbit orbit-two" />
                    <div className="hero-image-wrap">
                        <img src="/undraw_programming_65t2.svg" alt="Developer working on a computer" />
                    </div>
                    <div className="floating-card card-code"><span>&lt;/&gt;</span><div><strong>Clean code</strong><small>Built with purpose</small></div></div>
                    <div className="floating-card card-stack"><strong>10+</strong><small>Tech tools</small></div>
                </motion.div>
            </div>
        </section>
    );
}

export default Hero;