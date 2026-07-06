import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function Testimonial() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [fade, setFade] = useState(true);
  const [teachers, setTeachers] = useState([]);

  const fetchTeachers = async () => {
    const res = await fetch("http://127.0.0.1:8000/api/V1/teacherAll");
    const data = await res.json();
    setTeachers(data);
  }
  useEffect(() => {
    fetchTeachers();
  }, []);
  const nextTestimonial = () => {
    setFade(false);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % teachers.length);
      setFade(true);
    }, 300);
  };

  const prevTestimonial = () => {
    setFade(false);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev - 1 + teachers.length) % teachers.length);
      setFade(true);
    }, 300);
  };

  const goToTestimonial = (index) => {
    if (index !== currentIndex) {
      setFade(false);
      setTimeout(() => {
        setCurrentIndex(index);
        setFade(true);
      }, 300);
    }
  };

  const current = teachers[currentIndex];
  if (teachers.length == 0) return;
  return (
    <section className="py-16 md:py-24 bg-gradient-to-br from-gray-100 to-blue-50">
      <div className="mx-auto w-full max-w-7xl px-5 py-16 md:px-10 md:py-20">
        <div className="grid grid-cols-1 items-center gap-8 sm:gap-14 lg:gap-20 md:grid-cols-2">
          <div className={`max-w-3xl transition-opacity duration-500 ${fade ? 'opacity-100' : 'opacity-0'}`}>
            <h3 className="mb-6  text-2xl md:text-4xl font-calligraphy font-bold text-gray-800 leading-tight line-clamp-3">
              "{current.shortInfo.substring(0,50) +"..."}"
            </h3>
            <div className=" h-16 mb-6 w-1 bg-gradient-to-b from-blue-500 to-purple-600 rounded-full "></div>
            <div className="flex items-center mb-10">
              <p className="font-bold mr-3 text-lg text-gray-900">{current.name}</p>
              <p className="text-gray-600">{current.department.title}</p>
            </div>
            <div className="flex flex-col md:flex-row justify-between items-center max-w-xl">
              <div className="flex items-center justify-center">
                <div className="flex flex-col md:flex-row justify-center">
                
                  <div className="flex items-center justify-center space-x-2">
                    <button onClick={prevTestimonial} className="h-14 w-14 rounded-full bg-white border-2 border-gray-300 hover:border-blue-500 transition-colors duration-300 flex items-center justify-center shadow-md hover:shadow-lg">
                      <ChevronLeft className="h-6 w-6 text-gray-600" />
                    </button>
                    <button onClick={nextTestimonial} className="h-14 w-14 rounded-full bg-white border-2 border-gray-300 hover:border-blue-500 transition-colors duration-300 flex items-center justify-center shadow-md hover:shadow-lg">
                      <ChevronRight className="h-6 w-6 text-gray-600" />
                    </button>
                  </div>
                </div>
              </div>
              <div className="flex mt-10 md:mt-0 gap-3 justify-center items-center">
                {teachers.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => goToTestimonial(index)}
                    className={`h-3 w-3 rounded-full transition-all duration-300 ${index === currentIndex ? 'bg-blue-500 scale-125' : 'bg-gray-300 hover:bg-gray-400'
                      }`}
                  ></button>
                ))}
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-500 rounded-2xl transform rotate-3 opacity-20 animate-rotateSlow"></div>
            <img
              src={`http://127.0.0.1:8000/storage/${current.image}`}
              alt={current.name}
              className={`relative mx-auto inline-block h-96 w-full md:max-w-xl object-cover rounded-2xl shadow-2xl border-4 border-white transition-opacity duration-500 ${fade ? 'opacity-100' : 'opacity-0'}`}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
