import React, { useState } from "react";
import Bg from "@/assets/video/Pro_bg.mp4";
import Image_1 from "@/assets/images/Pro_1.jpg";
import Image_2 from "@/assets/images/Pro_3.jpg";
import Image_3 from "@/assets/images/Pro_2.jpg";
import { PiPianoKeysFill } from "react-icons/pi";
import KEY from "@/assets/images/icon/key.png";
import Img_1 from "@/assets/images/Pro_4.png";
import Img_2 from "@/assets/images/Pro_5.png";
import Img_3 from "@/assets/images/Pro_5.png";
import { MdOutlineArrowOutward } from "react-icons/md";
import { getApiBaseUrl } from '@/lib/imageHelper';

const Program_H = () => {
  const [showContactForm, setShowContactForm] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    contactNumber: "",
    whatsappNumber: "",
    sameAsContact: false,
    age: "",
    courseFee: "", // "yes" or "no"
    fullTime: "",   // "yes" or "no"
    relocate: ""    // "yes" or "no"
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Function to handle form input changes
  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    
    // Handle checkboxes differently from other inputs
    if (type === "checkbox") {
      // Special handling for sameAsContact checkbox
      if (name === "sameAsContact") {
        setFormData((prev) => ({
          ...prev,
          sameAsContact: checked,
          whatsappNumber: checked ? prev.contactNumber : prev.whatsappNumber,
        }));
      } else {
        // Handle other checkboxes (courseFee, fullTime, relocate)
        setFormData({
          ...formData,
          [name]: checked ? "yes" : "no"
        });
      }
    } else {
      setFormData({
        ...formData,
        [name]: value
      });
    }
  };

  // Function to handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validate all required fields
    if (!formData.fullName) {
      alert("Please enter your full name.");
      return;
    }
    
    if (!formData.contactNumber) {
      alert("Please enter your contact number.");
      return;
    }
    
    // Validate contact number format (at least 10 digits)
    const contactDigits = formData.contactNumber.replace(/\D/g, '');
    if (contactDigits.length < 10) {
      alert("Please enter a valid contact number with at least 10 digits.");
      return;
    }
    
    // Validate WhatsApp number if provided
    if (formData.whatsappNumber && !formData.sameAsContact) {
      const whatsappDigits = formData.whatsappNumber.replace(/\D/g, '');
      if (whatsappDigits.length < 10) {
        alert("Please enter a valid WhatsApp number with at least 10 digits.");
        return;
      }
    }
    
    if (!formData.age) {
      alert("Please enter your age.");
      return;
    }
    
    // Validate all required checkboxes
    if (formData.courseFee !== "yes") {
      alert("You must confirm that you can afford the course fee to submit this form.");
      return;
    }
    
    if (formData.fullTime !== "yes") {
      alert("You must confirm your commitment to full-time classes to submit this form.");
      return;
    }
    
    if (formData.relocate !== "yes") {
      alert("You must confirm your willingness to relocate to Bangalore to submit this form.");
      return;
    }
    
    setIsSubmitting(true);

    try {
      const baseURL = getApiBaseUrl();
      const response = await fetch(`${baseURL}/api/professional-inquiries`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        // Reset form
        setFormData({
          fullName: "",
          contactNumber: "",
          whatsappNumber: "",
          age: "",
          courseFee: "",
          fullTime: "",
          relocate: ""
        });
        setShowContactForm(false);
        alert("Thank you for your inquiry! We'll get back to you soon.");
      } else {
        const error = await response.json();
        alert(`Error submitting form: ${error.error || 'Unknown error'}`);
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      alert("Error submitting form. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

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
            Professional Piano Program
          </h1>
          <p className="text-base sm:text-lg md:text-xl font-medium text-white mb-6 sm:mb-8">
            Discover the perfect piano program tailored to your age and skill
            level. Each program is designed to inspire, educate, and nurture
            musical growth
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-6xl flex items-center justify-center py-10">
        <div className="text-center w-full px-4">
          <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-4xl font-medium text-white mb-4 sm:mb-6">
            Transform Your Passion Into a Profession.
          </h1>
          <hr className="w-1/2 h-[1px] bg-emerald-300 rounded-full mx-auto mb-6 sm:mb-8"></hr>
          <div className="max-w-6xl mx-auto space-y-4 text-base md:text-md text-white/60">
            <p className="leading-relaxed text-justify sm:text-center ">
              Have you completed high school or your degree and feel a deep pull toward music education?
            </p>
            <p className="leading-relaxed text-justify">
              Are you passionate about the piano and wondering how to begin your journey as a teacher or mentor and interested in joining our academy?
            </p>
            <p className="leading-relaxed text-justify sm:text-center">
              If you are looking to turn your love for piano into a meaningful, well-supported, and rewarding career, this is the program for you.
            </p>
            <p className="leading-relaxed text-justify sm:text-center">
              At <span className="text-emerald-200">Phillip's Piano Academy,</span> we offer the most structured and results driven professional piano training program in Bangalore. Whether you are already skilled and just need direction, or you are self-taught and seeking mentorship, we equip you with everything needed to become a confident, certified, and employable piano instructor.
            </p>
          </div>
        </div>
      </div>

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
                Why Choose Our Professional Program?
              </h2>
              <ul className="space-y-3 sm:space-y-4 text-base sm:text-[19px] text-left">
                {[
                  "100% Job Guarantee upon successful completion",
                  "6-Month Intensive Training Program",
                  "Monthly Stipend from the 2nd Month Onwards (₹20,000/month)",
                  "Annual CTC: ₹5.4–₹12 LPA upon full-time placement",
                  "Learn from a Result-Proven Teaching Method that has transformed hundreds of learners",
                ].map((text, i) => (
                  <li key={i} className="flex items-start">
                    <div className="w-6 h-6 sm:w-7 sm:h-7 flex-shrink-0 flex items-center justify-center mr-2 sm:mr-3 mt-1">
                      <img src={KEY} alt="" className="w-5 sm:w-6 rotate-180" />
                    </div>
                    <span className="text-white">{text}</span>
                  </li>
                ))}
              </ul>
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
                Who is This Program For?
              </h2>
              <ul className="space-y-3 sm:space-y-4 text-base sm:text-[19px] text-left">
                {[
                  "Passionate pianists (age 18+) who want to start a teaching career",
                  "Students completing high school or college and unsure how to turn musical passion into a profession",
                  "Anyone looking to join our premium music academy as a certified instructor",
                ].map((text, i) => (
                  <li key={i} className="flex items-start">
                    <div className="w-6 h-6 sm:w-7 sm:h-7 flex-shrink-0 flex items-center justify-center mr-2 sm:mr-3 mt-1">
                      <img src={KEY} alt="" className="w-5 sm:w-6 rotate-180" />
                    </div>
                    <span className="text-white">{text}</span>
                  </li>
                ))}
              </ul>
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
          <div className="flex flex-col md:flex-row items-center md:items-center justify-between gap-6 sm:gap-8">
            <div className="w-full md:w-1/2">
              <h2 className="text-xl sm:text-2xl text-center md:text-left font-bold text-emerald-200 mb-4 sm:mb-6">
                What You Will Learn
              </h2>
              <ul className="space-y-3 sm:space-y-4 text-base sm:text-[19px] text-left">
                {[
                  "Piano pedagogy and teaching psychology",
                  "Lesson planning for all age groups (Preschoolers to Adults)",
                  "Technical skill mastery and musical interpretation",
                  "How to run engaging and structured lessons",
                  "How to guide students through certifications (ABRSM, Trinity, etc.)",
                  "Communication, class management, and parent interaction",
                  "Performance preparation and motivation techniques",
                ].map((text, i) => (
                  <li key={i} className="flex items-start">
                    <div className="w-6 h-6 sm:w-7 sm:h-7 flex-shrink-0 flex items-center justify-center mr-2 sm:mr-3 mt-1">
                      <img src={KEY} alt="" className="w-5 sm:w-6 rotate-180" />
                    </div>
                    <span className="text-white">{text}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="w-full md:w-1/2 flex justify-center md:justify-center">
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

          {/* Row 4 - Image Left */}
          <div className="flex flex-col md:flex-row-reverse items-center md:items-start justify-between gap-6 sm:gap-8">
            <div className="w-full md:w-1/2">
              <h2 className="text-xl sm:text-2xl text-center md:text-left font-bold text-emerald-200 mb-4 sm:mb-6">
                Certification & Placement
              </h2>
              <ul className="space-y-3 sm:space-y-4 text-base sm:text-[19px] text-left">
                {[
                  "Academy-issued teaching certification upon completion",
                  "Placement within our internal team as a Junior / Intermediate / Senior Piano Teacher, depending on evaluation",
                ].map((text, i) => (
                  <li key={i} className="flex items-start">
                    <div className="w-6 h-6 sm:w-7 sm:h-7 flex-shrink-0 flex items-center justify-center mr-2 sm:mr-3 mt-1">
                      <img src={KEY} alt="" className="w-5 sm:w-6 rotate-180" />
                    </div>
                    <span className="text-white">{text}</span>
                  </li>
                ))}
              </ul>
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
    w-8 h-8 sm:w-10 sm:h-10 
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
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Overlay */}
          <div
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            onClick={() => setShowContactForm(false)}
          ></div>

          {/* Modal Container */}
          <div className="relative bg-white/10 border border-white/20 rounded-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto backdrop-blur-lg shadow-2xl">

            {/* Close Button */}
            <button
              onClick={() => setShowContactForm(false)}
              className="absolute top-4 right-4 text-white hover:text-gray-300 z-10"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {/* Header */}
            <div className="p-6 sm:p-8 border-b border-white/20 text-center">
              <h3 className="text-2xl md:text-3xl font-bold text-green-200 mb-2">
                Professional Program Inquiry
              </h3>
              <p className="text-gray-300 text-sm">
                Please fill in the details below
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-8 text-white bg-gradient-to-br from-gray-900/50 to-black/50 backdrop-blur-sm rounded-2xl border border-white/10 shadow-2xl">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-8">
                {/* Full Name */}
                <div className="space-y-2">
                  <label className="block text-green-200 mb-2 text-sm font-semibold uppercase tracking-wide">
                    Full Name <span className="text-rose-400">*</span>
                  </label>
                  <input
                    type="text"
                    id="fullName"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleInputChange}
                    placeholder="Enter your full name"
                    required
                    className="w-full px-4 py-3 bg-gray-800/50 border border-green-200/20 rounded-lg placeholder-gray-400 text-white focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent transition-all duration-300 hover:border-green-200/40"
                  />
                </div>

                {/* Contact Number */}
                <div className="space-y-2">
                  <label className="block text-green-200 mb-2 text-sm font-semibold uppercase tracking-wide">
                    Contact Number <span className="text-rose-400">*</span>
                  </label>
                  <input
                    type="tel"
                    id="contactNumber"
                    name="contactNumber"
                    value={formData.contactNumber}
                    onChange={(e) => {
                      // Allow only numbers and common phone characters (+, -, space, parentheses)
                      const value = e.target.value.replace(/[^0-9+\-\s()]/g, '');
                      setFormData({
                        ...formData,
                        contactNumber: value
                      });
                    }}
                    placeholder="Enter your contact number"
                    required
                    className="w-full px-4 py-3 bg-gray-800/50 border border-green-200/20 rounded-lg placeholder-gray-400 text-white focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent transition-all duration-300 hover:border-green-200/40"
                  />
                  {/* Checkbox */}
                  <label className="flex items-center space-x-2 text-sm text-green-200/80 cursor-pointer">
                    <input
                      type="checkbox"
                      name="sameAsContact"
                      checked={formData.sameAsContact}
                      onChange={handleInputChange}
                      className="w-4 h-4 text-green-400 bg-gray-800 border-green-300 rounded focus:ring-green-400 cursor-pointer"
                    />
                    <span>Same as whatapp number</span>
                  </label>
                </div>

                {/* WhatsApp */}
                <div className="space-y-2">
                  <label className="block text-green-200 mb-2 text-sm font-semibold uppercase tracking-wide">
                    WhatsApp Number
                  </label>
                  <div className="flex flex-col gap-2">
                    <input
                      type="tel"
                      id="whatsappNumber"
                      name="whatsappNumber"
                      value={formData.whatsappNumber}
                      onChange={(e) => {
                        // Allow only numbers and common phone characters (+, -, space, parentheses)
                        const value = e.target.value.replace(/[^0-9+\-\s()]/g, '');
                        setFormData({
                          ...formData,
                          whatsappNumber: value
                        });
                      }}
                      placeholder="Enter your WhatsApp number (optional)"
                      disabled={formData.sameAsContact}
                      className={`w-full px-4 py-3 bg-gray-800/50 border border-green-200/20 rounded-lg placeholder-gray-400 text-white focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent transition-all duration-300 hover:border-green-200/40 ${formData.sameAsContact ? "opacity-50 cursor-not-allowed" : ""}`}
                    />

                  </div>
                </div>

                {/* Age */}
                <div className="space-y-2">
                  <label className="block text-green-200 mb-2 text-sm font-semibold uppercase tracking-wide">
                    Age <span className="text-rose-400">*</span>
                  </label>
                  <input
                    type="number"
                    id="age"
                    name="age"
                    value={formData.age}
                    onChange={handleInputChange}
                    min="1"
                    max="100"
                    placeholder="Enter your age"
                    required
                    className="w-full px-4 py-3 bg-gray-800/50 border border-green-200/20 rounded-lg placeholder-gray-400 text-white focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent transition-all duration-300 hover:border-green-200/40"
                  />
                </div>

                {/* Checkbox Section Header */}
                <div className="md:col-span-2 pt-4">
                  <h3 className="text-lg font-semibold text-green-200 mb-3">Program Requirements</h3>
                  <p className="text-sm text-gray-300 mb-4">Please confirm the following requirements to proceed with your application</p>
                </div>

                {/* Horizontal Checkboxes Container */}
                <div className="md:col-span-2">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {/* Course Fee Affordability */}
                    <div className="flex items-center p-3 rounded-lg hover:bg-gray-800/30 transition-colors duration-200 border border-gray-700">
                      <input
                        type="checkbox"
                        id="courseFee"
                        name="courseFee"
                        checked={formData.courseFee === "yes"}
                        onChange={handleInputChange}
                        className="w-5 h-5 text-green-500 bg-gray-800 border-green-300 rounded focus:ring-green-400 cursor-pointer focus:ring-2 focus:ring-offset-1 focus:ring-offset-gray-900"
                      />
                      <label htmlFor="courseFee" className="ml-3 block text-green-200 text-sm font-semibold cursor-pointer">
                        I can afford the course fee <span className="text-rose-400">*</span>
                      </label>
                    </div>

                    {/* Full-time Commitment */}
                    <div className="flex items-center p-3 rounded-lg hover:bg-gray-800/30 transition-colors duration-200 border border-gray-700">
                      <input
                        type="checkbox"
                        id="fullTime"
                        name="fullTime"
                        checked={formData.fullTime === "yes"}
                        onChange={handleInputChange}
                        disabled={formData.courseFee !== "yes"}
                        className={`w-5 h-5 text-green-500 bg-gray-800 border-green-300 rounded focus:ring-green-400 cursor-pointer focus:ring-2 focus:ring-offset-1 focus:ring-offset-gray-900 ${formData.courseFee !== "yes" ? "opacity-50 cursor-not-allowed" : ""}`}
                      />
                      <label htmlFor="fullTime" className={`ml-3 block text-green-200 text-sm font-semibold cursor-pointer ${formData.courseFee !== "yes" ? "opacity-50 cursor-not-allowed" : ""}`}>
                        I can commit to full-time classes <span className="text-rose-400">*</span>
                      </label>
                    </div>

                    {/* Relocation to Bangalore */}
                    <div className="flex items-center p-3 rounded-lg hover:bg-gray-800/30 transition-colors duration-200 border border-gray-700">
                      <input
                        type="checkbox"
                        id="relocate"
                        name="relocate"
                        checked={formData.relocate === "yes"}
                        onChange={handleInputChange}
                        disabled={formData.courseFee !== "yes"}
                        className={`w-5 h-5 text-green-500 bg-gray-800 border-green-300 rounded focus:ring-green-400 cursor-pointer focus:ring-2 focus:ring-offset-1 focus:ring-offset-gray-900 ${formData.courseFee !== "yes" ? "opacity-50 cursor-not-allowed" : ""}`}
                      />
                      <label htmlFor="relocate" className={`ml-3 block text-green-200 text-sm font-semibold cursor-pointer ${formData.courseFee !== "yes" ? "opacity-50 cursor-not-allowed" : ""}`}>
                        I am willing to relocate to Bangalore <span className="text-rose-400">*</span>
                      </label>
                    </div>
                  </div>
                </div>
              </div>

              {/* Buttons */}
              <div className="flex justify-end gap-4 pt-8 border-t border-white/10 mt-6">
                <button
                  type="button"
                  onClick={() => setShowContactForm(false)}
                  disabled={isSubmitting}
                  className="px-6 py-3 border-2 border-white/30 text-white/70 rounded-lg hover:bg-white/10 hover:border-white/50 transition-all duration-300 hover:text-white disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting || formData.courseFee !== "yes" || formData.fullTime !== "yes" || formData.relocate !== "yes"}
                  className={`px-8 py-3 bg-gradient-to-r from-green-400 to-emerald-500 text-black font-bold rounded-lg hover:from-green-300 hover:to-emerald-400 transition-all duration-300 shadow-lg hover:shadow-green-400/20 disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-[1.02] ${formData.courseFee !== "yes" || formData.fullTime !== "yes" || formData.relocate !== "yes" ? "opacity-50 cursor-not-allowed" : ""}`}
                >
                  
                  {isSubmitting ? (
                    <span className="flex items-center">
                      <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-black" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Submitting...
                    </span>
                  ) : 'Submit Inquiry'}
                </button>
              </div>
            </form>
          </div>
        </div>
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