import { useEffect, useState } from "react";
import Header from "../home-page/Header";
import Footer from "../home-page/Footer";

const API_URL = "http://localhost:8000/api/V1/top-students";

export default function TopStudent() {
  const [topStudents, setTopStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");


  /* ================= FETCH ================= */
  useEffect(() => {
    fetchTopStudents();
  }, []);

  const fetchTopStudents = async () => {
    try {
      const res = await fetch(API_URL);
      const data = await res.json();
      setTopStudents(data.data || []);
    } catch (error) {
      console.error("Failed to fetch top students:", error);
    } finally {
      setLoading(false);
    }
  };

  /* ================= GROUP BY DEPARTMENT → CLASS ================= */
  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredTopStudents = !normalizedQuery
    ? topStudents
    : topStudents.filter((student) => {
        const name = student.name?.toLowerCase() || "";
        const department = student.department?.title?.toLowerCase() || "";
        const className = student.class?.name?.toLowerCase() || "";

        // Partial match (substring). Searching "every character" works naturally with substring.
        return (
          name.includes(normalizedQuery) ||
          department.includes(normalizedQuery) ||
          className.includes(normalizedQuery)
        );
      });

  const groupedByDepartment = filteredTopStudents.reduce((acc, student) => {
    const department = student.department?.title || "Unknown Department";
    const className = student.class?.name || "Unknown Class";
    const classId = student.class?.id || 0;

    if (!acc[department]) acc[department] = {};
    if (!acc[department][classId]) {
      acc[department][classId] = {
        className,
        students: [],
      };
    }
    acc[department][classId].students.push(student);
    return acc;
  }, {});

  /* ================= RENDER ================= */
  return (
    <>
      <Header />

      <div className="top_student pt-32 min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 p-4">
        {loading && (
          <p className="text-center text-brandWhite text-xl mt-20">
            Loading top students...
          </p>
        )}

        {!loading && (
          <>
            <div className="flex justify-center mb-10">
              <div className="w-full max-w-2xl">
                <input
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  type="text"
                  placeholder="Search students by name, class, or department..."
                  className="w-full rounded-xl px-4 py-3 bg-white/10 border border-white/20 text-brandWhite placeholder:text-gray-200 outline-none focus:ring-2 focus:ring-indigo-400/70"
                />
              </div>
            </div>

            {filteredTopStudents.length === 0 ? (
              <p className="text-center text-brandWhite text-xl mt-10">
                No students found.
              </p>
            ) : (
              Object.keys(groupedByDepartment).map((department) => (
                <div
                  key={department}
                  className="mb-20 backdrop-blur-sm rounded-2xl p-8 border border-white/20 bg-blue-500/20"
                >
                  <h2 className="text-5xl font-extrabold text-center text-brandWhite mb-10 drop-shadow-lg">
                    {department} Department
                  </h2>

                  {Object.keys(groupedByDepartment[department])
                    .sort((a, b) => a - b)
                    .map((classId) => {
                      const classData =
                        groupedByDepartment[department][classId];

                      return (
                        <div key={classId} className="mb-12">
                          <h3 className="text-3xl font-bold text-center text-brandWhite mb-6 drop-shadow-md">
                            {classData.className}
                          </h3>

                          <div className="flex flex-wrap justify-center gap-8">
                            {classData.students.map((student) => (
                              <article
                                key={student.id}
                                className="relative isolate flex flex-col justify-end overflow-hidden rounded-3xl px-8 pb-8 pt-48 min-h-96 max-w-sm w-full sm:w-72 shadow-2xl transform hover:scale-105 transition-transform duration-300"
                                style={{
                                  backgroundImage: `url(${student.image})`,
                                  backgroundSize: "cover",
                                  backgroundPosition: "center",
                                }}
                              >
                                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/40 rounded-3xl"></div>

                                <div className="z-10 text-center">
                                  <h3 className="text-3xl font-bold text-brandWhite mb-2 drop-shadow-md">
                                    {student.name}
                                  </h3>
                                  <div className="gap-y-1 text-sm leading-6 text-gray-300">
                                    <p>{classData.className}</p>
                                    <p>{department}</p>
                                  </div>
                                </div>
                              </article>
                            ))}
                          </div>
                        </div>
                      );
                    })}
                </div>
              ))
            )}
          </>
        )}
      </div>

      <Footer />
    </>
  );
}
