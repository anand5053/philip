import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Users, Briefcase, Film, UserPlus, Mail, Image, Camera, Key } from 'lucide-react';

const AdminPanel = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [recentContacts, setRecentContacts] = useState([]);
  const [lastUpdate, setLastUpdate] = useState(Date.now());
  const [username, setUsername] = useState('');
  const navigate = useNavigate();

  const baseUrl = import.meta.env.VITE_API_BASE_URL;

  useEffect(() => {
    const isAdmin = localStorage.getItem('isAdmin') === 'true';
    if (!isAdmin) {
      navigate('/admin/login');
      return;
    }
    
    // Get username from localStorage
    const storedUsername = localStorage.getItem('adminUsername') || 'Admin';
    setUsername(storedUsername);
    
    fetchStats();
    fetchRecentContacts();

    // Set up polling for recent contacts every 10 seconds
    const pollInterval = setInterval(() => {
      setLastUpdate(Date.now());
    }, 10000);

    return () => clearInterval(pollInterval);
  }, [navigate]);

  // Fetch recent contacts whenever lastUpdate changes
  useEffect(() => {
    fetchRecentContacts();
  }, [lastUpdate]);

  const fetchRecentContacts = async () => {
    try {
      const response = await fetch(`${baseUrl}/api/admin/contacts?limit=5&sort=createdAt:desc`, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('adminToken')}`
        }
      });
      if (response.ok) {
        const data = await response.json();
        setRecentContacts(data.contacts || []);
      }
    } catch (error) {
      console.error('Error fetching recent contacts:', error);
    }
  };

  const fetchStats = async () => {
    try {
      const response = await fetch(`${baseUrl}/api/admin/dashboard-stats`, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('adminToken')}`
        }
      });
      if (response.ok) {
        const data = await response.json();
        setStats(data);
      }
    } catch (error) {
      console.error('Error fetching stats:', error);
    } finally {
      setLoading(false);
    }
  };

  const StatCard = ({ title, value, icon: Icon, color, bgColor, subtitle }) => (
    <div className="bg-gradient-to-br from-gray-800 to-gray-850 rounded-xl p-6 shadow-xl border border-gray-700 hover:border-gray-600 transition-all duration-300 hover:scale-[1.02] transform-gpu">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-400 text-sm font-medium mb-1">{title}</p>
          <p className={`text-3xl font-bold ${color}`}>{value}</p>
          {subtitle && <p className="text-gray-500 text-xs mt-1">{subtitle}</p>}
        </div>
        <div className={`${bgColor} p-3 rounded-lg`}>
          <Icon className={`w-6 h-6 ${color}`} />
        </div>
      </div>
    </div>
  );

  const QuickActionCard = ({ title, description, icon: Icon, color, bgColor, onClick }) => (
    <div 
      onClick={onClick}
      className="bg-gradient-to-br from-gray-800 to-gray-850 rounded-xl p-6 shadow-xl border border-gray-700 hover:border-gray-600 transition-all duration-300 cursor-pointer hover:scale-[1.02] transform-gpu"
    >
      <div className="flex items-start space-x-4">
        <div className={`${bgColor} p-3 rounded-lg`}>
          <Icon className={`w-6 h-6 ${color}`} />
        </div>
        <div>
          <h3 className="text-white font-bold text-lg mb-1">{title}</h3>
          <p className="text-gray-400 text-sm">{description}</p>
        </div>
      </div>
    </div>
  );

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-900 to-gray-800 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-emerald-500 mx-auto mb-4"></div>
          <p className="text-gray-400 text-lg">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  // Calculate status breakdowns
  const contactStatusBreakdown = stats?.contactStatusCounts?.reduce((acc, item) => {
    acc[item.status] = item.count;
    return acc;
  }, {}) || {};
  
  const professionalInquiryStatusBreakdown = stats?.professionalInquiryStatusCounts?.reduce((acc, item) => {
    acc[item.status] = item.count;
    return acc;
  }, {}) || {};

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">Admin Dashboard</h1>
          <p className="text-gray-400">Welcome back, {username}! Here's what's happening today.</p>
        </div>
        <div className="mt-4 sm:mt-0">
          <Link 
            to="/admin/change-password" 
            className="inline-flex items-center px-4 py-2 bg-gray-800 hover:bg-gray-700 text-gray-300 text-sm font-medium rounded-lg border border-gray-700 transition-colors duration-200"
          >
            <Key className="w-4 h-4 mr-2" />
            Change Password
          </Link>
        </div>
      </div>

      {/* Stats Cards */}
      {stats && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            title="Total Contacts"
            value={stats.totalContacts || 0}
            icon={Mail}
            color="text-emerald-400"
            bgColor="bg-emerald-500/10"
            subtitle={`${contactStatusBreakdown.new || 0} new`}
          />
          <StatCard
            title="Careers"
            value={stats.totalCareers || 0}
            icon={Briefcase}
            color="text-blue-400"
            bgColor="bg-blue-500/10"
          />
          <StatCard
            title="Professional Inquiries"
            value={stats.totalProfessionalInquiries || 0}
            icon={UserPlus}
            color="text-amber-400"
            bgColor="bg-amber-500/10"
            subtitle={`${professionalInquiryStatusBreakdown.pending || 0} pending`}
          />
          <StatCard
            title="Testimonials"
            value={stats.totalTestimonials || 0}
            icon={Film}
            color="text-purple-400"
            bgColor="bg-purple-500/10"
          />
        </div>
      )}

      {/* Quick Actions */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-white mb-6">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <QuickActionCard
            title="Manage Contacts"
            description="View and respond to contact submissions"
            icon={Mail}
            color="text-emerald-400"
            bgColor="bg-emerald-500/10"
            onClick={() => navigate('/admin/contacts')}
          />
          <QuickActionCard
            title="Career Listings"
            description="Add, edit, or remove job postings"
            icon={Briefcase}
            color="text-blue-400"
            bgColor="bg-blue-500/10"
            onClick={() => navigate('/admin/careers')}
          />
          <QuickActionCard
            title="Professional Inquiries"
            description="Review and process professional applications"
            icon={UserPlus}
            color="text-amber-400"
            bgColor="bg-amber-500/10"
            onClick={() => navigate('/admin/professional-inquiries')}
          />
          <QuickActionCard
            title="Testimonials"
            description="Manage student testimonials and reviews"
            icon={Film}
            color="text-purple-400"
            bgColor="bg-purple-500/10"
            onClick={() => navigate('/admin/students')}
          />
          <QuickActionCard
            title="Certificates"
            description="Upload and manage certificates"
            icon={Image}
            color="text-pink-400"
            bgColor="bg-pink-500/10"
            onClick={() => navigate('/admin/certificates')}
          />
          <QuickActionCard
            title="Gallery"
            description="Manage photo gallery content"
            icon={Camera}
            color="text-cyan-400"
            bgColor="bg-cyan-500/10"
            onClick={() => navigate('/admin/gallery')}
          />
        </div>
      </div>

      {/* Recent Activity Section */}
      <div className="bg-gradient-to-br from-gray-800 to-gray-850 rounded-xl p-6 shadow-xl border border-gray-700">
        <h2 className="text-2xl font-bold text-white mb-6">Recent Activity</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Recent Contacts */}
          <div>
            <h3 className="text-lg font-semibold text-gray-300 mb-4 flex items-center justify-between">
              <div className="flex items-center">
                <Mail className="w-5 h-5 mr-2 text-emerald-400" />
                Recent Contacts
              </div>
              <div className="flex items-center gap-3">
                <button 
                  onClick={() => setLastUpdate(Date.now())}
                  className="text-xs text-gray-400 hover:text-gray-300 transition-colors"
                  title="Refresh"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                  </svg>
                </button>
                <button 
                  onClick={() => navigate('/admin/contacts')}
                  className="text-xs text-emerald-400 hover:text-emerald-300 transition-colors"
                >
                  View all →
                </button>
              </div>
            </h3>
            <div className="space-y-3">
              {recentContacts.length === 0 ? (
                <div className="text-gray-400 text-sm text-center py-4">
                  No recent contacts
                </div>
              ) : (
                recentContacts.map((contact) => (
                  <div key={contact.id} className="group bg-gray-900/50 p-4 rounded-lg border border-gray-700 hover:border-gray-600 transition-all">
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <span className="text-white font-medium">{contact.name}</span>
                          <span className="text-gray-400 text-xs">
                            {new Date(contact.createdAt).toLocaleDateString('en-US', {
                              month: 'short',
                              day: 'numeric',
                              hour: '2-digit',
                              minute: '2-digit'
                            })}
                          </span>
                        </div>
                        <p className="text-gray-400 text-sm mt-1 line-clamp-2">{contact.notes}</p>
                        <div className="mt-2 flex items-center gap-2">
                          <span className={`inline-block px-2 py-1 text-xs rounded-full 
                            ${contact.status === 'new' ? 'bg-emerald-500/10 text-emerald-400' : 
                              contact.status === 'in_progress' ? 'bg-blue-500/10 text-blue-400' :
                              'bg-gray-500/10 text-gray-400'}`}
                          >
                            {contact.status === 'new' ? 'New' : 
                             contact.status === 'in_progress' ? 'In Progress' : 
                             'Completed'}
                          </span>
                          {contact.email && (
                            <span className="text-xs text-gray-400">{contact.email}</span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
          
          {/* System Status */}
          <div>
            <h3 className="text-lg font-semibold text-gray-300 mb-4">System Status</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-gray-900/50 rounded-lg border border-gray-700">
                <div className="flex items-center">
                  <div className="w-3 h-3 rounded-full bg-emerald-500 mr-3"></div>
                  <span className="text-gray-300">Database</span>
                </div>
                <span className="text-emerald-400 text-sm">Operational</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-gray-900/50 rounded-lg border border-gray-700">
                <div className="flex items-center">
                  <div className="w-3 h-3 rounded-full bg-emerald-500 mr-3"></div>
                  <span className="text-gray-300">API Server</span>
                </div>
                <span className="text-emerald-400 text-sm">Operational</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-gray-900/50 rounded-lg border border-gray-700">
                <div className="flex items-center">
                  <div className="w-3 h-3 rounded-full bg-amber-500 mr-3"></div>
                  <span className="text-gray-300">Backup</span>
                </div>
                <span className="text-amber-400 text-sm">Scheduled</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;