import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import courseData from "../data/courseData.js";
import emailjs, { emailConfig } from "../lib/email.js";
import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";
import { fallbackImage, handleImageError } from "../lib/imageFallback.js";

export default function CourseDetailPage() {
  const { courseId } = useParams();
  const course = courseData[courseId];
  const description = course?.description;
  const [status, setStatus] = useState("");
  const [sending, setSending] = useState(false);

  useEffect(() => {
    document.title = course
      ? `${course.bookingName} | Marine Course Booking`
      : "Course details unavailable | Marine Course Booking";
  }, [course]);

  async function sendEnquiry(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = new FormData(form);
    const name = values.get("name").trim();
    const email = values.get("email").trim();
    const phone = values.get("phone").trim();

    setSending(true);
    setStatus("Sending your enquiry...");

    try {
      await emailjs.send(emailConfig.serviceId, emailConfig.enquiryTemplateId, {
        course: course.bookingName,
        course_name: course.bookingName,
        name,
        candidate_name: name,
        email,
        phone,
        mobile: phone,
        duration: course.duration,
        course_duration: course.duration,
        course_type: `${course.category} Course`,
        fee: course.fee,
        course_fee: course.fee,
        reply_to: email,
      });
      setStatus("Your enquiry was sent successfully. We will contact you soon.");
      form.reset();
    } catch (error) {
      console.error("EmailJS course enquiry failed:", error);
      setStatus("Could not send your enquiry. Please try again.");
    } finally {
      setSending(false);
    }
  }

  return (
    <>
      <Navbar />
      <main className="course-detail-page">
        <section
          className="course-detail-hero"
          style={course ? { backgroundImage: `linear-gradient(90deg, rgba(5, 15, 30, .88), rgba(5, 15, 30, .48)), url("${course.image}"), url("${fallbackImage}")` } : undefined}
        >
          <div className="container course-detail-hero-content">
            <span className="badge">{course ? `${course.category} Course` : "AIIMT MARITIME TRAINING"}</span>
            <h1>{course?.bookingName || "Course details unavailable"}</h1>
            <p>{course ? description : "We could not find this course. Return to the course catalogue to select a course."}</p>
            {course && <a className="btn primary" href="#course-enquiry">Enquire now →</a>}
          </div>
        </section>
        {course && (
          <section className="course-detail-content">
            <div className="container">
              <h2>Course Description</h2>
              <p>This course provides focused maritime training. {description}</p>
              <h3>Course objectives</h3>
              <p>This course helps participants develop knowledge and practical skills for {course.bookingName}, in line with the course requirements.</p>
              <h3>Entry standards</h3>
              <p>Please contact our team to confirm the eligibility requirements and documents needed for this course.</p>
              <h3>Required attendance</h3>
              <p>Attendance requirements are confirmed by the institute during booking.</p>
              <form className="course-enquiry" id="course-enquiry" onSubmit={sendEnquiry}>
                <h2>Enquire now</h2>
                <input className="input" name="name" type="text" placeholder="Your name" autoComplete="name" required />
                <input className="input" name="email" type="email" placeholder="Email address" autoComplete="email" required />
                <input className="input" name="phone" type="tel" placeholder="Phone number" autoComplete="tel" required />
                <button className="btn primary" type="submit" disabled={sending}>
                  {sending ? "Sending..." : "Send enquiry →"}
                </button>
                <p role="status" aria-live="polite">{status}</p>
              </form>
              <div className="course-summary" aria-label="Course information">
                <div><small>Duration</small><strong>{course.duration}</strong></div>
                <div><small>Course type</small><strong>{course.category} Course</strong></div>
                <div><small>Course fee</small><strong>{course.fee}</strong></div>
                <Link className="btn primary" to="/booking">Apply now →</Link>
              </div>
            </div>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}
