import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import courseData from "../data/courseData.js";
import emailjs, { emailConfig } from "../lib/email.js";

const categories = {
  // "Basic Modular Course": "Basic Modular",
  // "Advance Modular Course": "Advance Modular",
  "Value Added Course": "Value Added",
  "DG Approved Course": ["Basic Modular", "Advance Modular"],
};

const initialForm = {
  bookingType: "Course Booking",
  courseType: "",
  course: "",
  batch: "",
  name: "",
  indosNo: "",
  dob: "",
  mobile: "",
  email: "",
  terms: false,
};

export default function BookingPage() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState("");
  const [sending, setSending] = useState(false);

  useEffect(() => {
    document.title = "Book Course | Marine Course Booking";
  }, []);

  const availableCourses = useMemo(() => {
    const selectedCategory = categories[form.courseType];
    if (!selectedCategory) return [];
    const categoryList = Array.isArray(selectedCategory)
      ? selectedCategory
      : [selectedCategory];
    return Object.entries(courseData).filter(([, course]) =>
      categoryList.includes(course.category),
    );
  }, [form.courseType]);

  const selectedCourse = availableCourses.find(
    ([, course]) => course.bookingName === form.course,
  )?.[1];

  function updateField(event) {
    const { name, value, checked, type } = event.target;
    setForm((current) => ({
      ...current,
      [name]: type === "checkbox" ? checked : value,
      ...(name === "courseType" ? { course: "" } : {}),
    }));
    setStatus("");
  }

  async function submitBooking(event) {
    event.preventDefault();
    if (!form.terms) {
      setStatus("Please agree to the Terms and Conditions.");
      return;
    }

    setSending(true);
    setStatus("Sending booking details...");
    try {
      await emailjs.send(emailConfig.serviceId, emailConfig.bookingTemplateId, {
        type: form.bookingType,
        course_type: form.courseType,
        course: form.course,
        batch: form.batch,
        fee: selectedCourse?.fee || "To be confirmed",
        candidate_name: form.name.trim(),
        indos_no: form.indosNo.trim(),
        dob: form.dob,
        mobile: form.mobile.trim(),
        email: form.email.trim(),
      });
      setStatus("Booking details sent successfully to your email!");
    } catch (error) {
      console.error("EmailJS course booking failed:", error);
      setStatus("Failed to send booking details. Please try again.");
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="booking-page">
      <header className="booking-header">
        <div className="topbar">
          <Link className="logo" to="/" aria-label="MarineCourse home">
            Marine<span>CourseBooking</span>
          </Link>
          <div className="contact-info">
            <a className="contact-box" href="mailto:support@globalmove.com">
              <small>Mail at</small>
              <p>support@marinecoursebooking.com</p>
            </a>
            <a className="contact-box" href="tel:+919151745693">
              <small>Call us</small>
              <p>+91 9151 745693</p>
            </a>
          </div>
          <Link className="home-btn" to="/">Home</Link>
        </div>
      </header>
      <div className="notice">
         <span>PLEASE MAKE SURE YOUR DETAILS ARE CORRECT BEFORE BOOKING</span>
      </div>
      <main className="page">
        <p className="page-kicker">MARINE TRAINING &amp; CERTIFICATION</p>
        <h1 className="page-title">Book Course</h1>
        <p className="page-subtitle">Choose your course and provide your details to<br className="desktop-break" /> request a booking.</p>
        <form className="booking-box" onSubmit={submitBooking}>
          <div className="booking-grid">
            <section className="booking-column">
              <h2>Course Booking</h2>
              <div className="booking-type">
                {["Course Booking", "Exit Exam", "Request Certificate"].map((type) => (
                  <label className="radio-item" key={type}>
                    <input type="radio" name="bookingType" value={type} checked={form.bookingType === type} onChange={updateField} />
                    {type}
                  </label>
                ))}
              </div>
              <div className="form-group">
                <label htmlFor="courseType">Course Type*</label>
                <select id="courseType" name="courseType" value={form.courseType} onChange={updateField} required>
                  <option value="">Select course type</option>
                  {Object.keys(categories).map((type) => <option key={type} value={type}>{type === "DG Approved Course" ? "DG Course" : type}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="course">Course*</label>
                <select id="course" name="course" value={form.course} onChange={updateField} disabled={!availableCourses.length} required>
                  <option value="">{availableCourses.length ? "Select course" : "Select course type first"}</option>
                  {availableCourses.map(([id, course]) => <option key={id} value={course.bookingName}>{course.bookingName}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="batch">Batch*</label>
                <select id="batch" name="batch" value={form.batch} onChange={updateField} required>
                  <option value="">Select</option>
                  {[1, 2, 3, 4].map((batch) => <option key={batch}>Batch {batch}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="fee">Fee (INR)</label>
                <input id="fee" value={selectedCourse?.fee === "Contact us" ? "To be confirmed" : selectedCourse?.fee || ""} placeholder="Select course" readOnly />
                <p className="fee-note">Course fees are confirmed by the academy when<br className="desktop-break" /> your booking is reviewed.</p>
              </div>
              <div className="booking-note">
                <strong>Booking note</strong>
                <p>Your course and batch request will be shown in the confirmation. The academy will contact you about availability and fees.</p>
              </div>
            </section>
            <section className="booking-column">
              <h2>Personal Details</h2>
              <div className="personal-form">
                <div className="form-group">
                  <label htmlFor="candidateName">Candidate Name*</label>
                  <input id="candidateName" name="name" value={form.name} onChange={updateField} placeholder="PLEASE ENTER A NAME" autoComplete="name" required />
                </div>
                <div className="form-group">
                  <label htmlFor="indosNo">INDoS No*</label>
                  <input id="indosNo" name="indosNo" value={form.indosNo} onChange={updateField} placeholder="ENTER INDOS NO" required />
                </div>
                <div className="form-group">
                  <label htmlFor="dob">Date of Birth*</label>
                  <input id="dob" name="dob" type="date" value={form.dob} onChange={updateField} required />
                </div>
                <div className="form-group">
                  <label htmlFor="mobile">Mobile No. (WhatsApp No.)*</label>
                  <input id="mobile" name="mobile" type="tel" value={form.mobile} onChange={updateField} placeholder="Enter mobile No." maxLength={10} required />
                </div>
                <div className="form-group">
                  <label htmlFor="email">Email Id*</label>
                  <input id="email" name="email" type="email" value={form.email} onChange={updateField} placeholder="Please Enter Valid Email ID" autoComplete="email" required />
                </div>
                <label className="terms">
                  <input name="terms" type="checkbox" checked={form.terms} onChange={updateField} />
                  <span>I Agree the <a href="#" onClick={(event) => event.preventDefault()}>Terms and Conditions</a></span>
                </label>
                <button type="submit" className="pay-btn" disabled={sending}>
                  {sending ? "Sending..." : "Confirm Booking"}
                </button>
                <div className={`success booking-status${status.includes("successfully") ? " is-success" : ""}`} role="status" aria-live="polite">
                  {status}
                </div>
              </div>
            </section>
          </div>
        </form>
      </main>
      <footer className="booking-footer">
        <p>© 2026 Marine Course Booking. All Rights Reserved.</p>
      </footer>
    </div>
  );
}
