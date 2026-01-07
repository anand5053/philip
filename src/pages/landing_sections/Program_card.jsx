import React from "react";
import { href, useNavigate } from "react-router-dom";

const Program_card = () => {
  // Array of program data
  const programs = [
    {
      id: 1,
      title: "Piano Lessons for Preschoolers",
      description:
        "Designed for ages 4+, our preschool piano sessions helps in building a strong foundation in rhythm, ear training, and finger coordination, all while nurturing a lifelong love for music.",
      image:
      "https://cdn.pixabay.com/photo/2019/10/20/18/01/hand-4564379_640.jpg",
      alt: "Preschool",
      href: "/preschool",
      gradientFrom: "from-amber-100",
      gradientVia: "via-amber-100",
      gradientTo: "to-amber-50",
      gradientFrom2: "from-amber-200",
      gradientTo2: "to-yellow-50",
    },
    {
      id: 2,
      title: "Piano Lessons for Kids and Teens",
      description:
        "Our tailored piano program for school-age children and teens blends creativity and discipline. With focus on technique and performance, students progress through a curriculum that includes certification support, and recitals.",
      image:
        "https://cdn.pixabay.com/photo/2022/07/10/01/38/keyboard-7312016_640.jpg",
      alt: "Beginner",
      href: "/kids_teens",
      gradientFrom: "from-rose-100",
      gradientVia: "via-rose-100",
      gradientTo: "to-rose-50",
      gradientFrom2: "from-rose-200",
      gradientTo2: "to-rose-50",
    },
    {
      id: 3,
      title: "Piano Lessons for Adults",
      description:
        "Whether you’re a complete beginner or returning after years, our adult program is tailored to your pace and preferences. Build confidence, reduce stress, and enjoy a fulfilling creative outlet through structured, motivating lessons.",
      image:
        "https://cdn.pixabay.com/photo/2023/12/22/16/29/sheet-music-8463988_640.jpg",
      alt: "Intermediate",
      href: "/adult",
      gradientFrom: "from-sky-100",
      gradientVia: "via-sky-100",
      gradientTo: "to-sky-50",
      gradientFrom2: "from-sky-200",
      gradientTo2: "to-sky-50",
    },
    {
      id: 4,
      title: "Professional Program",
      description:
        "Have you completed high school or your degree and feel a deep pull toward adopting piano teaching as a career?Are you passionate about the piano and wondering how to begin your journey as a teacher?- this is the program for you.",
      image:
        "https://cdn.pixabay.com/photo/2017/06/17/14/32/piano-2412400_1280.jpg",
      alt: "Advanced",
      href: "/professional",
      gradientFrom: "from-emerald-100",
      gradientVia: "via-emerald-100",
      gradientTo: "to-emerald-50",
      gradientFrom2: "from-emerald-200",
      gradientTo2: "to-emerald-50",
    },
  ];

  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center p-4">
        <h2 className="text-green-200 text-3xl md:text-[45px]">
          Programs
        </h2>
        <hr className="w-[30%] border-t-2 border-green-200 opacity-20 mx-auto mt-4 mb-10" />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full max-w-[90%]">
        {programs.map((program) => (
          <div
            key={program.id}
            className="group flex flex-col bg-transparent rounded-3xl p-4 shadow-2xl border-white border-1 
                      transition-all duration-500 ease-in-out transform hover:scale-[1.03] hover:bg-white h-full"
          >
            {/* Image */}
            <div
              className={`relative rounded-2xl overflow-hidden mb-6 bg-gradient-to-br ${program.gradientFrom} ${program.gradientTo}`}
            >
              <div
                className={`aspect-video bg-gradient-to-br ${program.gradientFrom2} ${program.gradientVia} ${program.gradientTo2} relative overflow-hidden`}
              >
                <img
                  src={program.image}
                  alt={program.alt}
                  className="object-cover w-full h-full transition-transform duration-500 ease-in-out group-hover:scale-105"
                />
              </div>
            </div>

            {/* Content */}
            <div className="flex flex-col flex-grow items-start">
              <div className="mb-4 flex-grow">
                <h1
                  className="text-md text-left font-bold text-gray-300 tracking-wide 
                         transition-all duration-500 group-hover:text-gray-900 group-hover:scale-105"
                >
                  {program.title}
                </h1>
                <p
                  className="text-gray-400 text-left leading-relaxed text-sm font-light 
                         transition-all duration-500 group-hover:text-gray-700 group-hover:scale-[1.01] flex-grow"
                >
                  {program.description}
                </p>
              </div>

              {/* Button at bottom */}
              <button onClick={() => navigate(program.href)}
                className="bg-white text-black px-6 py-2.5 rounded-full text-sm font-medium 
                       transition-all duration-500 transform cursor-pointer
                       group-hover:bg-black group-hover:text-white group-hover:scale-105"
              >
                Learn More
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Program_card;
