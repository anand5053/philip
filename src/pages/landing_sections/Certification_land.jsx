import React, { useState, useEffect } from "react";
import { getImageUrl, getApiBaseUrl } from "@/lib/imageHelper";

const Certification_land = () => {
  const [logos, setLogos] = useState([]);
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch images from backend
  useEffect(() => {
    const fetchImages = async () => {
      try {
        const baseURL = getApiBaseUrl();

        // Fetch certificate images
        const imagesResponse = await fetch(`${baseURL}/api/certificates?type=certificate`);
        if (imagesResponse.ok) {
          const imagesData = await imagesResponse.json();
          setImages(imagesData);
        }

        // Fetch logos
        const logosResponse = await fetch(`${baseURL}/api/certificates?type=logo`);
        if (logosResponse.ok) {
          const logosData = await logosResponse.json();
          setLogos(logosData);
        }
      } catch (error) {
        console.error('Error fetching images:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchImages();
  }, []);

  // Custom Animated Card Loop Component - Left-aligned with top-left corner visibility
  const AnimatedImageLoop = ({ items }) => {
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
      const interval = setInterval(() => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % items.length);
      }, 3000);
      return () => clearInterval(interval);
    }, [items.length]);

    // Function to determine image orientation and apply appropriate styling
    const renderImageWithOrientation = (item) => {
      return (
        <div className="w-full h-full flex items-center justify-center bg-gray-100 rounded-[30px]">
          <img
            src={getImageUrl(item.imageUrl)}
            alt={item.title || 'Certificate'}
            className="max-h-full max-w-full object-contain rounded-[30px]"
            onLoad={(e) => {
              console.log('Image loaded successfully:', e.target.src);
              // Determine image orientation
              const img = e.target;
              const isPortrait = img.naturalHeight > img.naturalWidth;
              
              // Apply different object-fit based on orientation
              if (isPortrait) {
                // For portrait images, maintain the current approach with background
                img.classList.add('object-contain');
                img.classList.remove('object-cover');
              } else {
                // For landscape images, use fill/fit approach
                img.classList.add('object-cover');
                img.classList.remove('object-contain');
              }
            }}
          />
        </div>
      );
    };

    return (
      <div className="relative my-10 overflow- w-full h-[300px] lg:h-[500px] rounded-lg">
        {items.map((item, index) => {
          // Calculate position and opacity based on index for left-aligned top-left visibility
          let positionClass = "";
          let opacityClass = "";
          let zIndex = 1;
          let scaleClass = "";
          let rotateClass = "";
          let shadowClass = "";
          let borderClass = "";
          let childClass = "";
          let rounded = "";
          let translateYClass = ""; // New for fade-down effect

          if (index === currentIndex) {
            // Current image card - front and left-aligned
            positionClass = "top-5 md:top-0 right-0 translate-x-0";
            translateYClass = "translate-y-0"; // No vertical movement for current
            opacityClass = "opacity-100";
            zIndex = 10;
            scaleClass = "scale-[0.975]";
            rotateClass = "rotate-0";
            shadowClass = "shadow-xl";
            borderClass = "border-0 border-white";
            childClass = "mx-12";

          } else if (
            index ===
            (currentIndex - 1 + items.length) % items.length
          ) {
            // Previous image card - moved to the right to show top-left corner
            positionClass = "-top-3 md:-top-4 left-13 -translate-x-13 md:translate-x-0";
            translateYClass = "-translate-y-2"; // Slight upward position for previous
            opacityClass = "opacity-80";
            zIndex = 5;
            scaleClass = "scale-[0.975]";
            rotateClass = "rotate-0";
            shadowClass = "shadow-md";
          } else {
            // Other image cards - positioned to the left to show top-left corner only
            positionClass = "-top-6 left-15 -translate-x-20 md:translate-x-5"; // Moved from -top-8 to -top-6
            translateYClass = "-translate-y-4"; // Reduced from translate-y-4 to translate-y-3 for less downward movement
            opacityClass = "opacity-60";
            zIndex = 1;
            scaleClass = "scale-[0.975]";
            rotateClass = "-rotate-0";
            shadowClass = "shadow-sm";
            rounded = "rounder-[30px]"
          }

          return (
            <div
              key={item.id}
              className={`absolute w-full h-full transition-all duration-700 ease-in-out flex flex-col items-center justify-center p-0 rounded-[30px] ${shadowClass} ${positionClass} ${translateYClass} ${opacityClass} ${scaleClass} ${rotateClass} ${borderClass}`}
              style={{ zIndex }}
            >

              {console.log(item)}
              {renderImageWithOrientation(item)}
            </div>

          );
        })}
      </div>
    );
  };

  if (loading) {
    return (
      <div className="relative mb-10">
        <div className="container mx-auto m-10 sm:15 flex flex-col justify-center gap-10 items-center">
          <div>
            <h2 className="text-green-200 text-3xl md:text-[45px]">
              The Hall of Certification
            </h2>
          </div>
          <div className="m-4 lg:m-5">
            <p className="text-justify text-white lg:text-center">
              Every certificate earned at Phillip's Piano Academy is a testament
              to dedication, growth, and excellence. This section proudly features
              our students who have completed their certification journeys, each
              one a milestone achieved through passion and persistence. Join us in
              celebrating their hard work and success! At Phillip's Piano Academy,
              students pursue internationally recognized music examinations such
              as those offered by ABRSM and Trinity. Successfully completing these
              graded exams not only validates a student's progress but also opens
              doors to further opportunities in music education and performance.
            </p>
          </div>
        </div>
        <div className="container mx-auto py-5">
          <div className="flex flex-col lg:flex-row gap-10">
            <div className="lg:w-1/2 flex justify-center items-center">
              <div className="text-center py-10">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-green-500 mx-auto mb-4"></div>
                <p className="text-gray-400">Loading logos...</p>
              </div>
            </div>
            <div className="w-full lg:w-[50%] overflow-hidden lg:overflow-hidden">
              <div className="text-center py-10">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-green-500 mx-auto mb-4"></div>
                <p className="text-gray-400">Loading certificates...</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative mb-10 mt-0 md:mt-20 ">
      <div className="container mx-auto flex flex-col justify-center gap-1 items-center">
        <div>
          <h1 className="text-green-200 text-3xl mt-5 md:text-[45px]">
            The Hall of Certification
          </h1>
          <hr className="w-[80%] border-t-2 border-green-200 opacity-20 mx-auto mt-4 mb-10" />
        </div>
      </div>
      {/* Logos and Image Slider Section - Aligned in Row */}
      <div className="container mx-auto py-5">
        <div className="flex flex-col lg:flex-row gap-1 ">
          {/* Logos Section */}
          <div className="lg:w-1/2 flex flex-col justify-center items-center">
            {logos.length > 0 ? (
              <div className="grid grid-cols-2 md:grid-cols-2 gap-3 justify-center items-center">
                {logos.map((logo) => (
                  <div
                    key={logo.id}
                    className="flex items-center justify-center md:justify-start p-4 rounded-lg shadow-md w-full h-32"
                  >
                    <img
                      src={getImageUrl(logo.imageUrl)}
                      alt={logo.title || 'Partner Logo'}
                      className=" max-h-35 lg:max-h-60  w-auto object-contain"
                      onError={(e) => {
                        console.error('Logo failed to load:', e.target.src);
                      }}
                      onLoad={(e) => {
                        console.log('Logo loaded successfully:', e.target.src);
                      }}
                    />
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-10">
                <p className="text-gray-400">No partner logos available</p>
              </div>
            )}
            <div className="m-4 lg:mt-20 md:max-w-[70%] lg:max-w-[65%]">
              <p className="text-justify text-sm max-w-3x1 text-white lg:text-justify leading-6">
                Every certificate earned at Phillip’s Piano Academy is a testament to dedication, growth, and excellence. This section proudly features our students who have completed their certification journeys, each one a milestone achieved through passion and persistence. Join us in celebrating their hard work and success
              </p>
            </div>
          </div>

          {/* Animated Image Loop Section - Left-aligned with top-left corner visibility */}
          {/* <div className="w-full md:w-[70%] md:ml-[70px] lg:ml-0 lg:w-[42%] overflow-hidden sm:overflow-visible lg:overflow-visible ">
            {images.length > 0 ? (
              <AnimatedImageLoop items={images} />
            ) : (
              <div className="text-center py-10">
                <p className="text-gray-400">No certificate images available</p>
              </div>
            )}
          </div> */}
          <div className="w-full md:w-[70%] md:ml-[70px] lg:ml-0 lg:w-[42%] overflow-hidden sm:overflow-visible lg:overflow-visible">
            {images.length > 0 ? (
              <AnimatedImageLoop
                items={images.map(src => ({
                  ...src,
                  className: "w-full h-[260px] md:h-[300px] object-contain bg-gray-200 rounded-lg"
                }))}
              />
            ) : (
              <div className="text-center py-10">
                <p className="text-gray-400">No certificate images available</p>
              </div>
            )}
          </div>

        </div>
      </div>
      <hr className="border-t-2 border-green-200 opacity-20 w-[80%] mx-auto my-4" />
    </div>
  );
};

export default Certification_land;