import React, { useState, useEffect } from 'react';
import { apiUrl } from '../lib/api';
import {
  Lock,
  Search,
  X,
  RefreshCw,
  LogOut,
  Mail,
  CheckCircle2,
  Eye,
  Download,
  Calendar,
  FileDown,
} from 'lucide-react';
import { publisherConfig } from '../../publisher.config';
import { EnquiryRecord, AdminStats, EmailOutboxItem } from '../types';

interface AdminDashboardProps {
  onClose: () => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ onClose }) => {
  const [token, setToken] = useState<string | null>(() => localStorage.getItem('ath_admin_token'));
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState<string | null>(null);
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  const [activeTab, setActiveTab] = useState<'enquiries' | 'outbox'>('enquiries');
  const [enquiries, setEnquiries] = useState<EnquiryRecord[]>([]);
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [outbox, setOutbox] = useState<EmailOutboxItem[]>([]);
  const [loading, setLoading] = useState(false);

  // Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [genreFilter, setGenreFilter] = useState('all');
  const [dateFilter, setDateFilter] = useState('all');
  const [customStartDate, setCustomStartDate] = useState('');
  const [customEndDate, setCustomEndDate] = useState('');

  // Selected enquiry for details modal
  const [selectedEnquiry, setSelectedEnquiry] = useState<EnquiryRecord | null>(null);
  const [updatingStatus, setUpdatingStatus] = useState(false);
  const [adminNotes, setAdminNotes] = useState('');
  const [noteSaved, setNoteSaved] = useState(false);

  // Selected email preview modal
  const [previewHtml, setPreviewHtml] = useState<string | null>(null);

  // Fetch enquiries and stats
  const fetchDashboardData = async () => {
    if (!token) return;
    setLoading(true);
    try {
      const headers = { Authorization: `Bearer ${token}` };

      // Fetch stats
      const statsRes = await fetch(apiUrl('/api/admin/stats'), { headers });
      if (statsRes.ok) {
        const statsData = await statsRes.json();
        setStats(statsData.stats);
      }

      // Fetch enquiries with filters
      const params = new URLSearchParams();
      if (searchQuery.trim()) params.append('search', searchQuery.trim());
      if (statusFilter !== 'all') params.append('status', statusFilter);
      if (genreFilter !== 'all') params.append('genre', genreFilter);

      // Date filtering
      let computedStart = '';
      let computedEnd = '';

      if (dateFilter === 'today') {
        const d = new Date();
        d.setHours(0, 0, 0, 0);
        computedStart = d.toISOString();
      } else if (dateFilter === 'week') {
        const d = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
        computedStart = d.toISOString();
      } else if (dateFilter === 'month') {
        const d = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
        computedStart = d.toISOString();
      } else if (dateFilter === 'custom') {
        if (customStartDate) computedStart = new Date(customStartDate).toISOString();
        if (customEndDate) {
          const d = new Date(customEndDate);
          d.setHours(23, 59, 59, 999);
          computedEnd = d.toISOString();
        }
      }

      if (computedStart) params.append('startDate', computedStart);
      if (computedEnd) params.append('endDate', computedEnd);

      const enqRes = await fetch(apiUrl(`/api/admin/enquiries?${params.toString()}`), { headers });
      if (enqRes.ok) {
        const enqData = await enqRes.json();
        setEnquiries(enqData.enquiries || []);
      } else if (enqRes.status === 401) {
        // Session invalid
        handleLogout();
      }

      // Fetch outbox
      const outboxRes = await fetch(apiUrl('/api/admin/outbox'), { headers });
      if (outboxRes.ok) {
        const outboxData = await outboxRes.json();
        setOutbox(outboxData.outbox || []);
      }
    } catch (err) {
      console.error('Error fetching admin data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) {
      fetchDashboardData();
    }
  }, [token, searchQuery, statusFilter, genreFilter, dateFilter, customStartDate, customEndDate]);

  useEffect(() => {
    if (selectedEnquiry) {
      setAdminNotes(selectedEnquiry.admin_notes || '');
      setNoteSaved(false);
    }
  }, [selectedEnquiry]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError(null);
    setIsLoggingIn(true);

    try {
      const res = await fetch(apiUrl('/api/admin/login'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });

      const data = await res.json();
      if (res.ok && data.success) {
        setToken(data.token);
        localStorage.setItem('ath_admin_token', data.token);
        setPassword('');
      } else {
        setLoginError(data.message || 'Invalid passcode. Default passcode is configured in .env (Publish2025!)');
      }
    } catch {
      setLoginError('Unable to connect to admin authentication service.');
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleLogout = () => {
    if (token) {
      fetch(apiUrl('/api/admin/logout'), {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
      }).catch(() => {});
    }
    setToken(null);
    localStorage.removeItem('ath_admin_token');
  };

  const handleStatusChange = async (newStatus: EnquiryRecord['status']) => {
    if (!selectedEnquiry || !token) return;
    setUpdatingStatus(true);
    try {
      const res = await fetch(apiUrl(`/api/admin/enquiries/${selectedEnquiry.id}/status`), {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status: newStatus, admin_notes: adminNotes }),
      });

      if (res.ok) {
        const data = await res.json();
        setSelectedEnquiry(data.enquiry);
        // Refresh list
        fetchDashboardData();
      }
    } catch (err) {
      console.error('Failed to update status:', err);
    } finally {
      setUpdatingStatus(false);
    }
  };

  const handleSaveNotes = async () => {
    if (!selectedEnquiry || !token) return;
    setUpdatingStatus(true);
    try {
      const res = await fetch(apiUrl(`/api/admin/enquiries/${selectedEnquiry.id}/status`), {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status: selectedEnquiry.status, admin_notes: adminNotes }),
      });

      if (res.ok) {
        const data = await res.json();
        setSelectedEnquiry(data.enquiry);
        setNoteSaved(true);
        setTimeout(() => setNoteSaved(false), 2500);
        fetchDashboardData();
      }
    } catch (err) {
      console.error('Failed to save notes:', err);
    } finally {
      setUpdatingStatus(false);
    }
  };

  const handleExportCSV = () => {
    if (enquiries.length === 0) {
      alert('No enquiries to export.');
      return;
    }
    const headers = [
      'Enquiry ID',
      'Created Date',
      'Status',
      'Client Name',
      'Email',
      'Phone',
      'City',
      'Country',
      'Preferred Contact',
      'Book Title',
      'Author Name',
      'Genre',
      'Word Count',
      'Language',
      'Manuscript Status',
      'Expected Copies',
      'Publishing Type',
      'Services Required',
      'Synopsis',
      'Admin Notes',
    ];

    const rows = enquiries.map((e) => [
      e.id,
      e.created_at,
      e.status,
      `"${(e.client_name || '').replace(/"/g, '""')}"`,
      `"${(e.email || '').replace(/"/g, '""')}"`,
      `"${(e.phone || '').replace(/"/g, '""')}"`,
      `"${(e.city || '').replace(/"/g, '""')}"`,
      `"${(e.country || '').replace(/"/g, '""')}"`,
      `"${e.contact_method || ''}"`,
      `"${(e.book_title || '').replace(/"/g, '""')}"`,
      `"${(e.author_name || '').replace(/"/g, '""')}"`,
      `"${(e.genre || '').replace(/"/g, '""')}"`,
      e.word_count,
      `"${e.language || ''}"`,
      `"${e.manuscript_status || ''}"`,
      `"${(e.copies_required || '').replace(/"/g, '""')}"`,
      `"${e.publishing_type || ''}"`,
      `"${(e.services_required || []).join('; ')}"`,
      `"${(e.book_description || '').replace(/"/g, '""')}"`,
      `"${(e.admin_notes || '').replace(/"/g, '""')}"`,
    ]);

    const csvContent = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `aethelgard_submissions_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const getStatusBadge = (status: EnquiryRecord['status']) => {
    switch (status) {
      case 'New':
        return <span className="px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider rounded-sm bg-editorial-crimson text-white">New</span>;
      case 'Contacted':
        return <span className="px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider rounded-sm bg-amber-700 text-white">Contacted</span>;
      case 'In Discussion':
        return <span className="px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider rounded-sm bg-blue-800 text-white">In Discussion</span>;
      case 'Published':
        return <span className="px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider rounded-sm bg-emerald-800 text-white">Published</span>;
      case 'Closed':
        return <span className="px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider rounded-sm bg-charcoal-500 text-white">Closed</span>;
      default:
        return null;
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-charcoal-950/80 backdrop-blur-sm flex justify-center items-center p-4 sm:p-6 overflow-y-auto">
      <div className="bg-white border border-parchment-300 w-full max-w-6xl max-h-[92vh] flex flex-col rounded-sm shadow-elevated overflow-hidden">
        
        {/* Top Header Bar */}
        <div className="bg-charcoal-900 text-parchment-50 px-6 py-4 flex items-center justify-between border-b border-charcoal-800">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-sm bg-editorial-crimson flex items-center justify-center text-white font-serif font-bold text-sm">
              A&H
            </div>
            <div>
              <h2 className="font-serif font-bold text-base sm:text-lg tracking-tight">
                {publisherConfig.shortName} Editorial Submissions Desk
              </h2>
              <p className="text-[10px] uppercase tracking-widest text-parchment-300">
                Administrative & Acquisitions Management
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {token && (
              <button
                onClick={handleLogout}
                className="text-xs text-parchment-300 hover:text-white flex items-center gap-1.5 px-3 py-1.5 rounded border border-charcoal-700 hover:border-charcoal-500 transition-colors"
                title="Log Out"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Log Out</span>
              </button>
            )}
            <button
              onClick={onClose}
              className="p-1.5 text-parchment-300 hover:text-white rounded hover:bg-charcoal-800 transition-colors"
              aria-label="Close Portal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Not Authenticated: Login View */}
        {!token ? (
          <div className="p-8 sm:p-12 max-w-md mx-auto my-auto text-center space-y-6">
            <div className="w-12 h-12 rounded-full bg-parchment-100 border border-parchment-300 flex items-center justify-center mx-auto text-editorial-crimson">
              <Lock className="w-5 h-5" />
            </div>

            <div>
              <h3 className="font-serif text-2xl font-bold text-charcoal-900">
                Staff Authentication Required
              </h3>
              <p className="text-xs text-charcoal-600 mt-1">
                Enter your administrative key to access client dossiers and submissions.
              </p>
            </div>

            {loginError && (
              <div className="p-3 bg-red-50 border border-editorial-crimson/30 text-xs text-editorial-crimson rounded-sm">
                {loginError}
              </div>
            )}

            <form onSubmit={handleLogin} className="space-y-4 text-left">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-700 mb-1">
                  Passcode
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter administrator passcode"
                  className="w-full px-4 py-3 bg-parchment-50 border border-parchment-300 rounded-sm text-sm text-charcoal-900 focus:outline-none focus:border-editorial-crimson"
                  autoFocus
                />
                <p className="text-[11px] text-charcoal-400 mt-1">
                  Default: <code className="bg-parchment-100 px-1 py-0.5 rounded text-charcoal-700">Publish2025!</code> (configurable in .env)
                </p>
              </div>

              <button
                type="submit"
                disabled={isLoggingIn}
                className="w-full py-3 bg-editorial-crimson hover:bg-editorial-burgundy text-white text-xs font-semibold uppercase tracking-wider rounded-sm transition-colors shadow-sm disabled:opacity-50"
              >
                {isLoggingIn ? 'Authenticating...' : 'Access Submissions Desk'}
              </button>
            </form>
          </div>
        ) : (
          /* Authenticated Dashboard View */
          <div className="flex-1 flex flex-col overflow-hidden">
            
            {/* Stats Overview Bar */}
            {stats && (
              <div className="bg-parchment-100 border-b border-parchment-300 px-6 py-3 grid grid-cols-3 sm:grid-cols-6 gap-4 text-center">
                <div>
                  <div className="text-[10px] uppercase font-mono tracking-wider text-charcoal-500">Total</div>
                  <div className="font-serif font-bold text-lg text-charcoal-900">{stats.total}</div>
                </div>
                <div>
                  <div className="text-[10px] uppercase font-mono tracking-wider text-editorial-crimson font-bold">New</div>
                  <div className="font-serif font-bold text-lg text-editorial-crimson">{stats.new}</div>
                </div>
                <div>
                  <div className="text-[10px] uppercase font-mono tracking-wider text-amber-700">Contacted</div>
                  <div className="font-serif font-bold text-lg text-amber-800">{stats.contacted}</div>
                </div>
                <div>
                  <div className="text-[10px] uppercase font-mono tracking-wider text-blue-800">In Discussion</div>
                  <div className="font-serif font-bold text-lg text-blue-900">{stats.inDiscussion}</div>
                </div>
                <div>
                  <div className="text-[10px] uppercase font-mono tracking-wider text-emerald-800">Published</div>
                  <div className="font-serif font-bold text-lg text-emerald-800">{stats.published}</div>
                </div>
                <div>
                  <div className="text-[10px] uppercase font-mono tracking-wider text-charcoal-500">Total Words</div>
                  <div className="font-serif font-bold text-sm text-charcoal-800 pt-1">
                    {(stats.totalWordsEstimated / 1000).toFixed(0)}k
                  </div>
                </div>
              </div>
            )}

            {/* Navigation Tabs & Toolbar */}
            <div className="px-6 py-3 border-b border-parchment-200 flex flex-wrap items-center justify-between gap-4 bg-white">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setActiveTab('enquiries')}
                  className={`px-4 py-2 text-xs font-semibold uppercase tracking-wider rounded-sm transition-colors ${
                    activeTab === 'enquiries'
                      ? 'bg-charcoal-900 text-white'
                      : 'bg-parchment-100 text-charcoal-700 hover:bg-parchment-200'
                  }`}
                >
                  Manuscript Enquiries ({enquiries.length})
                </button>
                <button
                  onClick={() => setActiveTab('outbox')}
                  className={`px-4 py-2 text-xs font-semibold uppercase tracking-wider rounded-sm transition-colors ${
                    activeTab === 'outbox'
                      ? 'bg-charcoal-900 text-white'
                      : 'bg-parchment-100 text-charcoal-700 hover:bg-parchment-200'
                  }`}
                >
                  Email Outbox Log ({outbox.length})
                </button>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={handleExportCSV}
                  className="text-xs text-charcoal-700 hover:text-charcoal-950 flex items-center gap-1.5 px-3 py-1.5 border border-parchment-300 rounded-sm hover:bg-parchment-50 transition-colors"
                  title="Export enquiries to CSV spreadsheet"
                >
                  <Download className="w-3.5 h-3.5 text-editorial-crimson" />
                  <span className="hidden sm:inline">Export CSV</span>
                </button>

                <button
                  onClick={fetchDashboardData}
                  disabled={loading}
                  className="text-xs text-charcoal-600 hover:text-charcoal-900 flex items-center gap-1 px-3 py-1.5 border border-parchment-300 rounded-sm hover:bg-parchment-50"
                  title="Refresh Records"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
                  <span>Refresh</span>
                </button>
              </div>
            </div>

            {/* Tab 1: Manuscript Enquiries */}
            {activeTab === 'enquiries' && (
              <div className="flex-1 flex flex-col overflow-hidden">
                
                {/* Search and Filters Bar */}
                <div className="px-6 py-3 bg-parchment-50 border-b border-parchment-200 space-y-3">
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
                    {/* Search */}
                    <div className="sm:col-span-4 relative">
                      <Search className="w-4 h-4 absolute left-3 top-2.5 text-charcoal-400" />
                      <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search by client, title, author, email, or ENQ ID..."
                        className="w-full pl-9 pr-4 py-2 bg-white border border-parchment-300 rounded-sm text-xs text-charcoal-900 focus:outline-none focus:border-editorial-crimson"
                      />
                    </div>

                    {/* Status Filter */}
                    <div className="sm:col-span-2">
                      <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                        className="w-full px-3 py-2 bg-white border border-parchment-300 rounded-sm text-xs text-charcoal-900 focus:outline-none focus:border-editorial-crimson"
                      >
                        <option value="all">All Statuses</option>
                        <option value="New">New</option>
                        <option value="Contacted">Contacted</option>
                        <option value="In Discussion">In Discussion</option>
                        <option value="Published">Published</option>
                        <option value="Closed">Closed</option>
                      </select>
                    </div>

                    {/* Genre Filter */}
                    <div className="sm:col-span-3">
                      <select
                        value={genreFilter}
                        onChange={(e) => setGenreFilter(e.target.value)}
                        className="w-full px-3 py-2 bg-white border border-parchment-300 rounded-sm text-xs text-charcoal-900 focus:outline-none focus:border-editorial-crimson"
                      >
                        <option value="all">All Genres</option>
                        {publisherConfig.genres.map((g) => (
                          <option key={g} value={g}>{g}</option>
                        ))}
                      </select>
                    </div>

                    {/* Date Range Preset Filter */}
                    <div className="sm:col-span-3">
                      <div className="relative">
                        <Calendar className="w-3.5 h-3.5 absolute left-3 top-2.5 text-charcoal-400 pointer-events-none" />
                        <select
                          value={dateFilter}
                          onChange={(e) => setDateFilter(e.target.value)}
                          className="w-full pl-8 pr-3 py-2 bg-white border border-parchment-300 rounded-sm text-xs text-charcoal-900 focus:outline-none focus:border-editorial-crimson"
                        >
                          <option value="all">Date: All Time</option>
                          <option value="today">Date: Today</option>
                          <option value="week">Date: Last 7 Days</option>
                          <option value="month">Date: Last 30 Days</option>
                          <option value="custom">Date: Custom Range...</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Custom Date Range Row if selected */}
                  {dateFilter === 'custom' && (
                    <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-parchment-200 text-xs text-charcoal-700">
                      <span className="font-semibold uppercase text-[10px] tracking-wider text-charcoal-500">
                        Date Range:
                      </span>
                      <div className="flex items-center gap-2">
                        <label className="text-charcoal-500">From:</label>
                        <input
                          type="date"
                          value={customStartDate}
                          onChange={(e) => setCustomStartDate(e.target.value)}
                          className="px-2.5 py-1 bg-white border border-parchment-300 rounded-sm text-xs"
                        />
                      </div>
                      <div className="flex items-center gap-2">
                        <label className="text-charcoal-500">To:</label>
                        <input
                          type="date"
                          value={customEndDate}
                          onChange={(e) => setCustomEndDate(e.target.value)}
                          className="px-2.5 py-1 bg-white border border-parchment-300 rounded-sm text-xs"
                        />
                      </div>
                      {(customStartDate || customEndDate) && (
                        <button
                          onClick={() => {
                            setCustomStartDate('');
                            setCustomEndDate('');
                          }}
                          className="text-[11px] text-editorial-crimson hover:underline"
                        >
                          Clear Range
                        </button>
                      )}
                    </div>
                  )}
                </div>

                {/* Table List */}
                <div className="flex-1 overflow-y-auto">
                  {enquiries.length === 0 ? (
                    <div className="p-12 text-center text-charcoal-500 text-sm">
                      No manuscript enquiries matched the current filters.
                    </div>
                  ) : (
                    <table className="w-full text-left border-collapse text-xs">
                      <thead>
                        <tr className="bg-parchment-100 border-b border-parchment-300 text-charcoal-700 font-semibold uppercase tracking-wider font-mono text-[10px]">
                          <th className="py-3 px-4">Status</th>
                          <th className="py-3 px-4">Enquiry ID</th>
                          <th className="py-3 px-4">Client Name</th>
                          <th className="py-3 px-4">Book Title & Author</th>
                          <th className="py-3 px-4">Genre</th>
                          <th className="py-3 px-4">Date</th>
                          <th className="py-3 px-4 text-right">Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-parchment-200">
                        {enquiries.map((enq) => (
                          <tr
                            key={enq.id}
                            className="hover:bg-parchment-50 cursor-pointer transition-colors"
                            onClick={() => setSelectedEnquiry(enq)}
                          >
                            <td className="py-3.5 px-4 whitespace-nowrap">
                              {getStatusBadge(enq.status)}
                            </td>
                            <td className="py-3.5 px-4 font-mono text-charcoal-600 font-medium">
                              {enq.id}
                            </td>
                            <td className="py-3.5 px-4">
                              <div className="font-semibold text-charcoal-900">{enq.client_name}</div>
                              <div className="text-charcoal-500 text-[11px]">{enq.email}</div>
                            </td>
                            <td className="py-3.5 px-4 max-w-xs truncate">
                              <div className="font-serif font-bold text-charcoal-900 text-sm truncate">
                                "{enq.book_title}"
                              </div>
                              <div className="text-charcoal-500 text-[11px]">
                                by {enq.author_name}
                              </div>
                            </td>
                            <td className="py-3.5 px-4 text-charcoal-700 whitespace-nowrap">
                              {enq.genre}
                            </td>
                            <td className="py-3.5 px-4 text-charcoal-500 whitespace-nowrap font-mono text-[11px]">
                              {new Date(enq.created_at).toLocaleDateString()}
                            </td>
                            <td className="py-3.5 px-4 text-right whitespace-nowrap">
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setSelectedEnquiry(enq);
                                }}
                                className="px-2.5 py-1 text-[11px] font-medium text-editorial-crimson hover:bg-editorial-crimson/10 border border-editorial-crimson/30 rounded-sm"
                              >
                                View File
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}
                </div>

              </div>
            )}

            {/* Tab 2: Outbox Log */}
            {activeTab === 'outbox' && (
              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                <div className="text-xs text-charcoal-600 bg-parchment-100 p-4 border border-parchment-300 rounded-sm">
                  <strong>Email Delivery System Status:</strong> Whenever an author submits an enquiry, a complete editorial intake email is structured and dispatched to <code className="bg-white px-1 py-0.5 border">{publisherConfig.contact.submissionsEmail}</code>. You can preview the exact HTML output sent below.
                </div>

                {outbox.length === 0 ? (
                  <div className="p-8 text-center text-charcoal-500 text-sm">
                    No emails logged in the outbox archive yet.
                  </div>
                ) : (
                  <div className="divide-y divide-parchment-200 border border-parchment-300 bg-white">
                    {outbox.map((mail) => (
                      <div key={mail.id} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-parchment-50">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span className={`px-2 py-0.5 text-[10px] font-mono font-bold uppercase rounded ${
                              mail.status.includes('RESEND') ? 'bg-emerald-100 text-emerald-800' : 'bg-parchment-200 text-charcoal-800'
                            }`}>
                              {mail.status}
                            </span>
                            <span className="text-xs font-mono text-charcoal-400">{mail.id}</span>
                            <span className="text-xs font-mono text-charcoal-400">&bull; {new Date(mail.sent_at).toLocaleString()}</span>
                          </div>
                          <div className="font-semibold text-xs text-charcoal-900">{mail.subject}</div>
                          <div className="text-xs text-charcoal-500">To: {mail.recipient}</div>
                        </div>

                        {mail.preview_html && (
                          <button
                            onClick={() => setPreviewHtml(mail.preview_html!)}
                            className="px-3 py-1.5 text-xs text-editorial-crimson border border-editorial-crimson/30 hover:bg-editorial-crimson/10 rounded-sm flex items-center gap-1.5 self-start sm:self-center"
                          >
                            <Eye className="w-3.5 h-3.5" />
                            <span>Preview Email HTML</span>
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

          </div>
        )}

      </div>

      {/* MODAL: Single Enquiry Detail Dossier */}
      {selectedEnquiry && (
        <div className="fixed inset-0 z-60 bg-charcoal-950/70 flex justify-center items-center p-4 sm:p-6 overflow-y-auto">
          <div className="bg-white border border-parchment-300 w-full max-w-3xl max-h-[90vh] flex flex-col rounded-sm shadow-elevated overflow-hidden">
            
            {/* Modal Header */}
            <div className="bg-parchment-100 border-b border-parchment-300 px-6 py-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                {getStatusBadge(selectedEnquiry.status)}
                <div>
                  <h3 className="font-serif font-bold text-lg text-charcoal-950">
                    "{selectedEnquiry.book_title}"
                  </h3>
                  <div className="text-xs text-charcoal-500 font-mono">
                    Ref: {selectedEnquiry.id} &bull; Submitted {new Date(selectedEnquiry.created_at).toLocaleString()}
                  </div>
                </div>
              </div>

              <button
                onClick={() => setSelectedEnquiry(null)}
                className="p-1.5 text-charcoal-500 hover:text-charcoal-950"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Scrollable Body */}
            <div className="p-6 overflow-y-auto space-y-6 text-xs text-charcoal-800">
              
              {/* Status Update Control Bar */}
              <div className="p-4 bg-parchment-50 border border-parchment-300 rounded-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wider text-charcoal-700 mb-1">
                    Update Enquiry Status
                  </label>
                  <div className="flex flex-wrap gap-1.5">
                    {(['New', 'Contacted', 'In Discussion', 'Published', 'Closed'] as EnquiryRecord['status'][]).map((st) => (
                      <button
                        key={st}
                        disabled={updatingStatus}
                        onClick={() => handleStatusChange(st)}
                        className={`px-3 py-1 text-xs rounded-sm transition-colors ${
                          selectedEnquiry.status === st
                            ? 'bg-charcoal-900 text-white font-bold'
                            : 'bg-white border border-parchment-300 text-charcoal-700 hover:border-charcoal-500'
                        }`}
                      >
                        {st}
                      </button>
                    ))}
                  </div>
                </div>

                <a
                  href={`mailto:${selectedEnquiry.email}?subject=Aethelgard %26 Holt Editorial: Regarding "${encodeURIComponent(selectedEnquiry.book_title)}"`}
                  className="px-4 py-2 bg-editorial-crimson text-white text-xs font-semibold uppercase tracking-wider rounded-sm flex items-center justify-center gap-1.5 hover:bg-editorial-burgundy transition-colors shrink-0"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>Reply to Author</span>
                </a>
              </div>

              {/* 1. Author & Client Dossier */}
              <div className="border border-parchment-300 p-4 rounded-sm space-y-3">
                <div className="font-semibold uppercase tracking-wider text-editorial-crimson border-b border-parchment-200 pb-1.5">
                  1. Client & Contact Dossier
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  <div>
                    <span className="text-charcoal-500 block">Client Full Name:</span>
                    <strong className="text-charcoal-900 text-sm">{selectedEnquiry.client_name}</strong>
                  </div>
                  <div>
                    <span className="text-charcoal-500 block">Email Address:</span>
                    <a href={`mailto:${selectedEnquiry.email}`} className="text-editorial-crimson underline">
                      {selectedEnquiry.email}
                    </a>
                  </div>
                  <div>
                    <span className="text-charcoal-500 block">Telephone:</span>
                    <a href={`tel:${selectedEnquiry.phone}`} className="text-charcoal-900 font-medium">
                      {selectedEnquiry.phone}
                    </a>
                  </div>
                  <div>
                    <span className="text-charcoal-500 block">Location:</span>
                    <span>{selectedEnquiry.city}, {selectedEnquiry.country}</span>
                  </div>
                  <div>
                    <span className="text-charcoal-500 block">Preferred Contact:</span>
                    <strong className="text-charcoal-900">{selectedEnquiry.contact_method}</strong>
                  </div>
                </div>
              </div>

              {/* 2. Book Specifications */}
              <div className="border border-parchment-300 p-4 rounded-sm space-y-3">
                <div className="font-semibold uppercase tracking-wider text-editorial-crimson border-b border-parchment-200 pb-1.5">
                  2. Book Specifications
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  <div>
                    <span className="text-charcoal-500 block">Book Title:</span>
                    <strong className="text-charcoal-900 font-serif text-sm">"{selectedEnquiry.book_title}"</strong>
                  </div>
                  <div>
                    <span className="text-charcoal-500 block">Author / Pen Name:</span>
                    <strong className="text-charcoal-900">{selectedEnquiry.author_name}</strong>
                  </div>
                  <div>
                    <span className="text-charcoal-500 block">Category / Genre:</span>
                    <span className="text-charcoal-900">{selectedEnquiry.genre}</span>
                  </div>
                  <div>
                    <span className="text-charcoal-500 block">Approximate Words:</span>
                    <span className="text-charcoal-900">{Number(selectedEnquiry.word_count).toLocaleString()} words</span>
                  </div>
                  <div>
                    <span className="text-charcoal-500 block">Language:</span>
                    <span>{selectedEnquiry.language}</span>
                  </div>
                  <div>
                    <span className="text-charcoal-500 block">Manuscript Status:</span>
                    <span>{selectedEnquiry.manuscript_status}</span>
                  </div>
                  <div>
                    <span className="text-charcoal-500 block">Publishing Type:</span>
                    <span>{selectedEnquiry.publishing_type}</span>
                  </div>
                  <div>
                    <span className="text-charcoal-500 block">Print Copies:</span>
                    <span>{selectedEnquiry.copies_required || 'To be determined'}</span>
                  </div>
                </div>
              </div>

              {/* 3. Services & Synopsis */}
              <div className="border border-parchment-300 p-4 rounded-sm space-y-3">
                <div className="font-semibold uppercase tracking-wider text-editorial-crimson border-b border-parchment-200 pb-1.5">
                  3. Requested Services & Synopsis
                </div>
                <div>
                  <span className="text-charcoal-500 block mb-1">Services:</span>
                  <div className="flex flex-wrap gap-1">
                    {(selectedEnquiry.services_required || []).map((srv) => (
                      <span key={srv} className="px-2 py-0.5 bg-parchment-100 border border-parchment-300 rounded text-[11px]">
                        {srv}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <span className="text-charcoal-500 block mb-1">Synopsis & Author Overview:</span>
                  <div className="p-3 bg-parchment-50 border border-parchment-200 rounded text-charcoal-800 leading-relaxed font-serif text-sm whitespace-pre-wrap">
                    {selectedEnquiry.book_description}
                  </div>
                </div>
                {selectedEnquiry.manuscript_file_name && (
                  <div className="pt-2 border-t border-parchment-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <span className="text-charcoal-500 block text-[11px]">Attached Manuscript Sample:</span>
                      <strong className="text-charcoal-900">{selectedEnquiry.manuscript_file_name}</strong>
                    </div>
                    {selectedEnquiry.manuscript_file_url && (
                      <a
                        href={selectedEnquiry.manuscript_file_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-parchment-100 hover:bg-parchment-200 text-editorial-crimson border border-parchment-300 rounded-sm text-xs font-medium transition-colors self-start sm:self-auto"
                      >
                        <FileDown className="w-3.5 h-3.5" />
                        <span>Download Sample</span>
                      </a>
                    )}
                  </div>
                )}
              </div>

              {/* Internal Editorial Notes */}
              <div className="border border-parchment-300 p-4 rounded-sm space-y-2 bg-parchment-50">
                <div className="flex items-center justify-between">
                  <label className="font-semibold uppercase tracking-wider text-charcoal-700">
                    Internal Editorial Notes
                  </label>
                  {noteSaved && (
                    <span className="text-emerald-700 font-semibold text-[11px] flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Notes Saved
                    </span>
                  )}
                </div>
                <textarea
                  rows={3}
                  value={adminNotes}
                  onChange={(e) => setAdminNotes(e.target.value)}
                  placeholder="Record editorial critique notes, agreed pricing schedules, or conference summaries..."
                  className="w-full p-2.5 bg-white border border-parchment-300 rounded-sm text-xs focus:outline-none focus:border-editorial-crimson"
                />
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={handleSaveNotes}
                    disabled={updatingStatus}
                    className="px-3.5 py-1.5 bg-charcoal-900 hover:bg-charcoal-800 text-white text-xs font-medium rounded-sm"
                  >
                    Save Notes
                  </button>
                </div>
              </div>

            </div>

            {/* Modal Footer */}
            <div className="bg-parchment-100 border-t border-parchment-300 px-6 py-3 flex justify-end">
              <button
                type="button"
                onClick={() => setSelectedEnquiry(null)}
                className="px-4 py-2 bg-white border border-parchment-300 text-charcoal-700 text-xs font-semibold uppercase tracking-wider rounded-sm hover:bg-parchment-50"
              >
                Close Dossier
              </button>
            </div>

          </div>
        </div>
      )}

      {/* PREVIEW MODAL: HTML Email Preview */}
      {previewHtml && (
        <div className="fixed inset-0 z-[70] bg-charcoal-950/80 flex justify-center items-center p-4 overflow-y-auto">
          <div className="bg-white border border-parchment-300 w-full max-w-4xl max-h-[90vh] flex flex-col rounded-sm overflow-hidden shadow-elevated">
            <div className="bg-charcoal-900 text-white px-4 py-3 flex items-center justify-between">
              <span className="text-xs font-mono uppercase tracking-wider">
                Delivered Email HTML Rendering Preview
              </span>
              <button
                type="button"
                aria-label="Close email preview"
                onClick={() => setPreviewHtml(null)}
                className="text-white hover:text-parchment-300"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-4 bg-parchment-100">
              <iframe
                title="Email Preview"
                srcDoc={previewHtml}
                className="w-full h-[650px] border border-parchment-300 bg-white"
              />
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
