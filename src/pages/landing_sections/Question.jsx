import React, { useState } from "react";
import { CircleChevronDown } from "lucide-react";

const Question = () => {
  const [openQuestion, setOpenQuestion] = useState(null);
  const [showAll, setShowAll] = useState(false);

  const toggleQuestion = (id) => {
    setOpenQuestion(openQuestion === id ? null : id);
  };

  const faqs = [
    {
      id: 1,
      question: "What is the ideal age to start learning piano at Phillip's Piano Academy?",
      answer:
        "We generally recommend starting at 4 years and above. In some cases, children as young as 3.5 years may be ready, depending on their ability to focus and the level of involvement and support from parents. Our mentor will personally assess the child’s readiness before beginning lessons.",
    },
    {
      id: 2,
      question: "Do you offer trial sessions?",
      answer:
        "Yes, we offer two types of introductory experiences: the Masterclass for serious learners ready to begin, and the Discovery Session, which is a perfect introduction for those exploring their options. Both sessions offer a real glimpse into our teaching methods and personalized learning plans.",
    },
    {
      id: 3,
      question: "Are the classes one-on-one or group-based?",
      answer:
        "All our sessions are strictly one-on-one. We believe that serious piano learning requires individual attention and a tailored approach, something group classes simply can’t offer",
    },
    {
      id: 4,
      question: "Can I switch between online and offline classes?",
      answer:
        "Absolutely. Our fully integrated, app-based system allows students to switch between online and offline modes seamlessly, based on availability and preference.",
    },
    {
      id: 5,
      question: "How many lessons should I take per week?",
      answer:
        "For most students, one lesson per week aligns with international standards and provides sufficient content for daily practice. However, if a student has the time and dedication, we do offer the option to take more than one class per week.",
    },
    {
      id: 6,
      question: "What do I need for online lessons?",
      answer:
        "All you need is a smartphone, a keyboard or piano, and a tripod.",
    },
    {
      id: 7,
      question: "Do you teach absolute beginners?",
      answer:
        "Yes, we welcome complete beginners. In fact, a large portion of our students start with no prior experience.",
    },
    {
      id: 8,
      question: "Will I learn how to read music?",
      answer:
        " Yes, reading sheet music is a core part of our curriculum. We start teaching sight-reading from the very first lesson because it’s an important skill that helps students read and play music on their own. It means being able to look at a piece of music and play it without having to memorize it first, just like reading a book aloud. This builds confidence, understanding, and makes learning new songs much easier in the long run.",
    },
    {
      id: 9,
      question: "Am I too old to learn to play the piano?",
      answer:
        "Not at all. It’s never too late to start learning piano. We have students of all ages, and our methods are tailored to meet you where you are.",
    },
    {
      id: 10,
      question: "I only have an electronic keyboard – will that do?",
      answer:
        "Yes, an electronic keyboard is suitable for beginners and early intermediate levels, usually for the first 1–2 years of learning. As students progress, we recommend upgrading to an acoustic or high-quality digital piano for better expression and dynamics. For in-person students, our academy provides access to high end acoustic grand and upright pianos during lessons.",
    },
    {
      id: 11,
      question: "Can you help and advise with buying a piano (or keyboard)?",
      answer:
        "Yes. We are an authorized Yamaha dealer and will guide you in selecting the best instrument that suits your needs and budget.",
    },
    {
      id: 12,
      question: "How long will it take to learn piano – for example, to play The Moonlight Sonata?",
      answer:
        "Playing a piece like Moonlight Sonata takes time and steady practice.If you're just starting, it usually takes 2 to 3 years to play the first part of the piece confidently.  The full sonata, especially the fast and difficult last part, can take 4 to 5 years of regular learning. But at Phillip's Piano Academy, you don’t have to wait that long to enjoy playing music. In just a few months, you will start learning fun and beautiful pieces that are easier but still sound great. This helps you improve step by step and keeps you excited to learn more. We make sure learning piano is both enjoyable and rewarding from your very first lesson.",
    },
    {
      id: 13,
      question: "Do you teach all kinds of music as well as classical?",
      answer:
        "Yes, absolutely! While we focus on strong classical training, we also believe learning different styles makes piano more fun and engaging. Along with classical music, we also teach contemporary, pop, and Indian music. This helps students become more versatile while still building solid technique and musical understanding.",
    },
    {
      id: 14,
      question: "Do you put people in for exams?",
      answer:
        "Yes, we do. Students can take exams like ABRSM, Trinity, or any other syllabus they prefer. We help each student prepare based on their personal goals and learning level, making sure they feel confident and ready.",
    },
    {
      id: 15,
      question: "Do you offer performance opportunities or recitals?",
      answer:
        "Yes. We organize regular recitals and a grand annual performance event, giving students the chance to showcase their progress and gain stage confidence.",
    },
    {
      id: 16,
      question: "Can I take lessons even if I don’t want to perform or do exams?",
      answer:
        "Yes, of course. Performances and exams are optional. Your musical journey is your own, and we support whatever path you choose.",
    },
    {
      id: 17,
      question: "How do I track my / my child's progress?",
      answer:
        "For children under 6 years, we actually require a parent to be present during classes to support the child’s progress.We follow a clear, step-by-step method based on internationally recognized syllabi, so learning is well-structured and easy to track. Every class is personalized to match the student’s pace, and we regularly review progress with the help of senior faculty. If you would like more details, you are always welcome to speak directly with Mr. Ajith Philip, who personally guides and monitors each student’s learning journey.",
    },
    {
      id: 18,
      question: "Do parents need to be involved in their child’s learning?",
      answer:
        "For younger students, parental involvement is important, especially during the initial stages. Supporting daily practice, encouraging consistent attendance, and staying updated on progress greatly enhance the child’s learning experience.",
    },
    {
      id: 19,
      question: "Do I need to practice every day?",
      answer:
        "Consistent daily practice, even if just for a short time is highly recommended. Piano is a skill that improves with regular repetition, and short daily sessions are more effective than long weekly ones",
    },
    {
      id: 20,
      question: "Why is learning to read music important?",
      answer:
        "Reading music opens up the ability to play a wide range of pieces independently, improves musical understanding, and strengthens memory. Sight-reading builds confidence, accuracy, and the ability to interpret and perform new music with ease. It is a fundamental skill for any serious pianist.",
    },
  ];

  // Show either all FAQs or only the first 3
  const displayedFaqs = showAll ? faqs : faqs.slice(0, 5);

  return (
    <div className="w-full max-w-6xl mx-auto py-16 px-4">
      <h2 className="text-3xl md:text-5xl font-medium text-center mb-12 text-green-200">
        Frequently Asked Questions
      </h2>

      <div className="space-y-4">
        {displayedFaqs.map((faq) => (
          <div
            key={faq.id}
            className="border border-gray-200 rounded-xl overflow-hidden transition-all duration-300 hover:shadow-md dark:border-gray-700"
          >
            {/* Header */}
            <button
              onClick={() => toggleQuestion(faq.id)}
              className="w-full flex justify-between items-center p-6 text-left hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors duration-200"
            >
              <h3 className="text-sm md:text-xl font-medium text-gray-900 dark:text-white pr-4">
                {faq.question}
              </h3>
              <CircleChevronDown
                size={24}
                className={`text-gray-500 flex-shrink-0 transform transition-transform duration-300 ${openQuestion === faq.id ? "rotate-180" : "rotate-0"
                  }`}
              />

            </button>

            {/* Animated Answer */}
            <div
              className={`overflow-auto transition-all duration-500 text-left ease-in-out ${openQuestion === faq.id
                ? "max-h-40 opacity-100"
                : "max-h-0 opacity-0"
                }`}
            >
              <div className="px-6 pb-6 pt-2 bg-white dark:bg-gray-900">
                <p className="text-gray-600 dark:text-gray-300">{faq.answer}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* See More / See Less Button */}
      <div className="text-center mt-8">
        <button
          onClick={() => setShowAll(!showAll)}
          className="border-2 border-emerald-200 text-white font-medium py-3 px-6 rounded-lg hover:bg-green-200 hover:text-black transition"
        >
          {showAll ? "See Less" : "See More"}
        </button>
      </div>
    </div>
  );
};

export default Question;

