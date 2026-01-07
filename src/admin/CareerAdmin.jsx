import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Plus, Edit, Trash2, Search, Briefcase } from 'lucide-react';

// Configure axios defaults with JWT admin authentication
axios.defaults.headers.common['Authorization'] = `Bearer ${localStorage.getItem('adminToken')}`;

// New admin panel inspired by frontend Careers.jsx. Shows internships / full-time
// roles, allows create/edit/delete and handles responsibilities as comma-separated values.

const CareerAdmin = () => {
  const [selectedBox, setSelectedBox] = useState('internship');
  const [careers, setCareers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editingCareer, setEditingCareer] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  // New state for responsibilities input
  const [newResponsibility, setNewResponsibility] = useState('');
  const [responsibilityList, setResponsibilityList] = useState([]);
  const [newWhatWeLookFor, setNewWhatWeLookFor] = useState('');
  const [whatWeLookForList, setWhatWeLookForList] = useState([]);

  const baseUrl = import.meta.env.VITE_API_BASE_URL;

  const [formData, setFormData] = useState({
    title: '',
    type: 'internship',
    experience: '',
    time: '',
    location: '',
    description: '',
    responsibilities: '',
    whatWeLookFor: '', // Add new field for what we're looking for
    isActive: true
  });

  // Fetch careers by type
  useEffect(() => {
    const fetchCareers = async () => {
      try {
        setLoading(true);
        const res = await fetch(`${baseUrl}/api/careers?type=${selectedBox}`);
        if (!res.ok) throw new Error(`HTTP error ${res.status}`);
        const data = await res.json();
        const processed = (Array.isArray(data) ? data : data?.careers || []).map((c) => ({
          ...c,
          responsibilities: typeof c.responsibilities === 'string'
            ? c.responsibilities.split(',').map(s => s.trim()).filter(Boolean)
            : c.responsibilities || [],
          whatWeLookFor: typeof c.whatWeLookFor === 'string'
            ? c.whatWeLookFor.split(',').map(s => s.trim()).filter(Boolean)
            : Array.isArray(c.whatWeLookFor)
              ? c.whatWeLookFor
              : []
        }));
        setCareers(processed);
      } catch (err) {
        setError(err.message);
        setCareers([]);
      } finally {
        setLoading(false);
      }
    };

    fetchCareers();
  }, [selectedBox]);
  // Handlers
  const openModalForNew = () => {
    setEditingCareer(null);
    setFormData({
      title: '', type: selectedBox, experience: '', time: '', location: '', description: '', responsibilities: '', whatWeLookFor: '', isActive: true
    });
    // Reset the lists for new entry
    setResponsibilityList([]);
    setWhatWeLookForList([]);
    setNewResponsibility('');
    setNewWhatWeLookFor('');
    setIsModalOpen(true);
  };

  const openModalForEdit = (career) => {
    setEditingCareer(career);
    
    // Convert responsibilities to array for editing
    const responsibilitiesArray = Array.isArray(career.responsibilities)
      ? career.responsibilities
      : typeof career.responsibilities === 'string'
        ? career.responsibilities.split('\n').filter(Boolean)
        : [];
        
    // Convert whatWeLookFor to array for editing
    const whatWeLookForArray = Array.isArray(career.whatWeLookFor)
      ? career.whatWeLookFor
      : typeof career.whatWeLookFor === 'string'
        ? career.whatWeLookFor.split('\n').filter(Boolean)
        : [];

    setFormData({
      title: career.title || '',
      type: career.type || selectedBox,
      experience: career.experience || '',
      time: career.time || '',
      location: career.location || '',
      description: career.description || '',
      responsibilities: responsibilitiesArray.join('\n'),
      whatWeLookFor: whatWeLookForArray.join('\n'),
      isActive: career.isActive ?? true
    });
    
    // Set the lists for the new UI
    setResponsibilityList(responsibilitiesArray);
    setWhatWeLookForList(whatWeLookForArray);
    
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingCareer(null);
    // Reset responsibility lists when closing modal
    setResponsibilityList([]);
    setWhatWeLookForList([]);
    setNewResponsibility('');
    setNewWhatWeLookFor('');
  };

  // Handler functions for responsibilities
  const handleAddResponsibility = () => {
    if (newResponsibility.trim()) {
      setResponsibilityList(prev => [...prev, newResponsibility.trim()]);
      setNewResponsibility('');
    }
  };

  const handleRemoveResponsibility = (index) => {
    setResponsibilityList(prev => prev.filter((_, i) => i !== index));
  };

  // Handler functions for what we look for
  const handleAddWhatWeLookFor = () => {
    if (newWhatWeLookFor.trim()) {
      setWhatWeLookForList(prev => [...prev, newWhatWeLookFor.trim()]);
      setNewWhatWeLookFor('');
    }
  };

  const handleRemoveWhatWeLookFor = (index) => {
    setWhatWeLookForList(prev => prev.filter((_, i) => i !== index));
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (name === 'responsibilities' || name === 'whatWeLookFor') {
      // Keep the raw input value and only split into array when submitting
      setFormData(prev => ({
        ...prev,
        [name]: value // Store as string while editing
      }));
      return;
    }
    setFormData(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // Use the responsibility lists instead of parsing textarea
      const responsibilitiesString = responsibilityList.join('\n');
      const whatWeLookForString = whatWeLookForList.join('\n');

      // Create payload with the new format
      const payload = {
        ...formData,
        responsibilities: responsibilitiesString,
        what_we_look_for: whatWeLookForString
      };

      let response;
      if (editingCareer) {
        response = await axios.put(`${baseUrl}/api/careers/${editingCareer.id}`, payload);
      } else {
        response = await axios.post(`${baseUrl}/api/careers`, payload);
      }

      // Close modal and reset
      setIsModalOpen(false);
      setEditingCareer(null);

      // Refetch updated data & convert strings to arrays for UI display
      const res = await fetch(`${baseUrl}/api/careers?type=${selectedBox}`);
      if (!res.ok) throw new Error(`HTTP error ${res.status}`);
      const data = await res.json();

      const processed = (Array.isArray(data) ? data : data?.careers || []).map((c) => ({
        ...c,
        responsibilities: typeof c.responsibilities === 'string'
          ? c.responsibilities.split('\n').map(s => s.trim()).filter(Boolean)
          : c.responsibilities || [],
        whatWeLookFor: typeof c.what_we_look_for === 'string'
          ? c.what_we_look_for.split('\n').map(s => s.trim()).filter(Boolean)
          : Array.isArray(c.what_we_look_for) ? c.what_we_look_for : []
      }));

      setCareers(processed);

    } catch (err) {
      setError(err.message || String(err));
    }
  };


  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this career?')) return;
    try {
      await axios.delete(`${baseUrl}/api/careers/${id}`);
      setCareers(prev => prev.filter(c => c.id !== id));
    } catch (err) {
      setError(err.message || String(err));
    }
  };

  if (loading) return (
    <div className="flex justify-center items-center h-64">
      <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-b-4 border-emerald-500"></div>
    </div>
  );

  if (error) return (
    <div className="bg-red-500/10 border border-red-500/30 text-red-500 p-4 rounded-lg">Error: {error}</div>
  );

  return (
    <div className="space-y-8 max-w-7xl mx-auto px-4">
      <div className="flex flex-col md:flex-row items-stretch justify-center gap-8 md:gap-12">
        <div
          onClick={() => setSelectedBox('internship')}
          className={`group rounded-2xl flex flex-col items-center sm:items-start p-8 w-full md:w-1/2 transition-all duration-300 cursor-pointer relative overflow-hidden
            ${selectedBox === 'internship'
              ? 'bg-gradient-to-br from-emerald-600 to-emerald-700 text-white shadow-xl shadow-emerald-500/20'
              : 'bg-gray-800/60 text-gray-100 hover:bg-gray-800/80'}`}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-black/5 to-black/30 z-0"></div>
          <Briefcase className="w-10 h-10 mb-4 relative z-10 text-emerald-300" />
          <h3 className="text-2xl font-bold mb-4 relative z-10">Internships</h3>
          <p className="mb-6 relative text-center sm:text-left z-10 text-gray-100/90">For those looking to learn, grow, and gain real-world experience</p>
          <div className="relative z-10 mt-auto flex items-center justify-start w-full">
            <button
              onClick={(e) => { e.stopPropagation(); openModalForNew(); }}
              className="flex items-center gap-2 bg-white/10 backdrop-blur-sm text-white py-2.5 px-5 rounded-lg hover:bg-white/20 transition-colors"
            >
              <Plus className="w-4 h-4" />
              Add Internship
            </button>
          </div>
        </div>

        <div
          onClick={() => setSelectedBox('fulltime')}
          className={`group rounded-2xl flex flex-col items-center sm:items-start p-8 w-full md:w-1/2 transition-all duration-300 cursor-pointer relative overflow-hidden
            ${selectedBox === 'fulltime'
              ? 'bg-gradient-to-br from-emerald-600 to-emerald-700 text-white shadow-xl shadow-emerald-500/20'
              : 'bg-gray-800/60 text-gray-100 hover:bg-gray-800/80'}`}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-black/5 to-black/30 z-0"></div>
          <Briefcase className="w-10 h-10 mb-4 relative z-10 text-emerald-300" />
          <h3 className="text-2xl font-bold mb-4 relative z-10">Full Time Roles</h3>
          <p className="mb-6 relative text-center sm:text-left z-10 text-gray-100/90">For experienced professionals ready to contribute and lead</p>
          <div className="relative z-10 mt-auto flex items-center justify-start w-full">
            <button
              onClick={(e) => { e.stopPropagation(); openModalForNew(); }}
              className="flex items-center gap-2 bg-white/10 backdrop-blur-sm text-white py-2.5 px-5 rounded-lg hover:bg-white/20 transition-colors"
            >
              <Plus className="w-4 h-4" />
              Add Position
            </button>
          </div>
        </div>
      </div>

      <div className="bg-gray-800/60 backdrop-blur-sm rounded-2xl p-8 border border-gray-700/50">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-white flex items-center gap-3">
            <Briefcase className="w-6 h-6 text-emerald-400" />
            {selectedBox === 'internship' ? 'Available Internships' : 'Open Positions'}
          </h2>
          <div className="px-4 py-2 bg-gray-700/50 rounded-lg text-emerald-300 text-sm font-medium">
            {careers.length} {careers.length === 1 ? 'Position' : 'Positions'}
          </div>
        </div>

        <div className="grid gap-6">
          {careers.map(job => (
            <div key={job.id} className="group bg-gray-900/50 hover:bg-gray-900/70 border border-gray-700/50 rounded-xl p-6 transition-all duration-300 flex flex-col relative">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="font-semibold text-xl text-white mb-2">{job.title}</h3>
                  <div className="flex flex-wrap gap-4 text-sm">
                    {job.experience && (
                      <span className="text-emerald-300/90 flex items-center gap-1">
                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-400"></div>
                        {job.experience}
                      </span>
                    )}
                    {job.time && (
                      <span className="text-emerald-300/90 flex items-center gap-1">
                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-400"></div>
                        {job.time}
                      </span>
                    )}
                    {job.location && (
                      <span className="text-emerald-300/90 flex items-center gap-1">
                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-400"></div>
                        {job.location}
                      </span>
                    )}
                  </div>
                </div>
                <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={() => openModalForEdit(job)}
                    className="p-2 hover:bg-gray-700/50 rounded-lg text-emerald-400 transition-colors"
                    title="Edit"
                  >
                    <Edit className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => handleDelete(job.id)}
                    className="p-2 hover:bg-red-500/10 rounded-lg text-red-400 transition-colors"
                    title="Delete"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {job.tags && job.tags.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-4">
                  {job.tags.map((t, i) => (
                    <span key={i} className="bg-emerald-500/10 text-emerald-300 text-xs font-medium px-3 py-1 rounded-full">
                      {t}
                    </span>
                  ))}
                </div>
              )}

              <p className="text-gray-300/90 text-sm mb-4">{job.description}</p>

              {job.responsibilities && job.responsibilities.length > 0 && (
                <div className="mt-4 pt-4 border-t border-gray-700/50">
                  <h4 className="text-lg font-medium text-emerald-300 mb-3">Key Responsibilities</h4>
                  <ul className="grid gap-2 text-gray-300/90 text-sm">
                    {job.responsibilities.map((point, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-2"></div>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* What We're Looking For Section */}
              {job.whatWeLookFor && job.whatWeLookFor.length > 0 && (
                <div className="mt-4 pt-4 border-t border-gray-700/50">
                  <h4 className="text-lg font-medium text-emerald-300 mb-3">What We're Looking For</h4>
                  <ul className="grid gap-2 text-gray-300/90 text-sm">
                    {job.whatWeLookFor.map((point, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-2"></div>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-gray-900/95 backdrop-blur-lg rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto border border-gray-700/50">
            <div className="p-8">
              <div className="flex justify-between items-center mb-8">
                <div>
                  <h3 className="text-2xl font-bold text-white mb-2">
                    {editingCareer ? `Edit ${editingCareer.title}` : 'Add New Position'}
                  </h3>
                  <p className="text-emerald-400/90 text-sm">
                    {editingCareer ? 'Update the position details below' : 'Fill in the position details below'}
                  </p>
                </div>
                <button
                  onClick={closeModal}
                  className="text-gray-400 hover:text-white p-2 rounded-lg hover:bg-gray-700/50 transition-colors"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-6">
                    <div>
                      <label className="block text-emerald-300 mb-2 text-sm font-medium">Title *</label>
                      <input
                        name="title"
                        value={formData.title}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700/50 focus:border-emerald-500/50 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-emerald-500/50 transition-colors"
                        placeholder="e.g. Piano Teacher"
                      />
                    </div>

                    <div>
                      <label className="block text-emerald-300 mb-2 text-sm font-medium">Type *</label>
                      <select
                        name="type"
                        value={formData.type}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700/50 focus:border-emerald-500/50 rounded-lg text-white focus:outline-none focus:ring-1 focus:ring-emerald-500/50 transition-colors"
                      >
                        <option value="internship">Internship</option>
                        <option value="fulltime">Full Time</option>
                      </select>
                    </div>

                    {/* Conditionally show experience field only for full-time roles */}
                    {formData.type === 'fulltime' && (
                      <div>
                        <label className="block text-emerald-300 mb-2 text-sm font-medium">Experience</label>
                        <input
                          name="experience"
                          value={formData.experience}
                          onChange={handleChange}
                          className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700/50 focus:border-emerald-500/50 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-emerald-500/50 transition-colors"
                          placeholder="e.g. 2+ years"
                        />
                      </div>
                    )}
                  </div>

                  <div className="space-y-6">
                    <div>
                      <label className="block text-emerald-300 mb-2 text-sm font-medium">Time</label>
                      <input
                        name="time"
                        value={formData.time}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700/50 focus:border-emerald-500/50 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-emerald-500/50 transition-colors"
                        placeholder="e.g. Full Time"
                      />
                    </div>

                    <div>
                      <label className="block text-emerald-300 mb-2 text-sm font-medium">Location</label>
                      <input
                        name="location"
                        value={formData.location}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700/50 focus:border-emerald-500/50 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-emerald-500/50 transition-colors"
                        placeholder="e.g. Singapore"
                      />
                    </div>

                    <div>
                      <label className="flex items-center cursor-pointer gap-3">
                        <input type="checkbox" name="isActive" checked={formData.isActive} onChange={handleChange} className="sr-only" />
                        <div className={`w-11 h-6 rounded-full transition-colors ${formData.isActive ? 'bg-emerald-500' : 'bg-gray-700'} relative`}>
                          <div className={`w-4 h-4 bg-white rounded-full absolute top-1 transition-transform ${formData.isActive ? 'transform translate-x-6' : 'translate-x-1'}`}></div>
                        </div>
                        <span className="text-emerald-300 text-sm font-medium">Active Position</span>
                      </label>
                      <p className="mt-1 text-gray-400 text-xs">Toggle to show/hide this position on the careers page</p>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-emerald-300 mb-2 text-sm font-medium">Description *</label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    rows="4"
                    required
                    className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700/50 focus:border-emerald-500/50 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-emerald-500/50 transition-colors resize-none"
                    placeholder="Enter a detailed description of the position..."
                  ></textarea>
                </div>

                <div>
                  <label className="block text-emerald-300 mb-2 text-sm font-medium">
                    Key Responsibilities
                  </label>
                  
                  {/* Input with Add Button */}
                  <div className="flex gap-2 mb-2">
                    <input
                      type="text"
                      value={newResponsibility}
                      onChange={(e) => setNewResponsibility(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && handleAddResponsibility()}
                      placeholder="Enter a responsibility and click +"
                      className="flex-1 px-4 py-3 bg-gray-800/50 border border-gray-700/50 focus:border-emerald-500/50 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-emerald-500/50 transition-colors"
                    />
                    <button
                      type="button"
                      onClick={handleAddResponsibility}
                      className="px-4 py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg transition-colors flex items-center justify-center"
                    >
                      <Plus className="w-5 h-5" />
                    </button>
                  </div>
                  
                  {/* Preview of Added Responsibilities */}
                  {responsibilityList.length > 0 && (
                    <div className="mt-3 p-3 bg-gray-800/30 rounded-lg border border-gray-700/50">
                      <h4 className="text-emerald-300 text-sm font-medium mb-2">Added Responsibilities:</h4>
                      <ul className="space-y-2">
                        {responsibilityList.map((item, index) => (
                          <li key={index} className="flex items-start gap-2 text-gray-300 text-sm">
                            <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-2 flex-shrink-0"></div>
                            <span className="flex-1">{item}</span>
                            <button
                              type="button"
                              onClick={() => handleRemoveResponsibility(index)}
                              className="text-red-400 hover:text-red-300 p-1"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  
                  <p className="mt-1 text-gray-400 text-xs">
                    Add each responsibility individually using the + button or press Enter
                  </p>
                </div>

                {/* What We're Looking For Field */}
                <div>
                  <label className="block text-emerald-300 mb-2 text-sm font-medium">
                    What We're Looking For
                  </label>
                  
                  {/* Input with Add Button */}
                  <div className="flex gap-2 mb-2">
                    <input
                      type="text"
                      value={newWhatWeLookFor}
                      onChange={(e) => setNewWhatWeLookFor(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && handleAddWhatWeLookFor()}
                      placeholder="Enter a requirement and click +"
                      className="flex-1 px-4 py-3 bg-gray-800/50 border border-gray-700/50 focus:border-emerald-500/50 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-emerald-500/50 transition-colors"
                    />
                    <button
                      type="button"
                      onClick={handleAddWhatWeLookFor}
                      className="px-4 py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg transition-colors flex items-center justify-center"
                    >
                      <Plus className="w-5 h-5" />
                    </button>
                  </div>
                  
                  {/* Preview of Added Requirements */}
                  {whatWeLookForList.length > 0 && (
                    <div className="mt-3 p-3 bg-gray-800/30 rounded-lg border border-gray-700/50">
                      <h4 className="text-emerald-300 text-sm font-medium mb-2">Added Requirements:</h4>
                      <ul className="space-y-2">
                        {whatWeLookForList.map((item, index) => (
                          <li key={index} className="flex items-start gap-2 text-gray-300 text-sm">
                            <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-2 flex-shrink-0"></div>
                            <span className="flex-1">{item}</span>
                            <button
                              type="button"
                              onClick={() => handleRemoveWhatWeLookFor(index)}
                              className="text-red-400 hover:text-red-300 p-1"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  
                  <p className="mt-1 text-gray-400 text-xs">
                    Add each requirement individually using the + button or press Enter
                  </p>
                </div>

                <div className="flex justify-end gap-4 pt-6">
                  <button
                    type="button"
                    onClick={closeModal}
                    className="px-6 py-2.5 border border-gray-600 rounded-lg text-gray-300 hover:bg-gray-800 transition-colors text-sm font-medium"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg transition-colors text-sm font-medium flex items-center gap-2"
                  >
                    {editingCareer ? (
                      <>
                        <Edit className="w-4 h-4" />
                        Update Position
                      </>
                    ) : (
                      <>
                        <Plus className="w-4 h-4" />
                        Add Position
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CareerAdmin;