import React, { useState, useEffect } from 'react';
import { Download, Trash2, Eye, Filter, Search, Briefcase } from 'lucide-react';

const CareerApplicationsAdmin = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterType, setFilterType] = useState('all');
  const [expandedApplication, setExpandedApplication] = useState(null);
  const baseUrl = import.meta.env.VITE_API_BASE_URL;

  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${baseUrl}/api/career-applications`, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('adminToken')}`
        }
      });
      if (!response.ok) {
        throw new Error('Failed to fetch applications');
      }
      const data = await response.json();
      setApplications(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const updateApplicationStatus = async (id, status) => {
    try {
      const response = await fetch(`${baseUrl}/api/career-applications/${id}/status`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('adminToken')}`
        },
        body: JSON.stringify({ status }),
      });

      if (!response.ok) {
        throw new Error('Failed to update application status');
      }

      // Update the local state
      setApplications(applications.map(app =>
        app.id === id ? { ...app, status } : app
      ));
    } catch (err) {
      setError(err.message);
    }
  };

  const deleteApplication = async (id) => {
    if (!window.confirm('Are you sure you want to delete this application?')) {
      return;
    }

    try {
      const response = await fetch(`${baseUrl}/api/career-applications/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('adminToken')}`
        }
      });

      if (!response.ok) {
        throw new Error('Failed to delete application');
      }

      // Remove from local state
      setApplications(applications.filter(app => app.id !== id));
    } catch (err) {
      setError(err.message);
    }
  };

  const downloadResume = (path) => {
    // In a real application, this would download the file
    // For now, we'll just show an alert
    alert(`Resume would be downloaded from: ${path}`);
  };

  const toggleApplicationExpansion = (id) => {
    setExpandedApplication(expandedApplication === id ? null : id);
  };

  // Filter applications
  const filteredApplications = applications.filter(app => {
    const lowerSearch = searchTerm.toLowerCase();
    const appliedTitle = (app.jobTitle || '').toLowerCase();
    const matchesSearch =
      (app.firstName && app.firstName.toLowerCase().includes(lowerSearch)) ||
      (app.lastName && app.lastName.toLowerCase().includes(lowerSearch)) ||
      (app.email && app.email.toLowerCase().includes(lowerSearch)) ||
      (appliedTitle && appliedTitle.includes(lowerSearch));

    const matchesStatus = filterStatus === 'all' || app.status === filterStatus;
    const matchesType = filterType === 'all' || app.applicationType === filterType;

    return matchesSearch && matchesStatus && matchesType;
  });

  // Format job title display
  const formatJobTitle = (application) => {
    const title = application.jobTitle || 'Not specified';
    return `${title} (${application.applicationType})`;
  };

  if (loading) return (
    <div className="flex justify-center items-center h-64">
      <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-b-4 border-emerald-500"></div>
    </div>
  );

  if (error) return (
    <div className="bg-red-500/10 border border-red-500/30 text-red-500 p-4 rounded-lg">
      Error: {error}
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white">Career Applications</h1>
          <p className="text-gray-400 mt-1">Manage job applications from candidates</p>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-gradient-to-br from-gray-800 to-gray-850 rounded-xl p-6 shadow-xl border border-gray-700">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-6">
          <h2 className="text-xl font-bold text-white">Filters</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="flex items-center text-sm font-medium text-gray-300 mb-2">
              <Search className="w-4 h-4 mr-2" /> Search
            </label>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by name, email or position..."
              className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
            />
          </div>

          <div>
            <label className="flex items-center text-sm font-medium text-gray-300 mb-2">
              <Filter className="w-4 h-4 mr-2" /> Status
            </label>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
            >
              <option value="all">All Statuses</option>
              <option value="pending">Pending</option>
              <option value="reviewed">Reviewed</option>
              <option value="accepted">Accepted</option>
              <option value="rejected">Rejected</option>
            </select>
          </div>

          <div>
            <label className="flex items-center text-sm font-medium text-gray-300 mb-2">
              <Filter className="w-4 h-4 mr-2" /> Type
            </label>
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
            >
              <option value="all">All Types</option>
              <option value="internship">Internship</option>
              <option value="fulltime">Full Time</option>
            </select>
          </div>
        </div>
      </div>

      {/* Applications List */}
      <div className="bg-gradient-to-br from-gray-800 to-gray-850 rounded-xl p-6 shadow-xl border border-gray-700">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
          <h2 className="text-xl font-bold text-white">Applications</h2>
          <p className="text-gray-400">
            Showing {filteredApplications.length} of {applications.length} applications
          </p>
        </div>

        <div className="space-y-4">
          {filteredApplications.length > 0 ? (
            filteredApplications.map((application) => (
              <div
                key={application.id}
                className="bg-gray-900/50 rounded-xl border border-gray-700 hover:border-gray-600 transition-all"
              >
                <div
                  className="p-5 cursor-pointer flex justify-between items-start"
                  onClick={() => toggleApplicationExpansion(application.id)}
                >
                  <div className="flex-1">
                    <div className="flex flex-col sm:flex-row sm:items-center gap-2">
                      <h3 className="text-lg font-semibold text-white">
                        {application.firstName} {application.lastName}
                      </h3>
                      <span className={`px-2 py-1 text-xs font-medium rounded-full capitalize ${application.applicationType === 'internship'
                        ? 'bg-blue-500/10 text-blue-400'
                        : 'bg-purple-500/10 text-purple-400'
                        }`}>
                        {application.applicationType}
                      </span>
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${application.status === 'pending' ? 'bg-amber-500/10 text-amber-400' :
                        application.status === 'reviewed' ? 'bg-blue-500/10 text-blue-400' :
                          application.status === 'accepted' ? 'bg-green-500/10 text-green-400' :
                            'bg-red-500/10 text-red-400'
                        }`}>
                        {application.status}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-4 mt-2 text-sm text-gray-500">
                      <span><strong className="text-gray-400">Phone:</strong> {application.phone || 'N/A'}</span>
                      <span><strong className="text-gray-400">Email:</strong> {application.email || 'N/A'}</span>
                      <span><strong className="text-gray-400">Applied for:</strong> {formatJobTitle(application)}</span>
                      <span><strong className="text-gray-400">Applied on:</strong> {new Date(application.createdAt).toLocaleDateString()}</span>
                    </div>
                  </div>
                  <button className="p-2 text-gray-400 hover:text-white">
                    <Eye className="w-5 h-5" />
                  </button>
                </div>

                {expandedApplication === application.id && (
                  <div className="px-5 pb-5 border-t border-gray-700 pt-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                      <div>
                        <h4 className="text-gray-400 text-sm font-medium mb-2">Personal Information</h4>
                        <div className="space-y-2 text-sm">
                          <p><strong className="text-gray-300">Full Name:</strong> {application.firstName} {application.lastName}</p>
                          <p><strong className="text-gray-300">Email:</strong> {application.email}</p>
                          <p><strong className="text-gray-300">Phone:</strong> {application.phone || 'N/A'}</p>
                          {application.applicationType === 'fulltime' && application.experience && (
                            <p><strong className="text-gray-300">Experience:</strong> {application.experience}</p>
                          )}
                        </div>
                      </div>
                      <div>
                        <h4 className="text-gray-400 text-sm font-medium mb-2">Application Details</h4>
                        <div className="space-y-2 text-sm">
                          <p><strong className="text-gray-300">Application Type:</strong> <span className="capitalize">{application.applicationType}</span></p>
                          <p><strong className="text-gray-300">Position Applied For:</strong> {application.jobTitle || 'Not specified'}</p>
                          <p><strong className="text-gray-300">Application Date:</strong> {new Date(application.createdAt).toLocaleString()}</p>
                        </div>
                      </div>

                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                      <div className="flex items-center gap-2">
                        <span className="text-gray-400">Status:</span>
                        <select
                          value={application.status}
                          onChange={(e) => updateApplicationStatus(application.id, e.target.value)}
                          className="px-3 py-2 bg-gray-900 border border-gray-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                        >
                          <option value="pending">Pending</option>
                          <option value="reviewed">Reviewed</option>
                          <option value="accepted">Accepted</option>
                          <option value="rejected">Rejected</option>
                        </select>
                      </div>

                      <div className="flex gap-2">
                        {application.resumePath && (
                          <button
                            onClick={() => downloadResume(application.resumePath)}
                            className="flex items-center gap-2 px-4 py-2 bg-blue-500/10 hover:bg-blue-500/20 text-blue-400 border border-blue-500/30 rounded-lg transition-all"
                          >
                            <Download className="w-4 h-4" />
                            Download Resume
                          </button>
                        )}
                        <button
                          onClick={() => deleteApplication(application.id)}
                          className="flex items-center gap-2 px-4 py-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/30 rounded-lg transition-all"
                        >
                          <Trash2 className="w-4 h-4" />
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))
          ) : (
            <div className="text-center py-12">
              <Briefcase className="w-12 h-12 text-gray-600 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-300 mb-1">No applications found</h3>
              <p className="text-gray-500">
                {applications.length === 0
                  ? "No career applications have been submitted yet"
                  : "Try adjusting your filters or check back later"}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CareerApplicationsAdmin;