import React from "react";
import { Link } from "react-router-dom";
import { fallbackImage } from "../lib/imageFallback.js";

export default function CourseCard({ id, course }) {
  return (
    <Link
      className="course-card-link"
      to={`/course/${encodeURIComponent(id)}`}
      aria-label={`${course.bookingName}. Duration: ${course.duration}. Fee: ${course.fee}.`}
    >
      <article
        className="course-card"
        style={{
          backgroundImage: `url("${course.image}"), url("${fallbackImage}")`,
        }}
      >
        <div className="course-card-content">
          <h3>{course.bookingName}</h3>
          <p>{course.description}</p>
        </div>
        <div className="course-duration">
          <strong>{course.duration.toUpperCase()}</strong>
          <small>COURSE</small>
        </div>
      </article>
    </Link>
  );
}
