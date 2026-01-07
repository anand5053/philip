import React, { useState, useEffect } from "react";
import BG_2 from "../../assets/video/bg_2.mp4";
import { MdOutlineArrowOutward } from "react-icons/md";
import { useNavigate } from "react-router-dom";

const Stage_excellence = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [slides, setSlides] = useState([]);
  const baseUrl = import.meta.env.VITE_API_BASE_URL;

  // Fetch slides from backend API
  useEffect(() => {
    const fetchSlides = async () => {
      try {
        const response = await fetch(`${baseUrl}/api/stage/images`);
        if (response.ok) {
          const backendSlides = await response.json();
          if (backendSlides.length > 0) {
            // Transform backend data to match frontend format
            const transformedSlides = backendSlides.map(image => ({
              type: image.isVideo ? "video" : "image",
              src: image.isVideo ? (image.videoUrl || image.imageUrl) : image.imageUrl,
              alt: image.title,
              heading: image.heading,
              buttonText: image.buttonText,
              description: image.description,
            }));
            setSlides(transformedSlides);
          } else {
            // Fallback to default slides if no data from backend
            setSlides(defaultSlides);
          }
        } else {
          // Fallback to default slides if API call fails
          setSlides(defaultSlides);
        }
      } catch (error) {
        console.error('Error fetching slides:', error);
        // Fallback to default slides if API call fails
        setSlides(defaultSlides);
      }
    };

    fetchSlides();
  }, []);

  // Default slides as fallback
  const defaultSlides = [
    {
      type: "image",
      src: "https://cdn.pixabay.com/photo/2020/06/29/19/26/piano-5353974_640.jpg",
      alt: "Performance 1",
      heading: "From Practice Room to Grand Performance",
      buttonText: "Learn More",
      description:
        "Experience the transformation from your first lesson to your debut performance.",
    },
    {
      type: "image",
      src: "https://cdn.pixabay.com/photo/2020/02/11/22/26/piano-4841121_640.jpg",
      alt: "Performance 2",
      heading: "Built on passion. Shown with pride.",
      buttonText: "View Performances",
      description:
        "See our students showcase their skills in recitals and competitions.",
    },
    {
      type: "image",
      src: "https://cdn.pixabay.com/photo/2019/01/27/09/24/piano-3957653_1280.jpg",
      alt: "Performance 3",
      heading: "The journey meets the spotlight.",
      buttonText: "Meet Our Mentors",
      description:
        "Learn from experienced musicians who are dedicated to your success.",
    },
    {
      type: "video",
      src: BG_2,
      alt: "Performance Video",
      heading: "Where talent takes the stage.",
      buttonText: "Watch Video",
      description:
        "Watch highlights from our recent performances and student achievements.",
    },
  ];

  useEffect(() => {
    if (slides.length > 0) {
      const interval = setInterval(() => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % slides.length);
      }, 5000); // Change slide every 5 seconds

      return () => clearInterval(interval);
    }
  }, [slides.length]);

  const navigate = useNavigate();

  if (slides.length === 0) {
    return (
      <div className="relative w-full h-[600px] md:h-[600px] lg:h-[800px] overflow-hidden flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-emerald-500 mx-auto mb-4"></div>
          <p className="text-white">Loading performances...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full h-[600px] md:h-[600px] lg:h-[800px] overflow-hidden">
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ${index === currentIndex ? "opacity-100" : "opacity-0"
            }`}
        >
          {slide.type === "image" ? (
            <img
              src={slide.src}
              alt={slide.alt}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="relative w-full h-full">
              <video
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover"
              >
                <source src={slide.src} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
          )}

          {/* Heading and Button for each slide - Top Left */}
          <div className="absolute top-4 left-0 md:top-8 md:left-8 lg:top-10 lg:left-10 ml-4 mr-4 md:ml-10 md:mr-10 lg:ml-20 lg:mr-20 flex flex-col items-start max-w-[90%] md:max-w-[70%] lg:max-w-[500px]">
            <h2 className="text-green-200 max-w-[70%] lg:max-w-[100%] text-2xl md:text-4xl lg:text-5xl font-regular mb-2 md:mb-4 text-left">
              {slide.heading}
            </h2>
            <div className="mt-2 md:mt-5">
              <button className="relative overflow-hidden block lg:hidden border-2 border-white text-white font-medium py-2 px-2 rounded-[10px] text-lg transition-all duration-300 group">
                {/* Button content */}
                <span className="relative z-10 flex items-center space-x-4 gap-5 transition-colors duration-300 group-hover:text-black">
                  <span className="text-[15px]">Learn More</span>
                </span>
              </button>
              {/* <button className="relative overflow-hidden hidden lg:block border-2 border-white text-white font-medium py-4 px-5 rounded-[10px] text-lg transition-all duration-300 group">
                Expanding background circle from icon
                <span className="absolute right-6 top-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full scale-0 group-hover:scale-[12] transition-transform duration-500 ease-out"></span>

                Button content
                <span className="relative z-10 flex items-center space-x-4 gap-10 transition-colors duration-300 group-hover:text-black">
                  <span className="text-[20px]">learn More</span>
                  <MdOutlineArrowOutward className="text-black text-4xl bg-white rounded-full p-1 h-10 w-10 transition-colors duration-300 group-hover:bg-transparent group-hover:text-black" />
                </span>
              </button> */}
            </div>
          </div>

          {/* Description and Button for each slide - Bottom Right */}
          <div className="absolute mb-10 bottom-0 right-0 md:bottom-8 md:right-8 lg:bottom-10 lg:right-6 ml-4 mr-4 md:ml-10 md:mr-10 lg:ml-20 lg:mr-20 flex flex-col items-start max-w-[65%] sm:max-w-[40%] md:max-w-[50%] lg:max-w-[500px]">
            <div className="flex items-start mb-4 md:mb-6 lg:mb-10">
              {/* <div className="w-1 h-16 md:h-20 lg:h-25 bg-amber-700 opacity-70 mr-2 md:mr-4"></div>
              <p className="text-white font-sans text-base md:text-xl lg:text-2xl font-light mb-2 md:mb-4 text-left">
                A journey of growth, dedication, and transformation—tracing the
                path from quiet rehearsals to the spotlight of the main stage
              </p> */}
            </div>
            <div>
              <button
                onClick={() => navigate("/gallery")}
                className="relative overflow-hidden backdrop-blur-xl bg-white/10 border border-white/90 text-white font-semibold py-3 px-8 md:py-4 md:px-12 lg:py-5 lg:px-16 rounded-2xl text-sm md:text-base lg:text-lg transition-all duration-300 group hover:bg-white/20 hover:border-white/40 hover:scale-105 shadow-[0_8px_32px_rgba(255,255,255,0.1)]"
              >
                {/* Gradient overlay on hover */}
                <span className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-pink-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>

                {/* Shine effect */}
                <span className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-white/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>

                <span className="relative z-10 flex items-center gap-3 ">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={2}
                    stroke="currentColor"
                    className="w-6 h-6 text-emerald-500"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                    />
                  </svg>

                  <span className="text-emerald-500 text-[14px] md:text-[16px] lg:text-[20px]">Explore Archives</span>
                  <div className="flex gap-1">
                    <span className="w-1 h-1 bg-emerald-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
                    <span className="w-1 h-1 bg-emerald-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
                    <span className="w-1 h-1 bg-emerald-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
                  </div>
                </span>
              </button>
            </div>


          </div>
        </div>
      ))}
    </div>
  );
};

export default Stage_excellence;