import React, { useState, useRef } from "react";
import Bg from "../assets/video/bg.mp4";
import { MdOutlineArrowOutward } from "react-icons/md";
import { FaPlay, FaPause } from "react-icons/fa";
import Music from "../assets/music/bg_music.mp3";
import Lottie from "lottie-react";
import waveAnimation from "../assets/lottifiles/wave.json";
import SplitText from '@/components/custom/Split';
import PopupContactForm from "@/components/PopupContactForm"; // Added import

const Index = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [showContactForm, setShowContactForm] = useState(false); // Added state for contact form
  const audioRef = useRef(null);

  const toggleMusic = () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  const handleAnimationComplete = () => {
    console.log('All letters have animated!');
  };

  return (
    <div className="relative w-full h-screen overflow-hidden">
      {/* Background Video */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
        >
          <source src={Bg} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        {/* Single overlay for consistent opacity */}
        <div className="absolute inset-0 bg-black/50"></div>
      </div>

      {/* Hero Content */}
      <div className="relative container mx-auto py-16 z-10 flex flex-col items-center sm:items-start justify-center h-full text-left lg:px-40">
        {/* <h1 className="text-4xl text-center lg:text-left md:text-6xl lg:text-6xl font-regular text-white mb-4 animate-fade-in-up">
          <span>Where Passion</span>
          <br />
          <span>Meets Precision</span>
        </h1> */}
        <SplitText
          text="Where Passion"
          className="text-4xl lg:text-6xl font-medium text-center text-white text-"
          delay={50}
          duration={0.9}
          ease="power3.out"
          splitType="chars"
          from={{ opacity: 0, y: 40 }}
          to={{ opacity: 1, y: 0 }}
          threshold={0.1}
          rootMargin="-100px"
          textAlign="center"
          onLetterAnimationComplete={handleAnimationComplete}
        />
        <SplitText
          text="Meets Precision"
          className="text-4xl lg:text-6xl font-medium text-center text-white tracking-wider "
          delay={50}
          duration={0.9}
          ease="power3.out"
          splitType="chars"
          from={{ opacity: 0, y: 40 }}
          to={{ opacity: 1, y: 0 }}
          threshold={0.1}
          rootMargin="-100px"
          textAlign="center"
          onLetterAnimationComplete={handleAnimationComplete}
        />

        <p className="text-md text-center md:text-left md:text-[30px] text-white max-w-6xl mt-4 mb-4 animate-fade-in-up delay-100">
          From first notes to flawless performances — your journey
          <span className="text-green-200 ml-1">starts here.</span>
        </p>

        <p className="text-green-200 text-lg md:text-3xl max-w-6xl mb-8 animate-fade-in-up delay-100">
          Bangalore’s #1 Piano-Only Academy
        </p>

        {/* Mobile Join Us Button - Changed to button to trigger modal */}
        <button
          onClick={() => setShowContactForm(true)}
          className="relative block sm:hidden overflow-hidden border-2 border-white text-white font-medium py-2 px-4 md:py-3 md:px-6 lg:py-4 lg:px-10 rounded-[10px] text-sm md:text-base lg:text-lg transition-all duration-300 group"
        >
          <span className="relative z-10 flex items-center space-x-2 md:space-x-4 gap-2 md:gap-6 lg:gap-10">
            <span className="text-[14px] md:text-[16px] lg:text-[20px]">Join Us</span>
          </span>
        </button>

        {/* Desktop Join Us Button - Changed to button to trigger modal */}
        <button
          onClick={() => setShowContactForm(true)}
          className="relative hidden sm:block overflow-hidden border-2 border-white text-white font-medium py-3 px-5 rounded-[10px] text-lg transition-all duration-300 group"
        >
          <span className="absolute right-6 top-1/2 -translate-y-1/2 w-10 h-10 bg-gray-100 rounded-full scale-0 group-hover:scale-[12] transition-transform duration-500 ease-out"></span>

          <span className="relative z-10 flex items-center space-x-4 gap-2 transition-colors duration-300 group-hover:text-black">
            <span className="text-[20px]">Join Us</span>
            <MdOutlineArrowOutward className="text-black text-4xl bg-gray-100 rounded-full p-1 h-7 w-7 transition-colors duration-300 group-hover:bg-transparent group-hover:text-black" />
          </span>
        </button>

      </div>

      {/* Background Music */}
      <audio ref={audioRef} src={Music} loop />

      {/* Play/Pause Button with Wave Animation - Bottom Right */}
      <div className="absolute bottom-6 right-6 z-20 hidden sm:flex items-center space-x-2">
        {/* Wave Animation or Line */}
        {isPlaying ? (
          <div className="h-50 w-30 relative wave-mask">
            <Lottie
              animationData={waveAnimation}
              loop={true}
              className="h-full w-full"
            />
          </div>
        ) : (
          <div className="h-50 w-30 flex flex-col items-center justify-center">
            <div className="w-30 h-0.5 opacity-20 bg-white"></div>
          </div>
        )}

        {/* Play/Pause Button */}
        <button
          onClick={toggleMusic}
          className="p-4 rounded-full bg-white/20 backdrop-blur-lg text-white border border-white/30 shadow-lg hover:scale-110 transition-transform duration-300 flex items-center justify-center"
        >
          {isPlaying ? (
            <FaPause className="text-1xl" />
          ) : (
            <FaPlay className="text-1xl" />
          )}
        </button>
      </div>
      
      {/* Popup Contact Form Modal */}
      {showContactForm && (
        <PopupContactForm
          programName="General Inquiry"
          onClose={() => setShowContactForm(false)}
        />
      )}
    </div>
  );
};

export default Index;