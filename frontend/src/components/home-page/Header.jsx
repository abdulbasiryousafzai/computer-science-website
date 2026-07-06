import { useState, useEffect } from "react";
import { Menu, X, ChevronDown } from "lucide-react"; // icons of header section 
import { Link, useNavigate } from "react-router-dom";
// import departments from "../../data/departments";
import useTranslation from "../../hooks/useTranslation"; // Translation hook

function Dropdown({ title, options, isOpen, onToggle, onClose, isMobile = false, mainLink, onSelect, navigate }) {
  const buttonElement = mainLink && !isMobile ? (
    <div className="flex items-center">
      <Link
        to={mainLink}
        className="text-brandWhite hover:underline transition-all duration-300 whitespace-nowrap"
      >
        {title}
      </Link>
      <button
        onClick={onToggle}
        className="ml-2 outline-none focus:outline-none"
      >
        <ChevronDown
          className={`w-4 h-4 transition-transform duration-300 ${isOpen ? "rotate-180" : ""
            }`}
        />
      </button>
    </div>
  ) : (
    <button
      onClick={onToggle}
      className={`flex items-center justify-between ${isMobile ? 'w-full text-left px-3 py-2 hover:bg-secondary rounded-md' : 'w-auto px-3 py-1 min-w-[100px]'} outline-none focus:outline-none text-brandWhite hover:underline transition-all duration-300 whitespace-nowrap`}
    >
      <span>{title}</span>
      <ChevronDown
        className={`w-4 h-4 ml-2 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
      />
    </button>

  );

  return (
    <div className="relative">
      {buttonElement}
      {isOpen && (
        <ul
          className={`${isMobile ? 'relative mt-1 w-full' : 'absolute right-0 mt-1 w-48'} bg-gray-900/10 backdrop-blur-md border border-gray-500/40 rounded-md shadow-lg z-10 overflow-hidden`}
        >
          {options.map((option) => (
            <li key={option.value}>
              {onSelect ? (
                <button
                  onClick={() => {
                    onSelect(option, navigate);
                    onClose();
                  }}
                  className={`block w-full text-left px-4 py-2 text-brandWhite ${isMobile ? 'hover:bg-secondary' : 'hover:bg-primary/20'} transition-colors duration-300 text-sm`}
                >
                  {option.label}
                </button>
              ) : (
                <Link
                  to={option.value}
                  className={`block px-4 py-2 text-brandWhite ${isMobile ? 'hover:bg-secondary' : 'hover:bg-primary/20'} transition-colors duration-300 text-sm`}
                  onClick={onClose}
                >
                  {option.label}
                </Link>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

// Language options
const languages = [
  { value: "en", label: "English" },
  { value: "ps", label: "پشتو" },
  { value: "fa", label: "دری" },
];

export default function Header() {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(window.scrollY);
  
  // Use translation hook for language persistence
  const { currentLanguage, changeLanguage } = useTranslation();

  const handleLanguageChange = (lang) => {
    // Call the translation hook's changeLanguage to apply translation
    changeLanguage(lang.value);
    setActiveDropdown(null);
  };

const currentLanguageLabel = languages.find(l => l.value === currentLanguage)?.label || "English";

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY > lastScrollY && lastScrollY > 100) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  const handleDropdownToggle = (title) => {
    setActiveDropdown(activeDropdown === title ? null : title);
  };

  const handleDropdownClose = () => {
    setActiveDropdown(null);
  };

  const closeAll = () => {
    setActiveDropdown(null);
    setIsOpen(false);
  };

  // New function to handle navigation with smooth scroll to top or section
  const handleNavigation = (path) => {
    closeAll();
    const [pathname, hash] = path.split('#');
    navigate(pathname);
    if (hash) {
      // Delay scrolling to allow page to render
      setTimeout(() => {
        const element = document.getElementById(hash);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, 100);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="fixed top-0 left-0 right-0 z-50" onMouseEnter={() => setIsVisible(true)}>
      <header
        className={`text-brandWhite bg-primary/20 backdrop-blur-md body-font border-b border-secondary/30 shadow-2xl transition-transform duration-300 ${isVisible ? 'translate-y-0' : '-translate-y-full'}`}
      >
        <div className="container mx-auto flex flex-wrap p-1 lg:p-2 flex-row items-center justify-between">
          {/* Logo */}
          <a className="flex title-font font-medium items-center text-brandWhite hover:scale-105 transition-transform duration-300">
            <img
              src="https://nu.edu.af/sites/default/files/2022-07/edited_update_nu_logo.png"
              alt="Nangarhar University Logo"
              className="w-14 h-14 rounded-full shadow-lg"
            />
            <span className="ml-3 text-lg md:text-xl font-calligraphy">Nangarhar University <br></br><span>Copmputer Science Faculty</span></span>
          </a>

{/* Desktop Menu */}
          <div className="hidden md:flex flex-nowrap items-center text-base justify-center">
<button
              onClick={() => handleNavigation('/')}
              className="w-full text-left outline-none px-3 py-2 focus:outline-none text-brandWhite hover:underline transition-colors duration-300 whitespace-nowrap"
            >
              Home
            </button>
            <button
              onClick={() => handleNavigation('/about')}
              className="w-full text-left outline-none px-3 py-2 focus:outline-none text-brandWhite hover:underline transition-colors duration-300 whitespace-nowrap"
            >
              About Us
            </button>


            <button
              onClick={() => handleNavigation('/department')}
              className="w-full text-left outline-none px-3 py-2 focus:outline-none text-brandWhite hover:underline transition-colors duration-300 whitespace-nowrap"
            >
              Department
            </button>
{/* <Dropdown
              title="Department"
              options={[
                { value: "network", label: "Information Technology" },
                { value: "software", label: "Software Engineering" },
                { value: "database", label: "Information System" },
              ]}
              isOpen={activeDropdown === "Department"}
              onToggle={() => handleDropdownToggle("Department")}
              onClose={closeAll}
              mainLink="/department"
              navigate={navigate}
              onSelect={(option) => {
                const data = departments.find(d => d.title.toLowerCase() === option.value);
                // Fallback: if mapping fails, navigate by raw value (so route still works)
                if (!data) {
                  navigate(`/department`, { state: { ctaData: { title: option.value } } });
                  closeAll();
                  return;
                }
                navigate(`/department/${data.id}`, { state: { ctaData: data } });
                window.scrollTo({ top: 0, behavior: 'smooth' });
                closeAll();
              }}
            /> */}

            <Dropdown
              title="Academics"
              options={[
                { value: "/courses", label: "Courses" },
                { value: "/seminar", label: "Seminars" },
                { value: "/internship", label: "Internship" },
                { value: "/committee", label: "Committee" },
                  { value: "/documents", label: "Documents" },
              ]}
              isOpen={activeDropdown === "Academics"}
              onToggle={() => handleDropdownToggle("Academics")}
              onClose={closeAll}
              onSelect={(option) => handleNavigation(option.value)}
            />

            {/* <Dropdown
              title="Research"
              options={[
                { value: "/research#faculty", label: "Faculty Research Project" },
                { value: "/research#final", label: "Final Year Project" },
              ]}
              isOpen={activeDropdown === "Research"}
              onToggle={() => handleDropdownToggle("Research")}
              onClose={closeAll}
              mainLink="/research"
              onSelect={(option) => handleNavigation(option.value)}
            /> */}
              <button
              onClick={() => handleNavigation('/Research')}
              className="w-full text-left outline-none px-3 py-2 focus:outline-none text-brandWhite hover:underline transition-colors duration-300 whitespace-nowrap"
            >
              Research
            </button>
            <Dropdown
              title="Student"
              options={[
                { value: "/top-student", label: "Top Student of The Year" },
                { value: "/student-project", label: "Student Project" },
                { value: "/result", label: "Result" },
              ]}
              isOpen={activeDropdown === "Student"}
              onToggle={() => handleDropdownToggle("Student")}
              onClose={closeAll}
              navigate={navigate}
              onSelect={(option) => {
                handleNavigation(option.value);
              }}
            />

<button
              className="w-full text-left outline-none px-3 py-2 focus:outline-none text-brandWhite hover:underline transition-colors duration-300 whitespace-nowrap"
              onClick={() => handleNavigation('/news')}
            >
              News & Events
            </button>

{/* Language Dropdown - Styled differently for localization - Fixed width */}
            <div className="relative">
              <button
                onClick={() => handleDropdownToggle("Language")}
                className="flex items-center justify-center gap-1 px-4 py-2 min-w-[100px] rounded-lg border border-brandWhite/40 bg-brandWhite/10 hover:bg-brandWhite/25 hover:border-brandWhite/60 transition-all duration-300 backdrop-blur-sm shadow-sm"
              >
                <span className="text-sm font-medium text-brandWhite">{currentLanguageLabel}</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-300 ${activeDropdown === "Language" ? "rotate-180" : ""}`}
                />
              </button>
              {activeDropdown === "Language" && (
                <ul className="absolute right-0 mt-1 w-full min-w-[100px] bg-gray-900/95 backdrop-blur-md border border-brandWhite/20 rounded-md shadow-lg z-20 overflow-hidden">
                  {languages.map((lang) => (
                    <li key={lang.value}>
                      <button
                        onClick={() => {
                          handleLanguageChange(lang);
                          handleDropdownClose();
                        }}
                        className={`block w-full text-left px-4 py-2 text-sm transition-colors duration-300 ${
                          currentLanguage === lang.value
                            ? "bg-primary/70 text-brandWhite font-semibold border-l-2 border-brandWhite"
                            : "text-brandWhite hover:bg-secondary/60"
                        }`}
                      >
                        {lang.label}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          {/* Login Button */}
          {/* Removed Login Button as per request */}

          {/* Mobile Menu Button */}
          <button
            className="md:hidden inline-flex items-center justify-center p-2 rounded-md text-brandWhite hover:bg-secondary focus:outline-none"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden bg-gray-900/20 backdrop-blur-md border-t border-gray-500/30">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <button
                className="w-full text-left outline-none px-3 py-2 focus:outline-none text-brandWhite hover:bg-secondary rounded-md transition-colors duration-300 whitespace-nowrap"
                onClick={() => handleNavigation('/about')}
              >
                About Us
              </button>

              <Dropdown
                title="Department"
                options={[
                  { value: "network", label: "Information Technology" },
                  { value: "software", label: "Software Engineering" },
                  { value: "database", label: "Information System" },
                  
                ]}
                isOpen={activeDropdown === "Department"}
                onToggle={() => handleDropdownToggle("Department")}
                onClose={closeAll}
                isMobile={true}
                navigate={navigate}
                onSelect={(option) => {
                  const data = departments.find(d => d.title.toLowerCase() === option.value);
                  if (!data) {
                    navigate(`/department`, { state: { ctaData: { title: option.value } } });
                    closeAll();
                    return;
                  }
                  navigate(`/department/${data.id}`, { state: { ctaData: data } });
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                  closeAll();
                }}
              />

              <Dropdown
                title="Academics"
                options={[
                  { value: "/courses", label: "Courses" },
                  { value: "/seminar", label: "Seminars" },
                  { value: "/internship", label: "Internship" },
                  { value: "/committee", label: "Committee" },
                   { value: "/documents", label: "Documents" },
                ]}
                isOpen={activeDropdown === "Academics"}
                onToggle={() => handleDropdownToggle("Academics")}
                onClose={closeAll}
                isMobile={true}
                onSelect={(option) => handleNavigation(option.value)}
              />

              <Dropdown
                title="Research"
                options={[
                  { value: "/faculty-research", label: "Faculty Research Project" },
                  { value: "/final-year", label: "Final Year Project" },
                ]}
                isOpen={activeDropdown === "Research"}
                onToggle={() => handleDropdownToggle("Research")}
                onClose={closeAll}
                isMobile={true}
                mainLink="/research"
                onSelect={(option) => handleNavigation(option.value)}
              />

              <Dropdown
                title="Student"
                options={[
                  { value: "/top-student", label: "Top Student of The Year" },
                  { value: "/student-project", label: "Student Project" },
                  { value: "/result", label: "Result" },
                ]}
                isOpen={activeDropdown === "Student"}
                onToggle={() => handleDropdownToggle("Student")}
                onClose={closeAll}
                isMobile={true}
                navigate={navigate}
                onSelect={(option) => {
                  handleNavigation(option.value);
                }}
              />

<button
                className="w-full text-left outline-none px-3 py-2 focus:outline-none text-brandWhite hover:bg-secondary rounded-md transition-colors duration-300 whitespace-nowrap"
                onClick={() => handleNavigation('/news')}
              >
                News & Events
              </button>

              {/* Language Dropdown for Mobile */}
              <Dropdown
                title={currentLanguageLabel}
                options={languages}
                isOpen={activeDropdown === "Language"}
                onToggle={() => handleDropdownToggle("Language")}
                onClose={closeAll}
                isMobile={true}
                onSelect={(option) => handleLanguageChange(option)}
              />

              {/* <button className="w-full text-left inline-flex items-center border-0 py-2 px-3 focus:outline-none transition-all duration-300 text-brandWhite font-semibold hover:bg-secondary rounded-md whitespace-nowrap" onClick={closeAll}>
                Login
                <svg
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  className="w-4 h-4 ml-1"
                  viewBox="0 0 24 24"
                >
                  <path d="M5 12h14M12 5l7 7-7 7"></path>
                </svg>
              </button> */}
            </div>
          </div>
        )}
      </header>
    </div>
  );
}
