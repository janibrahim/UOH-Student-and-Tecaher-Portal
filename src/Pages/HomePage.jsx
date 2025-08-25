import "./HomePage.css"; // Assuming you have a CSS file for styling
import { Link } from "react-router-dom";

const HomePage = () => {
  return (
    <div>
      <div className="content">
        <h2>
          Welcome to the <b>UOH</b><br />
          <span>Student & Teacher Portal </span>
        </h2>
        <div className="content-text">
          <p>
            This portal is designed to provide students and teachers of the
            University of Haripur with easy access to academic tools and
            resources.
          </p>
        </div>
        <div className="portal-links">
        <div className="Student-main">
          <h3>Student Portal</h3>
          <p>Access your courses, grades, class schedules, and academic updates.</p>
          <Link to="/studentLogin">
            <button className="Student-btn">Student Portal</button>
          </Link>
        </div>
        <div className="Teacher-main">
          <h3>Teacher Portal</h3>
          <p>Manage courses, upload grades, track attendance, and share announcements.</p>
          <Link to="/teacherLogin">
            <button className="Teacher-btn">Teacher Portal</button>
          </Link>
        </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
