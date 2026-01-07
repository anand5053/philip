import React, { useState } from "react";
import Bg from "@/assets/video/bg_3.mp4";
import Image_1 from "@/assets/images/image_1.jpg";
import Image_2 from "@/assets/images/image_2.jpg";
import Image_3 from "@/assets/images/image_3.jpg";
import { PiPianoKeysFill } from "react-icons/pi";
import KEY from "@/assets/images/icon/key.png";
import Img_1 from "@/assets/images/K_1.png";
import Img_2 from "@/assets/images/K_2.png";
import Img_3 from "@/assets/images/K_3.png";
import { MdOutlineArrowOutward } from "react-icons/md";
import PopupContactForm from "@/components/PopupContactForm";

const Program_H = () => {
  const [showContactForm, setShowContactForm] = useState(false);

  return (
    <div>
      {/* Hero Section with Video Background */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Video Background */}
        <div className="absolute inset-0 z-0">
          <video
            autoPlay
            loop
            muted
            className="w-full h-full object-cover opacity-60"
          >
            <source src={Bg} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
          {/* Overlay */}
          <div className="absolute inset-0"></div>
        </div>

        {/* Content */}
        <div className="relative z-10 text-center px-4 sm:px-6 max-w-4xl">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 sm:mb-6">
            Preschool Piano Program
          </h1>
          <p className="text-base sm:text-lg md:text-xl font-medium text-white mb-6 sm:mb-8">
            Discover the perfect piano program tailored to your age and skill
            level. Each program is designed to inspire, educate, and nurture
            musical growth
          </p>
        </div>
      </section>

      {/* Image Gallery Section */}
      <section className="py-8 sm:py-12 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            <div className="rounded-lg overflow-hidden shadow-lg">
              <img
                src={Image_1}
                alt="Preschool Piano Lesson 1"
                className="w-full h-48 sm:h-64 object-cover"
              />
            </div>
            <div className="rounded-lg overflow-hidden shadow-lg">
              <img
                src={Image_2}
                alt="Preschool Piano Lesson 2"
                className="w-full h-48 sm:h-64 object-cover"
              />
            </div>
            <div className="rounded-lg overflow-hidden shadow-lg">
              <img
                src={Image_3}
                alt="Preschool Piano Lesson 3"
                className="w-full h-48 sm:h-64 object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section
        className="py-8 sm:py-12 px-4 sm:px-6"
        style={{
          background:
            "linear-gradient(180deg, rgba(243, 124, 243, 0.1) 0%, transparent 0%, transparent 80%, rgba(243, 124, 243, 0.1) 100%)",
        }}
      >
        <div className="max-w-7xl mx-auto space-y-16 sm:space-y-24">
          {/* Row 1 - Image Right */}
          <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-6 sm:gap-8">
            {/* Text */}
            <div className="w-full md:w-1/2">
              <h2 className="text-xl sm:text-2xl text-center md:text-left font-bold text-emerald-200 mb-4 sm:mb-6">
                What’s Included
              </h2>
              <div className="flex flex-col md:items-start items-center w-full">
                <ul className="space-y-3 sm:space-y-4 text-base sm:text-[19px] text-white w-full">
                  {[
                    "One-on-one weekly piano lesson (1 hour)",
                    "Annual Grand Performance Recital",
                    "Personalized progress tracking and feedback",
                    "Flexible learning modes: Online, Offline, Hybrid & In-home",
                  ].map((text, i) => (
                    <li key={i} className="flex items-start text-left">
                      <div className="w-6 h-6 sm:w-7 sm:h-7 flex-shrink-0 flex items-center justify-center mr-3">
                        <img src={KEY} alt="" className="w-5 sm:w-6 rotate-180" />
                      </div>
                      <span>{text}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Image */}
            <div className="w-full md:w-1/2 flex justify-center md:justify-end">
              <div className="relative rounded-lg w-full max-w-[300px] sm:max-w-[350px] md:max-w-[400px] h-auto">
                <img
                  src={Img_1}
                  alt="Program Feature"
                  className="rounded-lg shadow-lg w-full h-auto object-contain"
                  style={{
                    boxShadow: "6px 6px 16px rgba(243, 124, 243, 0.7)",
                    transform: "translateY(0)",
                    animation: "float 4s ease-in-out infinite",
                  }}
                />
                <div className="absolute inset-0 rounded-lg pointer-events-none"></div>
              </div>
            </div>
          </div>

          {/* Row 2 - Image Left */}
          <div className="flex flex-col md:flex-row-reverse items-center md:items-start justify-between gap-6 sm:gap-8">
            <div className="w-full md:w-1/2">
              <h2 className="text-xl sm:text-2xl text-center md:text-left font-bold text-emerald-200 mb-4 sm:mb-6">
                What Makes It Special:
              </h2>
              <div className="flex flex-col md:items-start items-start w-full">
                <ul className="space-y-3 sm:space-y-4 text-left sm:text-[19px]">
                  {[
                    "Uses creative play and songs to develop rhythm and pitch",
                    "Builds finger strength, listening skills, and basic music awareness",
                    "Encourages early confidence and self-expression",
                  ].map((text, i) => (
                    <li key={i} className="flex justify-center md:justify-start">
                      <div className="w-6 h-6 sm:w-7 sm:h-7 flex-shrink-0 flex items-center justify-center mr-2 sm:mr-3">
                        <img src={KEY} alt="" className="w-5 sm:w-6 rotate-180" />
                      </div>
                      <span className="text-white">{text}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="w-full md:w-1/2 flex justify-center md:justify-left">
              <div className="relative rounded-lg w-full max-w-[300px] sm:max-w-[350px] md:max-w-[400px] h-auto">
                <img
                  src={Img_2}
                  alt="Program Feature"
                  className="rounded-lg shadow-lg w-full h-auto object-contain"
                  style={{
                    boxShadow: "6px 6px 16px rgba(243, 124, 243, 0.7)",
                    transform: "translateY(0)",
                    animation: "float 4s ease-in-out infinite",
                    animationDelay: "0.5s",
                  }}
                />
                <div className="absolute inset-0 rounded-lg pointer-events-none"></div>
              </div>
            </div>
          </div>

          {/* Row 3 - Image Right */}
          <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-6 sm:gap-8">
            <div className="w-full md:w-1/2">
              <h2 className="text-xl sm:text-2xl text-center md:text-left font-bold text-emerald-200 mb-4 sm:mb-6">
                Beyond Music:
              </h2>
              <div className="flex flex-col items-start w-full">
                <ul className="space-y-3 sm:space-y-4 text-left sm:text-[19px]">
                  {[
                    "Strengthens pre-literacy",
                    "Enhances fine motor control",
                    "Builds routine and focus in a fun, nurturing environment",
                  ].map((text, i) => (
                    <li
                      key={i}
                      className="flex items-center justify-start w-full"
                    >
                      <div className="w-6 h-6 sm:w-7 sm:h-7 flex-shrink-0 flex items-center justify-center mr-2 sm:mr-3">
                        <img src={KEY} alt="" className="w-5 sm:w-6 rotate-180" />
                      </div>
                      <span className="text-white">{text}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="w-full md:w-1/2 flex justify-center md:justify-end">
              <div className="relative rounded-lg w-full max-w-[300px] sm:max-w-[350px] md:max-w-[400px] h-auto">
                <img
                  src={Img_3}
                  alt="Program Feature"
                  className="rounded-lg shadow-lg w-full h-auto object-contain"
                  style={{
                    boxShadow: "6px 6px 16px rgba(243, 124, 243, 0.7)",
                    transform: "translateY(0)",
                    animation: "float 4s ease-in-out infinite",
                    animationDelay: "1s",
                  }}
                />
                <div className="absolute inset-0 rounded-lg pointer-events-none"></div>
              </div>
            </div>
          </div>

          <div className="text-center mt-10 flex justify-center">
            <button
              onClick={() => setShowContactForm(true)}
              className="relative block overflow-hidden border-2 border-white text-white font-medium 
  py-2 px-3 sm:py-3 sm:px-4 
  rounded-[8px] sm:rounded-[10px] 
  text-base sm:text-lg 
  transition-all duration-300 group"
            >
              {/* expanding background */}
              <span
                className="absolute right-4 sm:right-6 top-1/2 -translate-y-1/2 
    w-8 h-8 sm:w-8 sm:h-8 
    bg-gray-100 rounded-full scale-0 
    group-hover:scale-[12] transition-transform duration-500 ease-out"
              ></span>

              {/* text & icon */}
              <span
                className="relative z-10 flex items-center gap-4 sm:gap-5 
    transition-colors duration-300 group-hover:text-black"
              >
                <span className="text-sm sm:text-[20px]">Enroll Now</span>
                <MdOutlineArrowOutward
                  className="text-black 
      text-2xl sm:text-4xl 
      bg-gray-100 rounded-full p-1 
      h-8 w-8 sm:h-8 sm:w-8 
      transition-colors duration-300 group-hover:bg-transparent group-hover:text-black"
                />
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* Popup Contact Form Modal */}
      {showContactForm && (
        <PopupContactForm
          programName="Preschool Piano Program"
          onClose={() => setShowContactForm(false)}
        />
      )}

      <style jsx>{`
        @keyframes float {
          0% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-8px);
          }
          100% {
            transform: translateY(0px);
          }
        }
      `}</style>
    </div>
  );
};

export default Program_H;