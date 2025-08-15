import { type FC, useState } from "react";
import { NavLink } from "react-router-dom";
import {
  FaInstagram,
  FaLinkedin,
  FaYoutube,
  FaTimes,
  FaBars,
} from "react-icons/fa";
import "../style/Navbar.scss";

const Navbar: FC = () => {
  const [menuOpen, setMenuOpen] = useState<boolean>(false);
  const isAuthenticated = false;
  const toggleMenu = () => setMenuOpen(!menuOpen);
  const closeMenu = () => setMenuOpen(false);
  return (
    <nav className={`navbar`}>
      <NavLink to="/">
        <div className="logo">
          <img
            src="https://project-nanoacodemics.s3.ap-south-1.amazonaws.com/logo.png"
            alt="main logo"
          />
        </div>
      </NavLink>

      <ul className={`nav-links ${menuOpen ? "open" : ""}`}>
        <li>
          <NavLink to="/courses" onClick={closeMenu}>
            Courses
          </NavLink>
        </li>
        <li>
          <NavLink to="/blogs" onClick={closeMenu}>
            Blogs
          </NavLink>
        </li>
        <li>
          <NavLink to="/free-resources" onClick={closeMenu}>
            Resources
          </NavLink>
        </li>
        <li>
          <NavLink to="/about" onClick={closeMenu}>
            About
          </NavLink>
        </li>
        <li>
          <NavLink to="/contact" onClick={closeMenu}>
            Contact
          </NavLink>
        </li>

        <li>
          <NavLink
            to={isAuthenticated ? "/dashboard" : "/signup"}
            onClick={closeMenu}
          >
            {isAuthenticated ? "Sign Out" : "Sign Up"}
          </NavLink>
        </li>
      </ul>

      <div className="social-icons">
        <a
          href="https://www.instagram.com/nano_acodemics?igsh=b3A2NGZzbHZsczNz"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaInstagram />
        </a>
        <a
          href="https://linkedin.com"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaLinkedin />
        </a>
        <a
          href="https://www.youtube.com/@NanoacodemicS"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaYoutube />
        </a>
      </div>
      <div className="hamburger" onClick={toggleMenu}>
        {menuOpen ? <FaTimes /> : <FaBars />}
      </div>
    </nav>
  );
};

export default Navbar;
