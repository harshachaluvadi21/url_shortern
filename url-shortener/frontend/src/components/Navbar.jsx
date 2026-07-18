import { Link } from 'react-router-dom';
import { FaLink } from 'react-icons/fa';

const Navbar = () => {
  return (
    <nav className="glass-navbar">
      <div className="nav-container">
        <Link to="/" className="nav-brand">
          <FaLink style={{ marginRight: '8px', display: 'inline-block' }} />
          <span>URL Shortener</span>
        </Link>
        <div className="nav-links">
          <Link to="/" className="nav-link">
            Home
          </Link>
          <Link to="/manage" className="nav-link">
            Manage URLs
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
