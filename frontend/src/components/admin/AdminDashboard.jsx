import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {

  FaUsers,
  FaBook,
  FaProjectDiagram,
  FaBars,
  FaArrowLeft,
  FaChalkboardTeacher,
  FaCog,
  FaBriefcase,
  FaChalkboard,
  FaEye,
  FaNewspaper,
  FaBuilding,
  FaFlask,
  FaFileAlt,
  FaTimes,
  FaMicroscope,
  FaBullhorn,
  FaClipboardList,
} from "react-icons/fa";

const StatCard = ({
  title,
  value,
  subtitle,
  icon: Icon,
  iconColorClass,
  gradientFrom,
  gradientTo,
  visual,
}) => {
  return (
    <div
      className="group relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/10 via-white/5 to-white/0 p-4 md:p-6 shadow-[0_10px_30px_rgba(17,24,39,0.10)] backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-white/20 hover:shadow-[0_18px_50px_rgba(17,24,39,0.18)]"
    >
      {/* probability graph background grid + glow */}
      <div className="pointer-events-none absolute inset-0 opacity-100">
        <div
          className={`absolute inset-0 bg-gradient-to-br ${gradientFrom} ${gradientTo} opacity-[0.06]`}
        />
        <div
          className="absolute inset-0 [background-image:linear-gradient(to_right,rgba(0,0,0,0.07)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,0,0,0.07)_1px,transparent_1px)] [background-size:24px_24px] opacity-70"
        />
        <div
          className="absolute -top-20 left-1/2 h-56 w-56 -translate-x-1/2 rounded-full bg-white opacity-25 blur-2xl transition-opacity duration-300 group-hover:opacity-30"
        />
      </div>

      <div className="relative flex items-start justify-between gap-3">
        <div>
          <p className="text-xs md:text-sm font-semibold tracking-wide text-gray-600">
            {title}
          </p>
          <div className="mt-2 flex items-end gap-2">
            <span className="text-2xl md:text-3xl font-extrabold text-gray-900 tabular-nums">
              {value}
            </span>
          </div>
          <p className="mt-1 text-xs md:text-sm text-gray-500">{subtitle}</p>
        </div>

        <div className="flex h-10 w-10 md:h-12 md:w-12 items-center justify-center rounded-xl bg-white/60 ring-1 ring-black/5">
          {Icon ? <Icon className={`text-xl md:text-2xl ${iconColorClass || ""}`} /> : null}
        </div>
      </div>

      {/* probability/statistics visual area */}
      <div className="relative mt-4">
        <div className="rounded-2xl bg-white/60 p-3 ring-1 ring-black/5">
          <div className="relative overflow-hidden rounded-xl bg-white/40">
            <div
              className={`pointer-events-none absolute inset-0 bg-gradient-to-r ${gradientFrom} ${gradientTo} opacity-0 transition-opacity duration-300 group-hover:opacity-100`}
            />
            <div className="relative">{visual}</div>
          </div>
        </div>
      </div>

      {/* bottom accent bar */}
      <div
        className={`pointer-events-none absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r ${gradientFrom} ${gradientTo} opacity-0 transition-opacity duration-300 group-hover:opacity-100`}
      />
    </div>
  );
};




import ManageStudents from "./ManageStudents";
import UpdateCourses from "./UpdateCourses";
import ReviewProjects from "./ReviewProjects";

import ManageTeachers from "./ManageTeachers";
import ManageStudentProjects from "./ManageStudentProjects";
import ManageInternships from "./ManageInternships";
import ManageSeminars from "./ManageSeminars";
import ManageMissionVision from "./ManageMissionVision";
import ManageNews from "./ManageNews";
import ManageDepartments from "./ManageDepartments";
import ManageResearch from "./ManageResearch";
import ManageResults from "./ManageResults";
import ManageCommittee from "./ManageCommittee";
import ManageCommiteeMember from "./ManagesCommitteeMember";

import Settings from "./Settings";
import ManageDocuments from "./ManageDocuments";
import { FaDochub } from "react-icons/fa6";

const clampNumber = (n) => {
  if (typeof n !== "number" || Number.isNaN(n) || !Number.isFinite(n)) return 0;
  return Math.max(0, n);
};

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [currentView, setCurrentView] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = () => {
    sessionStorage.removeItem("auth_token");
    navigate("/login");
  };


  const API_URL_TOP_STUDENTS = "http://localhost:8000/api/V1/top-students";
  const API_URL_TEACHERS = "http://localhost:8000/api/V1/teachers";
  const API_URL_FINAL_YEAR_PROJECTS = "http://localhost:8000/api/V1/finalyearprojects";
  const API_URL_INTERNSHIPS = "http://localhost:8000/api/V1/internships";
  const API_URL_SEMINARS = "http://localhost:8000/api/V1/seminars";
  const API_URL_RESEARCH = "http://localhost:8000/api/V1/research";
  const API_URL_NEWS = "http://localhost:8000/api/V1/news";
  const API_URL_RESULTS = "http://localhost:8000/api/V1/results";

  const [topStudentsCount, setTopStudentsCount] = useState(0);
  const [totalTeachersCount, setTotalTeachersCount] = useState(0);
  const [finalYearProjectsCount, setFinalYearProjectsCount] = useState(0);
  const [totalInternshipsCount, setTotalInternshipsCount] = useState(0);
  const [totalSeminarsCount, setTotalSeminarsCount] = useState(0);
  const [totalResultCount, setTotalResultCount] = useState(0);
  const [totalResearchCount, setTotalResearchCount] = useState(0);
  const [totalNewsCount, setTotalNewsCount] = useState(0);

  useEffect(() => {
    const fetchTotalFromEndpoint = async (url, setState) => {
      try {
        const res = await fetch(url);
        const json = await res.json();

        const total = json?.meta?.total ?? json?.total;
        if (typeof total === "number") {
          setState(total);
          return;
        }

        const arr = json?.data ?? json;
        setState(Array.isArray(arr) ? arr.length : 0);
      } catch {
        setState(0);
      }
    };

    fetchTotalFromEndpoint(
      `${API_URL_TOP_STUDENTS}?page=1&perPage=1000`,
      setTopStudentsCount
    );
    fetchTotalFromEndpoint(`${API_URL_TEACHERS}?page=1&perPage=1000`, setTotalTeachersCount);
    fetchTotalFromEndpoint(
      `${API_URL_FINAL_YEAR_PROJECTS}?page=1&perPage=1000`,
      setFinalYearProjectsCount
    );
    fetchTotalFromEndpoint(`${API_URL_INTERNSHIPS}?page=1&perPage=1000`, setTotalInternshipsCount);
    fetchTotalFromEndpoint(`${API_URL_SEMINARS}?page=1&perPage=1000`, setTotalSeminarsCount);

    // Correct endpoints (no more API_URL_RESULT used for news/research)
    fetchTotalFromEndpoint(`${API_URL_RESULTS}?page=1&perPage=1000`, setTotalResultCount);
    fetchTotalFromEndpoint(`${API_URL_NEWS}?page=1&perPage=1000`, setTotalNewsCount);
    fetchTotalFromEndpoint(`${API_URL_RESEARCH}?page=1&perPage=1000`, setTotalResearchCount);
  }, []);

  // Values used by charts/cards (only backend-derived counts)
  const top = clampNumber(topStudentsCount);
  const teachers = clampNumber(totalTeachersCount);
  const projects = clampNumber(finalYearProjectsCount);
  const internships = clampNumber(totalInternshipsCount);
  const seminars = clampNumber(totalSeminarsCount);
  const research = clampNumber(totalResearchCount);
  const news = clampNumber(totalNewsCount);
  const results = clampNumber(totalResultCount);

  const safeDash = (numerator, denominator, scale = 100, max = 100) => {
    if (denominator <= 0) return 0;
    const pct = (numerator / denominator) * scale;
    if (!Number.isFinite(pct)) return 0;
    return Math.max(0, Math.min(max, pct));
  };

  const handleViewChange = (view) => {
    setCurrentView(view);
    setSidebarOpen(false);
  };

  const renderContent = () => {
    switch (currentView) {
      case "manage-students":
        return <ManageStudents />;
      case "update-courses":
        return <UpdateCourses />;
      case "review-projects":
        return <ReviewProjects />;
      case "manage-teachers":
        return <ManageTeachers />;
      case "manage-student-projects":
        return <ManageStudentProjects />;
      case "manage-internships":
        return <ManageInternships />;
      case "manage-seminars":
        return <ManageSeminars />;
      case "manage-mission-vision":
        return <ManageMissionVision />;
      case "manage-news":
        return <ManageNews />;
      case "manage-departments":
        return <ManageDepartments />;
      case "manage-research":
        return <ManageResearch />;
      case "manage-results":
        return <ManageResults />;
      case "manage-committee-member":
        return <ManageCommiteeMember />;
      case "manage-committee":
        return <ManageCommittee />;
      case "manage-documents":
        return <ManageDocuments />;
      case "settings":
        return <Settings />;
      default:
        return (
          <>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6 md:mb-8">Dashboard Overview</h1>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-6 md:mb-8">
              <StatCard
                title="Total Top Students"
                value={top}
                subtitle="Recognized Students"
                icon={FaUsers}
                iconColorClass="text-blue-500"
                gradientFrom="from-blue-500"
                gradientTo="to-indigo-600"
                visual={
                  <div className="relative w-24 md:w-28 h-24 md:h-28 mx-auto">
                    <svg className="w-24 md:w-28 h-24 md:h-28 transform -rotate-90" viewBox="0 0 36 36">
                      <path
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                        fill="none"
                        stroke="#E5E7EB"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                      />
                      <path
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                        fill="none"
                        stroke="url(#blueGradient)"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeDasharray={`${safeDash(top, 50, 100, 100)}, 100`}
                        className="animate-pulse"
                      />
                      <defs>
                        <linearGradient id="blueGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#3B82F6" />
                          <stop offset="100%" stopColor="#1D4ED8" />
                        </linearGradient>
                      </defs>
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-xl md:text-2xl font-extrabold text-gray-900 tabular-nums">
                        {top}
                      </span>
                    </div>
                  </div>
                }
              />

              <StatCard
                title="Total Teachers"
                value={teachers}
                subtitle="Faculty Members"
                icon={FaChalkboardTeacher}
                iconColorClass="text-emerald-500"
                gradientFrom="from-emerald-500"
                gradientTo="to-teal-600"
                visual={
                  <div className="relative w-24 md:w-28 h-12 md:h-14 mx-auto overflow-hidden">
                    <svg className="w-24 md:w-28 h-24 md:h-28" viewBox="0 0 36 18">
                      <path
                        d="M2 16 A14 14 0 0 1 34 16"
                        fill="none"
                        stroke="#E5E7EB"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                      />
                      <path
                        d="M2 16 A14 14 0 0 1 34 16"
                        fill="none"
                        stroke="url(#greenGradient)"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeDasharray={`${safeDash(teachers, 20, 32, 32)}, 32`}
                        className="animate-pulse"
                      />
                      <defs>
                        <linearGradient id="greenGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor="#10B981" />
                          <stop offset="100%" stopColor="#059669" />
                        </linearGradient>
                      </defs>
                    </svg>
                    <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-1">
                      <span className="text-xl md:text-2xl font-extrabold text-gray-900 tabular-nums">
                        {teachers}
                      </span>
                    </div>
                  </div>
                }
              />

              <StatCard
                title="Total Projects"
                value={projects}
                subtitle="Student & Final Year Projects"
                icon={FaProjectDiagram}
                iconColorClass="text-purple-500"
                gradientFrom="from-purple-500"
                gradientTo="to-indigo-700"
                visual={
                  <div className="w-full">
                    <div className="flex items-end justify-center space-x-1 md:space-x-2 mb-2 h-16 md:h-20">
                      <div className="w-2 md:w-3 bg-gradient-to-t from-purple-600 to-purple-400 rounded-t animate-pulse" style={{ height: "60%" }} />
                      <div className="w-2 md:w-3 bg-gradient-to-t from-purple-500 to-purple-300 rounded-t animate-pulse" style={{ height: "80%", animationDelay: "0.1s" }} />
                      <div className="w-2 md:w-3 bg-gradient-to-t from-purple-400 to-purple-200 rounded-t animate-pulse" style={{ height: "40%", animationDelay: "0.2s" }} />
                      <div className="w-2 md:w-3 bg-gradient-to-t from-purple-300 to-purple-100 rounded-t animate-pulse" style={{ height: "70%", animationDelay: "0.3s" }} />
                      <div className="w-2 md:w-3 bg-gradient-to-t from-purple-500 to-purple-300 rounded-t animate-pulse" style={{ height: "90%", animationDelay: "0.4s" }} />
                    </div>
                    <div className="text-center">
                      <p className="text-lg md:text-xl font-extrabold text-gray-900 tabular-nums">{projects}</p>
                    </div>
                  </div>
                }
              />

              <StatCard
                title="Total Internships"
                value={internships}
                subtitle="Available Opportunities"
                icon={FaBriefcase}
                iconColorClass="text-orange-500"
                gradientFrom="from-orange-500"
                gradientTo="to-red-600"
                visual={
                  <div className="relative w-24 md:w-28 h-24 md:h-28 mx-auto">
                    <svg className="w-24 md:w-28 h-24 md:h-28 transform -rotate-90" viewBox="0 0 36 36">
                      <path
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                        fill="none"
                        stroke="#E5E7EB"
                        strokeWidth="3"
                      />
                      <path
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                        fill="none"
                        stroke="url(#orangeGradient)"
                        strokeWidth="3"
                        strokeDasharray={`${safeDash(internships, 30, 100, 100)}, 100`}
                        className="animate-pulse"
                      />
                      <defs>
                        <linearGradient id="orangeGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#F97316" />
                          <stop offset="100%" stopColor="#EA580C" />
                        </linearGradient>
                      </defs>
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-xl md:text-2xl font-extrabold text-gray-900 tabular-nums">
                        {internships}
                      </span>
                    </div>
                  </div>
                }
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-6 md:mb-8">
              <StatCard
                title="Total Seminars"
                value={seminars}
                subtitle="Total Seminars"
                icon={FaChalkboard}
                iconColorClass="text-pink-500"
                gradientFrom="from-pink-500"
                gradientTo="to-rose-600"
                visual={
                  <div className="relative w-20 h-20 mx-auto">
                    <svg className="w-20 h-20 transform -rotate-90" viewBox="0 0 36 36">
                      <path
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                        fill="none"
                        stroke="#FCE7F3"
                        strokeWidth="2"
                      />
                      <path
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                        fill="none"
                        stroke="#EC4899"
                        strokeWidth="2"
                        strokeDasharray={`${safeDash(seminars, 20, 100, 100)}, 100`}
                        className="animate-pulse"
                      />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-lg md:text-xl font-extrabold text-gray-900 tabular-nums">{seminars}</span>
                    </div>
                  </div>
                }
              />

              <StatCard
                title="Research Projects"
                value={research}
                subtitle="Research Projects"
                icon={FaMicroscope}
                iconColorClass="text-violet-500"
                gradientFrom="from-violet-500"
                gradientTo="to-indigo-700"
                visual={
                  <div className="w-full">
                    <div className="mx-auto w-16 h-16 md:w-18 md:h-18">
                      <svg className="w-16 h-16 md:w-18 md:h-18" viewBox="0 0 24 24">
                        <polygon points="12,2 22,8 22,16 12,22 2,16 2,8" fill="none" stroke="#EDE9FE" strokeWidth="1.5" />
                        <polygon
                          points="12,2 22,8 22,16 12,22 2,16 2,8"
                          fill="none"
                          stroke="#8B5CF6"
                          strokeWidth="1.5"
                          strokeDasharray={`${safeDash(research, 10, 36, 36)}, 36`}
                          className="animate-pulse"
                        />
                      </svg>
                      <div className="-mt-9 text-center">
                        <span className="text-lg font-extrabold text-gray-900 tabular-nums">{research}</span>
                      </div>
                    </div>
                  </div>
                }
              />

              <StatCard
                title="News Articles"
                value={news}
                subtitle="News Articles"
                icon={FaNewspaper}
                iconColorClass="text-red-500"
                gradientFrom="from-red-500"
                gradientTo="to-rose-600"
                visual={
                  <div className="relative w-16 h-16 md:w-18 md:h-18 mx-auto">
                    <svg className="w-16 h-16 md:w-18 md:h-18" viewBox="0 0 24 24">
                      <path d="M2 12 Q6 6 12 12 T22 12 V20 H2 Z" fill="none" stroke="#FEF2F2" strokeWidth="1.5" />
                      <path
                        d="M2 12 Q6 6 12 12 T22 12"
                        fill="none"
                        stroke="#EF4444"
                        strokeWidth="1.5"
                        strokeDasharray={`${safeDash(news, 30, 20, 20)}, 20`}
                        className="animate-pulse"
                      />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-lg font-extrabold text-gray-900 tabular-nums">{news}</span>
                    </div>
                  </div>
                }
              />

              <StatCard
                title="Exam Results"
                value={results}
                subtitle="Exam Results"
                icon={FaClipboardList}
                iconColorClass="text-emerald-500"
                gradientFrom="from-emerald-500"
                gradientTo="to-teal-600"
                visual={
                  <div className="relative w-16 h-16 md:w-18 md:h-18 mx-auto">
                    <svg className="w-16 h-16 md:w-18 md:h-18" viewBox="0 0 24 24">
                      <path d="M12 2 L15 8 L22 9 L17 14 L18.5 21 L12 17.5 L5.5 21 L7 14 L2 9 L9 8 Z" fill="none" stroke="#ECFDF5" strokeWidth="1.5" />
                      <path
                        d="M12 2 L15 8 L22 9 L17 14 L18.5 21 L12 17.5 L5.5 21 L7 14 L2 9 L9 8 Z"
                        fill="none"
                        stroke="#10B981"
                        strokeWidth="1.5"
                        strokeDasharray={`${safeDash(results, 50, 48, 48)}, 48`}
                        className="animate-pulse"
                      />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-lg font-extrabold text-gray-900 tabular-nums">{results}</span>
                    </div>
                  </div>
                }
              />
            </div>
          </>
        );
    }
  };

  return (

    <div className="flex min-h-screen bg-gray-100">
      {/* Logout + Home buttons (top-right) */}
      <div className="fixed top-4 right-4 z-50 flex items-center gap-2">
        <button
          onClick={() => navigate("/")}
          className="bg-white text-gray-800 px-4 py-2 rounded-lg shadow-lg text-sm font-semibold hover:bg-gray-100 transition-colors border border-gray-200"
        >
          Website
        </button>

        <button
          onClick={handleLogout}
          className="bg-red-600 text-white px-4 py-2 rounded-lg shadow-lg text-sm font-semibold hover:bg-red-700 transition-colors"
        >
          Logout
        </button>
      </div>


      {/* Mobile menu button */}
      <div className="lg:hidden fixed top-4 left-4 z-50">
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="bg-white p-2 rounded-md shadow-lg text-gray-600 hover:text-gray-900"
        >
          {sidebarOpen ? <FaTimes size={20} /> : <FaBars size={20} />}
        </button>
      </div>

      {/* Sidebar */}
      <div
        className={`fixed inset-y-0 left-0 z-40 w-64 bg-white shadow-lg transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="p-4 md:p-6">
          <h2 className="text-xl md:text-2xl font-bold text-gray-800 mb-6 md:mb-8">Admin Panel</h2>
          <nav className="space-y-2 md:space-y-4">
            <button
              onClick={() => handleViewChange("dashboard")}
              className={`w-full text-left py-2 md:py-3 px-3 md:px-4 rounded-lg transition-colors duration-300 font-semibold text-sm md:text-base ${
                currentView === "dashboard"
                  ? "bg-blue-500 text-white"
                  : "bg-blue-100 text-blue-700 hover:bg-blue-200"
              }`}
            >
              <FaBars className="inline mr-2 md:mr-3" />
              Dashboard
            </button>

            <button
              onClick={() => handleViewChange("manage-students")}
              className={`w-full text-left py-2 md:py-3 px-3 md:px-4 rounded-lg transition-colors duration-300 font-semibold text-sm md:text-base ${
                currentView === "manage-students"
                  ? "bg-blue-500 text-white"
                  : "bg-blue-100 text-blue-700 hover:bg-blue-200"
              }`}
            >
              <FaUsers className="inline mr-2 md:mr-3" />
              Manage Students
            </button>

            <button
              onClick={() => handleViewChange("update-courses")}
              className={`w-full text-left py-2 md:py-3 px-3 md:px-4 rounded-lg transition-colors duration-300 font-semibold text-sm md:text-base ${
                currentView === "update-courses"
                  ? "bg-green-500 text-white"
                  : "bg-green-100 text-green-700 hover:bg-green-200"
              }`}
            >
              <FaBook className="inline mr-2 md:mr-3" />
              University Courses
            </button>

            <button
              onClick={() => handleViewChange("review-projects")}
              className={`w-full text-left py-2 md:py-3 px-3 md:px-4 rounded-lg transition-colors duration-300 font-semibold text-sm md:text-base ${
                currentView === "review-projects"
                  ? "bg-purple-500 text-white"
                  : "bg-purple-100 text-purple-700 hover:bg-purple-200"
              }`}
            >
              <FaProjectDiagram className="inline mr-2 md:mr-3" />
              Final Year Projects
            </button>

            <button
              onClick={() => handleViewChange("manage-teachers")}
              className={`w-full text-left py-2 md:py-3 px-3 md:px-4 rounded-lg transition-colors duration-300 font-semibold text-sm md:text-base ${
                currentView === "manage-teachers"
                  ? "bg-indigo-500 text-white"
                  : "bg-indigo-100 text-indigo-700 hover:bg-indigo-200"
              }`}
            >
              <FaChalkboardTeacher className="inline mr-2 md:mr-3" />
              Manage Teachers
            </button>

            <button
              onClick={() => handleViewChange("manage-student-projects")}
              className={`w-full text-left py-2 md:py-3 px-3 md:px-4 rounded-lg transition-colors duration-300 font-semibold text-sm md:text-base ${
                currentView === "manage-student-projects"
                  ? "bg-teal-500 text-white"
                  : "bg-teal-100 text-teal-700 hover:bg-teal-200"
              }`}
            >
              <FaProjectDiagram className="inline mr-2 md:mr-3" />
              Student Projects
            </button>

            <button
              onClick={() => handleViewChange("manage-internships")}
              className={`w-full text-left py-2 md:py-3 px-3 md:px-4 rounded-lg transition-colors duration-300 font-semibold text-sm md:text-base ${
                currentView === "manage-internships"
                  ? "bg-orange-500 text-white"
                  : "bg-orange-100 text-orange-700 hover:bg-orange-200"
              }`}
            >
              <FaBriefcase className="inline mr-2 md:mr-3" />
              Manage Internships
            </button>

            <button
              onClick={() => handleViewChange("manage-seminars")}
              className={`w-full text-left py-2 md:py-3 px-3 md:px-4 rounded-lg transition-colors duration-300 font-semibold text-sm md:text-base ${
                currentView === "manage-seminars"
                  ? "bg-pink-500 text-white"
                  : "bg-pink-100 text-pink-700 hover:bg-pink-200"
              }`}
            >
              <FaChalkboard className="inline mr-2 md:mr-3" />
              Manage Seminars
            </button>

            <button
              onClick={() => handleViewChange("manage-mission-vision")}
              className={`w-full text-left py-2 md:py-3 px-3 md:px-4 rounded-lg transition-colors duration-300 font-semibold text-sm md:text-base ${
                currentView === "manage-mission-vision"
                  ? "bg-cyan-500 text-white"
                  : "bg-cyan-100 text-cyan-700 hover:bg-cyan-200"
              }`}
            >
              <FaEye className="inline mr-2 md:mr-3" />
              Mission Vision
            </button>

            <button
              onClick={() => handleViewChange("manage-news")}
              className={`w-full text-left py-2 md:py-3 px-3 md:px-4 rounded-lg transition-colors duration-300 font-semibold text-sm md:text-base ${
                currentView === "manage-news"
                  ? "bg-red-500 text-white"
                  : "bg-red-100 text-red-700 hover:bg-red-200"
              }`}
            >
              <FaNewspaper className="inline mr-2 md:mr-3" />
              Manage News
            </button>

            <button
              onClick={() => handleViewChange("manage-departments")}
              className={`w-full text-left py-2 md:py-3 px-3 md:px-4 rounded-lg transition-colors duration-300 font-semibold text-sm md:text-base ${
                currentView === "manage-departments"
                  ? "bg-lime-500 text-white"
                  : "bg-lime-100 text-lime-700 hover:bg-lime-200"
              }`}
            >
              <FaBuilding className="inline mr-2 md:mr-3" />
              Departments
            </button>

            <button
              onClick={() => handleViewChange("manage-research")}
              className={`w-full text-left py-2 md:py-3 px-3 md:px-4 rounded-lg transition-colors duration-300 font-semibold text-sm md:text-base ${
                currentView === "manage-research"
                  ? "bg-violet-500 text-white"
                  : "bg-violet-100 text-violet-700 hover:bg-violet-200"
              }`}
            >
              <FaFlask className="inline mr-2 md:mr-3" />
              Manage Research
            </button>

            <button
              onClick={() => handleViewChange("manage-results")}
              className={`w-full text-left py-2 md:py-3 px-3 md:px-4 rounded-lg transition-colors duration-300 font-semibold text-sm md:text-base ${
                currentView === "manage-results"
                  ? "bg-emerald-500 text-white"
                  : "bg-emerald-100 text-emerald-700 hover:bg-emerald-200"
              }`}
            >
              <FaFileAlt className="inline mr-2 md:mr-3" />
              Manage Results
            </button>

            <button
              onClick={() => handleViewChange("manage-committee")}
              className={`w-full text-left py-2 md:py-3 px-3 md:px-4 rounded-lg transition-colors duration-300 font-semibold text-sm md:text-base ${
                currentView === "manage-committee"
                  ? "bg-indigo-600 text-white"
                  : "bg-indigo-100 text-indigo-700 hover:bg-indigo-200"
              }`}
            >
              <FaFileAlt className="inline mr-2 md:mr-3" />
              Manage committee
            </button>

            <button
              onClick={() => handleViewChange("manage-committee-member")}
              className={`w-full text-left py-2 md:py-3 px-3 md:px-4 rounded-lg transition-colors duration-300 font-semibold text-sm md:text-base ${
                currentView === "manage-committee-member"
                  ? "bg-fuchsia-600 text-white"
                  : "bg-fuchsia-100 text-fuchsia-700 hover:bg-fuchsia-200"
              }`}
            >
              <FaFileAlt className="inline mr-2 md:mr-3" />
              Committee Member
            </button>

{/* //////////////////////////////////// */}
  <button
              onClick={() => handleViewChange("manage-documents")}
              className={`w-full text-left py-2 md:py-3 px-3 md:px-4 rounded-lg transition-colors duration-300 font-semibold text-sm md:text-base ${
                currentView === "manage-documents"
                  ? "bg-yellow-900 text-white"
                  : "bg-yellow-300 text-yellow-900 hover:bg-yellow-400"
              }`}
            >
              <FaDochub className="inline mr-2 md:mr-3" />
              Manage Docunets
            </button>


{/* /////////////////////////////////////////////// */}
            <button
              onClick={() => handleViewChange("settings")}
              className={`w-full text-left py-2 md:py-3 px-3 md:px-4 rounded-lg transition-colors duration-300 font-semibold text-sm md:text-base ${
                currentView === "settings"
                  ? "bg-yellow-500 text-white"
                  : "bg-yellow-100 text-yellow-700 hover:bg-yellow-200"
              }`}
            >
              <FaCog className="inline mr-2 md:mr-3" />
              Settings
            </button>
          </nav>
        </div>
      </div>

      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-30 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <div className="flex-1 p-4 md:p-6 lg:ml-0">
        {currentView !== "dashboard" && (
          <button
            onClick={() => handleViewChange("dashboard")}
            className="mb-4 flex items-center text-blue-600 hover:text-blue-800 transition-colors duration-300 text-sm md:text-base"
          >
            <FaArrowLeft className="mr-2" />
            Back to Dashboard
          </button>
        )}
        {renderContent()}
      </div>
    </div>
  );
}

