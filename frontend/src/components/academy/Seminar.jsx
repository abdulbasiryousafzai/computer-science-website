import Header from "../home-page/Header";
import Footer from "../home-page/Footer";
import seminars from "../../data/seminars";
import { MapPin, Calendar } from "lucide-react";
import { useSSR } from "react-i18next";
import { useEffect, useState } from "react";

export default function Seminar() {
  const [seminar, setSeminar] = useState([]);
    useEffect(()=> semi,[])

  const semi = async () => {
    const res = await fetch("http://localhost:8000/api/V1/seminars");
    const data = await res.json();
    setSeminar(data.data);
  }
  return (
    <>
      <Header />
      <style>
        {`
          .card {
            --background: linear-gradient(to right, #13b37f 0%, #11a3c8 100%);
            width: 100%;
            max-width: 800px;
            padding: 0.9px;
            border-radius: 0.7rem;
            overflow: visible;
            background: #f7ba2b;
            background: var(--background);
            position: relative;
            z-index: 1;
            margin: 0 auto;
            min-height: 320px;
          }

          .card::after {
            position: absolute;
            content: "";
            top: -22px;
            left: 0px;
            right: 0;
            z-index: -1;
            height: 100%;
            width: 100%;
            transform: scale(0.76);
            filter: blur(34.5px);
            background: #f7ba2b;
            background: var(--background);
            transition: opacity 0.5s;
          }

          .card-info {
            --color: #1f1a1d;
            background: var(--color);
            color: var(--color);
            display: block;
            width: 100%;
            height: 100%;
            overflow: visible;
            border-radius: 0.7rem;
          }

          .card .title {
            font-weight: light;
            letter-spacing: 0.2em;
            color: white;
          }

          /*Hover*/
          .card:hover::after {
            opacity: 0.6;
            padding: 0.7rem 0;
            top: 18px;
            transition: 0.6s;
          }

          .card:hover .card-info {
            color: #fff9f9;
            transition: color 1s;
          }
        `}
      </style>
      <div
        className="relative  bg-cover bg-center bg-no-repeat min-h-screen flex flex-col items-center justify-center text-center px-4"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1540575467063-178a50c2df87?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80')",
        }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-50"></div>
        <div className="relative z-10">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 drop-shadow-lg">
            Academic Seminars
          </h1>
          <p className="max-w-4xl text-xl md:text-2xl text-gray-200 drop-shadow-md mb-8">
            Join our insightful seminars and workshops to enhance your knowledge.
          </p>
          <div className="w-24 h-1 bg-white rounded-full"></div>
        </div>
      </div>

      <div
        className="relative bg-cover bg-center bg-no-repeat min-h-screen"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1559136555-9303baea8ebd?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80')",
        }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-80"></div>
        <div className="relative max-w-7xl mx-auto px-4 py-16">
          {seminar.length === 0 ? (
            <div className="text-center text-white">
              <h2 className="text-4xl font-bold mb-4">No Seminars Available</h2>
              <p className="text-xl">Check back later for new seminar opportunities.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-8 justify-center">
              {seminar.map(({ id, title, description, image, date, time, location, speaker }) => (
                <div
                  key={id}
                  className="card"
                >
                  <div className="card-info">
                    <div className="flex w-full h-full">
                      <img
                        src={image}
                        alt={title}
                        className="w-1/3 h-full object-cover rounded-l-xl"
                      />
                      <div className="w-2/3 p-6 flex flex-col justify-between h-full">
                        <h3 className="title text-2xl font-bold mb-4">{title}</h3>
                        <p className="text-gray-200 text-base mb-6">{description}</p>
                        <div className="text-sm text-gray-300 space-y-3">
                          <p className="flex items-center">
                            <Calendar className="w-5 h-5 mr-3 text-blue-400" />
                            <span><strong>Date:</strong> {date}</span>
                          </p>
                          <p className="flex items-center">
                            <Calendar className="w-5 h-5 mr-3 text-green-400" />
                            <span><strong>Time:</strong> {time}</span>
                          </p>
                          <p className="flex items-center">
                            <MapPin className="w-5 h-5 mr-3 text-red-400" />
                            <span><strong>Location:</strong> {location}</span>
                          </p>
                          <p className="flex items-center">
                            <span className="w-5 h-5 mr-3 bg-purple-400 rounded-full flex items-center justify-center text-white text-xs font-bold">S</span>
                            <span><strong>Speaker:</strong> {speaker}</span>
                          </p>
                        </div>
                      </div>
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
