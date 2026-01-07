import React from "react";
import {
  FaFacebook,
  FaTwitter,
  FaInstagram,
  FaYoutube,
  FaLinkedin,
} from "react-icons/fa";
import { BsSendFill } from "react-icons/bs";
import Logo_2 from "../assets/images/logo/Logo-main.png";


// Handle hash navigation for certification link
const handleCertificationClick = (e) => {
  e.preventDefault();
  if (location.pathname !== "/home") {
    // If not on homepage, navigate to homepage with hash
    window.location.href = "/home#certifications";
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
    window.location.href = "/home#stages";
  } else {
    // If on homepage, scroll to the element
    scrollToSection("stages");
  }
};


// Safe helper to scroll to an element by id with offset for fixed navbar. Returns true if scrolled, false otherwise.
const scrollToSection = (id) => {
  if (!id) return false;
  try {
    const el = document.getElementById(id);
    if (el) {
      // Get navbar height (desktop and mobile)
      const navbarHeight = window.innerWidth >= 1024 ? 64 : 80; // Approximate heights in pixels

      // Calculate position with offset
      const elementPosition = el.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navbarHeight;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      return true;
    }
  } catch (err) {
    // ignore errors in non-browser environments
  }
  return false;
};

// Navigate to homepage with hash if not already on homepage, otherwise attempt to scroll.
const navigateToHash = (hash) => {
  const normalizedHash = hash.startsWith('#') ? hash : `#${hash}`;
  if (typeof window === 'undefined') return;
  if (window.location.pathname !== '/') {
    // navigate to homepage so the hash can be handled there
    window.location.href = `/${normalizedHash}`;
  } else {
    const id = normalizedHash.replace(/^#/, '');
    if (!scrollToSection(id)) {
      // fallback: set hash so other logic can pick it up
      window.location.hash = normalizedHash;
    }
  }
};

const handleTestimonialsClick = (e) => {
  e.preventDefault();
  navigateToHash('#testimonials');
};

const Footer = () => {
  return (
    <footer className="text-white py-5 mt-10 px-1 text-[12px]">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-1 sm:gap-2">
          {/* Logo Section */}
          <div className="col-span-2 md:col-span-1 flex flex-col items-center md:items-start lg:items-center">
            <img
              src={Logo_2}
              alt="Philip Piano Academy Logo"
              className="h-23  w-auto mb-4"
            />
            {/* <p className="text-gray-400 text-sm text-center md:text-left">
              Excellence in piano education since 2005.
            </p> */}
          </div>

          {/* Learn More Section */}
          <div className="md:col-span-1 text-start md:text-start flex flex-col items-center justify-start">
            <div className="flex flex-col">
              <h3 className="text-lg font-semibold mb-4">Learn More</h3>
              <ul className="space-y-2">
                <li>
                  <a
                    onClick={handleCertificationClick}
                    className="text-gray-400 hover:text-white transition-colors duration-200 cursor-pointer"
                  >
                    Certification
                  </a>
                </li>
                <li>
                  <a
                    href="/gallery"
                    className="text-gray-400 hover:text-white transition-colors duration-200 cursor-pointer"
                  >
                    Gallery
                  </a>
                </li>
                {/* <li>
                  <a
                    onClick={handleTestimonialsClick}
                    className="text-gray-400 hover:text-white transition-colors duration-200 cursor-pointer"
                  >
                    Testimonials
                  </a>
                </li> */}
                <li>
                  <a
                    href="/career"
                    className="text-gray-400 hover:text-white transition-colors duration-200 cursor-pointer"
                  >
                    Careers
                  </a>
                </li>
                <li>
                  <a
                    href="/online_class"
                    className="text-gray-400 hover:text-white transition-colors duration-200 cursor-pointer"
                  >
                    Online Class
                  </a>
                </li>
                {/* <li>
                <a
                  href="#"
                  className="text-gray-400 hover:text-white transition-colors duration-200"
                >
                  Program
                </a>
              </li> */}
                <li>
                  <a
                    onClick={handlePerformanceClick}
                    className="text-gray-400 hover:text-white transition-colors duration-200 cursor-pointer">
                    Performances
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Classes and Booking Section */}
          <div className="md:col-span-1 hidden lg:flex lg:flex-col lg:items-center md:text-start">
            <div className="flex flex-col">
              <h3 className="text-lg font-semibold mb-4">Legal</h3>
              <ul className="space-y-2">
                <li>
                  <a
                    href="https://wp.ebsgl.com/philip-privacy-policy/"
                    className="text-gray-400 hover:text-white transition-colors duration-200 cursor-pointer"
                  >
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a
                    href="https://wp.ebsgl.com/philip-t-m/"
                    className="text-gray-400 hover:text-white transition-colors duration-200"
                  >
                    Terms & Conditions
                  </a>
                </li>
                <li>
                  <a
                    href="https://wp.ebsgl.com/philip-enrollment/"
                    className="text-gray-400 hover:text-white transition-colors duration-200"
                  >
                    Enrollment Policy
                  </a>
                </li>
                {/* <li>
                <a
                  href="#"
                  className="text-gray-400 hover:text-white transition-colors duration-200"
                >
                  Book a Trial
                </a>
              </li> */}
              </ul>
            </div>

          </div>

          {/* Contact Us Section */}
          <div className="md:col-span-1 text-end md:text-start md:flex md:flex-col md:items-center">
            <div className="flex  flex-col">
              <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
              <ul className="space-y-2">
                <li className="text-gray-400">Philip Piano Academy,</li>
                <li className="text-gray-400">Near Sony World Signal,</li>
                <li className="text-gray-400">Koramangala PNR Felicity Mall,</li>
                <li className="text-gray-400">Harlur Road</li>
                {/* <div className="text-center px-0 sm:px-0">
                  <form className="w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg mx-auto">
                    <div className="relative flex flex-col sm:flex-row items-center sm:items-stretch gap-3 sm:gap-0">
                      <input
                        type="email"
                        placeholder="Your email address"
                        className="w-full border-green-200 border-2 px-3.5 py-2.5 sm:py-3 text-sm sm:text-base text-green-200 rounded-md focus:outline-none focus:ring-2 focus:ring-white"
                      />
                      <button
                        type="submit"
                        className="sm:absolute block md:hidden sm:right-2 sm:top-1/2 sm:-translate-y-1/2 px-4 py-2 bg-white text-black text-sm sm:text-base font-medium rounded-md hover:bg-green-200 transition-colors duration-200 whitespace-nowrap w-full sm:w-auto"
                      >
                        submit
                      </button>

                      <button
                        type="submit"
                        className="sm:absolute hidden md:block sm:right-2 sm:top-1/2 sm:-translate-y-1/2 px-4 py-2 bg-white text-black text-sm sm:text-base font-medium rounded-md hover:bg-green-200 transition-colors duration-200 whitespace-nowrap w-full sm:w-auto"
                      >
                        <BsSendFill />
                      </button>
                    </div>
                  </form>
                </div> */}
              </ul>
            </div>
          </div>

          {/* Social Media and Newsletter Section */}
          <div className="col-span-2 mt-5 md:mt-0 md:col-span-1">
            <div className="flex flex-col space-y-6 ">
              {/* Social Media Section */}
              <div>
                {/* <h3 className="text-lg font-semibold mb-4">Follow Us</h3> */}
                <div className="flex items-center justify-center space-x-4">
                  <a
                    href="https://www.facebook.com/PhilipsPianoAcademy/"
                    className="text-gray-400 hover:text-white transition-colors duration-200"
                  >
                    <FaFacebook className="h-6 w-6" />
                  </a>
                  <a
                    href="https://in.linkedin.com/in/ajith-philip-a15838105"
                    className="text-gray-400 hover:text-white transition-colors duration-200"
                  >
                    <FaLinkedin className="h-6 w-6" />
                  </a>
                  <a
                    href="https://www.instagram.com/philips_piano_academy/?hl=en"
                    className="text-gray-400 hover:text-white transition-colors duration-200"
                  >
                    <FaInstagram className="h-6 w-6" />
                  </a>
                  <a
                    href="https://www.youtube.com/channel/UCb7mLd79Gjbm2njNxquqzeg"
                    className="text-gray-400 hover:text-white transition-colors duration-200"
                  >
                    <FaYoutube className="h-6 w-6" />
                  </a>
                </div>
              </div>

              {/* Newsletter Section */}
              {/* <div className="text-center px-4 sm:px-0">
                <form className="w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg mx-auto">
                  <div className="relative flex flex-col sm:flex-row items-center sm:items-stretch gap-3 sm:gap-0">
                    <input
                      type="email"
                      placeholder="Your email address"
                      className="w-full border-green-200 border-2 px-3.5 py-2.5 sm:py-3 text-sm sm:text-base text-green-200 rounded-md focus:outline-none focus:ring-2 focus:ring-white"
                    />
                    <button
                      type="submit"
                      className="sm:absolute sm:right-2 sm:top-1/2 sm:-translate-y-1/2 px-4 py-2 bg-white text-black text-sm sm:text-base font-medium rounded-md hover:bg-green-200 transition-colors duration-200 whitespace-nowrap w-full sm:w-auto"
                    >
                      <BsSendFill />
                    </button>
                  </div>
                </form>
              </div> */}
            </div>
          </div>
        </div>

        {/* Copyright Section */}
        <div className="border-t border-gray-800 mt-5 pt-5 text-center text-gray-400 text-sm">
          <p>
            © {new Date().getFullYear()} Philip Piano Academy. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
