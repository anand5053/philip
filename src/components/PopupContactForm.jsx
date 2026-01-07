import React, { useState, useEffect } from "react";

const PopupContactForm = ({ programName, onClose }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "", // Add email field
    phone: "",
    whatsapp: "",
    lessonFor: "",
    experience: "",
    classMode: ""
    // Removed message field
  });

  const [sameAsContact, setSameAsContact] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);
  const baseUrl = import.meta.env.VITE_API_BASE_URL;

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleRadioChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleCheckboxChange = (e) => {
    const checked = e.target.checked;
    setSameAsContact(checked);

    if (checked) {
      setFormData((prev) => ({ ...prev, whatsapp: prev.phone }));
    }
  };

  // Sync WhatsApp when phone changes
  useEffect(() => {
    if (sameAsContact) {
      setFormData((prev) => ({ ...prev, whatsapp: prev.phone }));
    }
  }, [formData.phone, sameAsContact]);

  // Submit form
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validate required fields (removed message from validation)
    if (!formData.name || !formData.email || !formData.phone || !formData.lessonFor || !formData.experience || !formData.classMode) {
      setSubmitStatus({ type: "error", message: "Please fill in all required fields." });
      return;
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setSubmitStatus({ type: "error", message: "Please enter a valid email address." });
      return;
    }

    const phoneRegex = /^[0-9+\-\s()]+$/;
    if (!phoneRegex.test(formData.phone)) {
      setSubmitStatus({ type: "error", message: "Please enter a valid phone number." });
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      const contactData = {
        name: formData.name,
        email: formData.email, // Use actual email
        phone: formData.phone,
        whatsapp: formData.whatsapp,
        lessonFor: formData.lessonFor,
        experience: formData.experience,
        classMode: formData.classMode,
        subject: `Piano Lesson Inquiry for ${programName}`
        // Removed message field
      };

      const response = await fetch(`${baseUrl}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(contactData)
      });

      if (response.ok) {
        const result = await response.json();
        setSubmitStatus({ type: "success", message: "Thank you for your inquiry! We will contact you soon." });

        // Removed message from form reset
        setFormData({ name: "", email: "", phone: "", whatsapp: "", lessonFor: "", experience: "", classMode: "" });
        setSameAsContact(false);

        setTimeout(() => {
          onClose();
        }, 2000);
      } else {
        const error = await response.json();
        setSubmitStatus({ type: "error", message: error.error || "Failed to submit form. Please try again." });
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      setSubmitStatus({ type: "error", message: "Network error. Please check your connection and try again." });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-md" onClick={onClose}></div>

      <div className="relative bg-gradient-to-br from-gray-900 to-black rounded-2xl w-full max-w-md max-h-[90vh] overflow-hidden border border-white/10 backdrop-blur-lg shadow-2xl flex flex-col">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-white hover:text-gray-300 z-10 transition-colors duration-300"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className="p-5 sm:p-6 overflow-y-auto flex-grow">
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Status message */}
            {submitStatus && (
              <div
                className={`p-3 rounded-lg text-sm ${submitStatus.type === "success"
                  ? "bg-green-900/30 text-green-300 border border-green-800/50"
                  : "bg-red-900/30 text-red-300 border border-red-800/50"
                  }`}
              >
                {submitStatus.message}
              </div>
            )}

            <div className="space-y-4">
              {/* Contact Information Section */}
              <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-4">
                <h3 className="text-base font-semibold text-green-400 mb-3">Connect With Our Team</h3>

                <div className="space-y-3">
                  <div className="space-y-3">
                    <div className="relative">
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="Full Name"
                        className="w-full px-3 py-2.5 text-sm bg-white/5 backdrop-blur-sm border border-white/10 rounded-lg focus:outline-none focus:ring-1 focus:ring-green-500 focus:border-transparent text-white placeholder-gray-400 transition-all duration-300"
                        required
                      />
                    </div>
                    <div className="relative">
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="Email Address"
                        className="w-full px-3 py-3 text-sm bg-white/5 backdrop-blur-sm border border-white/10 rounded-lg focus:outline-none focus:ring-1 focus:ring-green-500 focus:border-transparent text-white placeholder-gray-400 transition-all duration-300"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center">
                      <input
                        type="checkbox"
                        id="sameAsContact"
                        checked={sameAsContact}
                        onChange={handleCheckboxChange}
                        className="h-3.5 w-3.5 text-green-500 rounded focus:ring-green-500"
                      />
                      <label htmlFor="sameAsContact" className="ml-2 text-xs text-gray-300">
                        WhatsApp same as contact
                      </label>
                    </div>


                    <div className="flex items-center justify-around space-x-1">
                      <div className="relative">
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          placeholder="Contact Number"
                          className="w-full px-3 py-2.5 text-sm bg-white/5 backdrop-blur-sm border border-white/10 rounded-lg focus:outline-none focus:ring-1 focus:ring-green-500 focus:border-transparent text-white placeholder-gray-400 transition-all duration-300"
                          required
                        />
                      </div>
                      {!sameAsContact && (
                        <div className="relative">
                          <input
                            type="tel"
                            name="whatsapp"
                            value={formData.whatsapp}
                            onChange={handleInputChange}
                            placeholder="WhatsApp Number"
                            className="w-full px-3 py-2.5 text-sm bg-white/5 backdrop-blur-sm border border-white/10 rounded-lg focus:outline-none focus:ring-1 focus:ring-green-500 focus:border-transparent text-white placeholder-gray-400 transition-all duration-300"
                          />
                        </div>
                      )}
                    </div>


                  </div>
                </div>
              </div>

              {/* Course Details Section */}
              <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-4">
                <h3 className="text-base font-semibold text-green-400 mb-3">Course Details</h3>

                <div className="space-y-2">
                  <div>
                    <label className="block text-gray-300 text-xs font-medium mb-2">
                      Who is this for?
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {[
                        { value: "myself", label: "Myself" },

                        { value: "My child / children", label: "My child / children" },

                        { value: "child", label: "My Child/Children" },

                        { value: "others", label: "Others" }
                      ].map((option) => (
                        <label
                          key={option.value}
                          className={`flex items-center justify-center p-2 rounded-md border text-[12px] cursor-pointer transition-all duration-300 ${formData.lessonFor === option.value
                            ? "border-green-400 bg-green-400/10 text-green-300"
                            : "border-white/20"
                            }`}
                        >
                          <input
                            type="radio"
                            name="lessonFor"
                            value={option.value}
                            checked={formData.lessonFor === option.value}
                            onChange={handleRadioChange}
                            className="hidden"
                          />
                          <span className="text-center">{option.label}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-gray-300 text-xs font-medium mb-2">
                      Experience Level
                    </label>
                    <div className="relative">
                      <select
                        name="experience"
                        value={formData.experience}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2.5 text-sm bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg focus:outline-none focus:ring-1 focus:ring-green-500 focus:border-transparent text-white placeholder-gray-400 appearance-none"
                        required
                      >
                        <option value="" disabled hidden>Select Level</option>
                        <option value="beginner" className="bg-gray-900 text-white">Beginner</option>
                        <option value="intermediate" className="bg-gray-900 text-white">Intermediate</option>
                        <option value="advanced" className="bg-gray-900 text-white">Advanced</option>
                      </select>
                      <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
                        <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                        </svg>
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-gray-300 text-xs font-medium mb-2">
                      Preferred Class Mode
                    </label>
                    <div className="relative">
                      <select
                        name="classMode"
                        value={formData.classMode}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2.5 text-sm bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg focus:outline-none focus:ring-1 focus:ring-green-500 focus:border-transparent text-white placeholder-gray-400 appearance-none"
                        required
                      >
                        <option value="" disabled hidden>Select Mode</option>
                        <option value="online" className="bg-gray-900 text-white">Online</option>
                        <option value="offline" className="bg-gray-900 text-white">Offline</option>

                        <option value="Hybrid" className="bg-gray-900 text-white">Hybrid</option>

                        <option value="hybrid" className="bg-gray-900 text-white">Hybrid</option>

                      </select>
                      <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
                        <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                        </svg>
                      </div>
                    </div>
                  </div>

                  {/* Removed Message Textarea */}
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className={`w-full py-3 px-4 rounded-lg font-medium text-white transition-colors duration-300 ${isSubmitting
                  ? "bg-emerald-700 cursor-not-allowed"
                  : "bg-emerald-600 hover:bg-emerald-500"
                  }`}
              >
                {isSubmitting ? (
                  <span className="flex items-center justify-center">
                    <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Submitting...
                  </span>
                ) : (
                  "Submit"
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default PopupContactForm;