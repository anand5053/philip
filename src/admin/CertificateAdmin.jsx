import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Upload, Image, FileImage, Trash2, Edit3, Plus } from 'lucide-react';
import { getImageUrl, getApiBaseUrl } from '@/lib/imageHelper';

const CertificateAdmin = () => {
  const [certificates, setCertificates] = useState([]);
  const [logos, setLogos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    image: null,
    imageType: 'certificate',
    title: '',
    description: '',
    order: ''
  });
  const [editingId, setEditingId] = useState(null);
  const [editData, setEditData] = useState({});
  const navigate = useNavigate();

  useEffect(() => {
    const isAdmin = localStorage.getItem('isAdmin') === 'true';
    if (!isAdmin) {
      navigate('/admin/login');
      return;
    }

    fetchImages();
  }, [navigate]);

  const fetchImages = async () => {
    try {
      setLoading(true);
      const baseURL = getApiBaseUrl();
      
      // Fetch certificates
      const certResponse = await fetch(`${baseURL}/api/certificates?type=certificate`, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('adminToken')}`
        }
      });
      if (certResponse.ok) {
        const certData = await certResponse.json();
        setCertificates(certData);
      }

      // Fetch logos
      const logoResponse = await fetch(`${baseURL}/api/certificates?type=logo`, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('adminToken')}`
        }
      });
      if (logoResponse.ok) {
        const logoData = await logoResponse.json();
        setLogos(logoData);
      }
    } catch (error) {
      console.error('Error fetching images:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value, files } = e.target;
    if (name === 'image') {
      setFormData({ ...formData, image: files[0] });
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
      formDataToSend.append('image', formData.image);
      formDataToSend.append('imageType', formData.imageType);
      if (formData.title) formDataToSend.append('title', formData.title);
      if (formData.description) formDataToSend.append('description', formData.description);
      if (formData.order) formDataToSend.append('order', formData.order);

      const response = await fetch(`${baseURL}/api/certificates`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('adminToken')}`
        },
        body: formDataToSend
      });

      if (response.ok) {
        setFormData({
          image: null,
          imageType: 'certificate',
          title: '',
          description: '',
          order: ''
        });
        fetchImages();
      } else {
        const error = await response.json();
        console.error('Upload error:', error);
      }
    } catch (error) {
      console.error('Error uploading image:', error);
    }
  };

  const handleUpdate = async (id) => {
    try {
      const baseURL = getApiBaseUrl();
      
      const response = await fetch(`${baseURL}/api/certificates/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('adminToken')}`
        },
        body: JSON.stringify(editData)
      });

      if (response.ok) {
        setEditingId(null);
        setEditData({});
        fetchImages();
      } else {
        const error = await response.json();
        console.error('Update error:', error);
      }
    } catch (error) {
      console.error('Error updating image:', error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this image?')) {
      try {
        const baseURL = getApiBaseUrl();
        
        const response = await fetch(`${baseURL}/api/certificates/${id}`, {
          method: 'DELETE',
          headers: {
            'Authorization': `Bearer ${localStorage.getItem('adminToken')}`
          }
        });

        if (response.ok) {
          fetchImages();
        } else {
          const error = await response.json();
          console.error('Delete error:', error);
        }
      } catch (error) {
        console.error('Error deleting image:', error);
      }
    }
  };

  const startEditing = (image) => {
    setEditingId(image.id);
    setEditData({
      title: image.title || '',
      description: image.description || '',
      order: image.order || ''
    });
  };

  const cancelEditing = () => {
    setEditingId(null);
    setEditData({});
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-900 to-gray-800 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-emerald-500 mx-auto mb-4"></div>
          <p className="text-gray-400 text-lg">Loading images...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Certificate & Logo Management</h1>
        <p className="text-gray-400">Upload and manage certificate images and partner logos</p>
      </div>

      {/* Upload Form */}
      <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 mb-8 border border-gray-700 shadow-xl">
        <h2 className="text-xl font-semibold text-white mb-4 flex items-center">
          <Upload className="w-5 h-5 mr-2" />
          Upload New Image
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Image Type</label>
              <select
                name="imageType"
                value={formData.imageType}
                onChange={handleInputChange}
                className="w-full px-4 py-3 bg-gray-900/50 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 text-white transition-all"
              >
                <option value="certificate">Certificate Image</option>
                <option value="logo">Partner Logo</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Image File</label>
              <input
                type="file"
                name="image"
                onChange={handleInputChange}
                accept="image/*"
                className="w-full px-4 py-3 bg-gray-900/50 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 text-white transition-all file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-emerald-500 file:text-white hover:file:bg-emerald-600"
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
                placeholder="Image title"
                className="w-full px-4 py-3 bg-gray-900/50 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 text-white placeholder-gray-500 transition-all"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Order (Optional)</label>
              <input
                type="number"
                name="order"
                value={formData.order}
                onChange={handleInputChange}
                placeholder="Display order"
                className="w-full px-4 py-3 bg-gray-900/50 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 text-white placeholder-gray-500 transition-all"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Description (Optional)</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              placeholder="Image description"
              rows="3"
              className="w-full px-4 py-3 bg-gray-900/50 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 text-white placeholder-gray-500 transition-all"
            ></textarea>
          </div>
          <button
            type="submit"
            className="px-6 py-3 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg transition-all font-medium flex items-center"
          >
            <Upload className="w-4 h-4 mr-2" />
            Upload Image
          </button>
        </form>
      </div>

      {/* Certificate Images Section */}
      <div className="mb-8">
        <h2 className="text-2xl font-semibold text-white mb-4 flex items-center">
          <Image className="w-5 h-5 mr-2" />
          Certificate Images
        </h2>
        {certificates.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {certificates.map((image) => (
              <div key={image.id} className="bg-gray-800/50 backdrop-blur-sm rounded-xl border border-gray-700 overflow-hidden">
                <div className="p-4">
                  <img
                    src={getImageUrl(image.imageUrl)}
                    alt={image.title || 'Certificate'}
                    className="w-full h-48 object-cover rounded-lg mb-4"
                    onError={(e) => {
                      console.error('Admin certificate image failed to load:', e.target.src);
                    }}
                    onLoad={(e) => {
                      console.log('Admin certificate image loaded successfully:', e.target.src);
                    }}
                  />
                  {editingId === image.id ? (
                    <div className="space-y-3">
                      <input
                        type="text"
                        name="title"
                        value={editData.title || ''}
                        onChange={handleEditChange}
                        placeholder="Title"
                        className="w-full px-3 py-2 bg-gray-900/50 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 text-white"
                      />
                      <textarea
                        name="description"
                        value={editData.description || ''}
                        onChange={handleEditChange}
                        placeholder="Description"
                        rows="2"
                        className="w-full px-3 py-2 bg-gray-900/50 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 text-white"
                      ></textarea>
                      <input
                        type="number"
                        name="order"
                        value={editData.order || ''}
                        onChange={handleEditChange}
                        placeholder="Order"
                        className="w-full px-3 py-2 bg-gray-900/50 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 text-white"
                      />
                      <div className="flex space-x-2">
                        <button
                          onClick={() => handleUpdate(image.id)}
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
                      <h3 className="font-semibold text-white mb-1">{image.title || 'Untitled'}</h3>
                      <p className="text-gray-400 text-sm mb-2">Order: {image.order || 'N/A'}</p>
                      <div className="flex space-x-2">
                        <button
                          onClick={() => startEditing(image)}
                          className="flex items-center px-3 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg text-sm"
                        >
                          <Edit3 className="w-4 h-4 mr-1" />
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(image.id)}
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
            <Image className="w-16 h-16 text-gray-600 mx-auto mb-4" />
            <h3 className="text-xl font-medium text-gray-400 mb-2">No certificate images found</h3>
            <p className="text-gray-500">Upload some certificate images to get started</p>
          </div>
        )}
      </div>

      {/* Partner Logos Section */}
      <div>
        <h2 className="text-2xl font-semibold text-white mb-4 flex items-center">
          <FileImage className="w-5 h-5 mr-2" />
          Partner Logos
        </h2>
        {logos.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {logos.map((logo) => (
              <div key={logo.id} className="bg-gray-800/50 backdrop-blur-sm rounded-xl border border-gray-700 overflow-hidden">
                <div className="p-4">
                  <img
                    src={getImageUrl(logo.imageUrl)}
                    alt={logo.title || 'Logo'}
                    className="w-full h-24 object-contain rounded-lg mb-3"
                    onError={(e) => {
                      console.error('Admin logo image failed to load:', e.target.src);
                    }}
                    onLoad={(e) => {
                      console.log('Admin logo image loaded successfully:', e.target.src);
                    }}
                  />
                  {editingId === logo.id ? (
                    <div className="space-y-2">
                      <input
                        type="text"
                        name="title"
                        value={editData.title || ''}
                        onChange={handleEditChange}
                        placeholder="Title"
                        className="w-full px-2 py-1 bg-gray-900/50 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 text-white text-xs"
                      />
                      <input
                        type="number"
                        name="order"
                        value={editData.order || ''}
                        onChange={handleEditChange}
                        placeholder="Order"
                        className="w-full px-2 py-1 bg-gray-900/50 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 text-white text-xs"
                      />
                      <div className="flex space-x-1">
                        <button
                          onClick={() => handleUpdate(logo.id)}
                          className="flex-1 px-2 py-1 bg-emerald-500 hover:bg-emerald-600 text-white rounded text-xs"
                        >
                          Save
                        </button>
                        <button
                          onClick={cancelEditing}
                          className="flex-1 px-2 py-1 bg-gray-600 hover:bg-gray-700 text-white rounded text-xs"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div>
                      <h3 className="font-semibold text-white text-sm mb-1 truncate">{logo.title || 'Untitled'}</h3>
                      <p className="text-gray-400 text-xs mb-2">Order: {logo.order || 'N/A'}</p>
                      <div className="flex space-x-1">
                        <button
                          onClick={() => startEditing(logo)}
                          className="flex items-center px-2 py-1 bg-gray-700 hover:bg-gray-600 text-white rounded text-xs"
                        >
                          <Edit3 className="w-3 h-3 mr-1" />
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(logo.id)}
                          className="flex items-center px-2 py-1 bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded text-xs"
                        >
                          <Trash2 className="w-3 h-3 mr-1" />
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
            <FileImage className="w-16 h-16 text-gray-600 mx-auto mb-4" />
            <h3 className="text-xl font-medium text-gray-400 mb-2">No partner logos found</h3>
            <p className="text-gray-500">Upload some partner logos to get started</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default CertificateAdmin;