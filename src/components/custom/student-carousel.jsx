import React, { useRef, useState, useEffect } from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import { FaPlay, FaPause } from "react-icons/fa";
import { getApiBaseUrl } from '@/lib/imageHelper';

const StudentCarousel = () => {
  const [testimonials, setTestimonials] = useState([]);
  const [playingStates, setPlayingStates] = useState([]);
  const [hoverStates, setHoverStates] = useState([]); // Track hover states for videos
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const [isTablet, setIsTablet] = useState(false); // Add tablet detection

  const apiRef = useRef(null);
  const videoRefs = useRef([]);
  const plugin = useRef(
    Autoplay({ delay: 1200, stopOnInteraction: false, stopOnMouseEnter: true })
  );

  useEffect(() => {
    const fetchTestimonials = async () => {
      try {
        const baseURL = getApiBaseUrl();
        const response = await fetch(`${baseURL}/api/testimonials`);
        if (response.ok) {
          const data = await response.json();
          setTestimonials(data);
          // Initialize playing states for all testimonials
          setPlayingStates(Array(data.length).fill(false));
          // Initialize hover states for all testimonials
          setHoverStates(Array(data.length).fill(false));
        }
      } catch (error) {
        console.error('Error fetching student testimonials:', error);
      }
    };

    fetchTestimonials();
  }, []);

  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;
      setIsMobile(width < 768);
      setIsTablet(width >= 768 && width < 1024);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const setApi = (api) => {
    if (api) {
      apiRef.current = api;
      api.on("select", () => setCurrentSlide(api.selectedScrollSnap()));
    }
  };

  // Check if any video is currently playing
  const isAnyVideoPlaying = playingStates.some(state => state);

  // Pause all videos except the current one
  useEffect(() => {
    playingStates.forEach((isPlaying, idx) => {
      const video = videoRefs.current[idx];
      if (video && idx !== currentSlide && isPlaying) {
        video.pause();
        video.currentTime = 0;
        // Update playing state
        setPlayingStates(prev => {
          const newStates = [...prev];
          newStates[idx] = false;
          return newStates;
        });
      }
    });
  }, [currentSlide, playingStates]);

  const togglePlayPause = (index) => {
    const video = videoRefs.current[index];
    if (!video) return;

    const newPlayingStates = [...playingStates];
    
    if (newPlayingStates[index]) {
      // Pause the video
      video.pause();
      video.currentTime = 0;
      newPlayingStates[index] = false;
      // Resume carousel autoplay
      plugin.current?.play();
    } else {
      // Pause all other videos first
      playingStates.forEach((isPlaying, idx) => {
        if (isPlaying && idx !== index) {
          const otherVideo = videoRefs.current[idx];
          if (otherVideo) {
            otherVideo.pause();
            otherVideo.currentTime = 0;
          }
        }
      });
      
      // Play the selected video
      video.muted = false;
      video.play().catch(e => console.log("Video play failed:", e));
      newPlayingStates[index] = true;
      // Stop carousel autoplay
      plugin.current?.stop();
    }
    
    setPlayingStates(newPlayingStates);
  };

  // Handle hover events for video playback and button visibility
  const handleVideoHover = (index, isHovering) => {
    // Don't handle hover events on mobile or tablet devices
    if (isMobile || isTablet) return;
    
    const video = videoRefs.current[index];
    const isVideo = testimonials[index]?.mediaType === 'video';
    
    // Update hover state
    const newHoverStates = [...hoverStates];
    newHoverStates[index] = isHovering;
    setHoverStates(newHoverStates);
    
    if (!isVideo || !video || playingStates[index]) return;

    if (isHovering) {
      // Play video on hover (muted)
      video.muted = true;
      video.play().catch(e => console.log("Video hover play failed:", e));
    } else {
      // Pause video when not hovering
      video.pause();
      video.currentTime = 0;
    }
  };

  return (
    <div className="w-full max-w-7xl mx-auto py-12 rounded-2xl">
      <Carousel
        plugins={isAnyVideoPlaying ? [] : [plugin.current]}
        className="w-full max-w-7xl mx-auto overflow-visible"
        setApi={setApi}
      >
        <CarouselContent className="flex -ml-4 md:perspective-[600px]">
          {testimonials.map((testimonial, index) => {
            const isActive = currentSlide === index;
            const isVideo = testimonial.mediaType === 'video';
            // Show play/pause button on mobile/tablet always, on desktop only on hover or when playing
            const showPlayButton = isMobile || isTablet || hoverStates[index] || playingStates[index];
            
            return (
              <CarouselItem
                key={testimonial.id}
                className={`pl-4 transition-all duration-500 ease-in-out
                  ${isMobile
                    ? "basis-full"
                    : "basis-[90%] md:basis-[80%] lg:basis-[70%]"
                  }
                `}
              >
                <div
                  className={`relative rounded-2xl overflow-hidden 
                  h-[300px] sm:h-[400px] md:h-[500px] lg:h-[550px] transform-gpu transition-all duration-500 ease-in-out
                  ${isMobile
                      ? "scale-100"
                      : isActive
                        ? "scale-100 z-20 shadow-2xl"
                        : "scale-85 opacity-70"
                    }`}
                  {...(!isMobile && !isTablet && isVideo && {
                    onMouseEnter: () => handleVideoHover(index, true),
                    onMouseLeave: () => handleVideoHover(index, false),
                  })}
                >
                  {isVideo ? (
                    <video
                      ref={(el) => (videoRefs.current[index] = el)}
                      src={`${getApiBaseUrl()}${testimonial.mediaUrl}`}
                      className="w-full h-full object-cover rounded-t-xl"
                      loop={false}
                      playsInline
                      muted
                      onLoadedMetadata={(e) => e.currentTarget.pause()}
                    />
                  ) : (
                    <img
                      src={`${getApiBaseUrl()}${testimonial.mediaUrl}`}
                      alt={testimonial.name}
                      className="w-full h-full object-cover rounded-t-xl"
                    />
                  )}

                  {isVideo && showPlayButton && (
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                      <button
                        onClick={() => togglePlayPause(index)}
                        className="p-4 bg-white/20 text-white rounded-full hover:bg-white/30 transition-all"
                        aria-label={playingStates[index] ? "Pause video" : "Play video"}
                      >
                        {playingStates[index] ? (
                          <FaPause size={24} />
                        ) : (
                          <FaPlay size={24} />
                        )}
                      </button>
                    </div>
                  )}

                  {/* Name and Position Overlay - Responsive Alignment */}
                  <div
                    className="
    absolute bottom-0 left-0 right-0 
    bg-gradient-to-t from-black/80 to-transparent 
    p-4 sm:p-6 
    flex flex-col sm:block
    items-end text-right sm:text-center 
  "
                  >
                    <div className="max-w-full sm:max-w-none">
                      <h3 className="text-white text-lg sm:text-2xl md:text-3xl font-semibold">
                        {testimonial.name}
                      </h3>
                      <p className="text-white/90 text-sm sm:text-lg md:text-xl mt-1 sm:mt-2">
                        {testimonial.achievement || testimonial.position}
                      </p>
                    </div>
                  </div>
                </div>
              </CarouselItem>
            );
          })}
        </CarouselContent>

        {/* Navigation */}
        {!isMobile && (
          <>
            <CarouselPrevious className="absolute left-4 top-1/2 -translate-y-1/2 z-10" />
            <CarouselNext className="absolute right-4 top-1/2 -translate-y-1/2 z-10" />
          </>
        )}
      </Carousel>

      {/* Indicators */}
      <div className="flex justify-center mt-6 space-x-3">
        {testimonials.map((_, index) => (
          <button
            key={index}
            onClick={() => apiRef.current?.scrollTo(index)}
            className={`w-3 h-3 rounded-full transition-colors ${currentSlide === index
                ? "bg-white"
                : "bg-gray-300 hover:bg-gray-500"
              }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

export default StudentCarousel;