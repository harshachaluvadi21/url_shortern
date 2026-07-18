import { useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { FaCopy, FaCheck } from 'react-icons/fa';

const API_URL = 'http://localhost:5000/api/url';

const Home = () => {
  const [url, setUrl] = useState('');
  const [shortUrl, setShortUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!url) {
      toast.error('Please enter a URL');
      return;
    }

    try {
      setLoading(true);
      const res = await axios.post(API_URL, { originalUrl: url });
      // The API returns the short code, we construct the URL
      const generatedUrl = `http://localhost:5000/${res.data.short_code}`;
      setShortUrl(generatedUrl);
      toast.success('URL shortened successfully!');
      setUrl('');
      setCopied(false);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = () => {
    if (shortUrl) {
      navigator.clipboard.writeText(shortUrl);
      setCopied(true);
      toast.success('Copied to clipboard!');
      setTimeout(() => setCopied(false), 3000);
    }
  };

  return (
    <div className="margin-top">
      <div className="glass-panel">
        <div className="text-center">
          <h1 className="title">Shorten Your Links</h1>
          <p className="subtitle">Paste a long URL to create a shortened, trackable link.</p>
        </div>

        <form onSubmit={handleSubmit} style={{ marginBottom: '1.5rem' }}>
          <div className="input-group">
            <input
              type="url"
              placeholder="Enter long URL here (e.g. https://google.com)"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              className="input-field"
              required
            />
            <button
              type="submit"
              disabled={loading}
              className="btn btn-primary"
            >
              {loading ? (
                <>
                  <span className="loading-spinner"></span> Shortening...
                </>
              ) : 'Shorten URL'}
            </button>
          </div>
        </form>

        {shortUrl && (
          <div className="copy-result" style={{ animation: 'fadeIn 0.4s ease-out' }}>
            <a href={shortUrl} target="_blank" rel="noopener noreferrer" className="short-link">
              {shortUrl}
            </a>
            <button
              onClick={copyToClipboard}
              className="btn-icon"
              title="Copy to clipboard"
            >
              {copied ? <FaCheck /> : <FaCopy />}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;
