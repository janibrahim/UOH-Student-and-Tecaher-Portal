import React from "react";
import "./StudentPage.css";
import { useLocation, Link } from "react-router-dom";

const StudentPage = () => {
  const location = useLocation();
  const { name, swem, section, attendance, program } = location.state || {};

  return (
    <div className="student-page">
      <h1>{name} Dashboard</h1>
      <p>This is the Student Dashboard</p>

      <ul>
        <h2>Welcome : {name}</h2>
        <p>Class : {swem}</p>
        <p>Section : {section}</p>
        <p>Program : {program}</p>
        <p>Attendance : {attendance}</p>
      </ul>

      <button>
        <Link to="/studentLogin">Log Out</Link>
      </button>
    </div>
  );
};

export default StudentPage;
