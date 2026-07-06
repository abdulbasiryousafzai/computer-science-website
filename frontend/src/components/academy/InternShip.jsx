import Header from "../home-page/Header";
import Footer from "../home-page/Footer";
import { MapPin, Calendar, Users, Award, CheckCircle, Briefcase } from "lucide-react";
import { useEffect, useState } from "react";

export default function InternShip() {
  const [internships, setInternships] = useState([]);
  useEffect(() => fetchInternship, []);
  const fetchInternship = async() => {
    const res = await fetch("http://localhost:8000/api/V1/internships");
    const data = await res.json();
    setInternships(data)
  }
  return (
    <>
      <Header />
      <div
        className="relative bg-cover bg-center bg-no-repeat min-h-screen flex flex-col items-center justify-center text-center px-4"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1521737852567-6949f3f9f2b5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80')",
        }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-50"></div>
        <div className="relative z-10">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 drop-shadow-lg">
            Internship Programs
          </h1>
          <p className="max-w-4xl text-xl md:text-2xl text-gray-200 drop-shadow-md mb-8">
            Gain real-world experience through our comprehensive internship opportunities.
          </p>
          <div className="w-24 h-1 bg-white rounded-full"></div>
        </div>
      </div>

      <div
        className="relative bg-cover bg-center bg-no-repeat min-h-screen"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80')",
        }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-80"></div>
        <div className="relative max-w-7xl mx-auto px-4 py-16">
          {internships.length === 0 ? (
            <div className="text-center text-white">
              <h2 className="text-4xl font-bold mb-4">No Internships Available</h2>
              <p className="text-xl">Check back later for new internship opportunities.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-8 justify-center">
              {internships.map((i) => (
                <div
                  key={i.id}
                  className="bg-white/20 backdrop-blur-lg rounded-xl shadow-2xl overflow-hidden transform transition-all duration-300 hover:scale-105 hover:shadow-2xl border border-white/30 flex flex-col md:flex-row max-w-5xl w-full mx-auto"
                >
                  <img
                    src={`http://localhost:8000/storage/${i.img_url}`}
                    alt={i.title}
                    className="w-full md:w-1/3 md:h-full object-cover"
                  />
                  <div className="w-full md:w-2/3 p-6 flex flex-col justify-between">
                    <h3 className="text-2xl font-bold text-white mb-4">{i.title}</h3>
                    <p className="text-gray-200 text-base mb-6">{i.description}</p>
                    <div className="text-sm text-gray-300 space-y-3">
                      <p className="flex items-center">
                        <Briefcase className="w-5 h-5 mr-3 text-blue-400" />
                        <span><strong>Objective:</strong> {i.objective}</span>
                      </p>
                      <p className="flex items-center">
                        <Calendar className="w-5 h-5 mr-3 text-green-400" />
                        <span><strong>Duration:</strong> {i.duration}</span>
                      </p>
                      <p className="flex items-center">
                        <CheckCircle className="w-5 h-5 mr-3 text-yellow-400" />
                        <span><strong>Responsibilities:</strong> {i.responsibilities}</span>
                      </p>
                      <p className="flex items-center">
                        <Award className="w-5 h-5 mr-3 text-purple-400" />
                        <span><strong>Learning Opportunities:</strong> {i.opportunities}</span>
                      </p>
                      <p className="flex items-center">
                        <Users className="w-5 h-5 mr-3 text-red-400" />
                        <span><strong>Supervisor:</strong> {i.supervisor}</span>
                      </p>
                      <p className="flex items-center">
                        <CheckCircle className="w-5 h-5 mr-3 text-indigo-400" />
                        <span><strong>Eligibility:</strong> {i.eligibility}</span>
                      </p>
                      <p className="flex items-center">
                        <Award className="w-5 h-5 mr-3 text-pink-400" />
                        <span><strong>Benefits:</strong> {i.benefits}</span>
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
      <Footer />
    </>
  );
}
