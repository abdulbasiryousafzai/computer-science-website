import { useEffect, useState } from "react";
import { FaArrowRightLong } from "react-icons/fa6";
import { Link } from "react-router-dom";
const formatDate = (dateString) => {
  const options = { year: "numeric", month: "long", day: "numeric" };
  return new Date(dateString).toLocaleDateString(undefined, options);
}
export default function Cards() {
  const [news, setNews] = useState([]);

  const fetchNews = async () => {
    const res = await fetch("http://127.0.0.1:8000/api/V1/latestNews");
    const data = await res.json();
    setNews(data);
  }
  useEffect(() => {
    fetchNews();
  }, [])
  if (news.length === 0) {
    return;
  }
  return (
    <section className="py-16 md:py-24 bg-gradient-to-br from-gray-100 to-blue-50">
      <div className="mx-auto w-full max-w-7xl px-5 py-16 md:px-10 md:py-20">
        <h2 className="text-3xl md:text-5xl font-calligraphy font-bold text-center text-gray-800 mb-12">News and Events </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 my-10">
          {news.map((news, index) => (
            <div key={index} className="flex flex-col bg-gradient-to-br from-white to-gray-50 border-0 rounded-xl shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300 overflow-hidden cursor-default">
              <img
                className="w-full h-48 object-cover"
                src={`http://127.0.0.1:8000/storage/${news.image}`}
                alt={news.title}
              />
              <div className="p-6">
                <h5 className="mb-2 text-xl font-calligraphy font-bold text-gray-900">{news.title}</h5>
                <p className="text-gray-600">{news.description.length > 100 ? news.description.substring(0, 100) + "..." : news.description}</p>
                <p className="text-sm text-gray-500 mt-2">{formatDate(news.created_at)}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="w-full flex justify-center">
          <Link to="/news">
            <button className="flex gap-4 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg py-3 px-6 items-center hover:from-blue-600 hover:to-purple-700 transition-all duration-300 animate-glow text-white font-semibold shadow-lg hover:shadow-2xl hover:scale-105">
              More News <FaArrowRightLong />
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
}
