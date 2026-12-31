import { BsGithub } from 'react-icons/bs'
import { FiArrowUpRight } from 'react-icons/fi'
import { motion } from "framer-motion";

const Project = ({ title, description, imageSrc, gitLink }) => {
    return (
        <motion.article
            className="project-card"
            variants={{
                hidden: { opacity: 0, y: 24 },
                visible: { opacity: 1, y: 0 }
            }}
            transition={{ duration: 0.45, ease: "easeOut" }}
        >
            <div className='project-image'>
                <img src={imageSrc} alt={`${title} preview`} loading="lazy" decoding="async" />
                <a href={gitLink} target="_blank" rel="noopener noreferrer" aria-label={`View ${title} on GitHub`}>
                    <FiArrowUpRight />
                </a>
            </div>
            <div className="project-content">
                <h2>{title}</h2>
                <p>{description}</p>
                <a href={gitLink} target="_blank" rel="noopener noreferrer" className="project-link">
                    <BsGithub /> View repository
                </a>
            </div>
        </motion.article>
    )
}

export default Project
