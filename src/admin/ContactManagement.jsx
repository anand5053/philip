import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    Users, Mail, Clock, CheckCircle, Filter, Calendar, Trash2, Search, Download, GraduationCap, Eye
} from 'lucide-react';
import * as XLSX from 'xlsx';
import { saveAs } from 'file-saver';

const ContactManagement = () => {
    const [contacts, setContacts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [stats, setStats] = useState(null);
    const [filter, setFilter] = useState('all');
    const [subject, setSubject] = useState('all');
    const [search, setSearch] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');
    const [expandedContact, setExpandedContact] = useState(null);
    const navigate = useNavigate();

    const baseUrl = import.meta.env.VITE_API_BASE_URL;

    useEffect(() => {
        const isAdmin = localStorage.getItem('isAdmin') === 'true';
        if (!isAdmin) {
            navigate('/admin/login');
            return;
        }
        fetchContacts();
        fetchStats();
    }, [navigate, currentPage, filter, subject, search, startDate, endDate]);

    useEffect(() => {
        setCurrentPage(1);
    }, [filter, subject, search, startDate, endDate]);

    const fetchContacts = async () => {
        setLoading(true);
        try {
            const params = new URLSearchParams();
            params.append('page', currentPage);
            params.append('limit', 5);
            if (filter !== 'all') params.append('status', filter);
            if (subject !== 'all') params.append('subject', subject);
            if (search) params.append('search', search);
            if (startDate) params.append('startDate', startDate);
            if (endDate) params.append('endDate', endDate);

            const response = await fetch(
                `${baseUrl}/api/admin/contacts?${params.toString()}`,
                {
                    headers: {
                        'Authorization': `Bearer ${localStorage.getItem('adminToken')}`
                    }
                }
            );
            if (response.ok) {
                const data = await response.json();
                setContacts(data.contacts);
                setTotalPages(data.totalPages);
            }
        } catch (error) {
            console.error('Error fetching contacts:', error);
        } finally {
            setLoading(false);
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
        }
    };

    const updateContactStatus = async (id, status) => {
        try {
            const response = await fetch(`${baseUrl}/api/admin/contacts/${id}/status`, {
                method: 'PUT',
                headers: { 
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${localStorage.getItem('adminToken')}`
                },
                body: JSON.stringify({ status }),
            });
            if (response.ok) {
                fetchContacts();
                fetchStats();
            }
        } catch (error) {
            console.error('Error updating contact status:', error);
        }
    };

    const deleteContact = async (id) => {
        if (window.confirm('Are you sure you want to delete this contact?')) {
            try {
                const response = await fetch(`${baseUrl}/api/admin/contacts/${id}`, {
                    method: 'DELETE',
                    headers: {
                        'Authorization': `Bearer ${localStorage.getItem('adminToken')}`
                    }
                });
                if (response.ok) {
                    fetchContacts();
                    fetchStats();
                }
            } catch (error) {
                console.error('Error deleting contact:', error);
            }
        }
    };

    const resetFilters = () => {
        setFilter('all');
        setSubject('all');
        setSearch('');
        setStartDate('');
        setEndDate('');
    };

    const downloadExcel = async () => {
        try {
            const params = new URLSearchParams();
            params.append('limit', 10000);
            if (filter !== 'all') params.append('status', filter);
            if (subject !== 'all') params.append('subject', subject);
            if (search) params.append('search', search);
            if (startDate) params.append('startDate', startDate);
            if (endDate) params.append('endDate', endDate);

            const response = await fetch(
                `${baseUrl}/api/admin/contacts?${params.toString()}`,
                {
                    headers: {
                        'Authorization': `Bearer ${localStorage.getItem('adminToken')}`
                    }
                }
            );
            if (!response.ok) throw new Error('Failed to fetch contacts');
            const data = await response.json();

            const ws = XLSX.utils.json_to_sheet(
                data.contacts.map((c) => ({
                    Name: c.name,
                    Phone: c.phone,
                    WhatsApp: c.whatsapp,
                    Subject: c.subject,
                    LessonFor: c.lessonFor,
                    ClassMode: c.classMode,
                    Experience: formatExperience(c.experience),
                    Status: c.status,
                    Date: new Date(c.createdAt).toLocaleDateString(),
                }))
            );
            const wb = XLSX.utils.book_new();
            XLSX.utils.book_append_sheet(wb, ws, 'Contacts');
            const excelBuffer = XLSX.write(wb, { bookType: 'xlsx', type: 'array' });
            const blob = new Blob([excelBuffer], {
                type: 'application/octet-stream',
            });
            saveAs(blob, `contacts_${new Date().toISOString().split('T')[0]}.xlsx`);
        } catch (error) {
            console.error('Error downloading Excel:', error);
            alert('Failed to download Excel file.');
        }
    };

    // Format experience value for display
    const formatExperience = (experience) => {
        if (!experience) return 'N/A';
        
        const experienceMap = {
            'beginner': 'Beginner',
            'intermediate': 'Intermediate',
            'advanced': 'Advanced'
        };
        
        return experienceMap[experience] || experience;
    };

    const getStatusCount = (status) => {
        if (!stats?.contactStatusCounts) return 0;
        const s = stats.contactStatusCounts.find((x) => x.status === status);
        return s ? parseInt(s.count) : 0;
    };

    const toggleContactExpansion = (id) => {
        setExpandedContact(expandedContact === id ? null : id);
    };

    if (loading && !contacts.length) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-900 to-gray-800 flex items-center justify-center">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-emerald-500 mx-auto mb-4"></div>
                    <p className="text-gray-400 text-lg">Loading contact management...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="space-y-8">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-white">Contact Management</h1>
                    <p className="text-gray-400 mt-1">Manage and review contact submissions</p>
                </div>
                <button
                    onClick={downloadExcel}
                    className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-medium py-2 px-4 rounded-lg transition-all"
                >
                    <Download className="w-5 h-5" />
                    Export to Excel
                </button>
            </div>

            {/* Stats Cards */}
            {stats && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <StatCard title="Total Contacts" value={stats.totalContacts || 0} icon={Users} color="text-emerald-400" bgColor="bg-emerald-500/10" />
                    <StatCard title="New Submissions" value={getStatusCount('new')} icon={Mail} color="text-blue-400" bgColor="bg-blue-500/10" />
                    <StatCard title="In Progress" value={getStatusCount('in-progress')} icon={Clock} color="text-amber-400" bgColor="bg-amber-500/10" />
                    <StatCard title="Resolved" value={getStatusCount('resolved')} icon={CheckCircle} color="text-green-400" bgColor="bg-green-500/10" />
                </div>
            )}

            {/* Filters */}
            <div className="bg-gradient-to-br from-gray-800 to-gray-850 rounded-xl p-6 shadow-xl border border-gray-700">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 mb-6">
                    <h2 className="text-xl font-bold text-white">Filters</h2>
                    <button
                        onClick={resetFilters}
                        className="px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition-all"
                    >
                        Reset All Filters
                    </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4">
                    <div className="lg:col-span-2">
                        <label className="flex items-center text-sm font-medium text-gray-300 mb-2">
                            <Search className="w-4 h-4 mr-2" /> Search
                        </label>
                        <input
                            type="text"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Search by name or subject..."
                            className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                        />
                    </div>

                    <div>
                        <label className="flex items-center text-sm font-medium text-gray-300 mb-2">
                            <GraduationCap className="w-4 h-4 mr-2" /> Program
                        </label>
                        <select
                            value={subject}
                            onChange={(e) => setSubject(e.target.value)}
                            className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                        >
                            <option value="all">All Programs</option>
                            <option value="Piano Lesson Inquiry for Preschool Piano Program">Preschool Piano Program</option>
                            <option value="Piano Lesson Inquiry for Kids & Teens Program">Kids & Teens Program</option>
                            <option value="Piano Lesson Inquiry for Adult Piano Program">Adult Piano Program</option>
                            <option value="Piano Lesson Inquiry for Professional piano program">Professional Piano Program</option>
                            <option value="Piano Lesson Inquiry for General Inquiry">General Inquiry</option>
                        </select>
                    </div>

                    <div>
                        <label className="flex items-center text-sm font-medium text-gray-300 mb-2">
                            <Filter className="w-4 h-4 mr-2" /> Status
                        </label>
                        <select
                            value={filter}
                            onChange={(e) => setFilter(e.target.value)}
                            className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                        >
                            <option value="all">All Statuses</option>
                            <option value="new">New</option>
                            <option value="in-progress">In Progress</option>
                            <option value="resolved">Resolved</option>
                        </select>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4">
                        <div>
                            <label className="text-sm font-medium text-gray-300 mb-2 flex items-center">
                                <Calendar className="w-4 h-4 mr-2" /> Start
                            </label>
                            <input
                                type="date"
                                value={startDate}
                                onChange={(e) => setStartDate(e.target.value)}
                                className="px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                            />
                        </div>
                        <div>
                            <label className="text-sm font-medium text-gray-300 mb-2 flex items-center">
                                <Calendar className="w-4 h-4 mr-2" /> End
                            </label>
                            <input
                                type="date"
                                value={endDate}
                                onChange={(e) => setEndDate(e.target.value)}
                                className="px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* Contact List */}
            <div className="bg-gradient-to-br from-gray-800 to-gray-850 rounded-xl p-6 shadow-xl border border-gray-700">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
                    <h2 className="text-xl font-bold text-white">Contact Submissions</h2>
                    <p className="text-gray-400">
                        Showing {contacts.length} of {stats?.totalContacts || 0} contacts
                    </p>
                </div>

                <div className="space-y-4">
                    {contacts.length > 0 ? (
                        contacts.map((contact) => (
                            <div
                                key={contact.id}
                                className="bg-gray-900/50 rounded-xl border border-gray-700 hover:border-gray-600 transition-all"
                            >
                                <div
                                    className="p-5 cursor-pointer flex justify-between items-start"
                                    onClick={() => toggleContactExpansion(contact.id)}
                                >
                                    <div className="flex-1">
                                        <div className="flex flex-col sm:flex-row sm:items-center gap-2">
                                            <h3 className="text-lg font-semibold text-white">{contact.name}</h3>
                                            <span className={`px-2 py-1 text-xs font-medium rounded-full ${contact.status === 'new' ? 'bg-blue-500/10 text-blue-400' :
                                                    contact.status === 'in-progress' ? 'bg-amber-500/10 text-amber-400' :
                                                        'bg-green-500/10 text-green-400'
                                                }`}>
                                                {contact.status.replace('-', ' ')}
                                            </span>
                                        </div>
                                        <div className="flex flex-wrap gap-4 mt-2 text-sm text-gray-500">
                                            <span><strong className="text-gray-400">Phone:</strong> {contact.phone || 'N/A'}</span>
                                            <span><strong className="text-gray-400">WhatsApp:</strong> {contact.whatsapp || 'N/A'}</span>
                                            <span className="flex items-center"><strong className="text-gray-400">Applied On:</strong>
                                                 {new Date(contact.createdAt).toLocaleDateString()}
                                            </span>
                                            <span><strong className="text-gray-400">Inquiry From:</strong> {contact.subject || 'N/A'}</span>
                                        </div>
                                    </div>
                                    <button className="p-2 text-gray-400 hover:text-white">
                                        <Eye className="w-5 h-5" />
                                    </button>
                                </div>

                                {expandedContact === contact.id && (
                                    <div className="px-5 pb-5 border-t border-gray-700 pt-4">
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                                            <div>
                                                <h4 className="text-gray-400 text-sm font-medium mb-2">Contact Details</h4>
                                                <div className="space-y-2 text-sm">
                                                    <p><strong className="text-gray-300">Email:</strong> {contact.email || 'N/A'}</p>
                                                    <p><strong className="text-gray-300">Phone:</strong> {contact.phone || 'N/A'}</p>
                                                    <p><strong className="text-gray-300">WhatsApp:</strong> {contact.whatsapp || 'N/A'}</p>
                                                </div>
                                            </div>
                                            <div>
                                                <h4 className="text-gray-400 text-sm font-medium mb-2">Program Details</h4>
                                                <div className="space-y-2 text-sm">
                                                    <p><strong className="text-gray-300">Lesson For:</strong> {contact.lessonFor || 'N/A'}</p>
                                                    <p><strong className="text-gray-300">Class Mode:</strong> {contact.classMode || 'N/A'}</p>
                                                    <p><strong className="text-gray-300">Experience:</strong> {formatExperience(contact.experience)}</p>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                                            <div className="flex items-center gap-2">
                                                <span className="text-gray-400">Status:</span>
                                                <select
                                                    value={contact.status}
                                                    onChange={(e) => updateContactStatus(contact.id, e.target.value)}
                                                    className="px-3 py-2 bg-gray-900 border border-gray-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                                                >
                                                    <option value="new">New</option>
                                                    <option value="in-progress">In Progress</option>
                                                    <option value="resolved">Resolved</option>
                                                </select>
                                            </div>

                                            <div className="flex gap-2">
                                                <button
                                                    onClick={() => deleteContact(contact.id)}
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
                            <Mail className="w-12 h-12 text-gray-600 mx-auto mb-4" />
                            <h3 className="text-lg font-medium text-gray-300 mb-1">No contacts found</h3>
                            <p className="text-gray-500">
                                Try adjusting your filters or check back later
                            </p>
                        </div>
                    )}
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                    <div className="mt-8 flex items-center justify-between border-t border-gray-700 pt-6">
                        <button
                            onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                            disabled={currentPage === 1}
                            className="px-4 py-2 bg-gray-700 text-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-600 transition-all"
                        >
                            Previous
                        </button>

                        <div className="text-gray-400">
                            Page {currentPage} of {totalPages}
                        </div>

                        <button
                            onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                            disabled={currentPage === totalPages}
                            className="px-4 py-2 bg-gray-700 text-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-600 transition-all"
                        >
                            Next
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

const StatCard = ({ title, value, icon: Icon, color, bgColor }) => (
    <div className="bg-gradient-to-br from-gray-800 to-gray-850 rounded-xl p-6 shadow-xl border border-gray-700 hover:border-gray-600 transition-all duration-300 hover:scale-[1.02]">
        <div className="flex items-center justify-between">
            <div>
                <p className="text-gray-400 text-sm font-medium mb-1">{title}</p>
                <p className={`text-3xl font-bold ${color}`}>{value}</p>
            </div>
            <div className={`${bgColor} p-3 rounded-lg`}>
                <Icon className={`w-6 h-6 ${color}`} />
            </div>
        </div>
    </div>
);

export default ContactManagement;