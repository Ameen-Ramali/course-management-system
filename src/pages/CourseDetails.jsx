import React, { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import courses from "../data/courses";
import "./CourseDetails.css";

function CourseDetails() {
  // useParams reads the ":id" part of the URL.
  // URL /courses/3  →  id = "3" (always a STRING).
  const { id } = useParams();

  // Find the course whose id matches. Number() converts "3" → 3.
  const course = courses.find((item) => item.id === Number(id));

  // useEffect runs AFTER the page renders.
  // Here: scroll to the top whenever the course id changes
  // (otherwise the page could open half-way down).
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  // ===== Course not found (e.g. /courses/99) =====
  // Early return: show an error card instead of crashing on "course.title".
  if (!course) {
    return (
      <section className="details-notfound">
        <i className="bi bi-exclamation-circle"></i>
        <h2>Course not found</h2>
        <p>The course you are looking for does not exist.</p>
        <Link to="/courses" className="details-btn">
          Back to courses
        </Link>
      </section>
    );
  }

  // Related courses = same category, but not this course. Show max 3.
  const relatedCourses = courses
    .filter((item) => item.category === course.category && item.id !== course.id)
    .slice(0, 3);

  // Static list shown in the "This course includes" box.
  const includes = [
    { icon: "bi-play-circle", text: `${course.lessons} video lessons` },
    { icon: "bi-file-earmark-text", text: "Assignments and quizzes" },
    { icon: "bi-calendar-check", text: "Attendance tracking" },
    { icon: "bi-patch-check", text: "Certificate of completion" },
  ];

  return (
    <section className="details-page">
      {/* Back link to the catalogue */}
      <Link to="/courses" className="details-back">
        <i className="bi bi-arrow-left"></i> Back to courses
      </Link>

      {/* ===== Top area: info (left) + enrol card (right) ===== */}
      <div className="details-layout">
        {/* ----- Left: course information ----- */}
        <div className="details-main">
          <div className="details-tags">
            <span className="details-category">{course.category}</span>
            <span className="details-level">{course.level}</span>
          </div>

          <h1>{course.title}</h1>
          <p className="details-description">{course.description}</p>

          {/* Quick facts row */}
          <div className="details-meta">
            <span><i className="bi bi-person"></i> {course.instructor}</span>
            <span><i className="bi bi-star-fill"></i> {course.rating} rating</span>
            <span><i className="bi bi-people"></i> {course.students} students</span>
          </div>

          {/* About box */}
          <div className="details-box">
            <h3>About this course</h3>
            <p>
              This {course.level.toLowerCase()} course runs for {course.duration} and
              is taught by {course.instructor}. You will learn through {course.lessons}{" "}
              structured lessons, hands-on assignments and regular assessments.
            </p>
          </div>

          {/* Includes list: .map() turns the array into list items */}
          <div className="details-box">
            <h3>This course includes</h3>
            <ul className="details-includes">
              {includes.map((item) => (
                <li key={item.text}>
                  <i className={`bi ${item.icon}`}></i> {item.text}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* ----- Right: enrol card ----- */}
        <aside className="details-card">
          <span className="details-card-icon">
            <i className={`bi ${course.icon}`}></i>
          </span>

          <ul className="details-card-list">
            <li><span>Duration</span><strong>{course.duration}</strong></li>
            <li><span>Lessons</span><strong>{course.lessons}</strong></li>
            <li><span>Level</span><strong>{course.level}</strong></li>
            <li><span>Students</span><strong>{course.students}</strong></li>
          </ul>

          {/* Enrolling needs an account → send to Register (built in Phase 3) */}
          <Link to="/register" className="details-btn">
            Enrol now <i className="bi bi-arrow-right"></i>
          </Link>
          <p className="details-card-note">Free for registered students</p>
        </aside>
      </div>

      {/* ===== Related courses (only shown if there are any) ===== */}
      {relatedCourses.length > 0 && (
        <div className="details-related">
          <h2>Related <span>courses</span></h2>

          <div className="related-grid">
            {relatedCourses.map((item) => (
              <Link to={`/courses/${item.id}`} className="related-card" key={item.id}>
                <span className="related-icon">
                  <i className={`bi ${item.icon}`}></i>
                </span>
                <div>
                  <h4>{item.title}</h4>
                  <p>{item.instructor}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}

export default CourseDetails;