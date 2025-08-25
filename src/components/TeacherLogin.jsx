import React from "react";
import "./TeacherLogin.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const TLogin = () => {
  const teachers = {
    Ali: {
      password: "1111",
      subject: "Mathematics",
      classes: ["BSCS-1", "BSCS-2"],
      attendence: '95%',
    },
    Fawad: {
      password: "2222",
      subject: "Physics",
      classes: ["BSIT-3", "BSIT-4"],
      attendence: '100%',
    },
    Sana: {
      password: "3333",
      subject: "Computer Science",
      classes: ["BSSE-1"],
      attendence: '90%'
    },
  };

  const [rollNo, setRollNo] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const handleSubmit = (e) => {
    e.preventDefault();

    // Example: Hardcoded credentials (you can later connect with backend/API)

      if (teachers[rollNo] && teachers[rollNo].password === password) {
      navigate("/teacherPage", {
        state: { name: rollNo, ...teachers[rollNo] },
      });
    } else {
      setError("❌ Invalid Roll No or Password!");
    }
  };

  return (
    <div className="teacher-login-page">
      <div className="Tlogin-head">
        <h2>
          Welcome to the <b>UOH</b>
          <br />
          <span>Teacher Login – Portal</span>
        </h2>
        <div className="Tlogin-text">
          <p>
            This section of the portal is designed for teachers to securely
            access and manage academic resources. ✅ Features for Teachers:{" "}
            <br />
            Manage courses and student records Upload grades and attendance
            Share important announcements Please log in to continue.
          </p>
        </div>
      </div>

      <div className="Tlogin-wrapper">
        <form className="Tlogin-form" action onSubmit={handleSubmit}>
          <h2> Teacher Login</h2>
          <p>Enter your login details</p>
          <div className="Tinput-container">
            <div className="Tuser">
              <i className="fa-regular fa-user"></i>
              <input
                type="text"
                placeholder="Enter Your Roll No"
                required
                value={rollNo}
                onChange={(e) => {
                  setRollNo(e.target.value);
                }}
              />
            </div>
            <div className="Tpassword">
              <i class="fa-solid fa-unlock-keyhole"></i>
              <input
                type="password"
                placeholder="Enter Your Password"
                required
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                }}
              />
            </div>
          </div>
          {error && <p className="error">{error}</p>}
          <button type="submit">Login</button>
        </form>
      </div>
    </div>
  );
};

export default TLogin;
