import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./components/StudentLogin.jsx";
import Tlogin from "./components/TeacherLogin.jsx";
import HomePage from "./Pages/HomePage.jsx";
import StudentPage from "./Pages/2ndPages.jsx/StudentPage.jsx";
import TeacherPage from "./Pages/2ndPages.jsx/TeacherPage.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />}>
          <Route index element={<HomePage />} />
          <Route path="studentLogin" element={<Login />} />
          <Route path="teacherLogin" element={<Tlogin />} />
          <Route path="studentPage" element={<StudentPage />} />
          <Route path="teacherPage" element={<TeacherPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>
);
