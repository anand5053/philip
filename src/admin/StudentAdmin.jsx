import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Upload, Video, Film, Trash2, Edit3, Play, Pause } from 'lucide-react';
import { getApiBaseUrl } from '@/lib/imageHelper';

const StudentAdmin = () => {
  const [testimonials, setTestimonials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    video: null,
    name: '',
    achievement: '',
    title: '',
    description: '',
    order: ''
  });
  const [editingId, setEditingId] = useState(null);
  const [editData, setEditData] = useState({});
  const [playingVideo, setPlayingVideo] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const isAdmin = localStorage.getItem('isAdmin') === 'true';
    if (!isAdmin) {
      navigate('/admin/login');
      return;
    }
    fetchTestimonials();
  }, [navigate]);

  const fetchTestimonials = async () => {
    try {
      setLoading(true);
      const baseURL = getApiBaseUrl();
      const response = await fetch(`${baseURL}/api/testimonials`, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('adminToken')}`
        }
      });
      if (response.ok) {
        const data = await response.json();
        setTestimonials(data);
      }
    } catch (error) {
      console.error('Error fetching testimonials:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value, files } = e.target;
    if (name === 'video') {
      setFormData({ ...formData, video: files[0] });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditData({ ...editData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const baseURL = getApiBaseUrl();
      
      const formDataToSend = new FormData();
      formDataToSend.append('video', formData.video);
      formDataToSend.append('name', formData.name);
      formDataToSend.append('achievement', formData.achievement || 'Piano Student');
      if (formData.title) formDataToSend.append('title', formData.title);
      if (formData.description) formDataToSend.append('description', formData.description);
      if (formData.order) formDataToSend.append('order', formData.order);

      const response = await fetch(`${baseURL}/api/testimonials`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('adminToken')}`
        },
        body: formDataToSend
      });

      if (response.ok) {
        setFormData({
          video: null,
          name: '',
          achievement: '',
          title: '',
          description: '',
          order: ''
        });
        fetchTestimonials();
      } else {
        const error = await response.json();
        console.error('Upload error:', error);
      }
    } catch (error) {
      console.error('Error uploading testimonial:', error);
    }
  };

  const handleUpdate = async (id) => {
    try {
      const baseURL = getApiBaseUrl();
      
      const formDataToSend = new FormData();
      if (editData.name) formDataToSend.append('name', editData.name);
      if (editData.achievement) formDataToSend.append('achievement', editData.achievement);
      if (editData.title) formDataToSend.append('title', editData.title);
      if (editData.description) formDataToSend.append('description', editData.description);
      if (editData.order) formDataToSend.append('order', editData.order);

      const response = await fetch(`${baseURL}/api/testimonials/${id}`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('adminToken')}`
        },
        body: formDataToSend
      });

      if (response.ok) {
        setEditingId(null);
        setEditData({});
        fetchTestimonials();
      } else {
        const error = await response.json();
        console.error('Update error:', error);
      }
    } catch (error) {
      console.error('Error updating testimonial:', error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this testimonial?')) {
      try {
        const baseURL = getApiBaseUrl();
        
        const response = await fetch(`${baseURL}/api/testimonials/${id}`, {
          method: 'DELETE',
          headers: {
            'Authorization': `Bearer ${localStorage.getItem('adminToken')}`
          }
        });

        if (response.ok) {
          fetchTestimonials();
        } else {
          const error = await response.json();
          console.error('Delete error:', error);
        }
      } catch (error) {
        console.error('Error deleting testimonial:', error);
      }
    }
  };

  const startEditing = (testimonial) => {
    setEditingId(testimonial.id);
    setEditData({
      name: testimonial.name || '',
      achievement: testimonial.achievement || '',
      title: testimonial.title || '',
      description: testimonial.description || '',
      order: testimonial.order || ''
    });
  };

  const cancelEditing = () => {
    setEditingId(null);
    setEditData({});
  };

  const toggleVideo = (videoId) => {
    const video = document.getElementById(`video-${videoId}`);
    if (video) {
      if (playingVideo === videoId) {
        video.pause();
        setPlayingVideo(null);
      } else {
        if (playingVideo) {
          const previousVideo = document.getElementById(`video-${playingVideo}`);
          if (previousVideo) {
            previousVideo.pause();
          }
        }
        video.play();
        setPlayingVideo(videoId);
      }
    }
  };

  // Add auto-play functionality
  const handleVideoClick = (videoId) => {
    const video = document.getElementById(`video-${videoId}`);
    if (video) {
      if (video.paused) {
        // Pause any currently playing video
        if (playingVideo) {
          const previousVideo = document.getElementById(`video-${playingVideo}`);
          if (previousVideo) {
            previousVideo.pause();
          }
        }
        // Play the clicked video
        video.play();
        setPlayingVideo(videoId);
      } else {
        video.pause();
        setPlayingVideo(null);
      }
    }
  };

  // Add hover auto-play functionality
  const handleVideoHover = (videoId) => {
    const video = document.getElementById(`video-${videoId}`);
    if (video && !playingVideo) {
      video.play();
    }
  };

  const handleVideoLeave = (videoId) => {
    const video = document.getElementById(`video-${videoId}`);
    if (video && !playingVideo) {
      video.pause();
      video.currentTime = 0;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-900 to-gray-800 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-emerald-500 mx-auto mb-4"></div>
          <p className="text-gray-400 text-lg">Loading testimonials...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Testimonial Management</h1>
        <p className="text-gray-400">Manage student testimonial videos for the Legacy of Excellence section</p>
      </div>

      {/* Upload Form */}
      <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 mb-8 border border-gray-700 shadow-xl">
        <h2 className="text-xl font-semibold text-white mb-4 flex items-center">
          <Upload className="w-5 h-5 mr-2" />
          Add New Testimonial
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Student Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="Student name"
                className="w-full px-4 py-3 bg-gray-900/50 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 text-white placeholder-gray-500 transition-all"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Achievement/Position</label>
              <input
                type="text"
                name="achievement"
                value={formData.achievement}
                onChange={handleInputChange}
                placeholder="Piano Student"
                className="w-full px-4 py-3 bg-gray-900/50 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 text-white placeholder-gray-500 transition-all"
              />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Testimonial Video</label>
              <input
                type="file"
                name="video"
                onChange={handleInputChange}
                accept="video/*"
                className="w-full px-4 py-3 bg-gray-900/50 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 text-white transition-all file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-emerald-500 file:text-white hover:file:bg-emerald-600"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Display Order</label>
              <input
                type="number"
                name="order"
                value={formData.order}
                onChange={handleInputChange}
                placeholder="Order (optional)"
                className="w-full px-4 py-3 bg-gray-900/50 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 text-white placeholder-gray-500 transition-all"
              />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Title (Optional)</label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleInputChange}
                placeholder="Title"
                className="w-full px-4 py-3 bg-gray-900/50 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 text-white placeholder-gray-500 transition-all"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Description (Optional)</label>
              <input
                type="text"
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                placeholder="Description"
                className="w-full px-4 py-3 bg-gray-900/50 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 text-white placeholder-gray-500 transition-all"
              />
            </div>
          </div>
          <button
            type="submit"
            className="px-6 py-3 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg transition-all font-medium flex items-center"
          >
            <Upload className="w-4 h-4 mr-2" />
            Upload Testimonial
          </button>
        </form>
      </div>

      {/* Testimonials List */}
      <div>
        <h2 className="text-2xl font-semibold text-white mb-4 flex items-center">
          <Film className="w-5 h-5 mr-2" />
          Student Testimonials
        </h2>
        {testimonials.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((testimonial) => (
              <div key={testimonial.id} className="bg-gray-800/50 backdrop-blur-sm rounded-xl border border-gray-700 overflow-hidden">
                <div className="p-4">
                  <div className="relative mb-4 rounded-lg overflow-hidden bg-gray-900">
                    {testimonial.mediaType === 'video' ? (
                      <>
                        <video
                          id={`video-${testimonial.id}`}
                          src={`${getApiBaseUrl()}${testimonial.mediaUrl}`}
                          className="w-full h-48 object-cover"
                          playsInline
                          onMouseEnter={() => handleVideoHover(testimonial.id)}
                          onMouseLeave={() => handleVideoLeave(testimonial.id)}
                          onClick={() => handleVideoClick(testimonial.id)}
                        />
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleVideo(testimonial.id);
                          }}
                          className="absolute inset-0 flex items-center justify-center bg-black/50 hover:bg-black/40 transition-colors"
                        >
                          {playingVideo === testimonial.id ? (
                            <Pause className="w-12 h-12 text-white" />
                          ) : (
                            <Play className="w-12 h-12 text-white" />
                          )}
                        </button>
                      </>
                    ) : (
                      <img
                        src={`${getApiBaseUrl()}${testimonial.mediaUrl}`}
                        alt={testimonial.name}
                        className="w-full h-48 object-cover"
                      />
                    )}
                  </div>
                  
                  {editingId === testimonial.id ? (
                    <div className="space-y-3">
                      <input
                        type="text"
                        name="name"
                        value={editData.name}
                        onChange={handleEditChange}
                        placeholder="Name"
                        className="w-full px-3 py-2 bg-gray-900/50 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 text-white"
                      />
                      <input
                        type="text"
                        name="achievement"
                        value={editData.achievement}
                        onChange={handleEditChange}
                        placeholder="Achievement"
                        className="w-full px-3 py-2 bg-gray-900/50 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 text-white"
                      />
                      <input
                        type="text"
                        name="title"
                        value={editData.title}
                        onChange={handleEditChange}
                        placeholder="Title"
                        className="w-full px-3 py-2 bg-gray-900/50 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 text-white"
                      />
                      <input
                        type="text"
                        name="description"
                        value={editData.description}
                        onChange={handleEditChange}
                        placeholder="Description"
                        className="w-full px-3 py-2 bg-gray-900/50 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 text-white"
                      />
                      <input
                        type="number"
                        name="order"
                        value={editData.order}
                        onChange={handleEditChange}
                        placeholder="Order"
                        className="w-full px-3 py-2 bg-gray-900/50 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 text-white"
                      />
                      <div className="flex space-x-2">
                        <button
                          onClick={() => handleUpdate(testimonial.id)}
                          className="flex-1 px-3 py-2 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg"
                        >
                          Save
                        </button>
                        <button
                          onClick={cancelEditing}
                          className="flex-1 px-3 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded-lg"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div>
                      <h3 className="font-semibold text-white mb-1">{testimonial.name}</h3>
                      <p className="text-gray-400 text-sm mb-1">{testimonial.achievement || 'Piano Student'}</p>
                      {testimonial.title && <p className="text-gray-300 text-sm mb-1">{testimonial.title}</p>}
                      {testimonial.description && <p className="text-gray-400 text-sm mb-1">{testimonial.description}</p>}
                      <p className="text-gray-400 text-sm mb-2">Order: {testimonial.order || 'N/A'}</p>
                      <div className="flex space-x-2">
                        <button
                          onClick={() => startEditing(testimonial)}
                          className="flex items-center px-3 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg text-sm"
                        >
                          <Edit3 className="w-4 h-4 mr-1" />
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(testimonial.id)}
                          className="flex items-center px-3 py-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded-lg text-sm"
                        >
                          <Trash2 className="w-4 h-4 mr-1" />
                          Delete
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-gray-800/50 backdrop-blur-sm rounded-xl border border-gray-700">
            <Video className="w-16 h-16 text-gray-600 mx-auto mb-4" />
            <h3 className="text-xl font-medium text-gray-400 mb-2">No testimonials found</h3>
            <p className="text-gray-500">Add some testimonials to get started</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default StudentAdmin;