import React from "react";
import { Link } from "react-router-dom";
import HomeSectionLink from "./HomeSectionLink.jsx";

export default function Footer() {
  return (
    <>
      <footer>
        <div className="footer-grid">
          <div>
            <h3>Abhay International Institute of Marine Technology</h3>
            <p>
              Maritime training courses for seafarers and aspiring maritime
              professionals.
            </p>
          </div>
          <div>
            <h3>Quick Links</h3>
            <ul>
              <li><HomeSectionLink sectionId="home">Home</HomeSectionLink></li>
              <li><HomeSectionLink sectionId="services">Training Areas</HomeSectionLink></li>
              <li><HomeSectionLink sectionId="courses">Courses</HomeSectionLink></li>
              <li><Link to="/booking">Online Booking</Link></li>
            </ul>
          </div>
          <div>
            <h3>Course Categories</h3>
            <ul>
              <li>Basic Modular</li>
              <li>Advance Modular</li>
              <li>Value Added</li>
              <li>Marine Operations</li>
            </ul>
          </div>
        </div>
        <div className="copyright">
          © 2026 Abhay International Institute of Marine Technology. All Rights
          Reserved.
        </div>
      </footer>
      <a
        className="whatsapp"
        href="https://wa.me/919151745693"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contact us on WhatsApp"
      >
        ☎
      </a>
    </>
  );
}
