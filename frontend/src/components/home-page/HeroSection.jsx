import csImage from "../../assets/cs.png";
import { FaArrowRightLong } from "react-icons/fa6";
import { useNavigate } from "react-router-dom";
import { TypeAnimation } from "react-type-animation";

export default function HeroSection() {
  const navigate = useNavigate();

  return (
    <div
      className=" w-full h-[100vh] bg-cover bg-center relative"
      style={{ backgroundImage: `url(${csImage})` }}
    >
      {/* Frosted glass overlay */}
      <div className="absolute inset-0 bg-gray-950/0 backdrop-blur-md"></div>

  <div className="relative z-10 pt-20">
  <div className="min-h-screen m-auto w-full max-w-4xl px-4 md:px-8 py-20 flex gap-6 items-center justify-center flex-col">


{/* <h1 className="font-calligraphy leading-10 text-center   text-white md:pb-9 text-1xl  md:text-4xl lg:text-6xl animate-fadeIn" >Nangarhar University <br/> Computer Science Faculty</h1> */}
<h1
  className="font-calligraphy text-center text-white
  text-1xl md:text-4xl lg:text-6xl
  leading-10 md:leading-[70px] lg:leading-[90px]
  md:pb-9 animate-fadeIn"
>
  Nangarhar University <br />
  Computer Science Faculty
</h1>
<div className="text-center  text-blue-100  text-xs md:text-lg lg:text-2xl animate-slideInRight" >
  <TypeAnimation
    sequence={[
      "Welcome to the Computer Science Faculty at Nangarhar University.", 2000,
      "", 500,
      "We are dedicated to providing high-quality education in computer science, fostering innovation, and preparing students for leadership in the tech industry.", 2000,
      "", 500,
      "Our programs cover a wide range of topics including software engineering, database and networking.", 2000,
      "", 500
    ]}
    wrapper="span"
    cursor={false}
    repeat={Infinity}
  />
</div>
<button className="flex gap-4 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg py-3 px-6 md:py-4 md:px-8 items-center hover:from-blue-600 hover:to-purple-700 transition-all duration-300 animate-glow text-white font-semibold shadow-lg hover:shadow-2xl hover:scale-105" onClick={() => navigate('/about')}>See More... <FaArrowRightLong /></button>
  </div>

      </div>
    </div>
  );
}
