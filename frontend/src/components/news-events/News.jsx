import React, { useState, useEffect, useRef } from "react";
import Header from "../home-page/Header.jsx";
import Footer from "../home-page/Footer.jsx";

const API_URL = "http://localhost:8000/api/V1/news";
const STORAGE_URL = "http://localhost:8000/storage/";
const formatDate = (dateString) => {
  const options = { year: "numeric", month: "long", day: "numeric" };
  return new Date(dateString).toLocaleDateString(undefined, options);
}
export default function News() {
  /* ================= STATE ================= */
  const [newsData, setNewsData] = useState([]);
  const [selectedNews, setSelectedNews] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");

  const featuredRef = useRef(null);


  /* ================= FETCH NEWS ================= */
  useEffect(() => {
    fetchNews();
  }, []);

  const fetchNews = async () => {
    try {
      const res = await fetch(API_URL);
      const data = await res.json();

      setNewsData(data.data);
      setSelectedNews(data.data[0] || null);
    } catch (error) {
      console.error("Failed to fetch news:", error);
    }
  };

  /* ================= AUTO SLIDER ================= */
  useEffect(() => {
    if (newsData.length === 0) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % newsData.length);
    }, 30000);

    return () => clearInterval(interval);
  }, [newsData]);

  /* ================= MOBILE SCROLL ================= */
  useEffect(() => {
    if (selectedNews && window.innerWidth < 1024) {
      featuredRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [selectedNews]);

  /* ================= SEARCH (title + description) ================= */
  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredNews = !normalizedQuery
    ? newsData
    : newsData.filter((item) => {
        const title = item.title?.toLowerCase() || "";
        const description = item.description?.toLowerCase() || "";
        return title.includes(normalizedQuery) || description.includes(normalizedQuery);
      });

  // Keep featured selection consistent with filtering.
  useEffect(() => {
    if (!normalizedQuery) return;
    if (filteredNews.length === 0) {
      setSelectedNews(null);
      return;
    }

    const isSelectedValid = selectedNews?.id && filteredNews.some((n) => n.id === selectedNews.id);
    if (!isSelectedValid) setSelectedNews(filteredNews[0]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [normalizedQuery, filteredNews]);

  /* ================= CURRENT NEWS ================= */
  const currentNews =
    selectedNews ?? filteredNews[currentIndex] ?? null;

  /* ================= RENDER ================= */
  return (

    <>
      <Header />

      <div className="bg-gradient-to-br from-gray-50 to-gray-100 min-h-screen pt-40 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* ===== Page Header ===== */}
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Computer Science News
            </h1>
            <p className="text-lg text-gray-600">
              Stay updated with the latest in technology and innovation
            </p>
            <h3 className="text-2xl font-semibold text-gray-900 mb-6">
              Latest News
            </h3>

            {/* ===== Search ===== */}
            <div className="w-full max-w-2xl mx-auto mb-2">
              <input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                type="text"
                placeholder="Search news by title or description..."
                className="w-full rounded-xl px-4 py-3 bg-white/80 border border-gray-200 text-gray-900 placeholder:text-gray-500 outline-none focus:ring-2 focus:ring-blue-300"
              />
            </div>
          </div>


          {/* ===== Content ===== */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

            {/* ===== News List ===== */}
            <div className="lg:col-span-1 space-y-4 order-1 lg:order-2">
              {filteredNews.map((item) => (

                <div
                  key={item.id}
                  className="bg-white shadow-md hover:shadow-lg transition-shadow duration-300 p-4 cursor-pointer transform hover:-translate-y-1 transition-transform duration-200 border border-gray-200"
                  onClick={() => setSelectedNews(item)}
                >
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0">
                      <div
                        className="w-16 h-16 bg-cover bg-center rounded-md overflow-hidden"
                        style={{
                          backgroundImage: `url(${STORAGE_URL}${item.image})`,
                        }}
                      ></div>
                    </div>

                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-gray-500 mb-1">
                        {formatDate(item.created_at)}
                      </p>
                      <h4 className="text-sm font-semibold text-gray-900 leading-tight hover:text-blue-600 transition-colors">
                        {item.title}
                      </h4>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* ===== Featured News ===== */}
            <div
              ref={featuredRef}
              className="lg:sticky lg:top-5 lg:max-h-[calc(100vh-5rem)] bg-white shadow-xl overflow-hidden transform hover:scale-105 transition-transform duration-300 border border-gray-200 rounded-md order-2 lg:order-1"
            >
              {currentNews && (
                <>
                  {/* Image */}
                  <div className="relative h-96 rounded-t-md overflow-hidden">
                    <img
                      src={`${STORAGE_URL}${currentNews.image}`}
                      alt={currentNews.title}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-black bg-opacity-40"></div>

                    <div className="absolute bottom-4 left-4 right-4">
                      <span className="inline-block bg-white bg-opacity-90 text-blue-600 text-xs font-semibold px-3 py-1 mb-2 rounded">
                        Featured
                      </span>
                      <h2 className="text-brandWhite text-xl font-bold leading-tight">
                        {currentNews.title}
                      </h2>
                    </div>
                    {/* background layer removed (use img instead for correct sizing) */}
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <p className="text-gray-600 text-sm mb-4 overflow-y-auto max-h-60">
                      {currentNews.description}
                    </p>

                    <div className="flex items-center text-xs text-gray-500">
                      <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded">
                        {formatDate(currentNews.created_at)}
                      </span>
                    </div>
                  </div>
                </>
              )}
            </div>

          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}
