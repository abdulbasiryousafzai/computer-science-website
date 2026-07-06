import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import Header from "../home-page/Header";
import Footer from "../home-page/Footer";

export default function DepartmentInfo() {
  const { id } = useParams();

  const [department, setDepartment] = useState(null);
  const [teachers, setTeachers] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (id) fetchDepartmentAndTeachers();
  }, [id]);

  const fetchDepartmentAndTeachers = async () => {
    setLoading(true);
    try {
      /* ===== Fetch SINGLE Department ===== */
      const depRes = await fetch(`http://localhost:8000/api/V1/departments/${id}`);
      const depData = await depRes.json();
      setDepartment(depData.data);

      /* ===== Fetch ALL Teachers ===== */
      const teacherRes = await fetch("http://127.0.0.1:8000/api/V1/teacherAll");
      const teacherData = await teacherRes.json();

      /* ===== Filter Teachers by department_id ===== */
      const deptTeachers = teacherData.filter(
        (teacher) => teacher.department_id === Number(id)
      );
      setTeachers(deptTeachers);
    } catch (err) {
      console.error("Failed to fetch department or teachers:", err);
    } finally {
      setLoading(false);
    }
  };

  /* ===== Loading ===== */
  if (loading) {
    return (
      <>
        <Header />
        <div className="flex items-center justify-center min-h-screen bg-gray-900 text-white">
          <h1 className="text-2xl">Loading...</h1>
        </div>
      </>
    );
  }

  /* ===== Not Found ===== */
  if (!department) {
    return (
      <>
        <Header />
        <div className="flex items-center justify-center min-h-screen bg-gray-900 text-white">
          <h1 className="text-2xl">Department not found.</h1>
        </div>
      </>
    );
  }

  return (
    <>
      <Header />

      {/* ===== Department Info ===== */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="shadow-2xl rounded-3xl overflow-hidden transform hover:scale-105 transition-transform duration-500 relative mb-12">
            <img
              className="w-full h-80 md:h-96 object-cover"
              src={department.image_url}
              alt={department.title}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>
            <div className="absolute bottom-8 left-8 text-white z-10">
              <h1 className="text-4xl md:text-6xl font-bold drop-shadow-lg mb-2">
                {department.title} Department
              </h1>
              <p className="text-xl md:text-2xl opacity-90">
                 {department.title} Department
              </p>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12">
            <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed">
              {department?.detailedDescription
                ?.split(".")
                .filter((p) => p.trim())
                .map((sentence, index) => (
                  <p key={index} className="mb-4 text-lg">
                    {sentence.trim()}.
                  </p>
                ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== Faculty Section ===== */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Meet Our Faculty
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Our dedicated team of educators brings expertise and passion to guide
              students in their academic journey.
            </p>
          </div>

          <div className="teachers flex flex-wrap justify-center gap-8">
            {teachers.length === 0 ? (
              <p className="text-gray-500 text-lg">No teachers found for this department.</p>
            ) : (
              teachers.map((teacher) => (
                <div
                  key={teacher.id}
className="w-[400px] bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-gray-200 min-h-[420px] flex flex-col"
                >
                  <div className="relative">
                    <img
                      className="w-full max-h-72 object-cover rounded-t-2xl"
                      src={`http://localhost:8000/storage/${teacher.image}`}
                      alt={teacher.name}
                    />
                    <div className="absolute top-3 left-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-3 py-1 rounded-full text-xs font-semibold shadow-lg">
                      {department.title}
                    </div>
                  </div>

                  <div className="p-5 flex flex-col flex-1">
                    <h3 className="text-lg font-bold text-gray-900 mb-2">{teacher.name}</h3>
<p className="text-gray-700 text-sm leading-relaxed">{teacher.shortInfo}</p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

