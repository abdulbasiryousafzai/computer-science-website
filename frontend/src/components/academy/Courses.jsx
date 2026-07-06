import Header from "../home-page/Header";
import Footer from "../home-page/Footer";
import { useEffect, useState } from "react";

export default function Courses() {
  const [subjects, setSubjects] = useState({});

  // Map semester ids to readable first/second sections for the UI.
  const firstSemesterIds = new Set([1, "1"]);
  const secondSemesterIds = new Set([2, "2"]);

  useEffect(() => {
    fetchSubject();
  }, []);

  const fetchSubject = async () => {
    const res = await fetch("http://127.0.0.1:8000/api/V1/subjectAll");
    const data = await res.json();
    setSubjects(data.data);
  };

  if (Object.keys(subjects).length === 0) {
    return <div className="text-center text-white p-10">Loading...</div>;
  }

  const SubjectCard = ({ s }) => (
    <div
      key={s.id}
      className="w-96 bg-white/20 backdrop-blur-lg rounded-3xl shadow-2xl overflow-hidden transform transition-all duration-300 hover:scale-105 border border-white/30 flex flex-col"
    >
      <img
        src={`http://localhost:8000/storage/${s.image_url}`}
        alt={s.subject_name}
        className="w-full h-48 object-cover rounded-t-3xl"
      />

      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-xl font-bold text-white mb-4">{s.subject_name}</h3>

        <p className="text-gray-200 text-sm whitespace-pre-line flex-grow">
          {s.short_description}
        </p>
      </div>
    </div>
  );

  return (
    <>
      <Header />

      {/* Hero Section */}
      <div
        className="relative bg-cover bg-center bg-no-repeat min-h-screen flex flex-col items-center justify-center text-center px-4"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1481627834876-b7833e8f5570?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80')",
        }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-50"></div>

        <div className="relative z-10">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 drop-shadow-lg">
            Academic Courses
          </h1>

          <p className="max-w-4xl text-xl md:text-2xl text-gray-200 drop-shadow-md mb-8">
            Explore our diverse range of subjects organized by class and semester.
          </p>

          <div className="w-24 h-1 bg-white rounded-full"></div>
        </div>
      </div>

      {/* Courses Section */}
      <div
        className="relative bg-cover bg-center bg-no-repeat min-h-screen"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1507842217343-583bb7270b66?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80')",
        }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-80"></div>

        <div className="relative max-w-7xl mx-auto px-4 py-16">
          {Object.entries(subjects).map(([className, classSubjects]) => {
            // Since API is grouped by classes.name, these are already the related subjects for this class.
            // We only need to split by semester.

            const classColors = {
              "First Class": "border-blue-500 bg-blue-500/10",
              "Second Class": "border-green-500 bg-green-500/10",
              "Third Class": "border-yellow-500 bg-yellow-500/10",
              "Fourth Class": "border-red-500 bg-red-500/10",
            };

            const colorClass = classColors[className] || "border-white/30 bg-white/10";

            const normalize = (str) => (str || "").toString().trim().toLowerCase();

            const firstSemesterSubjects = (classSubjects || []).filter((s) => {
              const semesterId = s?.semester?.id ?? s?.semester_id;
              if (semesterId != null) return Number(semesterId) === 1;

              // Fallback to name matching (only if id is missing)
              const sem = normalize(s?.semester?.semester_name);
              return (
                sem === "first" ||
                sem === "1" ||
                sem === "semester 1" ||
                sem === "semester1" ||
                sem.includes("sem1") ||
                sem.endsWith("1")
              );
            });

            const secondSemesterSubjects = (classSubjects || []).filter((s) => {
          const semesterId = s?.semester?.id ?? s?.semester_id;
              if (semesterId != null) return Number(semesterId) === 2 || Number(semesterId) === 4;

              // Fallback to name matching (only if id is missing)
              const sem = normalize(s?.semester?.semester_name);
              return (
                sem === "second" ||
                sem === "2" ||
                sem === "semester 2" ||
                sem === "semester2" ||
                sem.includes("sem2") ||
                sem.endsWith("2")
              );
            });

            return (
              <section
                key={className}
                className={`mb-16 p-8 rounded-3xl border-2 ${colorClass}`}
              >
                <h2 className="text-4xl font-bold mb-8 text-white text-center">
                  {className} Subjects
                </h2>

                {/* Semesters (show real semesters from API) */}
                <div className="space-y-12">
                  {(() => {
                    const groupedBySemester = (classSubjects || []).reduce((acc, s) => {
                      const semId = s?.semester?.id ?? s?.semester_id ?? "unknown";
                      const semName = s?.semester?.name ?? s?.semester?.semester_name ?? "Unknown Semester";
                      if (!acc[semId]) acc[semId] = { id: semId, name: semName, subjects: [] };
                      acc[semId].subjects.push(s);
                      return acc;
                    }, {});

                    const semesterList = Object.values(groupedBySemester).sort((a, b) => {
                      const na = Number(a.id);
                      const nb = Number(b.id);
                      if (Number.isNaN(na) && Number.isNaN(nb)) return 0;
                      if (Number.isNaN(na)) return 1;
                      if (Number.isNaN(nb)) return -1;
                      return na - nb;
                    });

                    if (semesterList.length === 0) {
                      return <p className="text-white/70">No subjects found.</p>;
                    }

                    return semesterList.map((sem) => (
                      <div key={sem.id}>
                        <h3 className="text-3xl font-bold mb-6 text-white">{sem.name}</h3>
                        {/* 3 cards on small/medium desktop, but 2 cards on tablet-ish widths */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center">
                          {sem.subjects.map((s) => (
                            <SubjectCard key={s.id} s={s} />
                          ))}
                        </div>
                      </div>
                    ));
                  })()}
                </div>
              </section>
            );
          })}
        </div>
      </div>

      <Footer />
    </>
  );
}

