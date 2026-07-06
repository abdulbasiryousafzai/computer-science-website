import { FaFacebookF, FaYoutube, FaTwitter, FaInstagram } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import departments from "../../data/departments";

export default function Footer() {
  const navigate = useNavigate();

  return (
    <footer className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 text-white py-12 md:py-16">
      <div className="mx-auto w-full max-w-7xl px-4 md:px-10 py-12 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 md:gap-8">
          {/* Logo and University Info */}
          <div className="md:col-span-1">
            <div className="flex items-center mb-4">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                className="w-8 h-8 md:w-10 md:h-10 text-brandWhite p-2 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full shadow-lg mr-3"
                viewBox="0 0 24 24"

              >
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"></path>
              </svg>
              <h3 className="text-lg md:text-xl font-calligraphy font-bold">Nangarhar University</h3>
            </div>
            <p className="text-gray-400 mb-4 text-sm md:text-base">Computer Science Faculty</p>
            <p className="text-gray-400 text-sm">Study of Computer and Science on Computer Scienc and .</p>
            <div className="mt-4 md:mt-6">
              <a href="https://www.mohe.gov.af/" target="_blank" rel="noopener noreferrer" className="inline-block bg-gradient-to-r from-blue-500 to-purple-600 text-brandWhite px-3 py-2 md:px-4 md:py-2 rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 text-sm md:text-base">
                Higher Education Ministry
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-base md:text-lg font-semibold mb-4 md:mb-6 text-brandWhite">Quick Links</h4>
            <ul className="space-y-2 md:space-y-3">
              <li><a onClick={() => { navigate('/about'); window.scrollTo(0, 0); }} className="cursor-pointer text-gray-400 hover:text-blue-400 transition-colors duration-300 flex items-center text-sm md:text-base"><span className="w-2 h-2 bg-blue-500 rounded-full mr-2 md:mr-3"></span>About Us</a></li>
              <li><a onClick={() => { navigate('/courses'); window.scrollTo(0, 0); }} className="cursor-pointer text-gray-400 hover:text-blue-400 transition-colors duration-300 flex items-center text-sm md:text-base"><span className="w-2 h-2 bg-blue-500 rounded-full mr-2 md:mr-3"></span>Courses</a></li>
              <li><a onClick={() => { navigate('/research'); window.scrollTo(0, 0); }} className="cursor-pointer text-gray-400 hover:text-blue-400 transition-colors duration-300 flex items-center text-sm md:text-base"><span className="w-2 h-2 bg-blue-500 rounded-full mr-2 md:mr-3"></span>Research</a></li>
              <li><a onClick={() => { navigate('/about'); setTimeout(() => window.scrollTo({ top: document.getElementById('contact_us')?.offsetTop || 0, behavior: 'smooth' }), 200); }} className="cursor-pointer text-gray-400 hover:text-blue-400 transition-colors duration-300 flex items-center text-sm md:text-base"><span className="w-2 h-2 bg-purple-500 rounded-full mr-2 md:mr-3"></span>Contact</a></li>
            </ul>
          </div>

          {/* Departments */}
          <div>
            <h4 className="text-base md:text-lg font-semibold mb-4 md:mb-6 text-brandWhite">Departments</h4>
            <ul className="space-y-2 md:space-y-3">
              <li><a onClick={() => { navigate('/department', { state: { ctaData: departments.find(d => d.title === 'Network') } }); window.scrollTo(0, 0); }} className="cursor-pointer text-gray-400 hover:text-blue-400 transition-colors duration-300 flex items-center text-sm md:text-base"><span className="w-2 h-2 bg-purple-500 rounded-full mr-2 md:mr-3"></span>Information Technology</a></li>
              <li><a onClick={() => { navigate('/department', { state: { ctaData: departments.find(d => d.title === 'Software') } }); window.scrollTo(0, 0); }} className="cursor-pointer text-gray-400 hover:text-blue-400 transition-colors duration-300 flex items-center text-sm md:text-base"><span className="w-2 h-2 bg-purple-500 rounded-full mr-2 md:mr-3"></span>Software Engineering</a></li>
              <li><a onClick={() => { navigate('/department', { state: { ctaData: departments.find(d => d.title === 'Database') } }); window.scrollTo(0, 0); }} className="cursor-pointer text-gray-400 hover:text-blue-400 transition-colors duration-300 flex items-center text-sm md:text-base"><span className="w-2 h-2 bg-purple-500 rounded-full mr-2 md:mr-3"></span>Information System</a></li>
            </ul>
          </div>

          {/* Contact Info and Social */}
          <div>
            <h4 className="text-base md:text-lg font-semibold mb-4 md:mb-6 text-brandWhite">Contact & Follow</h4>
            <div className="text-gray-400 mb-4 md:mb-6 text-sm md:text-base">
              <p className="mb-1 md:mb-2">Nangarhar University</p>
              <p className="mb-1 md:mb-2">Computer Science Faculty</p>
              <p className="mb-1 md:mb-2">Jalalabad, Afghanistan</p>
              <p className="mb-1 md:mb-2">Email: abdulbasiryousafzai@nu.edu.af</p>
              <p>Phone: +93 787 926 927</p>
            </div>
            <div className="flex space-x-3 md:space-x-4">
              <a href="#" className="w-8 h-8 md:w-10 md:h-10 bg-blue-600 rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors duration-300 shadow-lg hover:shadow-xl transform hover:scale-110">
                <FaFacebookF className="text-brandWhite text-xs md:text-sm" />
              </a>
              <a href="#" className="w-8 h-8 md:w-10 md:h-10 bg-red-600 rounded-full flex items-center justify-center hover:bg-red-700 transition-colors duration-300 shadow-lg hover:shadow-xl transform hover:scale-110">
                <FaYoutube className="text-brandWhite text-xs md:text-sm" />
              </a>
              <a href="#" className="w-8 h-8 md:w-10 md:h-10 bg-blue-400 rounded-full flex items-center justify-center hover:bg-blue-500 transition-colors duration-300 shadow-lg hover:shadow-xl transform hover:scale-110">
                <FaTwitter className="text-brandWhite text-xs md:text-sm" />
              </a>
              <a href="#" className="w-8 h-8 md:w-10 md:h-10 bg-pink-600 rounded-full flex items-center justify-center hover:bg-pink-700 transition-colors duration-300 shadow-lg hover:shadow-xl transform hover:scale-110">
                <FaInstagram className="text-brandWhite text-xs md:text-sm" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 md:mt-12 pt-6 md:pt-8 text-center">
          <p className="text-gray-400 text-sm md:text-base">© 2002 Nangarhar University Computer Science Faculty. All rights reserved. | Designed By Abdul Basir Yousafzai, Shakirullah Nangarhary, Zahidullah Shirzai,Said Hamid</p>
        </div>
      </div>
    </footer>
  );
}
