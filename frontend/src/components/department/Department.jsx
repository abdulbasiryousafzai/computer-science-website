import { Link } from "react-router-dom";
import Header from "../home-page/Header";
import Footer from "../home-page/Footer";
import { useEffect, useState } from "react";

export default function Department() {
    // Use data from departments.js
    const [departmentsData, setDepartmentsData] = useState([]);
    useEffect(() => {
        fetchDepartments();
    }, []);
    const fetchDepartments = async () => {
        const res = await fetch("http://localhost:8000/api/V1/departments");
        const data = await res.json();
        setDepartmentsData(data.data);
    }


    return (
        <>
            <Header />
            <div className=" bg-gray-900">
                {departmentsData.map((ctaData) => (
                    <div key={ctaData.id} className="relative w-full h-screen bg-cover bg-center flex items-center justify-center bg-fixed p-8"
                        style={{ backgroundImage: `url('${ctaData.image_url}')` }}>
                        <div className="absolute inset-0 bg-gray-900 bg-opacity-50"></div>
                        <div className="relative z-10 p-8  bg-gray-900 bg-opacity-70 text-white rounded-xl shadow-2xl text-center w-full max-w-lg mx-2 transform hover:scale-105 transition-all duration-500">
                            <h1 className="text-4xl md:text-5xl font-bold mb-6 drop-shadow-lg">{ctaData.title}</h1>
                            <p className="text-lg md:text-xl mb-8 leading-relaxed">{ctaData.description}</p>
                            <Link
                                to={`/department/${ctaData.id}`}
                                state={{ ctaData }}
                                className="relative inline-block p-1 rounded-lg bg-white bg-opacity-20 backdrop-blur-md border border-white border-opacity-30 hover:bg-opacity-40 transition duration-300 ease-in-out"
                            >
                                <span className="block px-7 py-3 rounded-lg text-white font-semibold">
                                    See More...
                                </span>
                            </Link>

                        </div>
                    </div>
                ))}
            </div>


            <Footer />
        </>
    )
}
