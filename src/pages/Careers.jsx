import React, { useState, useEffect } from "react";
import { MdOutlineArrowOutward } from "react-icons/md";
import { FiShare2 } from "react-icons/fi"; // share icon
import Bg from "../assets/video/career_bg.mp4";
import { FaMusic } from "react-icons/fa6";
import LOGO from "../assets/images/logo/Logo.png";
import { PiBagFill } from "react-icons/pi";
import KEY from "../assets/images/icon/key.png";
import { Helmet } from "react-helmet-async";



const Careers = () => {
  const [selectedBox, setSelectedBox] = useState("internship");
  const [expandedJobId, setExpandedJobId] = useState(null);
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const baseUrl = import.meta.env.VITE_API_BASE_URL;

  // Modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedJob, setSelectedJob] = useState(null);
  const [modalFromJob, setModalFromJob] = useState(false);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    applicationType: "internship",
    jobTitle: "",
    experience: "", // Add experience field
    resume: null
  });
  const [currentStep, setCurrentStep] = useState(1); // Add step tracking
  const [isSubmitting, setIsSubmitting] = useState(false); // Add submission state
  const [submitSuccess, setSubmitSuccess] = useState(false); // Add success state
  const [submitError, setSubmitError] = useState(""); // Add error state

  // Fetch jobs from backend API
  useEffect(() => {
    const fetchJobs = async () => {
      try {
        setLoading(true);
        // Use the full API URL instead of relative path
        const response = await fetch(`${baseUrl}/api/careers?type=${selectedBox}`);
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();

        // Process the data to handle responsibilities correctly
        const processedData = data.map(job => ({
          ...job,
          // Convert responsibilities string to array if it's a string
          responsibilities: typeof job.responsibilities === 'string'
            ? job.responsibilities.split(',').map(item => item.trim()).filter(item => item.length > 0)
            : job.responsibilities || [],
          // Handle whatWeLookFor field if it exists
          whatWeLookFor: typeof job.whatWeLookFor === 'string'
            ? job.whatWeLookFor.split(',').map(item => item.trim()).filter(item => item.length > 0)
            : Array.isArray(job.whatWeLookFor)
            ? job.whatWeLookFor
            : []
        }));

        setJobs(processedData);
      } catch (err) {
        setError(err.message);
        // Fallback to sample data if API fails
        const internshipJobs = [
          {
            id: 1,
            title: "Administration & Operations",
            experience: "0–2 Years",
            time: "11 AM – 8 PM",
            location: "",
            tags: ["Internship", "Remote"],
            description:
              "Ideal for fresh graduates or musicians passionate about teaching, this role involves working with beginners and developing their foundation in piano playing.",
            responsibilities: [
              "Assist in daily administration tasks",
              "Coordinate with teaching staff and students",
              "Handle scheduling and communication",
            ],
            whatWeLookFor: [
              "Strong organizational skills",
              "Excellent communication abilities",
              "Passion for music and education",
              "Ability to multitask and manage priorities"
            ]
          },
          {
            id: 2,
            title: "Music Marketing Intern",
            experience: "0–6 months",
            time: "Part-Time",
            location: "Bangalore",
            tags: ["Internship", "Bangalore"],
            description:
              "Support our marketing team in content creation, social media management, and event promotions for academy growth.",
            responsibilities: [
              "Create engaging social media content",
              "Assist in organizing music events",
              "Support digital marketing campaigns",
            ],
            whatWeLookFor: [
              "Creative thinking and innovation",
              "Understanding of social media platforms",
              "Basic knowledge of marketing principles",
              "Interest in music and arts"
            ]
          },
        ];

        const fulltimeJobs = [
          {
            id: 1,
            title: "Senior Piano Instructor",
            experience: "3+ years",
            time: "Full-Time",
            location: "Chennai",
            tags: ["Full-Time", "Chennai"],
            description:
              "Lead classes for advanced students, mentor junior teachers, and contribute to curriculum design and performance programs.",
            responsibilities: [
              "Teach advanced piano techniques",
              "Mentor junior instructors",
              "Develop curriculum content",
            ],
            whatWeLookFor: [
              "Advanced piano playing skills",
              "Teaching experience with students of various levels",
              "Strong leadership and mentoring abilities",
              "Creative approach to curriculum development"
            ]
          },
          {
            id: 2,
            title: "Operations Manager",
            experience: "5+ years",
            time: "Full-Time",
            location: "Hyderabad",
            tags: ["Full-Time", "Hyderabad"],
            description:
              "Oversee academy operations, manage staff, and coordinate with different departments to ensure smooth workflow and growth.",
            responsibilities: [
              "Manage academy operations",
              "Lead and mentor teams",
              "Coordinate interdepartmental activities",
            ],
            whatWeLookFor: [
              "Proven management experience",
              "Strong leadership and team building skills",
              "Excellent problem-solving abilities",
              "Experience in educational or arts organizations"
            ]
          },
        ];

        setJobs(selectedBox === "internship" ? internshipJobs : fulltimeJobs);
      } finally {
        setLoading(false);
      }
    };

    fetchJobs();
  }, [selectedBox]);

  // Handle form input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Handle file input change
  const handleFileChange = (e) => {
    setFormData(prev => ({
      ...prev,
      resume: e.target.files[0]
    }));
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Move to next step if on step 1
    if (currentStep === 1) {
      setCurrentStep(2);
      return;
    }

    // Submit form if on step 2
    if (currentStep === 2) {
      setIsSubmitting(true);
      setSubmitError("");
      
      // Create FormData object to handle file upload
      const formDataToSend = new FormData();
      formDataToSend.append('firstName', formData.firstName);
      formDataToSend.append('lastName', formData.lastName);
      formDataToSend.append('phone', formData.phone);
      formDataToSend.append('email', formData.email);
      formDataToSend.append('applicationType', formData.applicationType);
      formDataToSend.append('jobTitle', formData.jobTitle);
      
      // Add experience field for full-time applications
      // Always append the experience field if it's a full-time application, even if empty
      if (formData.applicationType === "fulltime") {
        formDataToSend.append('experience', formData.experience || "");
      }

      if (formData.resume) {
        formDataToSend.append('resume', formData.resume);
      }

      try {
        const response = await fetch(`${baseUrl}/api/career-applications`, {
          method: 'POST',
          body: formDataToSend
        });

        if (response.ok) {
          const result = await response.json();
          console.log('Application submitted successfully:', result);
          // Show success message with email status
          setSubmitSuccess(result);
          // Reset form after delay
          setTimeout(() => {
            setIsModalOpen(false);
            setCurrentStep(1);
            setSubmitSuccess(false);
            setFormData({
              firstName: "",
              lastName: "",
              phone: "",
              email: "",
              applicationType: "internship",
              jobTitle: "",
              experience: "", // Reset experience field
              resume: null
            });
          }, 3000);
        } else {
          const errorText = await response.text();
          console.error('Error submitting application:', response.status, response.statusText, errorText);
          try {
            const error = JSON.parse(errorText);
            setSubmitError(`Error submitting application: ${error.error || error.message || response.statusText}. Please try again.`);
          } catch (parseError) {
            setSubmitError(`Error submitting application: ${response.statusText} (${response.status}). Please try again.`);
          }
        }
      } catch (error) {
        console.error('Network error:', error);
        setSubmitError(`Network error: ${error.message}. Please check your connection and try again.`);
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  // Open modal with selected job
  const openModal = (job) => {
    setSelectedJob(job);
    setIsModalOpen(true);
    setModalFromJob(true);

    // Prefill application type and job title based on job
    // For sample data, determine type from tags
    let applicationType = 'internship'; // default
    if (job.type) {
      // Real data from API
      applicationType = job.type === 'fulltime' ? 'fulltime' : 'internship';
    } else if (job.tags) {
      // Sample data with tags
      if (job.tags.includes('Full-Time')) {
        applicationType = 'fulltime';
      } else if (job.tags.includes('Internship')) {
        applicationType = 'internship';
      }
    }

    setFormData((prev) => ({
      ...prev,
      applicationType: applicationType,
      jobTitle: job.title
    }));
  };

  // Close modal
  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedJob(null);
    setModalFromJob(false);
    setCurrentStep(1); // Reset step when closing
    setSubmitSuccess(false); // Reset success state
    setSubmitError(""); // Reset error state

    // Reset form to defaults to avoid stale values
    setFormData({
      firstName: "",
      lastName: "",
      phone: "",
      email: "",
      applicationType: "internship",
      jobTitle: "",
      experience: "", // Reset experience field
      resume: null
    });
  };

  // Share a job: use Web Share API when available, otherwise copy URL to clipboard
  const handleShare = async (job) => {
    if (!job) return;
    try {
      const pageUrl = `${window.location.origin}${window.location.pathname}#job-${job.id}`;
      const shareData = {
        title: job.title,
        text: job.description || job.title,
        url: pageUrl,
      };

      if (navigator.share) {
        await navigator.share(shareData);
        // Optionally inform the user
        // No need for alert; native UI is enough on supporting devices
        return;
      }

      // Fallback: try clipboard
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(pageUrl);
        alert('Job link copied to clipboard');
        return;
      }

      // Last resort: open the URL in a new window (user can copy)
      window.open(pageUrl, '_blank');
    } catch (err) {
      console.error('Share failed', err);
      alert('Unable to share right now.');
    }
  };

  return (
    <>

     <Helmet>
       <title>Careers | Philip's Piano Academy</title>
        <link
          rel="canonical"
          href="https://philipspianoacademy.com/home"
        />
      </Helmet>
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <video
            autoPlay
            loop
            muted
            className="w-full h-full opacity-30 object-cover"
          >
            <source src={Bg} type="video/mp4" />
          </video>
        </div>

        <div className="relative z-10 text-center px-4 sm:px-6 max-w-4xl">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
            Careers
          </h1>
          <h2 className="text-3xl md:text-5xl font-medium text-white mb-6">
            At Philip's Piano Academy
          </h2>
          <p className="text-lg md:text-xl text-white mb-8">
            Join a growing community of passionate educators, musicians,
            creatives, and administrators who are committed to making a lasting
            impact through music.
          </p>
        </div>
      </section>

      {/* Roles Section */}
      <section className="mx-auto py-12">
        <div className="container mx-auto px-4">
          {/* Selection Boxes */}
          <div className="flex flex-col w-full">
            {/* Tabs for Mobile */}
            <div className="flex md:hidden justify-center mb-6">
              <button
                onClick={() => setSelectedBox("internship")}
                className={`px-4 py-2 font-semibold rounded-l-lg border transition-all duration-300 ${selectedBox === "internship"
                  ? "bg-white text-black border-white"
                  : "bg-transparent text-white border-gray-400"
                  }`}
              >
                Internships
              </button>
              <button
                onClick={() => setSelectedBox("fulltime")}
                className={`px-4 py-2 font-semibold rounded-r-lg border transition-all duration-300 ${selectedBox === "fulltime"
                  ? "bg-white text-black border-white"
                  : "bg-transparent text-white border-gray-400"
                  }`}
              >
                Full Time Roles
              </button>
            </div>

            {/* Boxes */}
            <div className="flex flex-col md:flex-row items-center md:items-stretch justify-center gap-6 md:gap-12 lg:gap-16">
              {/* Internship Box */}
              {(selectedBox === "internship" || window.innerWidth >= 768) && (
                <div
                  onClick={() => setSelectedBox("internship")}
                  className={`group border-2 rounded-xl flex flex-col items-center sm:items-start shadow-lg 
        p-5 sm:p-6 md:p-8 w-[90%] sm:w-[80%] md:w-5/12 lg:w-1/3 
        transition-all duration-300 hover:shadow-xl relative overflow-hidden cursor-pointer
        ${selectedBox === "internship"
                      ? "bg-white text-black"
                      : "text-white"
                    }`}
                >
                  <h3 className="text-xl sm:text-2xl font-bold mb-3 relative z-10">
                    Internships
                  </h3>
                  <p className="mb-5 sm:mb-6 text-sm sm:text-base text-center sm:text-left relative z-10">
                    For those looking to learn, grow, and gain real-world experience
                  </p>
                  <div className="relative z-10 mt-auto flex items-center justify-start w-full">
                    <MdOutlineArrowOutward className="hidden sm:block text-xl sm:text-2xl bg-white h-8 w-8 sm:h-10 sm:w-10 rounded-full text-gray-800" />
                  </div>
                </div>
              )}

              {/* Full Time Roles Box */}
              {(selectedBox === "fulltime" || window.innerWidth >= 768) && (
                <div
                  onClick={() => setSelectedBox("fulltime")}
                  className={`group border-2 rounded-xl flex flex-col items-center sm:items-start shadow-lg 
        p-5 sm:p-6 md:p-8 w-[90%] sm:w-[80%] md:w-5/12 lg:w-1/3 
        transition-all duration-300 hover:shadow-xl relative overflow-hidden cursor-pointer
        ${selectedBox === "fulltime"
                      ? "bg-white text-black"
                      : "text-white"
                    }`}
                >
                  <h3 className="text-xl sm:text-2xl font-bold mb-3 relative z-10">
                    Full Time Roles
                  </h3>
                  <p className="mb-5 sm:mb-6 text-sm sm:text-base text-center sm:text-left relative z-10">
                    For experienced professionals ready to contribute and lead
                  </p>
                  <div className="relative z-10 mt-auto flex items-center justify-start w-full">
                    <MdOutlineArrowOutward className="hidden sm:block text-xl sm:text-2xl bg-white h-8 w-8 sm:h-10 sm:w-10 rounded-full text-gray-800" />
                  </div>
                </div>
              )}
            </div>
          </div>


          {/* Job Listings */}
          <div className="mt-12 container mx-auto px-4 max-w-7xl">
            <h2 className="text-2xl font-bold text-green-200 mb-6">
              {selectedBox === "internship"
                ? "Available Internships"
                : "Available Full Time Roles"}
            </h2>

            {loading && <p className="text-white">Loading jobs...</p>}
            {error && <p className="text-red-500">Error loading jobs: {error}. Showing sample data.</p>}

            <div className="grid gap-6 sm:grid-row-2 lg:grid-row-3">
              {jobs.map((job) => (
                <div
                  key={job.id}
                  className="border-white border-1 rounded-lg shadow-md p-6 hover:shadow-lg transition flex flex-col relative"
                >
                  {/* Video Background */}
                  <div className="absolute inset-0 w-full h-full rounded-lg overflow-hidden -z-10">
                    <video
                      autoPlay
                      loop
                      muted
                      className="w-full h-full object-cover opacity-10"
                    >
                      <source src={Bg} type="video/mp4" />
                      Your browser does not support the video tag.
                    </video>
                  </div>

                  {/* Logo + Apply */}
                  <div className="flex justify-between items-center mb-4">
                    <img
                      src={LOGO}
                      alt="Logo"
                      className="w-30 h-12 object-contain"
                    />
                    <button
                      onClick={() => openModal(job)}
                      className="max-w-[100%] flex justify-center items-center gap-2 mt-auto bg-green-200 hover:bg-green-300 text-black py-2 px-4 rounded-md"
                    >
                      <span>
                        <FaMusic />
                      </span>
                      Apply Now
                    </button>
                  </div>

                  {/* Title */}
                  <h3 className="text-[25px] text-left font-semibold mb-2 text-white">
                    {job.title}
                  </h3>

                  {/* Meta Info */}
                  <div className="flex gap-5">
                    {selectedBox === "fulltime" && job.experience && (
                      <p className="text-sm text-green-200 mb-1">
                        Experience: {job.experience}
                      </p>
                    )}
                    <p className="text-sm text-green-200 mb-3">
                      Time: {job.time}
                    </p>
                    {job.location && (
                      <p className="text-sm text-green-200 mb-3">
                        Location: {job.location}
                      </p>
                    )}
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {job.tags ? (
                      job.tags.map((tag, i) => (
                        <span
                          key={i}
                          className="bg-white text-black text-xs font-medium px-3 py-1 rounded-[5px] shadow-inner shadow-gray-500"
                        >
                          {tag}
                        </span>
                      ))
                    ) : (
                      <>
                        <span
                          className="bg-white text-black text-xs font-medium px-3 py-1 rounded-[5px] shadow-inner shadow-gray-500"
                        >
                          {selectedBox === "internship" ? "Internship" : "Full-Time"}
                        </span>
                        {job.location && (
                          <span
                            className="bg-white text-black text-xs font-medium px-3 py-1 rounded-[5px] shadow-inner shadow-gray-500"
                          >
                            {job.location}
                          </span>
                        )}
                      </>
                    )}
                    <button
                      onClick={() => handleShare(job)}
                      className="text-white hover:text-green-200 focus:outline-none"
                      aria-label={`Share ${job.title}`}
                    >
                      <FiShare2 size={20} />
                    </button>
                  </div>

                  {/* Description */}
                  <p className="text-white text-sm text-left mb-2">
                    {job.description}
                  </p>

                  {/* More details toggle */}
                  <button
                    onClick={() =>
                      setExpandedJobId(expandedJobId === job.id ? null : job.id)
                    }
                    className="text-green-200 text-sm font-medium hover:underline mb-4 text-left"
                  >
                    {expandedJobId === job.id ? "Show Less" : "More Details"}
                  </button>

                  {/* Expanded section */}
                  {expandedJobId === job.id && (
                    <div className="mt-4 border-t pt-4 border-gray-700">
                      <h4 className="text-lg flex items-center  gap-2 text-left font-semibold text-green-200 mb-2">
                        <span className="text-white">
                          <FaMusic />
                        </span>
                        Key Responsibilities
                      </h4>
                      <ul className="text-left space-y-2 text-white text-sm">
                        {job.responsibilities.map((point, i) => (
                          <li
                            key={i}
                            style={{ "--icon-url": `url(${KEY})` }}
                            className="relative pl-8 before:absolute before:left-0 before:top-1/2 
                              before:-translate-y-1/2 before:w-5 before:h-5 
                              before:bg-[image:var(--icon-url)] before:bg-contain 
                              before:bg-no-repeat before:bg-center"
                          >
                            {point}
                          </li>
                        ))}
                      </ul>
                      
                      {/* What We're Looking For Section */}
                      {job.whatWeLookFor && job.whatWeLookFor.length > 0 && (
                        <div className="mt-6">
                          <h4 className="text-lg flex items-center gap-2 text-left font-semibold text-green-200 mb-2">
                            <span className="text-white">
                              <FaMusic />
                            </span>
                            What We're Looking For
                          </h4>
                          <ul className="text-left space-y-2 text-white text-sm">
                            {job.whatWeLookFor.map((point, i) => (
                              <li
                                key={i}
                                style={{ "--icon-url": `url(${KEY})` }}
                                className="relative pl-8 before:absolute before:left-0 before:top-1/2 
                                  before:-translate-y-1/2 before:w-5 before:h-5 
                                  before:bg-[image:var(--icon-url)] before:bg-contain 
                                  before:bg-no-repeat before:bg-center"
                              >
                                {point}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Application Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 bg-opacity-70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-black/80 backdrop-blur-lg rounded-xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto border border-gray-700">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6 pb-4 border-b border-gray-700">
                <h3 className="text-2xl font-bold text-white">
                  Apply for {selectedJob?.title}
                </h3>
                <button
                  onClick={closeModal}
                  className="text-gray-400 hover:text-white text-2xl p-1 transition-colors"
                >
                  &times;
                </button>
              </div>

              {/* Step Indicator */}
              <div className="flex justify-center mb-6">
                <div className="flex items-center">
                  <div className={`flex items-center justify-center w-8 h-8 rounded-full ${currentStep >= 1 ? 'bg-emerald-600' : 'bg-gray-700'} text-white`}>
                    1
                  </div>
                  <div className={`w-16 h-1 ${currentStep >= 2 ? 'bg-emerald-600' : 'bg-gray-700'}`}></div>
                  <div className={`flex items-center justify-center w-8 h-8 rounded-full ${currentStep >= 2 ? 'bg-emerald-600' : 'bg-gray-700'} text-white`}>
                    2
                  </div>
                </div>
              </div>

              <form onSubmit={handleSubmit}>
                {submitSuccess ? (
                  <div className="text-center py-8">
                    <div className="text-green-500 text-5xl mb-4">✓</div>
                    <h3 className="text-2xl font-bold text-white mb-2">Application Submitted!</h3>
                    <p className="text-gray-300">Thank you for your application. We've sent a confirmation email and will review your application soon.</p>
                    {submitSuccess.adminEmailSent === false && (
                      <p className="text-yellow-300 mt-2">Note: There was an issue sending the admin notification. Our team will manually check for your application.</p>
                    )}
                    {submitSuccess.applicantEmailSent === false && (
                      <p className="text-yellow-300 mt-2">Note: There was an issue sending your confirmation email. Please check your spam folder.</p>
                    )}
                  </div>
                ) : currentStep === 1 ? (
                  // Step 1: Basic Details
                  <div className="space-y-6">
                    <h4 className="text-xl font-semibold text-white mb-4">Step 1: Basic Details</h4>
                    
                    {submitError && (
                      <div className="bg-red-500/10 border border-red-500/30 text-red-500 p-3 rounded-lg">
                        {submitError}
                      </div>
                    )}
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-gray-300 mb-2 font-medium" htmlFor="firstName">
                          First Name *
                        </label>
                        <input
                          type="text"
                          id="firstName"
                          name="firstName"
                          value={formData.firstName}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700/50 focus:border-emerald-500/50 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-emerald-500/50 transition-colors"
                          required
                        />
                      </div>

                      <div>
                        <label className="block text-gray-300 mb-2 font-medium" htmlFor="lastName">
                          Last Name *
                        </label>
                        <input
                          type="text"
                          id="lastName"
                          name="lastName"
                          value={formData.lastName}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700/50 focus:border-emerald-500/50 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-emerald-500/50 transition-colors"
                          required
                        />
                      </div>

                      <div>
                        <label className="block text-gray-300 mb-2 font-medium" htmlFor="phone">
                          Phone Number with Country Code *
                        </label>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700/50 focus:border-emerald-500/50 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-emerald-500/50 transition-colors"
                          placeholder="+91 9876543210"
                          required
                        />
                      </div>

                      <div>
                        <label className="block text-gray-300 mb-2 font-medium" htmlFor="email">
                          Email *
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700/50 focus:border-emerald-500/50 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-emerald-500/50 transition-colors"
                          required
                        />
                      </div>

                      <div className="md:col-span-2">
                        <label className="block text-gray-300 mb-2 font-medium" htmlFor="applicationType">
                          Applying for *
                        </label>
                        <select
                          id="applicationType"
                          name="applicationType"
                          value={formData.applicationType}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700/50 focus:border-emerald-500/50 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-emerald-500/50 transition-colors appearance-none"
                          required
                          disabled={modalFromJob}
                        >
                          <option value="" className="bg-gray-800 text-white">Select application type</option>
                          <option value="internship" className="bg-gray-800 text-white">Internship</option>
                          <option value="fulltime" className="bg-gray-800 text-white">Full Time Role</option>
                        </select>
                      </div>

                      {/* Conditional Experience Field for Full-Time Roles */}
                      {formData.applicationType === "fulltime" && (
                        <div className="md:col-span-2">
                          <label className="block text-gray-300 mb-2 font-medium" htmlFor="experience">
                            Years of Experience *
                          </label>
                          <input
                            type="text"
                            id="experience"
                            name="experience"
                            value={formData.experience}
                            onChange={handleInputChange}
                            className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700/50 focus:border-emerald-500/50 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-emerald-500/50 transition-colors"
                            placeholder="e.g., 3+ years, 5 years"
                            required
                          />
                          <p className="text-sm text-gray-400 mt-1">
                            Please specify your relevant experience for this full-time role
                          </p>
                        </div>
                      )}

                      <div className="md:col-span-2">
                        <label className="block text-gray-300 mb-2 font-medium" htmlFor="jobTitle">
                          Which position are you interested in? *
                        </label>
                        {modalFromJob ? (
                          // When opened from a job, show the job title as a read-only field
                          <input
                            type="text"
                            id="jobTitle"
                            name="jobTitle"
                            value={formData.jobTitle}
                            className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700/50 focus:border-emerald-500/50 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-emerald-500/50 transition-colors"
                            readOnly
                          />
                        ) : (
                          // When not opened from a job, show a dropdown with available positions
                          <select
                            id="jobTitle"
                            name="jobTitle"
                            value={formData.jobTitle}
                            onChange={handleInputChange}
                            className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700/50 focus:border-emerald-500/50 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-emerald-500/50 transition-colors appearance-none"
                            required
                          >
                            <option value="" className="bg-gray-800 text-white">Select a position</option>
                            <optgroup label="Internship Positions">
                              {jobs.filter(job => job.type === "internship" || (job.tags && job.tags.includes("Internship"))).map(job => (
                                <option key={job.id} value={job.title} className="bg-gray-800 text-white">
                                  {job.title}
                                </option>
                              ))}
                            </optgroup>
                            <optgroup label="Full-Time Positions">
                              {jobs.filter(job => job.type === "fulltime" || (job.tags && job.tags.includes("Full-Time"))).map(job => (
                                <option key={job.id} value={job.title} className="bg-gray-800 text-white">
                                  {job.title}
                                </option>
                              ))}
                            </optgroup>
                          </select>
                        )}
                      </div>
                    </div>

                    <div className="flex justify-end gap-4 pt-4 border-t border-gray-700">
                      <button
                        type="button"
                        onClick={closeModal}
                        className="px-6 py-3 border border-gray-600 rounded-lg text-gray-300 hover:bg-gray-700/50 transition-colors"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="px-6 py-3 bg-emerald-600 text-white rounded-lg hover:bg-emerald-500 transition-colors shadow-lg hover:shadow-emerald-500/20"
                      >
                        Next: Upload Resume
                      </button>
                    </div>
                  </div>
                ) : (
                  // Step 2: Resume Upload
                  <div className="space-y-6">
                    <h4 className="text-xl font-semibold text-white mb-4">Step 2: Upload Resume</h4>
                    
                    {submitError && (
                      <div className="bg-red-500/10 border border-red-500/30 text-red-500 p-3 rounded-lg">
                        {submitError}
                      </div>
                    )}
                    
                    <div>
                      <label className="block text-gray-300 mb-2 font-medium" htmlFor="resume">
                        Upload Resume or Portfolio *
                      </label>
                      <div className="relative">
                        <input
                          type="file"
                          id="resume"
                          name="resume"
                          onChange={handleFileChange}
                          className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700/50 focus:border-emerald-500/50 rounded-lg text-white file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-medium file:bg-emerald-600 file:text-white hover:file:bg-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500/50 transition-colors"
                          accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                          required
                        />
                      </div>
                      <p className="text-sm text-gray-400 mt-2">
                        Accepted formats: PDF, DOC, DOCX, JPG, PNG
                      </p>
                    </div>

                    <div className="flex justify-between gap-4 pt-4 border-t border-gray-700">
                      <button
                        type="button"
                        onClick={() => setCurrentStep(1)}
                        className="px-6 py-3 border border-gray-600 rounded-lg text-gray-300 hover:bg-gray-700/50 transition-colors"
                      >
                        Back
                      </button>
                      <div className="flex gap-4">
                        <button
                          type="button"
                          onClick={closeModal}
                          className="px-6 py-3 border border-gray-600 rounded-lg text-gray-300 hover:bg-gray-700/50 transition-colors"
                        >
                          Cancel
                        </button>
                        <button
                          type="submit"
                          disabled={isSubmitting}
                          className="px-6 py-3 bg-emerald-600 text-white rounded-lg hover:bg-emerald-500 transition-colors shadow-lg hover:shadow-emerald-500/20 disabled:opacity-50"
                        >
                          {isSubmitting ? "Submitting..." : "Submit Application"}
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Careers;