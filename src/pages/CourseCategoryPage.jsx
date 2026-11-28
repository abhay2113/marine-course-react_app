import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import CourseCard from "../components/CourseCard.jsx";
import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";
import courseData from "../data/courseData.js";
import cargoContainersImage from "../assets/images/cargo-containers.jpg";
import fireSafetyTrainingImage from "../assets/images/fire-safety-training.webp";
import maritimeShipImage from "../assets/images/maritime-ship.jpg";

const categoryPages = {
  basic: {
    category: "Basic Modular",
    eyebrow: "Basic Modular Training",
    title: "Basic Modular Course",
    heading: "Basic Modular",
    description:
      "Build essential maritime skills with practical training designed to support your career at sea.",
    intro:
      "Explore essential tanker, passenger ship, safety, security and refresher training for seafarers.",
  },
  advance: {
    category: "Advance Modular",
    eyebrow: "Advance Modular Training",
    title: "Advance Modular Course",
    heading: "Advance Modular",
    description:
      "Build advanced maritime skills with professional training designed to support your career at sea.",
    intro:
      "Practical maritime courses to help you develop essential safety, medical and operational skills.",
  },
  value: {
    category: "Value Added",
    eyebrow: "Specialist Maritime Training",
    title: "Value Added Courses",
    heading: "Value Added",
    description:
      "Explore practical maritime training programmes designed to build specialist skills for a safer, stronger career at sea.",
    intro:
      "Explore specialist maritime and offshore training programmes to build practical skills for your career.",
  },
};

const heroImages = [
  { src: maritimeShipImage, alt: "Ship at sea" },
  { src: cargoContainersImage, alt: "Cargo containers ready for transport" },
  { src: fireSafetyTrainingImage, alt: "Maritime fire safety training" },
];

export default function CourseCategoryPage({ categoryKey }) {
  const page = categoryPages[categoryKey];
  const [activeSlide, setActiveSlide] = useState(0);
  const courses = Object.entries(courseData).filter(
    ([, course]) => course.category === page.category,
  );

  useEffect(() => {
    document.title = `${page.title} | MarineCourse`;
    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % heroImages.length);
    }, 4000);
    return () => window.clearInterval(timer);
  }, [page]);

  return (
    <div className="course-landing-page">
      <Navbar />
      <main>
        <section className="course-hero">
          {heroImages.map((image, index) => (
            <div className={`hero-slide${index === activeSlide ? " active" : ""}`} key={image.src}>
              <img src={image.src} alt={image.alt} />
              <div className="hero-overlay" />
            </div>
          ))}
          <div className="course-hero-content">
            <div className="badge">ABHAY INTERNATIONAL INSTITUTE OF MARINE TECHNOLOGY</div>
            <h1>{page.heading} <span>Course{categoryKey === "value" ? "s" : ""}</span></h1>
            <p>{page.description}</p>
            <div className="buttons">
              <a href="#courses" className="btn primary">Explore Courses →</a>
              <Link to="/booking" className="btn secondary">Book Online</Link>
            </div>
          </div>
          <div className="slider-dots" aria-label="Hero image slides">
            {heroImages.map((image, index) => (
              <button
                className={`slider-dot${index === activeSlide ? " active" : ""}`}
                type="button"
                aria-label={`Show slide ${index + 1}`}
                aria-current={index === activeSlide}
                key={image.src}
                onClick={() => setActiveSlide(index)}
              />
            ))}
          </div>
        </section>

        <section className="course-list" id="courses">
          <div className="section-title">
            <small>{page.eyebrow}</small>
            <h2>{categoryKey === "value" ? "Value Added Courses" : "Explore Our Courses"}</h2>
            <p>{page.intro}</p>
          </div>
          <div className="course-grid">
            {courses.map(([id, course]) => (
              <CourseCard key={id} id={id} course={course} />
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
