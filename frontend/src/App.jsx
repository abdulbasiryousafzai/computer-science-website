import Home from "./components/home-page/Home";
import About from "./components/about-us/About"
import Department from "./components/department/Department"
import DepartmentInfo from "./components/department/DepartmentInfo"
import Courses from "./components/academy/Courses";
import Seminar from "./components/academy/Seminar";
import InternShip from "./components/academy/InternShip";
import Committee from "./components/academy/Committee";
import Resarch from "./components/research/Resarch";
import FacultyResarch from "./components/research/FacultyResarch";
import Finalyearproject from "./components/research/Finalyearproject";
import TopStudent from "./components/student/TopStudent";
import StudentProject from "./components/student/StudentProject";
import Result from "./components/student/Result";
import News from "./components/news-events/News";
import Documents from "./components/academy/Documents";

import { BrowserRouter, Route,Routes } from "react-router-dom";
import { useEffect, useState } from "react";

import AdminDashboard from "./components/admin/AdminDashboard";
import TranslationProvider from "./components/TranslationProvider";
import Login from "./components/admin/Login";
import RequireAdminAuth from "./components/admin/RequireAdminAuth";


function App() {
  // Get saved language from localStorage
  // This syncs with useTranslation hook in Header.jsx
  const [savedLanguage, setSavedLanguage] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('siteLanguage') || 'en';
    }
    return 'en';
  });

  // Listen for localStorage changes (when user selects language from Header)
  useEffect(() => {
    const handleStorageChange = () => {
      const saved = localStorage.getItem('siteLanguage');
      if (saved && saved !== savedLanguage) {
        setSavedLanguage(saved);
      }
    };

    // Check for changes every second
    const interval = setInterval(handleStorageChange, 1000);
    return () => clearInterval(interval);
  }, [savedLanguage]);

  return (
    // <AdminDashboard />

    <TranslationProvider savedLanguage={savedLanguage}>
      <BrowserRouter>
    <Routes>
    <Route path='/' element={<Home />} />
    <Route path="/documents" element={<Documents />} />
    <Route path="/about" element={<About />} />
    <Route path="/department" element={<Department />} />
    <Route path="/department/:id" element={<DepartmentInfo />} />
    <Route path="/courses" element={<Courses />} />
    <Route path="/seminar" element={<Seminar />} />
    <Route path="/internship" element={<InternShip />} />
    <Route path="/committee" element={<Committee />} />
    <Route path="/research" element={<Resarch />} />
    <Route path="/faculty-research" element={<FacultyResarch />} />
    <Route path="/final-year" element={<Finalyearproject />} />
    <Route path="/top-student" element={<TopStudent />} />
    <Route path="/student-project" element={<StudentProject />} />
    <Route path="/result" element={<Result />} />
    <Route path="/news" element={<News />} />
	<Route path="/admin" element={<RequireAdminAuth><AdminDashboard /></RequireAdminAuth>} />
  <Route path="/admin/login" element={<Login redirectTo="/admin" />} />
  <Route path="/login" element={<Login redirectTo="/admin" />} />
    </Routes>
    </BrowserRouter>
    </TranslationProvider>

   
  );
}

export default App;
