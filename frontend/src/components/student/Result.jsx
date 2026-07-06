import { useEffect, useState } from "react";
import Header from "../home-page/Header";
import Footer from "../home-page/Footer";

export default function Result() {
  const [groupedResults, setGroupedResults] = useState({});

  useEffect(() => {
    fetchResults();
  }, []);

  const fetchResults = async () => {
    try {
      const res = await fetch("http://localhost:8000/api/V1/results");
      const json = await res.json();
      groupData(json.data || []);
    } catch (err) {
      console.error("Failed to fetch results", err);
    }
  };

  /* ================= GROUP DATA ================= */
  const groupData = (data) => {
    const grouped = {};

    data.forEach((item) => {
      const className = item.classes.name;
      const semesterName = item.semester.name;

      if (!grouped[className]) grouped[className] = {};
      if (!grouped[className][semesterName])
        grouped[className][semesterName] = [];

      grouped[className][semesterName].push(item);
    });

    setGroupedResults(grouped);
  };

  /* ================= HANDLE PREVIEW ================= */
  const handlePreview = (file) => {
    const fileUrl = `http://localhost:8000/storage/results/${file}`;
    window.open(fileUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <>
      <Header />

      <section className="py-10 bg-gradient-to-br from-blue-50 to-indigo-100 sm:py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4">

          {/* ===== Header ===== */}
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900">
              Students Result
            </h2>
            <p className="text-gray-600 mt-2">
              Select your class and semester to view results
            </p>
          </div>

          {/* ===== Classes ===== */}
          {Object.entries(groupedResults).map(([className, semesters]) => (
            <div
              key={className}
              className="mb-12 bg-white rounded-xl shadow-lg p-8"
            >
              <h3 className="text-3xl font-bold text-gray-900 mb-6 border-b pb-3">
                {className}
              </h3>

              {/* ===== Semesters ===== */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {Object.entries(semesters).map(([semesterName, subjects]) => (
                  <div
                    key={semesterName}
                    className="bg-gradient-to-br from-gray-50 to-gray-100 border rounded-xl p-6 hover:shadow-xl transition-all"
                  >
                    <h4 className="text-xl font-semibold text-blue-600 mb-4">
                      {semesterName}
                    </h4>

                    {/* ===== Subjects ===== */}
                    <div className="space-y-4">
                      {subjects.map((item) => (
                        <div
                          key={item.id}
                          className="flex items-center justify-between p-4 bg-white rounded-lg shadow-sm transition hover:scale-105 hover:shadow-lg"
                        >
                          <span className="font-medium text-gray-800">
                            {item.subject.name}
                          </span>

                          {/* Preview Button */}
                          <button
                            onClick={() =>
                              handlePreview(item.result_file)
                            }
                            className="flex items-center gap-1 px-3 py-1 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition transform hover:scale-110"
                          >
                            <svg
                              className="w-4 h-4"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              viewBox="0 0 24 24"
                            >
                              <path d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                              <path d="M2.458 12C3.732 7.943 7.523 5 12 5s8.268 2.943 9.542 7c-1.274 4.057-5.065 7-9.542 7s-8.268-2.943-9.542-7z" />
                            </svg>
                            Preview
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </>
  );
}
