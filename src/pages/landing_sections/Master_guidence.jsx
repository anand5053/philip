import React from "react";
import BG_2 from "../../assets/video/bg_2.mp4";

const Master_guidence = () => {
  return (
    <div className="container mx-auto lg:px-30 py-12">
      <div className="text-center mb-7">
        <h2 className="text-2xl md:text-[44px] font-normal text-green-200 dark:text-green-200 mb-4">
          About the Mentor
        </h2>
        <hr className="w-[40%] border-t-2 border-green-200 opacity-20 mx-auto mb-4" />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start md:items-center">
        <div className="order-2 lg:order-1 flex flex-col items-center justify-center m-4 lg:m-5">
          <p className="text-gray-600 mt-0 md:mt-2 dark:text-gray-300 max-w-3xl text-justify lg:text-left text-[15px] md:text-sm leading-6 sm:leading-6">
            Ajith Phillip is a passionate pianist with over 15 years of experience. Trained by renowned mentors, he has performed on many stages and continues to evolve his craft.
          </p>
          <p className="text-gray-600 mt-0 md:mt-2 dark:text-gray-300 max-w-3xl text-justify lg:text-left text-[15px] md:text-sm leading-6 sm:leading-6">
            What began as a childhood love for the piano has grown into a life mission: to share that joy through teaching. With over 10 years of teaching experience, Ajith has mentored 1,000+ students and currently guides 200–250 active learners. His unique teaching method blends Western classical, contemporary, and pop styles refined through real results and student success.
          </p>
          <p className="text-gray-600 mt-0 md:mt-2 dark:text-gray-300 max-w-3xl text-justify lg:text-left text-[15px] md:text-sm leading-6 sm:leading-6">
            Ajith shares his musical journey on social media, inspiring thousands with his performances and favorite pieces.
            At Phillip’s Piano Academy, music is nurtured, not just taught. Every lesson is personal, we have no group classes because every student deserves full attention. Built on heart, sincerity, and a deep love for the piano, this is Ajith’s life’s work.
          </p>
        </div>
        <div className="order-1 lg:order-2 flex justify-center items-center">
          <div className="relative w-full h-full ">
            <div className="absolute inset-0 bg-black opacity-40"></div>
            <video
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-[400px] object-cover"
            >
              <source src={BG_2} type="video/mp4" />
              Your browser does not support the video tag.
            </video>
            <div className="absolute text-right mb-4 bottom-0 right-0 w-[170px] rounded-bl-[20px] rounded-tl-[20px] p-3 bg-gray-900 ">
              <h1 className="text-[20px]">Ajith Philip</h1>
              <p>Mentor</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Master_guidence;
