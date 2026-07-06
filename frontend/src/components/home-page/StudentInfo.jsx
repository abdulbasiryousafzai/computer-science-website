import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { h2, p } from "framer-motion/client";
// import { studentProjects } from "../../data/studentProject";

export default function StudentInfo() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const [studentProjects, setStudentProjects] = useState([]);

  useEffect(() => {
    const fetchStudentProject = async () => {
      const res = await fetch("http://localhost:8000/api/V1/student-projects");
      const data = await res.json();
      setStudentProjects(data.data);

    }
    fetchStudentProject();
  }, []);

  const nextStudent = () => {
    setCurrentIndex((prev) => (prev + 1) % studentProjects.length);
  };

  const prevStudent = () => {
    setCurrentIndex((prev) => (prev - 1 + studentProjects.length) % studentProjects.length);
  };
  const currentStudent = studentProjects[currentIndex];
  if (studentProjects.length == 0) {
    return <p>Loading...</p>
  }
  return (
    <section className="py-12 md:py-20 bg-gradient-to-br from-gray-100 to-blue-50">
      <div className="mx-auto w-full max-w-7xl px-5 py-16 md:px-10 md:py-20">
        <h2 className="text-3xl md:text-5xl font-calligraphy font-bold text-center text-gray-800 mb-12">Student Projects</h2>
        <div className="bg-white/20 backdrop-blur-md border border-white/30 rounded-2xl p-8 shadow-xl">
          <div className="flex flex-col md:flex-row items-center gap-8">

            <div className="flex-shrink-0">

              <img
                src={currentStudent?.image_url}
                alt={currentStudent.student_name}
                className="w-64 h-64 md:w-80 md:h-80 object-cover rounded-xl shadow-lg"
              />
            </div>
            <div className="flex-1 text-center md:text-left">
              <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">{currentStudent.title}</h3>
              <h4 className="text-xl font-semibold text-gray-700 mb-2"><b>Student Name: </b>{currentStudent.student_name}</h4>
              <p className="text-gray-600 mb-1"><strong>Class:</strong> {currentStudent.class?.name}</p>
              <p className="text-gray-600 mb-4"><strong>Department:</strong> {currentStudent.department?.name}</p>
              <p className="text-gray-700 text-lg leading-relaxed">{currentStudent.description}</p>
            </div>



          </div>


          <div className="flex justify-center mt-8 space-x-4">
            <button onClick={prevStudent} className="h-12 w-12 rounded-full bg-white/20 backdrop-blur-md border border-white/30 hover:bg-white/30 transition-all duration-300 flex items-center justify-center shadow-lg">
              <ChevronLeft className="h-6 w-6 text-gray-700" />
            </button>
            <button onClick={nextStudent} className="h-12 w-12 rounded-full bg-white/20 backdrop-blur-md border border-white/30 hover:bg-white/30 transition-all duration-300 flex items-center justify-center shadow-lg">
              <ChevronRight className="h-6 w-6 text-gray-700" />
            </button>
          </div>
        </div>


      </div>
    </section>
  );
}
