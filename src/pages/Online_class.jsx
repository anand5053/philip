import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import BgVideo from "@/assets/video/bg.mp4";
import Image1 from "@/assets/images/Image_1.jpg";
import Image2 from "@/assets/images/Image_2.jpg";
import Image3 from "@/assets/images/Image_3.jpg";
import Image4 from "@/assets/images/ajith.jpeg"
import { Piano, CalendarClock, Computer, Globe } from 'lucide-react';
import { MdOutlineArrowOutward } from "react-icons/md";
import { useState } from "react";
import PopupContactForm from "@/components/PopupContactForm"; // Add this import

const Online_class = () => {
  const [showContactForm, setShowContactForm] = useState(false);

  return (
    <div className="min-h-screen">
      {/* Hero Section with Video Background */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Video Background */}
        <div className="absolute inset-0 z-0">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover"
          >
            <source src={BgVideo} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
          {/* Overlay */}
          <div className="absolute inset-0 bg-black opacity-60"></div>
        </div>

        {/* Content */}
        <div className="relative z-10 text-center px-4 sm:px-6 max-w-4xl">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 sm:mb-6">
            Online Piano Program
          </h1>
          <p className="text-base sm:text-lg md:text-xl font-medium text-white mb-6 sm:mb-8">
            Learn Piano Anytime, Anywhere with Philips Piano Academy
          </p>
          {/* <div className="flex flex-col sm:flex-row gap-4 justify-center mt-10">
            <Button className="bg-white text-blue-900 hover:bg-gray-100 font-bold py-4 px-8 text-lg rounded-full flex items-center justify-center gap-2">
              <Play className="w-5 h-5" />
              Start Your Journey
            </Button>
            <Button variant="outline" className="bg-transparent border-2 border-white text-white hover:bg-white/10 font-bold py-4 px-8 text-lg rounded-full">
              Schedule a Trial
            </Button>
          </div> */}
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white animate-bounce">
          <div className="w-8 h-12 rounded-full border-2 border-white flex justify-center">
            <div className="w-1 h-3 bg-white mt-2 rounded-full animate-pulse"></div>
          </div>
        </div>
      </section>

      {/* Introduction Section */}
      <section className="py-16 bg-gradient-to-b ">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-1xl md:text-4xl font-bold mb-6 text-gray-900 dark:text-white">
              Philips Piano Academy with Ajith Philip
            </h2>
            <p className="text-sm text-green-200 md:text-sm mb-8">
              Music has no borders and neither should learning it. At Philips Piano Academy, we bring world-class piano education directly to your home, wherever you are in the world.
            </p>
          </div>

          {/* Image Boxes Section */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            <div className="rounded-xl overflow-hidden shadow-lg">
              <img
                src={Image1}
                alt="Piano Education"
                className="w-full h-64 object-cover"
              />
            </div>
            <div className="rounded-xl hidden md:block overflow-hidden shadow-lg">
              <img
                src={Image2}
                alt="Online Piano Lessons"
                className="w-full h-64 object-cover"
              />
            </div>
            <div className="rounded-xl hidden md:block overflow-hidden shadow-lg">
              <img
                src={Image3}
                alt="Music Learning"
                className="w-full h-64 object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-10">
        <div className="container mx-auto px-4">
          <h2 className="text-1xl md:text-4xl font-bold mb-4 text-center text-gray-900 dark:text-white">
            Why Online Piano Lessons Work for Today's Lifestyle
          </h2>
          <p className="text-sm text-green-200 max-w-3xl mx-auto mb-12 dark:text-green-200 text-center">
            Life is busy. Between work, school, and family, finding time for personal growth can feel impossible. That's where online piano lessons change everything:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

            <Card className="py-5 bg-black border-white border-2 shadow-lg hover:shadow-xl transition-shadow duration-300 flex flex-col">
              <CardHeader className="flex items-center justify-center flex-col flex-grow">
                <div className="bg-black dark:bg-black border-white border-2 p-3 rounded-full mb-4">
                  <CalendarClock className="w-8 h-8 text-white dark:text-white" />
                </div>
                <CardTitle className="text-xl text-center text-gray-900 dark:text-white">Flexible Scheduling</CardTitle>
              </CardHeader>
              <CardContent className="flex items-center justify-center flex-grow">
                <p className="text-gray-700 dark:text-gray-300 text-center">
                  Fit lessons into your week without disrupting your routine.
                </p>
              </CardContent>
            </Card>

            <Card className="py-5 bg-black border-white border-2 shadow-lg hover:shadow-xl transition-shadow duration-300 flex flex-col">
              <CardHeader className="flex items-center justify-center flex-col flex-grow">
                <div className="bg-black dark:bg-black border-white border-2 p-3 rounded-full mb-4">
                  <Computer className="w-8 h-8 text-white dark:text-white" />
                </div>
                <CardTitle className="text-xl text-center text-gray-900 dark:text-white">No Commute, No Limits</CardTitle>
              </CardHeader>
              <CardContent className="flex items-center justify-center flex-grow">
                <p className="text-gray-700 dark:text-gray-300 text-center">
                  Learn from your living room, dorm, or office, saving valuable time.
                </p>
              </CardContent>
            </Card>

            <Card className="py-5 bg-black border-white border-2 shadow-lg hover:shadow-xl transition-shadow duration-300 flex flex-col">
              <CardHeader className="flex items-center justify-center flex-col flex-grow">
                <div className="bg-black dark:bg-black border-white border-2 p-3 rounded-full mb-4">
                  <Globe className="w-8 h-8 text-white dark:text-white" />
                </div>
                <CardTitle className="text-xl text-center text-gray-900 dark:text-white">Global Accessibility</CardTitle>
              </CardHeader>
              <CardContent className="flex items-center justify-center flex-grow">
                <p className="text-gray-700 dark:text-gray-300 text-center">
                  Study with a dedicated maestro, no matter your location.
                </p>
              </CardContent>
            </Card>

            <Card className="py-5 bg-black border-white border-2 shadow-lg hover:shadow-xl transition-shadow duration-300 flex flex-col">
              <CardHeader className="flex items-center justify-center flex-col flex-grow">
                <div className="bg-black dark:bg-black border-white border-2 p-3 rounded-full mb-4">
                  <Piano className="w-8 h-8 text-white dark:text-white" />
                </div>
                <CardTitle className="text-xl text-center text-gray-900 dark:text-white">Interactive Technology</CardTitle>
              </CardHeader>
              <CardContent className="flex items-center justify-center flex-grow">
                <p className="text-gray-700 dark:text-gray-300 text-center">
                  Online sessions just as personal and engaging as face-to-face learning.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Hybrid Learning Section */}
      <section className="py-10 bg-gradient-to-r ">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-1xl md:text-4xl font-bold mb-4 text-gray-900 dark:text-white">
                Hybrid Learning for Extra Freedom
              </h2>
              <p className="text-sm md:text-sm max-w-3xl mx-auto text-green-200 dark:text-green-200">
                Prefer the occasional in-person experience? We offer hybrid learning, blending online convenience with the option to meet physically when possible. It’s the perfect balance for students who want flexibility without losing the joy of direct interaction.
              </p>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-xl p-8 md:p-12 border border-gray-100 dark:border-gray-700">
              <div className="grid grid-cols-1 gap-10 items-center">
                <div>
                  <h3 className="text-1xl sm:text-2xl text-left md:text-center  font-bold mb-6 text-gray-900 dark:text-white">The Perfect Balance</h3>
                  <p className="text-gray-700 text-left text-sm sm:text-lg md:text-center  dark:text-gray-300 mb-6">
                    It's the perfect balance for students who want flexibility without losing the joy of direct interaction. Experience the best of both worlds with our hybrid approach.
                  </p>
                  <ul className="space-y-4 flex flex-col items-center justify-center">
                    <li className="flex items-center justify-center lg:justify-start">
                      <div className="bg-blue-100 dark:bg-blue-900/30 p-2 rounded-full mt-1 mr-3">
                        <div className="w-2 h-2 bg-blue-600 dark:bg-blue-400 rounded-full"></div>
                      </div>
                      <span className="text-gray-700 text-left md:text-center lg:text-left dark:text-gray-300 text-sm sm:text-lg">Online convenience with scheduled in-person sessions</span>
                    </li>
                    <li className="flex items-center justify-center lg:justify-start">
                      <div className="bg-blue-100 dark:bg-blue-900/30 p-2 rounded-full mt-1 mr-3">
                        <div className="w-2 h-2 bg-blue-600 dark:bg-blue-400 rounded-full"></div>
                      </div>
                      <span className="text-gray-700 text-left md:text-center lg:text-left dark:text-gray-300 text-sm sm:text-lg">Flexible scheduling that adapts to your needs</span>
                    </li>
                    <li className="flex items-center justify-center lg:justify-start">
                      <div className="bg-blue-100 dark:bg-blue-900/30 p-2 rounded-full mt-1 mr-3">
                        <div className="w-2 h-2 bg-blue-600 dark:bg-blue-400 rounded-full"></div>
                      </div>
                      <span className="text-gray-700 text-left md:text-center lg:text-left dark:text-gray-300 text-sm sm:text-lg">Personalized attention in both formats</span>
                    </li>
                  </ul>
                </div>
                {/* <div className="bg-gray-200 border-2 border-dashed rounded-2xl w-full h-80 flex items-center justify-center text-gray-500">
                  Hybrid Learning Illustration
                </div> */}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Philips Piano Academy Section */}
      <section className="py-16 ">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-4xl font-bold mb-4 text-gray-900 dark:text-white">
              Why Philips Piano Academy?
            </h2>
            <p className="text-sm max-w-2xl mx-auto text-green-200 dark:text-green-200">
              What makes our online program stand out from the rest
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-5xl mx-auto">
            <div>
              <div className="mb-10">
                <h3 className="text-1xl font-bold mb-4 text-gray-900 dark:text-white flex items-center md:justify-center lg:justify-start">
                  <div className="bg-blue-100 dark:bg-blue-900/30 p-2 rounded-lg mr-3">
                    <div className="w-3 h-3 bg-blue-600 dark:bg-blue-400 rounded-full"></div>
                  </div>
                  Ajith Philip's Expertise
                </h3>
                <p className="text-gray-700 text-justify md:text-center lg:text-left dark:text-gray-300">
                  A proven approach that blends technique, creativity, and musical storytelling. With over 15 years of experience and 10 years of teaching, Ajith has mentored over 1,000 students and currently guides 200-250 active learners.
                </p>
              </div>

              <div>
                <h3 className="text-1xl font-bold mb-4 text-gray-900 dark:text-white flex items-center md:justify-center lg:justify-start">
                  <div className="bg-purple-100 dark:bg-purple-900/30 p-2 rounded-lg mr-3">
                    <div className="w-3 h-3 bg-purple-600 dark:bg-purple-400 rounded-full"></div>
                  </div>
                  Personalized Learning
                </h3>
                <p className="text-gray-700 text-justify md:text-center lg:text-left dark:text-gray-300">
                  Every lesson is adapted to your goals, whether you're a beginner or advancing toward mastery. We have no group classes because every student deserves full attention.
                </p>
              </div>
            </div>
            <div className="bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-900 rounded-3xl p-8 shadow-lg border border-gray-200 dark:border-gray-700">
              <div className="bg-gray-200 border-2 border-dashed rounded-xl w-full h-96 overflow-hidden mb-6">
                <img
                  src={Image4}
                  alt="Piano Education"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="text-center">
                <h4 className="text-xl font-bold text-gray-900 dark:text-white">Ajith Philip</h4>
                <p className="text-gray-600 dark:text-gray-400">Founder & Lead Instructor</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900 dark:text-white">
              Ready to Start Your Musical Journey?
            </h2>
            <p className="text-xl mb-8 text-gray-600 dark:text-gray-300">
              Join Philips Piano Academy today and experience world-class piano education from the comfort of your home.
            </p>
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
        </div>
      </section>
      <hr className="w-[70%] border-t-2 border-white opacity-50 mx-auto mb-4" />


      {/* Popup Contact Form */}
      {showContactForm && (
        <PopupContactForm
          programName="Online Piano Program"
          onClose={() => setShowContactForm(false)}
        />
      )}
    </div>
  );
};

export default Online_class;