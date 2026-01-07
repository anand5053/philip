import React, { useState, useEffect } from "react";
import { FaBarsProgress } from "react-icons/fa6";
import Logo from "@/assets/images/logo/Logo.png";
import { FaBarsStaggered } from "react-icons/fa6";
import { useLocation } from "react-router-dom";
import PopupContactForm from "@/components/PopupContactForm"; // Added import

const Navbar = () => {
  const location = useLocation();
  const [openDropdown, setOpenDropdown] = useState(null);
  const [isProgramsOpen, setIsProgramsOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [showContactForm, setShowContactForm] = useState(false); // Added state for contact form

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const closeSidebar = () => {
    setIsSidebarOpen(false);
    setIsProgramsOpen(false);
    setOpenDropdown(null);
  };

  // Handle hash navigation for certification link
  const handleCertificationClick = (e) => {
    e.preventDefault();
    if (location.pathname !== "/home") {
      // If not on homepage, navigate to homepage with hash
      window.location.href = "/#certifications";
    } else {
      // If on homepage, scroll to the element
      scrollToSection("certifications");
    }
  };

  // Handle hash navigation for performance link
  const handlePerformanceClick = (e) => {
    e.preventDefault();
    if (location.pathname !== "/home") {
      // If not on homepage, navigate to homepage with hash
      window.location.href = "/#stages";
    } else {
      // If on homepage, scroll to the element
      scrollToSection("stages");
    }
  };

  // Scroll to a section with retry logic and offset for fixed navbar
  const scrollToSection = (sectionId) => {
    closeSidebar();

    const element = document.getElementById(sectionId);
    if (element) {
      // Get navbar height (desktop and mobile)
      const navbarHeight = window.innerWidth >= 1024 ? 64 : 80; // Approximate heights in pixels

      // Calculate position with offset
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navbarHeight;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    } else {
      // If element not found, try again after a delay (in case page is still loading)
      setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) {
          // Get navbar height (desktop and mobile)
          const navbarHeight = window.innerWidth >= 1024 ? 64 : 80; // Approximate heights in pixels

          // Calculate position with offset
          const elementPosition = element.getBoundingClientRect().top;
          const offsetPosition = elementPosition + window.pageYOffset - navbarHeight;

          window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
          });
        } else {
          // Try one more time after a longer delay
          setTimeout(() => {
            const element = document.getElementById(sectionId);
            if (element) {
              // Get navbar height (desktop and mobile)
              const navbarHeight = window.innerWidth >= 1024 ? 64 : 80; // Approximate heights in pixels

              // Calculate position with offset
              const elementPosition = element.getBoundingClientRect().top;
              const offsetPosition = elementPosition + window.pageYOffset - navbarHeight;

              window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
              });
            }
          }, 500);
        }
      }, 100);
    }
  };

  // Close sidebar on escape key
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === "Escape") {
        closeSidebar();
      }
    };

    if (isSidebarOpen) {
      document.addEventListener("keydown", handleEscape);
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "unset";
    };
  }, [isSidebarOpen]);

  return (
    <>
      {/* Desktop Navbar */}
      <nav className="w-full hidden lg:block bg-transparent dark:bg-black/50 fixed top-0 left-0 z-50 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 overflow-visible">
            {/* Left side - Logo */}
            <div className="flex-shrink-0 flex items-center">
              <a href="/">
                <img src={Logo} alt="Logo" className="h-10 w-auto" />
              </a>
            </div>

            {/* Right side - Navigation Links */}
            <div className="hidden lg:flex lg:items-stretch lg:gap-6 h-full">
              {/* Programs dropdown */}
              <div
                className="relative"
                onMouseEnter={() => setIsProgramsOpen(true)}
                onMouseLeave={() => setIsProgramsOpen(false)}
              >
                <button className="flex items-center h-full text-gray-700 dark:text-gray-200  rounded-lg text-sm font-medium transition-colors duration-200 relative after:absolute after:top-1/2 after:translate-y-2 after:left-0 after:w-0 after:h-0.5 after:bg-white dark:after:bg-white after:transition-all after:duration-300 hover:after:w-full">
                  Programs
                  <svg
                    className={`ml-1 w-4 h-4 transform transition-transform duration-200 ${isProgramsOpen ? "rotate-180" : ""}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>

                {isProgramsOpen && (
                  <div className="absolute top-full left-1/2 -translate-x-1/2 w-72 bg-white/30 dark:bg-black/80 backdrop-blur-[90%] bg-clip-padding rounded-xl shadow-xl py-2 z-10 border border-gray-200 dark:border-gray-700 animate-in slide-in-from-top-2 fade-in duration-200">
                    <div className=" flex flex-col items-center justify-center">
                      <div className="text-left px-4 py-3 text-sm text-gray-700 dark:text-gray-200 hover:bg-transparent dark:hover:bg-transparent hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-150">
                        <a
                          href="/preschool"
                          className="block text-left px-4 py-3 text-sm text-gray-700 dark:text-gray-200 hover:bg-transparent dark:hover:bg-transparent hover:text-blue-600 dark:hover:text-emerald-300  transition-colors duration-150"
                        >
                          Piano Lessons for Preschoolers
                        </a>
                        <a
                          href="/kids_teens"
                          className="block text-left px-4 py-3 text-sm text-gray-700 dark:text-gray-200 hover:bg-transparent dark:hover:bg-transparent hover:text-blue-600 dark:hover:text-emerald-300 transition-colors duration-150"
                        >
                          Piano Lessons for Kids and Teens
                        </a>
                        <a
                          href="/adult"
                          className="block text-left px-4 py-3 text-sm text-gray-700 dark:text-gray-200 hover:bg-transparent dark:hover:bg-transparent hover:text-blue-600 dark:hover:text-emerald-300  transition-colors duration-150"
                        >
                          Piano Lessons for Adults
                        </a>
                        <a
                          href="/professional"
                          className="block text-left px-4 py-3 text-sm text-gray-700 dark:text-gray-200 hover:bg-transparent dark:hover:bg-transparent hover:text-blue-600 dark:hover:text-emerald-300 transition-colors duration-150"
                        >
                          Professional Program
                        </a>
                      </div>
                    </div>

                  </div>
                )}
              </div>

              <a
                href="/online_class"
                className="self-center w-max text-gray-700 dark:text-gray-200 rounded-lg text-sm font-medium transition-colors duration-200 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-white dark:after:bg-white after:transition-all after:duration-300 hover:after:w-full"
              >
                Online Classes
              </a>
              <a
                onClick={handleCertificationClick}
                className="self-center text-gray-700 dark:text-gray-200 rounded-lg text-sm font-medium transition-colors duration-200 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-white dark:after:bg-white after:transition-all after:duration-300 hover:after:w-full cursor-pointer"
              >
                Certifications
              </a>
              <a
                onClick={handlePerformanceClick}
                className="self-center text-gray-700 dark:text-gray-200 rounded-lg text-sm font-medium transition-colors duration-200 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-white dark:after:bg-white after:transition-all after:duration-300 hover:after:w-full cursor-pointer"
              >
                Performances
              </a>
              <a
                href="/gallery"
                className="self-center text-gray-700 dark:text-gray-200 rounded-lg text-sm font-medium transition-colors duration-200 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-white dark:after:bg-white after:transition-all after:duration-300 hover:after:w-full"
              >
                Gallery
              </a>
              {/* Careers Section */}
              <div className="relative flex items-center h-full">
                <a
                  href="/career"
                  className="self-center w-max text-gray-700 dark:text-gray-200 rounded-lg text-sm font-medium transition-colors duration-200 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-white dark:after:bg-white after:transition-all after:duration-300 hover:after:w-full"
                >
                  Careers
                </a>
              </div>
              {/* Contact Section - Added button to open contact form */}
              <div className="relative flex items-center h-full">
                <button
                  onClick={() => setShowContactForm(true)}
                  className="self-center w-max text-gray-700 dark:text-gray-200 rounded-lg text-sm font-medium transition-colors duration-200 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-white dark:after:bg-white after:transition-all after:duration-300 hover:after:w-full"
                >
                  Contact Us
                </button>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Header */}
      <div className="lg:hidden flex justify-between items-center p-4 bg-black/60 shadow-md fixed w-full top-0 z-40">

        <div className="flex-shrink-0">
          <a href="/home">
            <img src={Logo} alt="Logo" className="h-8 w-auto" />
          </a>
        </div>
        <button
          onClick={toggleSidebar}
          className="relative w-10 h-10 text-gray-700 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 rounded-lg transition-colors duration-200"
          aria-label="Toggle menu"
        >
          <div className="absolute inset-0 flex items-center justify-center">
            <div
              className={`transform transition-all duration-300 ${isSidebarOpen ? "rotate-90 opacity-0" : "rotate-0 opacity-100"
                }`}
            >
              <FaBarsStaggered className="h-6 w-6 text-gray-700 dark:text-gray-200" />
            </div>
            <div
              className={`absolute transform transition-all duration-300 ${isSidebarOpen ? "rotate-0 opacity-100" : "rotate-90 opacity-0"
                }`}
            >
              <svg
                className="h-6 w-6 text-gray-700 dark:text-gray-200"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M6 18L18 6M6 6l12 12"
                ></path>
              </svg>
            </div>
          </div>
        </button>
      </div >

      {/* Mobile Sidebar */}
      < div
        className={`lg:hidden fixed inset-0 z-50 ${isSidebarOpen ? "pointer-events-auto" : "pointer-events-none"
          }`
        }
      >
        {/* Sidebar */}
        < div
          className={`fixed right-0 top-0 bg-white dark:bg-black h-[100dvh] w-80 max-w-[85vw] shadow-2xl transform transition-transform duration-300 ease-in-out ${isSidebarOpen ? "translate-x-0" : "translate-x-full"
            }`}
        >
          {/* Header */}
          < div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700" >
            <div className="flex-shrink-0">
              <img src={Logo} alt="Logo" className="h-8 w-auto" />
            </div>
            <button
              onClick={closeSidebar}
              className="w-10 h-10 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 rounded-lg transition-colors duration-200"
              aria-label="Close menu"
            >
              <svg
                className="h-6 w-6 m-auto"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M6 18L18 6M6 6l12 12"
                ></path>
              </svg>
            </button>
          </div >

          {/* Navigation Links */}
          < div className="flex-1 overflow-y-auto py-6" >
            <div className="px-6 space-y-3">
              {/* Programs Dropdown */}
              <div className="space-y-1">
                <button
                  className="flex items-center justify-between w-full px-4 py-3 text-gray-800 dark:text-gray-200 hover:bg-blue-50 dark:hover:bg-gray-800 hover:text-blue-600 dark:hover:text-blue-400 rounded-xl transition-colors duration-200"
                  onClick={() =>
                    setOpenDropdown(openDropdown === "programs" ? null : "programs")
                  }
                >
                  <span
                    className={`transition-transform duration-200 ${openDropdown === "programs" ? "scale-120 font-bold " : ""
                      }`}
                  >
                    Programs
                  </span>
                  <svg
                    className={`w-5 h-5 transform transition-transform duration-200 ${openDropdown === "programs" ? "rotate-180" : ""
                      }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>

                <div
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${openDropdown === "programs"
                    ? "max-h-64 opacity-100"
                    : "max-h-0 opacity-0"
                    }`}
                >
                  <div className="pl-4 pr-4 space-y-1">
                    <a
                      href="/preschool"
                      className="flex items-center space-x-2 py-3 px-4 text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-50 dark:hover:bg-gray-800 rounded-lg transition-colors duration-200"
                    >
                      <FaBarsProgress className="h-5 w-5 text-gray-600 dark:text-gray-400" />
                      <span>Preschool Piano Program</span>
                    </a>
                    <a
                      href="/kids_teens"
                      className="flex items-center space-x-2 py-3 px-4 text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-50 dark:hover:bg-gray-800 rounded-lg transition-colors duration-200"
                    >
                      <FaBarsProgress className="h-5 w-5 text-gray-600 dark:text-gray-400" />
                      <span>Kids & Teens Piano Program</span>
                    </a>
                    <a
                      href="/adult"
                      className="flex items-center space-x-2 py-3 px-4 text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-50 dark:hover:bg-gray-800 rounded-lg transition-colors duration-200"
                    >
                      <FaBarsProgress className="h-5 w-5 text-gray-600 dark:text-gray-400" />
                      <span>Adult Piano Program (18+)</span>
                    </a>
                    <a
                      href="/professional"
                      className="flex items-center space-x-2 py-3 px-4 text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-50 dark:hover:bg-gray-800 rounded-lg transition-colors duration-200"
                    >
                      <FaBarsProgress className="h-5 w-5 text-gray-600 dark:text-gray-400" />
                      <span>Professional piano program</span>
                    </a>
                  </div>
                </div>
              </div>

              <a
                href="/online_class"
                className="flex items-center px-4 py-3 text-gray-800 dark:text-gray-200 hover:bg-blue-50 dark:hover:bg-gray-800 hover:text-blue-600 dark:hover:text-blue-400 rounded-xl transition-colors duration-200 group"
              >
                <span>Online Classes</span>
                <svg
                  className="ml-auto w-5 h-5 opacity-0 group-hover:opacity-100 transform translate-x-2 group-hover:translate-x-0 transition-all duration-200"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M9 5l7 7-7 7"
                  ></path>
                </svg>
              </a>

              <a
                onClick={(e) => {
                  e.preventDefault();
                  if (location.pathname !== "/home") {
                    window.location.href = "/#certifications";
                  } else {
                    scrollToSection("certifications");
                  }
                }}
                className="flex items-center px-4 py-3 text-gray-800 dark:text-gray-200 hover:bg-blue-50 dark:hover:bg-gray-800 hover:text-blue-600 dark:hover:text-blue-400 rounded-xl transition-colors duration-200 group cursor-pointer"
              >
                <span>Certifications</span>
                <svg
                  className="ml-auto w-5 h-5 opacity-0 group-hover:opacity-100 transform translate-x-2 group-hover:translate-x-0 transition-all duration-200"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M9 5l7 7-7 7"
                  ></path>
                </svg>
              </a>

              <a
                onClick={(e) => {
                  e.preventDefault();
                  if (location.pathname !== "/home") {
                    window.location.href = "/#stages";
                  } else {
                    scrollToSection("stages");
                  }
                }}
                className="flex items-center px-4 py-3 text-gray-800 dark:text-gray-200 hover:bg-blue-50 dark:hover:bg-gray-800 hover:text-blue-600 dark:hover:text-blue-400 rounded-xl transition-colors duration-200 group cursor-pointer"
              >
                <span>Performances</span>
                <svg
                  className="ml-auto w-5 h-5 opacity-0 group-hover:opacity-100 transform translate-x-2 group-hover:translate-x-0 transition-all duration-200"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M9 5l7 7-7 7"
                  ></path>
                </svg>
              </a>

              <a
                href="/gallery"
                className="flex items-center px-4 py-3 text-gray-800 dark:text-gray-200 hover:bg-blue-50 dark:hover:bg-gray-800 hover:text-blue-600 dark:hover:text-blue-400 rounded-xl transition-colors duration-200 group"
              >
                <span>Gallery</span>
                <svg
                  className="ml-auto w-5 h-5 opacity-0 group-hover:opacity-100 transform translate-x-2 group-hover:translate-x-0 transition-all duration-200"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M9 5l7 7-7 7"
                  ></path>
                </svg>
              </a>

              {/* Careers Section */}
              <div className="space-y-1">
                <div className="flex items-center justify-between w-full px-4 py-3 text-gray-800 dark:text-gray-200 rounded-xl">
                  <a href="/career">
                    <span className="font-medium">Careers</span>
                  </a>
                </div>
              </div>
              {/* Contact Section - Added button to open contact form */}
              <div className="space-y-1">
                <div className="flex items-center justify-between w-full px-4 py-3 text-gray-800 dark:text-gray-200 rounded-xl">
                  <button onClick={() => setShowContactForm(true)}>
                    <span className="font-medium">Contact Us</span>
                  </button>
                </div>
              </div>
            </div>
          </div >
        </div >
      </div >

      {/* Popup Contact Form Modal */}
      {showContactForm && (
        <PopupContactForm
          programName="General Inquiry"
          onClose={() => setShowContactForm(false)}
        />
      )}
    </>
  );
};

export default Navbar;