import { useEffect, useState } from "react";
import Header from "../home-page/Header";
import Footer from "../home-page/Footer";

export default function FinalYearProject() {
  const [projects, setProjects] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  /* ================= FETCH ================= */
  useEffect(() => {
    fetchProject();
  }, []);

  const fetchProject = async () => {
    try {
      const res = await fetch(
        "http://localhost:8000/api/V1/finalyearprojects"
      );

      const data = await res.json();

      setProjects(data.data || []);
    } catch (error) {
      console.error("Failed to fetch projects:", error);
    }
  };

  const nextProject = () => {
    if (projects.length === 0) return;

    setCurrentIndex((prev) => (prev + 1) % projects.length);
  };

  const prevProject = () => {
    if (projects.length === 0) return;

    setCurrentIndex(
      (prev) => (prev - 1 + projects.length) % projects.length
    );
  };

  // Parse students_names
  // First name = supervisor
  // Remaining names = students
  const parseMembers = (names) => {
    if (!names) {
      return {
        supervisor: null,
        students: [],
      };
    }

    const parts = names.split(",").map((n) => n.trim());

    return {
      supervisor: parts[0] || null,
      students: parts.slice(1).filter((n) => n),
    };
  };

  const currentProject = projects[currentIndex];

  const { supervisor, students } = parseMembers(
    currentProject?.students_names
  );

  /* ================= LOADING ================= */
  if (!currentProject) {
    return (
      <>
        <Header />

        <div className="min-h-screen flex items-center justify-center pt-40 bg-slate-900">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>

            <p className="text-gray-300 text-lg">
              Loading projects...
            </p>
          </div>
        </div>

        <Footer />
      </>
    );
  }

  return (
    <>
      <Header />

      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 pt-32 pb-16" >
        {/* ================= BACKGROUND ================= */}
        <div className="relative">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-20"
            style={{
              backgroundImage: `url(${currentProject.image_url})`,
            }}
          ></div>

          {/* ================= CONTENT ================= */}
          <div className="relative z-10 max-w-6xl mx-auto px-4">
            {/* ================= TITLE ================= */}
            <div className="text-center mb-8">
              <span className="inline-block bg-blue-600 text-white text-sm font-semibold px-4 py-1 rounded-full mb-4">
                Final Year Project{" "}
                {currentProject.year || new Date().getFullYear()}
              </span>

              <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
                {currentProject.title}
              </h1>
            </div>

            {/* ================= DESCRIPTION ================= */}
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8 mb-8">
              <h3 className="text-2xl font-semibold text-white mb-4 flex items-center gap-3">
                <svg
                  className="w-8 h-8 text-blue-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>

                Project Description
              </h3>

              <div className="text-gray-300 text-lg leading-relaxed whitespace-pre-line">
                {currentProject.description ||
                  "No description available."}
              </div>
            </div>

            {/* ================= MAIN GRID ================= */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* ================= IMAGE ================= */}
              <div className="lg:col-span-2">
                <div className="relative rounded-xl overflow-hidden shadow-2xl">
                  <img
                    src={currentProject.image_url}
                    alt={currentProject.title}
                    className="w-full h-96 object-cover"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>

                  <div className="absolute bottom-4 left-4">
                    <span className="text-white font-semibold">
                      {currentProject.title}
                    </span>
                  </div>
                </div>
              </div>

              {/* ================= RIGHT SIDE ================= */}
              <div className="space-y-6">
                {/* ================= SUPERVISOR ================= */}
                <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl p-6 shadow-lg">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="bg-white/20 rounded-full p-2">
                      <svg
                        className="w-6 h-6 text-white"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5.121 17.804A13.937 13.937 0 0112 16c2.5 0 4.847.655 6.879 1.804M15 10a3 3 0 11-6 0 3 3 0 016 0zm6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                    </span>

                    <h3 className="text-xl font-bold text-white">
                      Project Supervisor
                    </h3>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
                      <span className="text-2xl font-bold text-white">
                        {supervisor
                          ? supervisor.charAt(0).toUpperCase()
                          : "?"}
                      </span>
                    </div>

                    <div>
                      <p className="text-white font-semibold text-lg">
                        {supervisor || "Not assigned"}
                      </p>

                      <p className="text-blue-200 text-sm">
                        Supervisor
                      </p>
                    </div>
                  </div>
                </div>

                {/* ================= STUDENTS ================= */}
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="bg-green-500/20 rounded-full p-2">
                      <svg
                        className="w-6 h-6 text-green-400"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                        />
                      </svg>
                    </span>

                    <h3 className="text-lg font-semibold text-white">
                      Team Members
                    </h3>
                  </div>

                  {students.length > 0 ? (
                    <div className="grid grid-cols-1 gap-3">
                      {students.map((student, index) => (
                        <div
                          key={index}
                          className="flex items-center gap-3 bg-white/5 rounded-lg p-3"
                        >
                          <div className="w-10 h-10 bg-green-500/20 rounded-full flex items-center justify-center flex-shrink-0">
                            <span className="text-green-400 font-bold">
                              {student.charAt(0).toUpperCase()}
                            </span>
                          </div>

                          <span className="text-gray-200 font-medium">
                            {student}
                          </span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-gray-400">
                      No team members listed.
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* ================= NAVIGATION ================= */}
            <div className="flex justify-center items-center gap-4 mt-10">
              <button
                onClick={prevProject}
                className="flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white px-6 py-3 rounded-lg transition-all duration-200"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 19l-7-7 7-7"
                  />
                </svg>

                Previous
              </button>

              <div className="flex items-center gap-2 text-gray-400">
                {projects.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className={`w-3 h-3 rounded-full transition-all ${
                      index === currentIndex
                        ? "bg-blue-500 w-8"
                        : "bg-gray-600 hover:bg-gray-500"
                    }`}
                  />
                ))}
              </div>

              <button
                onClick={nextProject}
                className="flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white px-6 py-3 rounded-lg transition-all duration-200"
              >
                Next

                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}