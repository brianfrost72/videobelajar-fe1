// src/components/Header.jsx
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Header.css'; // import css, atau bisa import global style.css di App.jsx

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNavToggle = () => {
    setMenuOpen(!menuOpen);
  };

  return (
    <nav className="navbar">
      <Link to="/" className="logo-link">
        <img src="/assets/images/img/logo.png" alt="logo" className="logo-img" />
      </Link>
      <button
        className="nav-toggle"
        id="navToggle"
        aria-label="Menu"
        onClick={handleNavToggle}
      >
        <i className="fa-solid fa-bars"></i>
      </button>
      <ul className={`nav-menu${menuOpen ? " show" : ""}`} id="navMenu">
        <li>
          <Link to="/" className="active">Beranda</Link>
        </li>
        <li>
          <Link to="/produk">Kategori</Link>
        </li>
        <li id="authMenu">
          {/* Nanti diganti React Context/Auth */}
          <Link to="/login">Login</Link>
        </li>
      </ul>
    </nav>
  );
};

export default Header;
