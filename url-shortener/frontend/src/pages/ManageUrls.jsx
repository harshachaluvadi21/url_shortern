import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { format } from 'date-fns';
import { toast } from 'react-toastify';
import { FaTrash, FaEdit, FaChartBar, FaSearch } from 'react-icons/fa';

const API_URL = 'http://localhost:5000/api/url';

const ManageUrls = () => {
  const [urls, setUrls] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editUrl, setEditUrl] = useState('');

  const fetchUrls = async () => {
    try {
      const res = await axios.get(API_URL);
      setUrls(res.data);
    } catch (err) {
      toast.error('Failed to fetch URLs');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUrls();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this URL?')) {
      try {
        await axios.delete(`${API_URL}/${id}`);
        setUrls(urls.filter((url) => url.id !== id));
        toast.success('URL deleted successfully');
      } catch (err) {
        toast.error('Failed to delete URL');
      }
    }
  };

  const handleEdit = (url) => {
    setEditingId(url.id);
    setEditUrl(url.original_url);
  };

  const handleUpdate = async (id) => {
    try {
      await axios.put(`${API_URL}/${id}`, { originalUrl: editUrl });
      toast.success('URL updated successfully');
      setEditingId(null);
      fetchUrls();
    } catch (err) {
      toast.error('Failed to update URL');
    }
  };

  const filteredUrls = urls.filter(
    (url) =>
      url.original_url.toLowerCase().includes(search.toLowerCase()) ||
      url.short_code.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="glass-panel">
      <div className="flex-between" style={{ flexWrap: 'wrap', gap: '1rem' }}>
        <h1 className="title" style={{ marginBottom: 0 }}>Manage URLs</h1>
        <div style={{ position: 'relative', width: '100%', maxWidth: '300px' }}>
          <input
            type="text"
            placeholder="Search URLs..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="input-field"
            style={{ paddingLeft: '2.5rem' }}
          />
          <FaSearch style={{ position: 'absolute', left: '1rem', top: '1.25rem', color: 'var(--text-light)' }} />
        </div>
      </div>

      {loading ? (
        <div className="text-center" style={{ padding: '3rem' }}>
          <div className="loading-spinner" style={{ borderColor: 'var(--primary)', borderTopColor: 'transparent', width: '40px', height: '40px', borderWidth: '4px' }}></div>
        </div>
      ) : filteredUrls.length === 0 ? (
        <div className="empty-state">
          No URLs found.
        </div>
      ) : (
        <div className="url-table-container">
          <table className="url-table">
            <thead>
              <tr>
                <th>Short Code</th>
                <th>Original URL</th>
                <th>Clicks</th>
                <th>Created Date</th>
                <th style={{ textAlign: 'center' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredUrls.map((url) => (
                <tr key={url.id}>
                  <td>
                    <a
                      href={`http://localhost:5000/${url.short_code}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="short-link"
                    >
                      {url.short_code}
                    </a>
                  </td>
                  <td style={{ maxWidth: '300px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {editingId === url.id ? (
                      <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                        <input
                          type="url"
                          value={editUrl}
                          onChange={(e) => setEditUrl(e.target.value)}
                          className="input-field"
                          style={{ padding: '0.5rem 1rem' }}
                        />
                        <button onClick={() => handleUpdate(url.id)} className="btn btn-primary" style={{ padding: '0.5rem 1rem' }}>Save</button>
                        <button onClick={() => setEditingId(null)} className="btn btn-secondary" style={{ padding: '0.5rem 1rem' }}>Cancel</button>
                      </div>
                    ) : (
                      <span title={url.original_url}>{url.original_url}</span>
                    )}
                  </td>
                  <td>{url.clicks}</td>
                  <td>
                    {format(new Date(url.created_at), 'MMM dd, yyyy')}
                  </td>
                  <td>
                    <div className="action-buttons" style={{ justifyContent: 'center' }}>
                      <Link
                        to={`/stats/${url.id}`}
                        className="btn-icon"
                        title="View Stats"
                      >
                        <FaChartBar />
                      </Link>
                      <button
                        onClick={() => handleEdit(url)}
                        className="btn-icon"
                        title="Edit"
                      >
                        <FaEdit />
                      </button>
                      <button
                        onClick={() => handleDelete(url.id)}
                        className="btn-icon"
                        title="Delete"
                        style={{ color: '#ef4444' }}
                      >
                        <FaTrash />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default ManageUrls;
