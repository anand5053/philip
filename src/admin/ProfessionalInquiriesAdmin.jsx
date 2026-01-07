import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getApiBaseUrl } from '@/lib/imageHelper';

const ProfessionalInquiriesAdmin = () => {
  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const isAdmin = localStorage.getItem('isAdmin') === 'true';
    if (!isAdmin) {
      navigate('/admin/login');
      return;
    }
    fetchInquiries();
  }, [navigate]);

  const fetchInquiries = async () => {
    try {
      setLoading(true);
      const baseURL = getApiBaseUrl();

      // Build query parameters
      const params = new URLSearchParams();
      if (filterStatus) params.append('status', filterStatus);
      if (startDate) params.append('startDate', startDate);
      if (endDate) params.append('endDate', endDate);

      const response = await fetch(`${baseURL}/api/professional-inquiries?${params.toString()}`, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('adminToken')}`
        }
      });
      if (response.ok) {
        const data = await response.json();
        setInquiries(data);
      }
    } catch (error) {
      console.error('Error fetching professional inquiries:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (id, newStatus) => {
    try {
      const baseURL = getApiBaseUrl();
      const response = await fetch(`${baseURL}/api/professional-inquiries/${id}/status`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('adminToken')}`
        },
        body: JSON.stringify({ status: newStatus }),
      });

      if (response.ok) {
        fetchInquiries();
      } else {
        const error = await response.json();
        console.error('Error updating status:', error);
      }
    } catch (error) {
      console.error('Error updating status:', error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this inquiry?')) {
      try {
        const baseURL = getApiBaseUrl();
        const response = await fetch(`${baseURL}/api/professional-inquiries/${id}`, {
          method: 'DELETE',
          headers: {
            'Authorization': `Bearer ${localStorage.getItem('adminToken')}`
          }
        });

        if (response.ok) {
          fetchInquiries();
        } else {
          const error = await response.json();
          console.error('Error deleting inquiry:', error);
        }
      } catch (error) {
        console.error('Error deleting inquiry:', error);
      }
    }
  };

  const handleFilter = (e) => {
    e.preventDefault();
    fetchInquiries();
  };

  const handleResetFilter = () => {
    setFilterStatus('');
    setStartDate('');
    setEndDate('');
    fetchInquiries();
  };

  const exportToExcel = () => {
    // Create CSV content
    let csvContent = "data:text/csv;charset=utf-8,";

    // Add headers
    csvContent += "ID,Full Name,Contact Number,WhatsApp Number,Age,Course Fee Agreement,Full-time Commitment,Relocation Willingness,Status,Created At\n";

    // Add data rows
    inquiries.forEach(inquiry => {
      csvContent += `${inquiry.id},${inquiry.fullName},${inquiry.contactNumber},${inquiry.whatsappNumber || ''},${inquiry.age},${inquiry.courseFee},${inquiry.fullTime},${inquiry.relocate},${inquiry.status},"${new Date(inquiry.createdAt).toLocaleDateString()}"\n`;
    });

    // Create download link
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "professional_inquiries.csv");
    document.body.appendChild(link);

    link.click();
    document.body.removeChild(link);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-900 to-gray-800 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-emerald-500 mx-auto mb-4"></div>
          <p className="text-gray-400 text-lg">Loading inquiries...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Professional Program Inquiries</h1>
        <p className="text-gray-400">Manage inquiries from the Professional Piano Program contact form</p>
      </div>

      {/* Filter Section */}
      <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 mb-8 border border-gray-700 shadow-xl">
        <h2 className="text-xl font-semibold text-white mb-4">Filter Inquiries</h2>

        <form
          onSubmit={handleFilter}
          className="flex flex-wrap items-end justify-between gap-4"
        >
          {/* Status */}
          <div className="flex flex-col w-full sm:w-auto">
            <label className="block text-sm font-medium text-gray-300 mb-2">Status</label>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="w-48 px-4 py-3 bg-gray-900/50 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 text-white"
            >
              <option value="">All Statuses</option>
              <option value="new">New</option>
              <option value="contacted">Contacted</option>
              <option value="converted">Converted</option>
              <option value="not_interested">Not Interested</option>
            </select>
          </div>

          {/* Start Date */}
          <div className="flex flex-col w-full sm:w-auto">
            <label className="block text-sm font-medium text-gray-300 mb-2">Start Date</label>
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="w-48 px-4 py-3 bg-gray-900/50 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 text-white"
            />
          </div>

          {/* End Date */}
          <div className="flex flex-col w-full sm:w-auto">
            <label className="block text-sm font-medium text-gray-300 mb-2">End Date</label>
            <input
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="w-48 px-4 py-3 bg-gray-900/50 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 text-white"
            />
          </div>

          {/* Filter Buttons */}
          <div className="flex items-end gap-2">
            <button
              type="submit"
              className="px-4 py-3 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg transition-all font-medium"
            >
              Apply
            </button>
            <button
              type="button"
              onClick={handleResetFilter}
              className="px-4 py-3 bg-gray-600 hover:bg-gray-700 text-white rounded-lg transition-all font-medium"
            >
              Reset
            </button>
          </div>

          {/* Export Button */}
          <div className="flex items-start">
            <button
              onClick={exportToExcel}
              type="button"
              className="px-4 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-all font-medium"
            >
              Export to Excel
            </button>
          </div>
        </form>
      </div>


      {/* Inquiries List */}
      <div>
        <h2 className="text-2xl font-semibold text-white mb-4">
          Inquiries ({inquiries.length})
        </h2>

        {inquiries.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="min-w-full bg-gray-800/50 backdrop-blur-sm rounded-xl border border-gray-700">
              <thead>
                <tr className="border-b border-gray-700">
                  <th className="py-3 px-4 text-left text-gray-300 font-semibold">ID</th>
                  <th className="py-3 px-4 text-left text-gray-300 font-semibold">Name</th>
                  <th className="py-3 px-4 text-left text-gray-300 font-semibold">Contact</th>
                  <th className="py-3 px-4 text-left text-gray-300 font-semibold">Age</th>
                  <th className="py-3 px-4 text-left text-gray-300 font-semibold">Course Fee</th>
                  <th className="py-3 px-4 text-left text-gray-300 font-semibold">Full-time</th>
                  <th className="py-3 px-4 text-left text-gray-300 font-semibold">Relocation</th>
                  <th className="py-3 px-4 text-left text-gray-300 font-semibold">Status</th>
                  <th className="py-3 px-4 text-left text-gray-300 font-semibold">Date</th>
                  <th className="py-3 px-4 text-left text-gray-300 font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {inquiries.map((inquiry) => (
                  <tr key={inquiry.id} className="border-b border-gray-700 hover:bg-gray-700/50">
                    <td className="py-3 px-4 text-white">{inquiry.id}</td>
                    <td className="py-3 px-4 text-white">
                      <div>{inquiry.fullName}</div>
                      {inquiry.whatsappNumber && (
                        <div className="text-gray-400 text-sm">WhatsApp: {inquiry.whatsappNumber}</div>
                      )}
                    </td>
                    <td className="py-3 px-4 text-white">{inquiry.contactNumber}</td>
                    <td className="py-3 px-4 text-white">{inquiry.age}</td>
                    <td className="py-3 px-4 text-white">{inquiry.courseFee}</td>
                    <td className="py-3 px-4 text-white">{inquiry.fullTime}</td>
                    <td className="py-3 px-4 text-white">{inquiry.relocate}</td>
                    <td className="py-3 px-4">
                      <select
                        value={inquiry.status}
                        onChange={(e) => handleStatusChange(inquiry.id, e.target.value)}
                        className={`px-2 py-1 rounded text-sm ${inquiry.status === 'new' ? 'bg-yellow-500/20 text-yellow-400' :
                            inquiry.status === 'contacted' ? 'bg-blue-500/20 text-blue-400' :
                              inquiry.status === 'converted' ? 'bg-green-500/20 text-green-400' :
                                'bg-red-500/20 text-red-400'
                          }`}
                      >
                        <option value="new">New</option>
                        <option value="contacted">Contacted</option>
                        <option value="converted">Converted</option>
                        <option value="not_interested">Not Interested</option>
                      </select>
                    </td>
                    <td className="py-3 px-4 text-white">
                      {new Date(inquiry.createdAt).toLocaleDateString()}
                    </td>
                    <td className="py-3 px-4">
                      <button
                        onClick={() => handleDelete(inquiry.id)}
                        className="px-3 py-1 bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded-lg text-sm"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="text-center py-12 bg-gray-800/50 backdrop-blur-sm rounded-xl border border-gray-700">
            <h3 className="text-xl font-medium text-gray-400 mb-2">No inquiries found</h3>
            <p className="text-gray-500">Try adjusting your filters or check back later</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProfessionalInquiriesAdmin;