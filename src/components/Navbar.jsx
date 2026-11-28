import React, { useState } from "react";
import { Link } from "react-router-dom";
import HomeSectionLink from "./HomeSectionLink.jsx";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [coursesOpen, setCoursesOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
    setCoursesOpen(false);
  }

  return (
    <header>
      <nav className="navbar" aria-label="Main navigation">
        <Link className="logo" to="/" onClick={closeMenu}>
          Marine<span>Course</span>
        </Link>
        <button
          className="menu"
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>
        <ul className={`nav-links${menuOpen ? " active" : ""}`}>
          <li>
            <HomeSectionLink sectionId="home" onClick={closeMenu}>
              Home
            </HomeSectionLink>
          </li>
          <li className="dropdown">
            <button
              className="dropdown-toggle"
              type="button"
              aria-expanded={coursesOpen}
              aria-controls="coursesDropdown"
              onClick={() => setCoursesOpen((open) => !open)}
            >
              Courses <span className="arrow" aria-hidden="true">▾</span>
            </button>
            <ul
              className={`dropdown-menu${coursesOpen ? " show" : ""}`}
              id="coursesDropdown"
            >
              <li><Link to="/courses/basic" onClick={closeMenu}>Basic Modular Courses</Link></li>
              <li><Link to="/courses/advance" onClick={closeMenu}>Advance Modular Course</Link></li>
              <li><Link to="/courses/value" onClick={closeMenu}>Value Added Course</Link></li>
            </ul>
          </li>
          <li>
            <Link to="/booking" onClick={closeMenu}>Online Booking</Link>
          </li>
          <li>
            <HomeSectionLink sectionId="why" onClick={closeMenu}>
              Why Us
            </HomeSectionLink>
          </li>
        </ul>
      </nav>
    </header>
  );
}
