import React from "react";
import "./Navbar.css";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <div className="Navbar">
      <div className="navbar bg-base-100 shadow-sm">
        <div className="navbar-start">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {" "}
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />{" "}
              </svg>
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
            >
              <li>
                <Link to={"/"}>Home</Link>
              </li>
              <li>
                <a>Login</a>
                <ul className="p-2">
                  <li className="w-100">
                    <Link to={"/studentLogin"}>Student Login</Link>
                  </li>
                  <li>
                    <Link to={"/teacherLogin"}>Teacher Login</Link>
                  </li>
                </ul>
              </li>
              <li>
                <a target="blank_" href="https://uoh-gpa-cgpa-calculator4vqc.vercel.app/">UOH Gpa/CGpa Calculator</a>
              </li>
              <li>
                <a target="blank_" href="https://www.uoh.edu.pk/">University Of Haripur</a>
              </li>
              <li>
                <a target="blank_" href="https://github.com/janibrahim/">My GitHub</a>
              </li>
            </ul>
          </div>
          <div className="nav-logo">
            <Link to={"/"}>
              <img
                className="uoh-logo"
                src="https://upload.wikimedia.org/wikipedia/en/thumb/6/63/University_of_Haripur_%28logo%29.jpg/250px-University_of_Haripur_%28logo%29.jpg"
                alt=""
              />
              <h3>UOH PORTAL</h3>
            </Link>
          </div>
        </div>
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1">
            <li>
              <Link to={"/"}>Home</Link>
            </li>
            <li>
              <details>
                <summary>Login</summary>
                <ul className="p-2">
                  <li>
                    <Link to={"/studentLogin"}>Student Login</Link>
                  </li>
                  <li>
                    <Link to={"/teacherLogin"}>Teacher Login</Link>
                  </li>
                </ul>
              </details>
            </li>
            <li>
              <a target="blank_" href="https://uoh-gpa-cgpa-calculator4vqc.vercel.app/">UOH Gpa/CGpa Calculator</a>
            </li>
            <li>
              <a target="blank_" href="https://github.com/janibrahim/">My GitHub</a>
            </li>
          </ul>
        </div>
        <div className="navbar-end">
          <a className="nav-btn" target="blank_" href="https://ibrahimsfdc.netlify.app/">Jan Ibrahim</a>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
