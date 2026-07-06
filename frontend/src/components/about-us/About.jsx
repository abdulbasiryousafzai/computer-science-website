import { useEffect, useState } from "react";
import csimg from "../../assets/cs.png"

import Header from "../home-page/Header"
import Footer from "../home-page/Footer";
// import TeamSection from "./TeamSection";



export default function About(){
  const [activeIndex, setActiveIndex] = useState(0);
  const [mission, setMission] = useState([]);

  useEffect(() => {
    const hash = window.location.hash;
    if (hash) {
      const element = document.querySelector(hash);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, []);
  

  useEffect(() => {
    fetch("http://localhost:8000/api/V1/mission")
      .then(res => res.json())
      .then(data => setMission(data));
  }, []);
    const accordionData = mission.map((item, index) => ({
  title: item.title,
  image: csimg,
  content: [item.description]
}));
    return(<>
    <Header />
   <section>
    <div id="cs_info" className="cs_info max-w-6xl mx-auto mt-40 mb-16">
        <div className="shadow-2xl rounded-3xl overflow-hidden transform hover:scale-105 transition-transform duration-500">
            <div className="p-8 md:p-12">
                <div className="relative">
                    <img className="w-full h-80 md:h-96 rounded-lg shadow-lg" src={csimg} alt="Computer Science Faculty" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent rounded-lg"></div>
                    <div className="absolute bottom-6 left-6 text-white">
                        <h2 className="text-4xl md:text-5xl font-bold drop-shadow-lg">Computer Science Faculty</h2>
                        <p className="text-xl md:text-2xl">Nangarhar University</p>
                    </div>
                </div>
<div className="max-w-none leading-relaxed text-gray-700 mt-6">
   
Consequently, in the year 1394 (Solar Hijri), the faculty underwent a strategic structural reorganization and expansion. The single department system was transformed into three distinct, specialized academic departments, each targeting a critical domain of modern computing: <a href="/department/1" className="text-blue-600 hover:underline font-semibold">Information Technology (IT)</a>, which focuses on network infrastructure, system administration, cybersecurity, and the deployment of technological solutions across organizations; <a href="/department/3" className="text-blue-600 hover:underline font-semibold">Information Systems (IS)</a>, which bridges the gap between business, data management, and technology, focusing on database design, data analysis, and system implementation; and <a href="/department/2" className="text-blue-600 hover:underline font-semibold">Software Engineering (SE)</a>, which is dedicated to the rigorous principles of software development, programming paradigms, software architecture, testing, and application design. This structural evolution has enabled the faculty to offer targeted, deep-dive education, ensuring that graduates possess specialized expertise tailored to the specific needs of local and international tech sectors.
The institution operates on a core philosophy that intersects the core values of the Afghanistan Education System with international standards of academic excellence. The faculty's mission is deeply intertwined with the profound knowledge of Islam, mastery of the English language—the lingua franca of global technology—and cutting-edge Computer Science education. This holistic approach ensures that technology is leveraged ethically, responsibly, and with a deep sense of cultural and societal awareness. The administration is dedicated to creating universal Afghan educators and professionals who possess the versatility to perform exceptionally well under any circumstances. Through the continuous provision of effective and high-quality education, the faculty actively bridges theoretical knowledge with practical execution. This is supported by an ecosystem that prioritizes student access to updated resources, including an excellent physical and digital library, modern computer laboratories equipped with contemporary hardware and software tools, and a team of professional, committed, and highly energetic instructors. The pedagogical approach goes beyond rote learning; it is designed to cultivate deep-seated habits of system creation, analytical development, and strategic decision-making within students. Faculty members work tirelessly to build both the physical endurance and mental fortitude of students, empowering them to tolerate challenges and surpass obstacles in any developmental domain they encounter.
The curriculum offered at the Computer Science Faculty is rich, robust, and meticulously crafted by an elite group of professors, professional educators, and industry experts who have actively participated in numerous national curriculum design workshops. This curriculum is continuously evaluated to remain synchronized with the contemporary strong world of modern technology. Students are exposed to deep technical domains including, but not limited to, Database Designing, Advanced Data Analysis, System Implementation, and Software Development Life Cycles. However, the educational philosophy at Nangarhar University dictates that technical prowess alone does not guarantee a successful career. Therefore, the faculty places immense emphasis on the integration of critical thinking and essential soft skills. To achieve this, the faculty regularly hosts and conducts specialized academic conferences, technical seminars, and practical workshops. These events address critical contemporary issues in the tech world while training students in effective communication, teamwork, project management, and cross-cultural adaptability. This well-rounded training enables students to compete confidently with peers from prestigious international institutions. The ultimate objective is the complete development of the student in all aspects of life. By fostering an environment rich in cultural events and scholarly interaction, the faculty enables students to acquire the competence required to deliver efficient, real-world solutions to practical problems. The overarching inspiration of the faculty can be summarized by a guiding principle that echoes through its corridors: “We want that education by which character is formed, strength of mind is increased, the intellect is expanded, and by which one can stand on one’s own feet.” Through this vision, the Computer Science Faculty at Nangarhar University continues to stand as a beacon of technological progress and human empowerment in the region.
   
   
                  </div>
            </div>
        </div>
    </div>
    


    <div id="mission_vision" className="mission_vision max-w-4xl mx-auto my-16">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-8">Mission, Vision & Goals</h2>
        <div className="space-y-6">
            {accordionData.map((item, index) => (
                <div key={index} id={item.title === 'Robot Learning' ? 'research' : undefined} className="relative bg-cover bg-center rounded-xl shadow-lg overflow-hidden transform hover:scale-105 transition-all duration-500" style={{ backgroundImage: `url(${item.image})` }}>
                    <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-black/60 to-transparent rounded-xl backdrop-blur-sm"></div>
                    <button onClick={() => setActiveIndex(activeIndex === index ? -1 : index)} className={`relative z-10 inline-flex items-center gap-x-4 w-full font-bold text-start text-white py-6 px-6 hover:bg-white/10 transition-all duration-300 disabled:opacity-50 disabled:pointer-events-none ${activeIndex === index ? 'bg-white/20 border-b-2 border-white/50' : 'border-b border-white/30'}`}>
                        <div className="flex-shrink-0">
                            {index === 0 && (
                                <svg className="size-6 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                            )}
                            {index === 1 && (
                                <svg className="size-6 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                </svg>
                            )}
                            {index === 2 && (
                                <svg className="size-6 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                </svg>
                            )}
                        </div>
                        <span className="text-lg md:text-xl">{item.title}</span>
                        <div className="ml-auto">
                            <svg className={`${activeIndex === index ? 'hidden' : 'block'} size-5 text-white transition-transform duration-300`} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M12 5v14"></path>
                                <path d="M5 12h14"></path>
                            </svg>
                            <svg className={`${activeIndex === index ? 'block' : 'hidden'} size-5 text-white transition-transform duration-300`} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M5 12h14"></path>
                            </svg>
                        </div>
                    </button>
                    <div className={`w-full overflow-hidden transition-all duration-500 ease-in-out ${activeIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
                        <div className="pb-6 px-6 relative z-10">
                            {item.content.map((paragraph, pIndex) => (
                                <p key={pIndex} className="text-white leading-relaxed mb-4 text-base md:text-lg" style={{textShadow: '0 0 10px rgba(0,0,0,0.8)'}}>
                                    {paragraph}
                                </p>
                            ))}
                        </div>
                    </div>
                </div>
            ))}
        </div>
    </div>



    <div id="contact_us" className="contact_us">
        <section className="bg-gradient-to-br from-blue-50 to-indigo-100">
    <div className="max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:py-20 lg:px-8">
        <div className="max-w-2xl lg:max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">Visit Our Location</h2>
            <p className="mt-6 text-lg text-gray-600">Find us at Nangarhar University and get in touch with our Computer Science Faculty.</p>
        </div>
        <div className="mt-16 lg:mt-20">
            <div className="relative rounded-2xl shadow-2xl overflow-hidden" style={{ height: '600px' }}>
                <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3312.123456789!2d70.457!3d34.426!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38da07741a4a4a47:0x3053960ea7f0cfe1!2sNangarhar%20University%20Computer%20Science%20Faculty!5e0!3m2!1sen!2sus!4v1619524992238!5m2!1sen!2sus"
                    width="100%" height="600" style={{border: 0}} allowFullScreen="" loading="lazy" className="w-full h-full"></iframe>
                <div className="absolute bottom-16 left-8 max-w-md bg-white/95 backdrop-blur-lg rounded-2xl shadow-2xl border border-white/20 transform hover:scale-105 transition-all duration-300">
                    <div className="bg-gradient-to-r from-blue-500 to-indigo-600 px-6 py-4 rounded-t-2xl">
                        <h3 className="text-xl font-bold text-white flex items-center gap-3">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className="w-7 h-7">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                            </svg>
                            Our Address
                        </h3>
                    </div>
                    <div className="px-6 py-6">
                        <p className="text-gray-800 font-semibold text-lg flex items-start gap-3">
                          <svg xmlns="http://www.w3.org/2000/svg" fill="red" viewBox="0 0 24 24" strokeWidth="1.5" stroke="red" className="w-6 h-6 mt-1 flex-shrink-0 animate-pulse">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 21c4.418 0 8-7.5 8-10.5S16.418 3 12 3 4 6.75 4 10.5 7.582 21 12 21z" />
                          </svg>
                          <a href="https://maps.app.goo.gl/btvKhAQjr7Pxijyk9?g_st=aw" target="_blank" rel="noopener noreferrer" className="hover:text-blue-600 transition-colors text-blue-700">Nangarhar University, Computer Science Faculty, Jalalabad, Afghanistan</a>
                        </p>
                    </div>
                    <div className="border-t border-gray-200 px-6 py-6 bg-gradient-to-r from-gray-50 to-blue-50">
                        <h3 className="text-lg font-bold text-gray-900 flex items-center gap-3 mb-3">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className="w-6 h-6 text-blue-600">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            Hours
                        </h3>
                        <div className="space-y-2 text-gray-700 text-base">
                            <p className="flex items-center gap-2"><span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>Saturday - Wednesday: 8am - 12pm</p>
                            <p className="flex items-center gap-2"><span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>Saturday - Wednesday: 1pm - 4pm</p>
                            <p className="flex items-center gap-2"><span className="w-2 h-2 bg-red-500 rounded-full"></span>Friday: Closed</p>
                        </div>
                    </div>
                    <div className="border-t border-gray-200 px-6 py-6 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-b-2xl">
                        <h3 className="text-lg font-bold text-gray-900 flex items-center gap-3 mb-3">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className="w-6 h-6 text-indigo-600">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                            </svg>
                            Contact
                        </h3>
                        <div className="space-y-2">
                            <p className="text-gray-700 flex items-center gap-3 text-base">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className="w-5 h-5 text-gray-600">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                </svg>
                                computerScience@example.com
                            </p>
                            <p className="text-gray-700 flex items-center gap-3 text-base">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className="w-5 h-5 text-gray-600">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                </svg>
                                +93 787 926 927
                            </p>
                        </div>
                    </div>
                </div>
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full p-2 shadow-lg">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className="w-6 h-6 text-blue-600">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                    </svg>
                </div>
            </div>
        </div>
    </div>
</section>
    </div>







{/* <TeamSection /> */}







    
    <Footer />
   </section>

    </>)
}












































