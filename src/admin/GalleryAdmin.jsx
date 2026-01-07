import React, { useState, useEffect } from 'react';
import { getApiBaseUrl, getImageUrl } from '@/lib/imageHelper';

const GalleryAdmin = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [filter, setFilter] = useState('all');
  const [newItem, setNewItem] = useState({
    mediaType: 'image',
    title: '',
    description: '',
    order: ''
  });
  const [selectedFile, setSelectedFile] = useState(null);

  // Fetch all gallery items
  const fetchGalleryItems = async () => {
    try {
      setLoading(true);
      const baseURL = getApiBaseUrl();
      const response = await fetch(`${baseURL}/api/gallery`, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('adminToken')}`
        }
      });
      if (response.ok) {
        const data = await response.json();
        // Ensure we're setting an array
        setItems(Array.isArray(data) ? data : []);
      } else {
        // Set to empty array on error
        setItems([]);
      }
    } catch (error) {
      console.error('Error fetching gallery items:', error);
      // Set to empty array on error
      setItems([]);
    } finally {
      setLoading(false);
    }
  };

  // Fetch items on component mount
  useEffect(() => {
    fetchGalleryItems();
  }, []);

  // Handle file selection
  const handleFileChange = (e) => {
    setSelectedFile(e.target.files[0]);
  };

  // Handle form input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewItem(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Handle form submission for new item
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!selectedFile) {
      alert('Please select a file');
      return;
    }

    const baseURL = getApiBaseUrl();
    const formData = new FormData();
    formData.append('media', selectedFile);
    formData.append('mediaType', newItem.mediaType);
    formData.append('title', newItem.title);
    formData.append('description', newItem.description);
    if (newItem.order) formData.append('order', newItem.order);

    try {
      const response = await fetch(`${baseURL}/api/gallery`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('adminToken')}`
        },
        body: formData
      });

      if (response.ok) {
        // Reset form
        setNewItem({
          mediaType: 'image',
          title: '',
          description: '',
          order: ''
        });
        setSelectedFile(null);
        e.target.reset();
        
        // Refresh items
        fetchGalleryItems();
        
        alert('Item uploaded successfully!');
      } else {
        const error = await response.json();
        throw new Error(error.error || 'Upload failed');
      }
    } catch (error) {
      console.error('Error uploading item:', error);
      alert('Error uploading item: ' + (error.message || 'Unknown error'));
    }
  };

  // Delete an item
  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this item?')) return;
    
    const baseURL = getApiBaseUrl();
    try {
      const response = await fetch(`${baseURL}/api/gallery/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('adminToken')}`
        }
      });

      if (response.ok) {
        fetchGalleryItems();
        alert('Item deleted successfully!');
      } else {
        const error = await response.json();
        throw new Error(error.error || 'Delete failed');
      }
    } catch (error) {
      console.error('Error deleting item:', error);
      alert('Error deleting item: ' + (error.message || 'Unknown error'));
    }
  };

  // Filter items based on selection
  // Ensure filteredItems is always an array
  const filteredItems = Array.isArray(items) 
    ? (filter === 'all' ? items : items.filter(item => item.mediaType === filter))
    : [];

  return (
    <div className="p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Gallery Management</h1>
        <p className="text-gray-400">Upload and manage gallery items</p>
      </div>
      
      {/* Upload Form */}
      <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 mb-8 border border-gray-700 shadow-xl">
        <h2 className="text-xl font-semibold text-white mb-4">Upload New Item</h2>
        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Media Type</label>
              <select
                name="mediaType"
                value={newItem.mediaType}
                onChange={handleInputChange}
                className="w-full px-4 py-3 bg-gray-900/50 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 text-white"
              >
                <option value="image">Image</option>
                <option value="video">Video</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Order (optional)</label>
              <input
                type="number"
                name="order"
                value={newItem.order}
                onChange={handleInputChange}
                className="w-full px-4 py-3 bg-gray-900/50 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 text-white"
                placeholder="Display order"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Title (optional)</label>
              <input
                type="text"
                name="title"
                value={newItem.title}
                onChange={handleInputChange}
                className="w-full px-4 py-3 bg-gray-900/50 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 text-white"
                placeholder="Item title"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Description (optional)</label>
              <input
                type="text"
                name="description"
                value={newItem.description}
                onChange={handleInputChange}
                className="w-full px-4 py-3 bg-gray-900/50 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 text-white"
                placeholder="Item description"
              />
            </div>
          </div>
          
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-300 mb-2">File</label>
            <input
              type="file"
              onChange={handleFileChange}
              accept="image/*,video/*"
              className="w-full px-4 py-3 bg-gray-900/50 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 text-white file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-emerald-500 file:text-white hover:file:bg-emerald-600"
            />
          </div>
          
          <button
            type="submit"
            className="px-6 py-3 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg transition-all font-medium"
          >
            Upload Item
          </button>
        </form>
      </div>
      
      {/* Filter Buttons */}
      <div className="flex justify-center gap-4 my-6">
        {['all', 'image', 'video'].map((type) => (
          <button
            key={type}
            onClick={() => setFilter(type)}
            className={`px-6 py-2 rounded-full font-medium transition-colors ${
              filter === type
                ? 'bg-emerald-500 text-white'
                : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
            }`}
          >
            {type === 'all' ? 'All' : type === 'image' ? 'Images' : 'Videos'}
          </button>
        ))}
      </div>
      
      {/* Gallery Items List */}
      <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700 shadow-xl">
        <h2 className="text-xl font-semibold text-white mb-4">Gallery Items</h2>
        
        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-b-4 border-emerald-500 mx-auto mb-4"></div>
            <p className="text-gray-400">Loading gallery items...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredItems.map((item) => (
              <div key={item.id} className="bg-gray-900/50 rounded-lg overflow-hidden border border-gray-700 hover:border-emerald-500/50 transition-all">
                {item.mediaType === 'image' ? (
                  <img 
                    src={getImageUrl(item.mediaUrl)} 
                    alt={item.title || 'Gallery item'} 
                    className="w-full h-48 object-cover"
                  />
                ) : (
                  <video 
                    src={getImageUrl(item.mediaUrl)} 
                    className="w-full h-48 object-cover"
                    controls
                  />
                )}
                <div className="p-4">
                  <h3 className="font-medium text-white">{item.title || 'Untitled'}</h3>
                  <p className="text-sm text-gray-400 mt-2">{item.description || 'No description'}</p>
                  <div className="flex justify-between items-center mt-4">
                    <span className="inline-block bg-gray-700 rounded-full px-3 py-1 text-xs font-semibold text-gray-300">
                      {item.mediaType}
                    </span>
                    <button
                      onClick={() => handleDelete(item.id)}
                      className="text-red-400 hover:text-red-300 text-sm font-medium px-3 py-1 rounded-lg hover:bg-red-500/10 transition-colors"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
        
        {filteredItems.length === 0 && !loading && (
          <div className="text-center py-12 bg-gray-800/30 rounded-lg">
            <h3 className="text-xl font-medium text-gray-400 mb-2">No gallery items found</h3>
            <p className="text-gray-500">Try adjusting your filters or upload a new item</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default GalleryAdmin;