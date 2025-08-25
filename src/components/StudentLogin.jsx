import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./StudentLogin.css";

const Login = () => {
  const students = {
    Ibrahim: {
      password: "jan@editz1",
      name: "Jan Ibrahim",
      swem: "BS - CS",
      section: "A",
      attendance: "90%",
      program: "Computer Science",
    },
    Ali: {
      password: "ali@123",
      name: "Ali Khan",
      swem : "BS - IT",
      section: "B",
      attendance: "85%",
      program: "Information Technology",
    },
    Sara: {
      password: "sara@456",
      name: "Sara Ahmed",
      swem: "BS - SE",
      section: "C",
      attendance: "92%",
      program: "Software Engineering",
    },
    Fawad: {
      password: "fawad@789",
      name: "Fawad Malik",
      swem: "BBA",
      section: "A",
      attendance: "88%",
      program: "Business Administration",
    },
    Hina: {
      password: "hina@321",
      name: "Hina Gul",
      swem: "BS - CS",
      section: "B",
      attendance: "95%",
      program: "Computer Science",
    },
    Usman: {
      password: "usman@654",
      name: "Usman Ali",
      swem: "BS - IT",
      section: "C",
      attendance: "80%",
      program: "Information Technology",
    },
    Maria: {
      password: "maria@111",
      name: "Maria Khan",
      swem: "BS - SE",
      section: "A",
      attendance: "93%",
      program: "Software Engineering",
    },
    Bilal: {
      password: "bilal@222",
      name: "Bilal Ahmed",
      swem: "BS - CS",
      section: "C",
      attendance: "87%",
      program: "Computer Science",
    },
    Noor: {
      password: "noor@333",
      name: "Noor Fatima",
      swem: "BBA",
      section: "B",
      attendance: "91%",
      program: "Business Administration",
    },
    Hamza: {
      password: "hamza@444",
      name: "Hamza Iqbal",
      swem: "BS - IT",
      section: "A",
      attendance: "89%",
      program: "Information Technology",
    },
  };

  const [rollNo, setRollNo] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    // Example: Hardcoded credentials (you can later connect with backend/API)

    if (students[rollNo] && students[rollNo].password === password) {
      navigate("/studentPage", {
        state: { rollNo: rollNo, ...students[rollNo] },
      });
    } else {
      setError("❌ Invalid Roll No or Password!");
    }
  };

  return (
    <div className="student-login-page">
      <div className="login-head">
        <h2>
          Welcome to the <b>UOH</b>
          <br />
          <span>Student Login – Portal</span>
        </h2>
        <div className="login-text">
          <p>
            This section of the portal is designed for students to securely
            access their academic resources. <br /> ✅ Features for Students:
            <br />
            • View courses and grades
            <br />
            • Check class schedules and attendance
            <br />
            • Stay updated with academic notices
            <br />
            Please log in to continue.
          </p>
        </div>
      </div>

      <div className="login-wrapper">
        <form className="login-form" onSubmit={handleSubmit}>
          <h2> Student Login </h2>
          <p>Enter your login details</p>

          <div className="input-container">
            <div className="user">
              <i className="fa-regular fa-user"></i>
              <input
                type="text"
                required
                placeholder="Enter Your Roll No"
                value={rollNo}
                onChange={(e) => setRollNo(e.target.value)}
              />
            </div>
            <div className="password">
              <i className="fa-solid fa-unlock-keyhole"></i>
              <input
                type="password"
                required
                placeholder="Enter Your Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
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

export default Login;
