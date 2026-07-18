import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { format } from 'date-fns';
import { toast } from 'react-toastify';
import { FaArrowLeft, FaCopy, FaCheck, FaLink, FaChartLine, FaCalendarAlt } from 'react-icons/fa';

const API_URL = 'http://localhost:5000/api/url';

const Stats = () => {
  const { id } = useParams();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await axios.get(`${API_URL}/${id}/stats`);
        setStats(res.data);
      } catch (err) {
        toast.error('Failed to load statistics');
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, [id]);

  const copyToClipboard = () => {
    if (stats?.shortUrl) {
      navigator.clipboard.writeText(stats.shortUrl);
      setCopied(true);
      toast.success('Copied to clipboard!');
      setTimeout(() => setCopied(false), 3000);
    }
  };

  if (loading) {
    return (
      <div className="text-center" style={{ padding: '4rem' }}>
        <div className="loading-spinner" style={{ borderColor: 'var(--primary)', borderTopColor: 'transparent', width: '50px', height: '50px', borderWidth: '5px' }}></div>
      </div>
    );
  }

  if (!stats) {
    return (
      <div className="empty-state">
        <h2 className="title" style={{ fontSize: '1.5rem' }}>URL Not Found</h2>
        <Link to="/manage" className="short-link" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', marginTop: '1rem' }}>
          <FaArrowLeft /> Back to Manage URLs
        </Link>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
      <div style={{ marginBottom: '1.5rem' }}>
        <Link to="/manage" className="short-link" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
          <FaArrowLeft /> Back to Dashboard
        </Link>
      </div>
      
      <div className="glass-panel">
        <h1 className="title">URL Statistics</h1>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginTop: '2rem' }}>
          <div style={{ display: 'flex', gap: '1rem', padding: '1.5rem', background: 'rgba(255,255,255,0.5)', borderRadius: '12px' }}>
            <div style={{ fontSize: '1.5rem', color: 'var(--primary)', marginTop: '4px' }}>
              <FaLink />
            </div>
            <div style={{ overflow: 'hidden' }}>
              <p className="stat-label">Original URL</p>
              <a href={stats.originalUrl} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--text-dark)', fontWeight: '500', wordBreak: 'break-all', textDecoration: 'none' }}>
                {stats.originalUrl}
              </a>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '1rem', padding: '1.5rem', background: 'rgba(255,255,255,0.5)', borderRadius: '12px' }}>
            <div style={{ fontSize: '1.5rem', color: '#10b981', marginTop: '4px' }}>
              <FaCheck />
            </div>
            <div style={{ flex: 1, overflow: 'hidden' }}>
              <p className="stat-label">Short URL</p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginTop: '0.5rem' }}>
                <a href={stats.shortUrl} target="_blank" rel="noopener noreferrer" className="short-link" style={{ fontSize: '1.125rem' }}>
                  {stats.shortUrl}
                </a>
                <button
                  onClick={copyToClipboard}
                  className="btn-icon"
                  title="Copy short URL"
                >
                  {copied ? <FaCheck /> : <FaCopy />}
                </button>
              </div>
            </div>
          </div>

          <div className="stats-grid">
            <div className="stat-card">
              <div style={{ color: '#8b5cf6', fontSize: '2rem', marginBottom: '0.5rem' }}><FaChartLine /></div>
              <p className="stat-value" style={{ color: '#8b5cf6' }}>{stats.clicks}</p>
              <p className="stat-label">Total Clicks</p>
            </div>
            
            <div className="stat-card">
              <div style={{ color: '#f59e0b', fontSize: '2rem', marginBottom: '0.5rem' }}><FaCalendarAlt /></div>
              <p className="stat-value" style={{ color: '#f59e0b', fontSize: '1.5rem', lineHeight: '2.5rem' }}>
                {format(new Date(stats.createdAt), 'MMM dd, yyyy')}
              </p>
              <p className="stat-label">Created Date</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Stats;
