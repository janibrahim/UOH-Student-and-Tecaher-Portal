import { Outlet } from "react-router-dom";
import "./App.css";
import Footer from "./Pages/Footer";
import Navbar from "./Pages/Navbar";

function App() {
  return (
    <>
      <Navbar />
        <Outlet/>
      <Footer />
    </>
  );
}

export default App;
