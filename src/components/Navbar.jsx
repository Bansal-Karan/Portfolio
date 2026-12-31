import React from 'react'
import { AiFillHome } from "react-icons/ai";
import { FaUser, FaProjectDiagram, FaFileAlt } from "react-icons/fa";
import { NavLink } from 'react-router-dom';

const links = [
  {
    Element: AiFillHome,
    path: '/',
    name: 'Home',
    external: false
  },
  {
    Element: FaUser,
    path: '/about',
    name: 'About',
    external: false
  },

  {
    Element: FaProjectDiagram,
    path: '/projects',
    name: 'Projects',
    external: false
  },

  {
    Element: FaFileAlt,
    path: '/Resume.pdf?v=2',
    name: 'Resume',
    external: true
  },


]

const Navbar = () => {
  return (
    <header className="site-header">
      <nav className="nav-shell" aria-label="Main navigation">
        <NavLink to="/" className="brand" aria-label="Go to home">
          <span>KB</span>
          <i />
        </NavLink>

        <div className="nav-links">
        {links.map(({ name, Element, path, external }, index) =>
          external ? (
            <a
              key={index}
              href={path}
              target="_blank"
              rel="noopener noreferrer"
              className="nav-link"
            >
              <Element size={18} />
              <span>{name}</span>
            </a>
          ) : (
            <NavLink
              to={path}
              key={index}
              className={({ isActive }) =>
                `nav-link${isActive ? ' active' : ''}`
              }
            >
              <Element size={18} />
              <span>{name}</span>
            </NavLink>
          )
        )}
        </div>
      </nav>
    </header>
  )
}

export default Navbar
