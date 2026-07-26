import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const { user, isAuthenticated, logout } = useAuth();
  const { itemCount } = useCart();
  const navigate = useNavigate();

  function handleSearch(e) {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/shop?search=${encodeURIComponent(searchTerm.trim())}`);
    }
  }

  return (
    <>
      <nav className="navigation">
        <Link className="logo" to="/">
          <img src="/images/logo.png" alt="Avinash Cosmetics" />
        </Link>
        <form className="search-box" onSubmit={handleSearch}>
          <input
            type="text"
            placeholder="Search Products..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button type="submit">🔍</button>
        </form>
        <div className="nav-btns">
          <div className="profile-dropdown">
            <a href="#" className="nav-user" onClick={(e) => { e.preventDefault(); setDropdownOpen((v) => !v); }}>
              👤
            </a>
            {dropdownOpen && (
              <div className="dropdown-content" style={{ display: 'block' }}>
                {isAuthenticated ? (
                  <>
                    <span style={{ display: 'block', padding: '12px 16px', fontSize: '0.85rem', color: '#8a8a8a' }}>
                      Hi, {user.name.split(' ')[0]}
                    </span>
                    <Link to="/orders" onClick={() => setDropdownOpen(false)}>My Orders</Link>
                    <a href="#" onClick={(e) => { e.preventDefault(); logout(); setDropdownOpen(false); navigate('/'); }}>
                      Logout
                    </a>
                  </>
                ) : (
                  <>
                    <Link to="/login" onClick={() => setDropdownOpen(false)}>Login</Link>
                    <Link to="/register" onClick={() => setDropdownOpen(false)}>Create Account</Link>
                  </>
                )}
              </div>
            )}
          </div>
          <Link to="/cart" className="nav-cart" style={{ position: 'relative' }}>
            🛒
            {itemCount > 0 && (
              <span
                style={{
                  position: 'absolute', top: -6, right: -6, background: '#ec26b1', color: '#fff',
                  borderRadius: '50%', fontSize: '0.65rem', width: 18, height: 18,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}
              >
                {itemCount}
              </span>
            )}
          </Link>
        </div>
      </nav>

      <div className="main-menu-bar">
        <ul className="menu-list">
          <li><NavLink to="/" end>Home</NavLink></li>
          <li><NavLink to="/shop">All Products</NavLink></li>
          <li><NavLink to="/skincare">Skincare</NavLink></li>
          <li><NavLink to="/makeup">Makeup</NavLink></li>
          <li><NavLink to="/hair-care">Hair Care</NavLink></li>
          <li><NavLink to="/about">About Us</NavLink></li>
          <li><NavLink to="/contact">Contact</NavLink></li>
        </ul>
      </div>
    </>
  );
}
