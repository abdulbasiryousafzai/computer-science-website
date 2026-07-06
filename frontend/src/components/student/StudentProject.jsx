import { useEffect, useState } from 'react';
import Footer from '../home-page/Footer';
import Header from '../home-page/Header';

export default function StudentProject() {
  const [studentProject, setStudentProject] = useState([]);
  useEffect(() => fetchStudentProject, []);
  const fetchStudentProject = async () => {
    const res = await fetch("http://localhost:8000/api/V1/student-projects");
    const data = await res.json();
    setStudentProject(data.data);
  }
  return (
    <>
      <Header />
      <div className="min-h-screen bg-gradient-to-br pt-28 from-blue-50 to-indigo-100 py-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {studentProject.map((project, index) => (
            <div key={index} id={`project-${index}`} className="relative bg-white overflow-hidden rounded-lg shadow-lg">
              <div className="max-w-4xl mx-auto">
                <div className="relative z-10 pb-6 bg-white sm:pb-8 md:pb-10 lg:max-w-xl lg:w-full lg:pb-16 xl:pb-20">
                  <svg
                    className="hidden lg:block absolute right-0 inset-y-0 h-full w-32 text-brandWhite transform translate-x-1/2"
                    fill="currentColor"
                    viewBox="0 0 100 100"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <polygon points="50,0 100,0 50,100 0,100"></polygon>
                  </svg>

                  <div className="pt-1"></div>

                  <main className="mt-6 mx-auto max-w-4xl px-4 sm:mt-8 sm:px-6 md:mt-10 lg:mt-12 lg:px-8 xl:mt-16">
                    <div className="sm:text-center lg:text-left">
                      <h2 className="my-4 text-xl tracking-tight font-extrabold text-gray-900 sm:text-2xl md:text-3xl">
                        {project.title}
                      </h2>

                      <p className="text-gray-600 mb-1">Student: {project.student_name}</p>
                      <p className="text-gray-600 mb-1">{project.class?.name} - {project.department?.title}</p>
                      <p className="text-gray-700 leading-relaxed mb-4">
                        {project.description}
                      </p>
                    </div>
                  </main>
                </div>
              </div>
              <div className="lg:absolute lg:inset-y-0 lg:right-0 lg:w-1/2">
                <img
                  className="h-40 w-full object-cover object-center sm:h-48 md:h-56 lg:w-full lg:h-full rounded-r-lg transition-all duration-300 hover:scale-105 hover:rounded-none"
                  src={project.image_url}
                  alt={project.title}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
      <Footer />
    </>
  );
}
