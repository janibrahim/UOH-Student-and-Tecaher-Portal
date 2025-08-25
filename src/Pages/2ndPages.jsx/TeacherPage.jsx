import React from "react";
import "./TeacherPage.css";
import { useLocation } from "react-router-dom";
import { Link } from "react-router-dom";

const TeacherPage = () => {
  const location = useLocation();
  const { name, subject, classes, attendence } = location.state || {};

  return (
    <div className="teacher-page">
      <h1>{name} Dashboard</h1>
      <p>This is the Teacher Dashboard. Here you can manage:</p>
      <ul>
        <h2>Welcome : {name}</h2>
        <p>Subject : {subject}</p>
        <p>Classes : {classes.join(", ")}</p>
        <p>Attendance : {attendence}</p>
      </ul>
      <button> <Link to={'/teacherLogin'}>Log Out</Link></button>
    </div>
  );
};

export default TeacherPage;
