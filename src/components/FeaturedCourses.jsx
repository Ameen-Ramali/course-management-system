import React from "react";
import { Link } from "react-router-dom";
import courses from "../data/courses";
import "./FeaturedCourses.css";

// Use the SAME course data as the Courses and Course Details pages.
// One data file = no mismatches. slice(0, 3) takes only the first 3 courses.
const featuredCourses = courses.slice(0, 3);

function FeaturedCourses() {
  return (
    <section className="featured-courses" id="courses">

      {/* Section heading and introduction */}
      <div className="featured-header">

        <span className="featured-label">
          OUR COURSES
        </span>

        <h2>
          Explore our <span>popular courses</span>
        </h2>

        <p>
          Discover learning opportunities designed to help
          you develop skills and achieve your academic goals.
        </p>

      </div>

      {/* Course cards container */}
      <div className="course-grid">

        {/* map() creates one course card for every object in the array. */}
        {featuredCourses.map((course) => (

          <div className="course-card" key={course.id}>

            {/* Course icon */}
            <div className="course-card-icon">
              <i className={`bi ${course.icon}`}></i>
            </div>

            {/* Course category */}
            <span className="course-category">
              {course.category}
            </span>

            {/* Course title and description */}
            <h3>{course.title}</h3>

            <p>{course.description}</p>

            {/* Course information */}
            <div className="course-info">

              <span>
                <i className="bi bi-play-circle"></i>
                {course.lessons} lessons
              </span>

              <span>
                <i className="bi bi-clock"></i>
                {course.duration}
              </span>

            </div>

            {/* Course level and action */}
            <div className="course-card-footer">

              <span className="course-level">
                {course.level}
              </span>

              {/* Link opens the details page for THIS course, e.g. /courses/2 */}
              <Link to={`/courses/${course.id}`} className="course-link">
                View course
                <i className="bi bi-arrow-right"></i>
              </Link>

            </div>

          </div>

        ))}

      </div>

    </section>
  );
}

export default FeaturedCourses;