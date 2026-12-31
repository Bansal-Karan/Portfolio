import React from 'react'
import { FaGithub, FaTwitter, FaLinkedin, FaInstagram } from "react-icons/fa";


const Footer = () => {
    return (
        <footer className="site-footer">
            <div className="footer-inner page-shell">
                <div>
                    <span className="footer-brand">KB.</span>
                    <p>Designed &amp; developed by Karan Bansal</p>
                </div>
                <p className="copyright">Copyright © {new Date().getFullYear()}</p>
                <div className="footer-socials">
                    <a href="https://github.com/Bansal-Karan" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><FaGithub /></a>
                    <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter"><FaTwitter /></a>
                    <a href="https://www.linkedin.com/in/karan-bansal-136452292" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><FaLinkedin /></a>
                    <a href="https://www.instagram.com/karan_bansal_946?igsh=dWkyaWx6MXgwMWI1" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><FaInstagram /></a>
                </div>
            </div>
        </footer>
    )
}

export default Footer
