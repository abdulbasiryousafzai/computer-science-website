import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import Header from "../home-page/Header";
import FacultyResarch from "./FacultyResarch";
import Finalyearproject from "./Finalyearproject";
import Footer from "../home-page/Footer";

export default function Resarch() {
  const facultyRef = useRef(null);
  const finalRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    const hash = location.hash;
    if (hash === "#faculty" && facultyRef.current) {
      facultyRef.current.scrollIntoView({ behavior: "smooth" });
    } else if (hash === "#final" && finalRef.current) {
      finalRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [location.hash]);

  return (
    <div>
      <Header />
      <div ref={facultyRef} className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-blue-50">
        <FacultyResarch />
      </div>
      <div ref={finalRef}>
        <Finalyearproject />
      </div>
   
    </div>
  );
}
