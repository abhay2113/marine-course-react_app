import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  BrowserRouter,
  Link,
  Navigate,
  Route,
  Routes,
  useLocation,
} from "react-router-dom";
import Footer from "./components/Footer.jsx";
import Navbar from "./components/Navbar.jsx";
import AuthPage from "./pages/AuthPage.jsx";
import BookingPage from "./pages/BookingPage.jsx";
import CourseCategoryPage from "./pages/CourseCategoryPage.jsx";
import CourseDetailPage from "./pages/CourseDetailPage.jsx";
import courseData from "./data/courseData.js";
import { handleImageError } from "./lib/imageFallback.js";
import { scrollToHomeSection } from "./lib/scrollToHomeSection.js";
import cargoContainersImage from "./assets/images/cargo-containers.jpg";
import firePreventionTrainingImage from "./assets/images/fire-prevention-training.jpg";
import maritimeShipImage from "./assets/images/maritime-ship.jpg";

if (!courseData) {
  throw new Error("Course catalog data could not be loaded.");
}

const courses = Object.entries(courseData).map(([id, details]) => ({
  id,
  name: details.bookingName,
  category: details.category,
  duration: details.duration,
  fee: details.fee,
  image: details.image,
  description: details.description,
}));

const heroSlides = [
  {
    image: maritimeShipImage,
    alt: "Ship at sea representing maritime careers",
    badge: "ABHAY INTERNATIONAL INSTITUTE OF MARINE TECHNOLOGY",
    title: "Your gateway to a successful maritime career",
    description:
      "Develop maritime knowledge and practical skills with advanced modular and value-added courses for seafarers.",
  },
  {
    image: cargoContainersImage,
    alt: "Cargo ship and containers",
    badge: "MARITIME SKILLS & PROFESSIONAL DEVELOPMENT",
    title: "Check your certificate across the world.",
    description:
      "Explore specialist courses in safety, emergency response, marine operations and professional development.",
  },
  {
    image: firePreventionTrainingImage,
    alt: "Maritime fire safety training",
    badge: "TRAINING FOR SEAFARERS",
    title: "Maritime training",
    description:
      "Learn, prepare and progress with training that supports your maritime career goals.",
  },
];

const trainingAreas = [
  {
    icon: "⚓",
    title: "Advance Modular Courses",
    description:
      "Build essential operational, medical, firefighting and survival skills for maritime work.",
  },
  {
    icon: "🛟",
    title: "Safety & Emergency Response",
    description:
      "Explore training in survival craft, fire safety, offshore safety and emergency response.",
  },
  {
    icon: "🚢",
    title: "Marine Operations",
    description:
      "Develop practical knowledge for marine, cargo, bridge and offshore operations.",
  },
  {
    icon: "🧭",
    title: "Bridge & Navigation",
    description:
      "Strengthen bridge teamwork, resource management and navigation skills.",
  },
  {
    icon: "🦺",
    title: "Offshore & Specialist Skills",
    description:
      "Find specialist training in lifting, rigging, helideck operations and offshore safety.",
  },
  {
    icon: "📅",
    title: "Online Course Booking",
    description:
      "Review available course options and submit your booking request online.",
  },
];

const statistics = [
  { value: 95, suffix: "%", label: "CERTIFIED COURSES" },
  { value: 1200, suffix: "", label: "STUDENTS ENROLLED" },
  { value: 95, suffix: "%", label: "COURSE COMPLETION" },
  { value: 98, suffix: "%", label: "SATISFIED SEAFARERS" },
];

function Hero() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % heroSlides.length);
    }, 4000);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <section className="hero" id="home">
      {heroSlides.map((slide, index) => (
        <div
          className={`hero-slide${index === activeSlide ? " active" : ""}`}
          key={slide.image}
          aria-hidden={index !== activeSlide}
        >
          <img src={slide.image} alt={slide.alt} />
          <div className="hero-overlay" />
          <div className="hero-content">
            <div className="badge">{slide.badge}</div>
            <h1>{slide.title}</h1>
            <p>{slide.description}</p>
            <div className="buttons">
              <a href="#courses" className="btn primary">Explore Courses →</a>
              <Link to="/booking" className="btn secondary">Book a Course</Link>
            </div>
          </div>
        </div>
      ))}
      <div className="slider-dots" aria-label="Choose a hero slide">
        {heroSlides.map((slide, index) => (
          <button
            className={`slider-dot${index === activeSlide ? " active" : ""}`}
            type="button"
            aria-label={`Show slide ${index + 1}`}
            aria-current={index === activeSlide}
            key={slide.image}
            onClick={() => setActiveSlide(index)}
          />
        ))}
      </div>
      <div className="hero-cards">
        <Link className="hero-card yellow" to="/advance">
          <div className="hero-icon" aria-hidden="true">🚢</div>
          <div>
            <small>ADVANCE MODULAR</small>
            <h3>MARITIME<br />TRAINING</h3>
            <p>Build professional skills for work at sea</p>
          </div>
          <div className="round-arrow" aria-hidden="true">→</div>
        </Link>
        <Link className="hero-card blue" to="/value">
          <div className="hero-icon" aria-hidden="true">📦</div>
          <div>
            <small>VALUE ADDED</small>
            <h3>SPECIALIST<br />COURSES</h3>
            <p>Explore practical maritime training options</p>
          </div>
          <div className="round-arrow" aria-hidden="true">→</div>
        </Link>
        <Link className="hero-card yellow" to="/booking">
          <div className="hero-icon" aria-hidden="true">✓</div>
          <div>
            <small>COURSE BOOKING</small>
            <h3>PLAN YOUR<br />NEXT STEP</h3>
            <p>Find and book a course online</p>
          </div>
          <div className="round-arrow" aria-hidden="true">→</div>
        </Link>
      </div>
    </section>
  );
}

function CourseSlider() {
  const sliderRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [atEnd, setAtEnd] = useState(false);

  function scrollCourses(direction, behavior = "smooth") {
      const slider = sliderRef.current;
      const firstCourse = slider?.querySelector(".course-card-link");
      if (!slider || !firstCourse) return;

      const gap = Number.parseFloat(getComputedStyle(slider).columnGap) || 0;
      const maxScroll = slider.scrollWidth - slider.clientWidth;
      const atStart = slider.scrollLeft <= 1;
      const atEnd = slider.scrollLeft >= maxScroll - 1;

      if (direction < 0 && atStart) {
        slider.scrollTo({ left: maxScroll, behavior });
      } else if (direction > 0 && atEnd) {
        slider.scrollTo({ left: 0, behavior });
      } else {
        slider.scrollBy({
          left: direction * (firstCourse.getBoundingClientRect().width + gap),
          behavior,
        });
      }
  }

  useEffect(() => {
      const timer = window.setInterval(() => {
        scrollCourses(1);
      }, 4000);

      return () => window.clearInterval(timer);
  }, []);

  function updateActiveCourse() {
      const slider = sliderRef.current;
      const firstCourse = slider?.querySelector(".course-card-link");
      if (!slider || !firstCourse) return;

      const gap = Number.parseFloat(getComputedStyle(slider).columnGap) || 0;
      const itemWidth = firstCourse.getBoundingClientRect().width + gap;
      setActiveIndex(Math.round(slider.scrollLeft / itemWidth));
      setAtEnd(slider.scrollLeft >= slider.scrollWidth - slider.clientWidth - 1);
  }

  return (
      <section className="courses-section homepage-courses-slider" id="courses">
      <div className="container">
          <div className="section-header">
            <p>BASIC + ADVANCE + VALUE ADDED TRAINING</p>
            <h2>Explore Our Courses</h2>
          </div>
          <div className="courses-slider">
            <div className="course-slider-controls" aria-label="Course slider controls">
              <button
                className="course-slider-button"
                type="button"
                aria-label="Show previous course"
                disabled={activeIndex === 0}
                onClick={() => scrollCourses(-1)}
              >
                ‹
              </button>
              <button
                className="course-slider-button"
                type="button"
                aria-label="Show next course"
                disabled={atEnd}
                onClick={() => scrollCourses(1)}
              >
                ›
              </button>
            </div>
            <div
              className="courses-grid"
              ref={sliderRef}
              id="courseSlider"
              role="region"
              aria-label={`All ${courses.length} available courses`}
              tabIndex="0"
              onScroll={updateActiveCourse}
            >
              {courses.map((course, index) => (
                <Link
                  className="course-card-link"
                  to={`/${encodeURIComponent(course.id)}`}
                  key={course.id}
                  aria-label={`${course.name}. Duration: ${course.duration}. Fee: ${course.fee}. Course type: ${course.category}.`}
                >
                  <article className="course-card">
                    <div className="card-img-container">
                      <img
                        src={course.image}
                        alt=""
                        loading={index < 4 ? "eager" : "lazy"}
                        onError={handleImageError}
                      />
                    </div>
                    <span className="course-card-icon" aria-hidden="true">
                      <svg viewBox="0 0 24 24">
                        <path d="M5 5.5c2.8-.9 5.1-.6 7 1v13c-1.9-1.6-4.2-1.9-7-1zM19 5.5c-2.8-.9-5.1-.6-7 1v13c1.9-1.6 4.2-1.9 7-1zM7.5 9h2M14.5 9h2M7.5 12h2M14.5 12h2" />
                      </svg>
                    </span>
                    <div className="card-content">
                      <h3>{course.name}</h3>
                      <p>{course.description}</p>
                    </div>
                    <div className="course-card-details">
                      <div className="course-card-detail">
                        <span>Duration</span><strong>{course.duration}</strong>
                      </div>
                      <div className="course-card-detail">
                        <span>Fee</span><strong>{course.fee}</strong>
                      </div>
                      <div className="course-card-detail">
                        <span>Course type</span><strong>{course.category}</strong>
                      </div>
                    </div>
                  </article>
                </Link>
              ))}
            </div>
          </div>
          <p className="course-slider-hint">
            Use the arrows or swipe to explore all courses.
          </p>
        </div>
    </section>
  );
}

function TrainingAreas() {
  return (
    <section id="services">
      <div className="container">
        <div className="section-title">
          <small>Explore Your Options</small>
          <h2>Maritime Training Areas</h2>
          <p>
            Choose from maritime courses focused on safety, emergency response,
            marine operations and professional skills.
          </p>
        </div>
        <div className="services">
          {trainingAreas.map((area) => (
            <article className="card" key={area.title}>
              <div className="icon" aria-hidden="true">{area.icon}</div>
              <h3>{area.title}</h3>
              <p>{area.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhyUs() {
  const sectionRef = useRef(null);
  const isInSectionRef = useRef(false);
  const [entryCount, setEntryCount] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

    if (!("IntersectionObserver" in window)) {
      setEntryCount(1);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isInSectionRef.current) {
          isInSectionRef.current = true;
          setEntryCount((count) => count + 1);
        } else if (!entry.isIntersecting) {
          isInSectionRef.current = false;
        }
      },
      { threshold: 0.25 },
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="why" ref={sectionRef}>
      <div className="container">
        <div className="section-title why-title">
          <small>THE NUMBERS SAY IT ALL</small>
          <h2>WHY CHOOSE US</h2>
        </div>
        <div className="why-stats">
          {statistics.map((stat, index) => (
            <StatCounter
              key={stat.label}
              {...stat}
              index={index}
              animationCycle={entryCount}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function StatCounter({ value, suffix, label, index, animationCycle }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (animationCycle === 0) return undefined;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setCount(value);
      return undefined;
    }

    setCount(0);
    let frameId;
    const startTime = performance.now();
    const duration = 4000;

    function updateCount(now) {
      const progress = Math.min((now - startTime) / duration, 1);
      const easedProgress = 1 - (1 - progress) ** 3;
      setCount(Math.round(value * easedProgress));

      if (progress < 1) {
        frameId = window.requestAnimationFrame(updateCount);
      }
    }

    frameId = window.requestAnimationFrame(updateCount);
    return () => window.cancelAnimationFrame(frameId);
  }, [animationCycle, value]);

  return (
    <div className="why-stat">
      <svg className="why-stat-icon" viewBox="0 0 64 64" fill="none" aria-hidden="true">
        {index === 0 && (
          <>
            <path d="M17 7h25l9 9v35H17z" />
            <path d="M42 7v10h9M23 24h21M23 31h16M23 38h11" />
            <circle cx="44" cy="45" r="7" />
            <path d="m40 51-2 8 6-3 5 3-2-8" />
          </>
        )}
        {index === 1 && (
          <>
            <path d="m6 18 26-9 26 9-26 9zM15 22v13c8 7 26 7 34 0V22M58 19v15" />
            <circle cx="58" cy="38" r="2" />
            <path d="M19 48c4-5 9-7 13-7s9 2 13 7M24 50c2 6 14 6 16 0" />
          </>
        )}
        {index === 2 && (
          <path d="M14 8h36v48H14zM22 8v29l8-6 8 6V8M42 17h3" />
        )}
        {index === 3 && (
          <>
            <circle cx="20" cy="17" r="7" />
            <circle cx="44" cy="17" r="7" />
            <path d="M7 53V40c0-7 5-11 13-11s13 4 13 11v13M31 53V40c0-7 5-11 13-11s13 4 13 11v13M15 38v15M49 38v15" />
            <path d="M37 18c0-5 3-8 7-8s7 3 7 8v5c0 5-3 9-7 9s-7-4-7-9zM39 17c3 0 5-2 6-4 1 2 3 4 6 4" />
          </>
        )}
      </svg>
      <h3 className="why-stat-number" aria-label={`${value}${suffix}`}>
        {count.toLocaleString("en-IN")}{suffix}
      </h3>
      <p>{label}</p>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <RouteScrollManager />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/basic" element={<CourseCategoryPage categoryKey="basic" />} />
        <Route path="/advance" element={<CourseCategoryPage categoryKey="advance" />} />
        <Route path="/value" element={<CourseCategoryPage categoryKey="value" />} />
        <Route path="/booking" element={<BookingPage />} />
        <Route path="/login" element={<AuthPage />} />
        <Route path="/register" element={<AuthPage register />} />
        <Route path="/:courseId" element={<CourseDetailPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

function RouteScrollManager() {
  const { pathname, hash } = useLocation();

  useLayoutEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
      return;
    }

    scrollToHomeSection(decodeURIComponent(hash.slice(1)));
  }, [pathname, hash]);

  return null;
}

function HomePage() {
  useEffect(() => {
    document.title =
      "Marine Courses | Abhay International Institute of Marine Technology";
  }, []);

  return (
    <>
      <Navbar />
      <main id="main-content">
        <Hero />
        <CourseSlider />
        <TrainingAreas />
        <WhyUs />
      </main>
      <Footer />
    </>
  );
}
