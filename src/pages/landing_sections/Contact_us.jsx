import React, { useState, useEffect } from "react";
import { MapPin } from "lucide-react";
import Map from "@/assets/images/map/map.png";
import ConnectionTest from "@/components/ConnectionTest";
import { useNavigate } from "react-router-dom";

const Contact_us = () => {

  const navigate = useNavigate();
  // Form state
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    whatsapp: "",
    lessonFor: "",
    experience: "",
    classMode: "",
    notes: ""
  });

  // Checkbox state
  const [sameAsContact, setSameAsContact] = useState(false);

  // Form submission state
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // null, 'success', 'error'
  const baseUrl = import.meta.env.VITE_API_BASE_URL;

  // Approximate positions for Koramangala, Whitefield, Haralur on your map image
  // Adjusted coordinates for better alignment
  const locations = [
    {
      id: 1,
      name: "Koramangala",
      address: "Koramangala, Bengaluru",
      x: "44%", // Fine-tuned position
      y: "63%", // Fine-tuned position
      mapLink: "https://www.google.com/maps?q=Koramangala+Bengaluru",
    },
    {
      id: 2,
      name: "Whitefield",
      address: "Coming soon",
      x: "82%", // Fine-tuned position
      y: "46%", // Fine-tuned position
      mapLink: "#",
      alwaysShowTooltip: true, // Flag to always show tooltip
    },
    {
      id: 3,
      name: "Haralur",
      address: "Haralur, Bengaluru",
      x: "60%", // Fine-tuned position
      y: "78%", // Fine-tuned position
      mapLink: "#",
    },
  ];

  const [activeLocation, setActiveLocation] = useState(null);

  // Function to handle input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Function to handle radio button changes
  const handleRadioChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Function to handle checkbox change
  const handleCheckboxChange = (e) => {
    const checked = e.target.checked;
    setSameAsContact(checked);

    // If checkbox is checked, sync WhatsApp with phone number
    if (checked) {
      setFormData(prev => ({
        ...prev,
        whatsapp: prev.phone
      }));
    }
  };

  // Effect to sync WhatsApp number when phone number changes and checkbox is checked
  useEffect(() => {
    if (sameAsContact) {
      setFormData(prev => ({
        ...prev,
        whatsapp: prev.phone
      }));
    }
  }, [formData.phone, sameAsContact]);

  // Function to handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Basic validation
    if (!formData.name || !formData.email || !formData.phone || !formData.lessonFor || !formData.experience || !formData.classMode) {
      setSubmitStatus({ type: 'error', message: 'Please fill in all required fields.' });
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setSubmitStatus({ type: 'error', message: 'Please enter a valid email address.' });
      return;
    }

    // Phone number validation (basic)
    const phoneRegex = /^[0-9+\-\s()]+$/;
    if (!phoneRegex.test(formData.phone)) {
      setSubmitStatus({ type: 'error', message: 'Please enter a valid phone number.' });
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      // Prepare data for backend API
      const contactData = {
        name: formData.name,
        email: formData.email, // Use actual email
        phone: formData.phone,
        whatsapp: formData.whatsapp,
        lessonFor: formData.lessonFor,
        experience: formData.experience,
        classMode: formData.classMode,
        notes: formData.notes,
        subject: `Piano Lesson Inquiry for General Inquiry`
      };

      // Send data to backend API
      const response = await fetch(`${baseUrl}/api/contact`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(contactData),
      });

      if (response.ok) {
        const result = await response.json();
        setSubmitStatus({ type: 'success', message: 'Thank you for your inquiry! We will contact you soon.' });

        // Reset form
        setFormData({
          name: "",
          email: "", // Reset email field
          phone: "",
          whatsapp: "",
          lessonFor: "",
          experience: "",
          classMode: "",
          notes: ""
        });

          navigate("/thank-you"); // ✅ redirect to thank you page
        setSameAsContact(false);

      } else {
        const error = await response.json();
        setSubmitStatus({ type: 'error', message: error.error || 'Failed to submit form. Please try again.' });
    
    
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      setSubmitStatus({ type: 'error', message: 'Network error. Please check your connection and try again.' });
   
    
    } finally {
      setIsSubmitting(false);
      
    }
  };

  // Function to handle click/tap on mobile
  const handleLocationClick = (locationId) => {
    setActiveLocation(activeLocation === locationId ? null : locationId);
  };

  return (
    <div className="container mx-auto px-4 py-8 min-h-screen">
      {/* Connection Test Component (for development only) */}
      {/* <div className="mb-6">
        <ConnectionTest />
      </div> */}

      <div className="flex flex-col gap-8">
        {/* Heading */}
        <div className="flex flex-col items-center justify-center gap-4">
          <h2 className="text-green-200 font-medium text-5xl">Contact Us</h2>
          <p className="text-gray-500 sm:text-sm max-w-[80%] md:max-w-[80%] text-center">
            Your musical journey begins with a simple message. Reach out to us
            with any queries or thoughts — we’d love to hear from you.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          {/* Left: Form */}
          <div className="flex flex-col items-center justify-start w-full">
            <form onSubmit={handleSubmit} className="space-y-6 w-full max-w-[600px] px-4 md:px-6">
              {/* Status message */}
              {submitStatus && (
                <div className={`p-3 rounded-lg text-sm ${submitStatus.type === 'success'
                  ? 'bg-green-100 text-green-800 border border-green-200'
                  : 'bg-red-100 text-red-800 border border-red-200'
                  }`}>
                  {submitStatus.message}
                </div>
              )}

              <div className="space-y-4">
                <div className="space-y-2 flex flex-row justify-center items-start gap-3">
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Full Name"
                    className="w-full px-4 py-3 border border-green-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />

                  {/* Email Input */}
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="Email Address"
                    className="w-full px-4 py-3 border border-green-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>

                {/* Checkbox for same number */}
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="sameAsContact"
                    checked={sameAsContact}
                    onChange={handleCheckboxChange}
                    className="h-4 w-4 text-green-500 rounded focus:ring-green-500"
                  />
                  <label htmlFor="sameAsContact" className="ml-2 text-sm text-gray-300">
                    My WhatsApp number is the same as my contact number
                  </label>
                </div>


                <div className="space-y-2 flex flex-row justify-center items-start gap-3">
                  {/* Phone Input */}
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="Contact Number"
                    className="w-full px-4 py-3 border border-green-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />

                  {/* WhatsApp Input - shown only when checkbox is unchecked */}
                  {!sameAsContact && (
                    <input
                      type="tel"
                      name="whatsapp"
                      value={formData.whatsapp}
                      onChange={handleInputChange}
                      placeholder="WhatsApp Number"
                      className="w-full px-4 py-3 border border-green-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  )}
                </div>


                {/* Radio Buttons */}
                <div className="space-y-2 flex flex-col justify-center items-start gap-3 mt-5 mb-7">
                  <label className="block text-gray-300 font-medium">
                    Whom are you seeking piano lessons for?
                  </label>
                  <div className="flex flex-col sm:flex-row justify-start items-start sm:items-center gap-4 sm:space-x-4 w-full">
                    <label className="flex items-center">
                      <input
                        type="radio"
                        name="lessonFor"
                        value="myself"
                        checked={formData.lessonFor === 'myself'}
                        onChange={handleRadioChange}
                        className="h-4 w-4 accent-green-200"
                      />
                      <span className="ml-2 text-white/70">Myself</span>
                    </label>
                    <label className="flex items-center">
                      <input
                        type="radio"
                        name="lessonFor"
                        value="child"
                        checked={formData.lessonFor === 'child'}
                        onChange={handleRadioChange}
                        className="h-4 w-4 accent-green-200"
                      />
                      <span className="ml-2 text-white/70">
                        My Child/Children
                      </span>
                    </label>
                    <label className="flex items-center">
                      <input
                        type="radio"
                        name="lessonFor"
                        value="others"
                        checked={formData.lessonFor === 'others'}
                        onChange={handleRadioChange}
                        className="h-4 w-4 accent-green-200"
                      />
                      <span className="ml-2 text-white/70">
                        Others
                      </span>
                    </label>
                  </div>
                </div>

                {/* Experience Level Dropdown */}
                <div className="space-y-2 flex flex-col justify-center items-start gap-3 ">
                  <label className="block text-gray-300 font-medium">
                    What is your current piano experience level?
                  </label>

                  {/* Wrap select + arrow inside relative container */}
                  <div className="relative w-full">
                    <select
                      name="experience"
                      value={formData.experience}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-green-100 rounded-lg focus:outline-none focus:ring-1 focus:ring-green-300 focus:border-transparent bg-black text-white appearance-none"
                      required
                    >
                      <option value="">Select Experience Level</option>
                      <option value="beginner">Beginner</option>
                      <option value="intermediate">Intermediate</option>
                      <option value="advanced">Advanced</option>
                    </select>
                    <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
                      <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Class Mode Dropdown */}
                <div className="space-y-2 flex flex-col justify-center items-start gap-3">
                  <label className="block text-gray-300 font-medium">
                    Preferred Class Mode
                  </label>
                  <div className="relative w-full">
                    <select
                      name="classMode"
                      value={formData.classMode}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-green-100 rounded-lg focus:outline-none focus:ring-1 focus:ring-green-300 focus:border-transparent bg-black text-white appearance-none"
                      required
                    >
                      <option value="">Select Class Mode</option>
                      <option value="online">Online</option>
                      <option value="offline">Offline</option>
                      <option value="highbird">Highbird</option>
                    </select>
                    <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
                      <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Notes Textarea */}
                <div className="space-y-2 flex flex-col justify-center items-start gap-3">
                  <label className="block text-gray-300 font-medium">
                    Additional Notes (Optional)
                  </label>
                  <textarea
                    name="notes"
                    value={formData.notes}
                    onChange={handleInputChange}
                    placeholder="Any additional information you'd like to share..."
                    className="w-full px-4 py-3 border border-green-100 rounded-lg focus:outline-none focus:ring-1 focus:ring-green-300 focus:border-transparent bg-black text-white"
                    rows="4"
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-full py-3 px-4 rounded-lg font-medium text-black transition-colors duration-300 ${isSubmitting
                    ? 'bg-green-400 cursor-not-allowed'
                    : 'bg-green-300 hover:bg-green-300'
                    }`}
                >
                  {isSubmitting ? 'Submitting...' : 'Submit'}
                </button>
              </div>
            </form>
          </div>

          {/* Right: Map */}
          <div className="flex flex-col items-center justify-start w-full">
            <div className="relative w-full h-[400px] md:h-[500px] lg:h-[600px] rounded-[20px] overflow-hidden shadow-lg">

              {/* Background Map */}
              <img src={Map} alt="Map" className="w-full h-full object-fill object-center" />

              {/* Pins */}
              {locations.map((loc, index) => (
                <div
                  key={loc.id}
                  className="absolute group"
                  style={{
                    top: loc.y,
                    left: loc.x,
                    transform: "translate(-50%, -100%)",
                    animationDelay: `${index * 0.2}s`,
                  }}
                >
                  {/* CLICKABLE PIN AREA */}
                  <div
                    className="relative cursor-pointer"
                    onClick={() => window.open(loc.mapLink, "_blank")}
                  >
                    {/* Pulsing Rings */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-red-500/30 animate-ping"></div>
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-red-500/20 animate-ping animation-delay-75"></div>
        
                    {/* Main Pin */}
                    <div className="relative transform transition-all duration-300 hover:scale-110 animate-bounce-gentle animate-entrance-drop">
                      <MapPin
                        size={36}
                        className="text-red-600 drop-shadow-lg filter transition-all duration-300 hover:brightness-110 hover:drop-shadow-xl"
                      />
          
                      {/* Glow */}
                      <div className="absolute inset-0 animate-pulse">
                        <MapPin size={36} className="text-red-400/40 blur-sm" />
                      </div>
                    </div>
        
                    {/* Floating Yellow Dot */}
                    <div className="absolute -top-1 -right-1 w-3 h-3 bg-yellow-400 rounded-full animate-pulse border-2 border-white shadow-md"></div>
                  </div>
        
                  {/* Tooltip */}
                  <div className={`
                    absolute bottom-full left-1/2 transform -translate-x-1/2 -translate-y-2
                    mb-2 px-3 py-2 rounded-lg 
                    bg-white/95 backdrop-blur-sm text-black/80 text-sm shadow-xl border border-gray-200/50
                    max-w-[200px] w-max
                    whitespace-normal break-words text-center leading-snug
                    ${loc.alwaysShowTooltip ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'} 
                    transition-opacity duration-300
                    pointer-events-none
                    z-10
                    transition-all delay-75
                  `}>
                    <h1 className="font-medium text-base text-[15px] mb-1 text-gray-800">
                      {loc.name}
                    </h1>
                    <p className="text-[10px] sm:text-sm text-gray-600">
                      {loc.address}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact_us;