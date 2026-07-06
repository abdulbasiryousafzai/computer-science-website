import { useEffect, useState } from "react";

export default function FacultyResarch() {
  const [research, setResearch] = useState([]);
  useEffect(() => fetchResearch, []);
  const fetchResearch = async () => {
    const res = await fetch("http://localhost:8000/api/V1/research");
    const data = await res.json();
    setResearch(data.data);
  }
  return (
    <div className="resarch flex flex-col gap-12 p-12 min-h-screen pt-32 max-w-7xl mx-auto" style={{ backgroundImage: "none" }}>

      {research.map(({ id, author_name, img_url, title, description, publish_date }) => (
        <div
          key={id}
          className="flex flex-col md:flex-row bg-white rounded-2xl shadow-2xl overflow-hidden hover:shadow-3xl transition-all duration-700 w-full max-w-5xl mx-auto border-l-8 border-gradient-to-r from-indigo-500 to-purple-600 transform hover:scale-105"
          style={{ minHeight: "280px" }}
        >
          <div
            className="md:w-2/5 h-64 md:h-auto flex-shrink-0 bg-cover bg-center relative"
            style={{ backgroundImage: `url(${img_url})` }}
          >
            <div className="absolute inset-0 bg-black bg-opacity-20 rounded-l-2xl"></div>
          </div>
          <div className="md:w-3/5 p-12 flex flex-col justify-center relative">
            <h1 className="text-4xl font-extrabold text-gray-900 mb-4 leading-tight">{author_name}</h1>
            <h2 className="text-2xl text-indigo-600 italic mb-6 font-semibold leading-relaxed">{title}</h2>
            <p className="text-gray-700 leading-loose text-lg font-light whitespace-pre-line">{description}</p>
            <div className="mt-6 flex items-center">
              <div className="w-12 h-1 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full"></div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
